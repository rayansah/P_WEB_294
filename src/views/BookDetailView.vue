<script setup>
import { getBook, getComments, addComment, getRatings, addRating } from '@/services/BookService'
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const book = ref(null)
const comments = ref([])
const ratingCount = ref(0)
const average = ref(null)
const rating = ref(null)
const text = ref('')
const erreur = ref('')
const publicationEnCours = ref(false)

const user = ref(JSON.parse(sessionStorage.getItem('user') || 'null'))

// Vérifier si l'utilisateur peut modifier ou supprimer le livre
const canEdit = computed(() => {
  return (
    user.value && book.value && (user.value.id === book.value.userId || user.value.role === 'admin')
  )
})

// Récupérer les commentaires et les notes
async function loadReviews() {
  const responseComments = await getComments(route.params.id)
  comments.value = responseComments.data

  const responseRatings = await getRatings(route.params.id)

  ratingCount.value = responseRatings.data.count
  average.value = responseRatings.data.average
  rating.value = responseRatings.data.myRating
}

// Charger les informations du livre
onMounted(async () => {
  try {
    const response = await getBook(route.params.id)
    book.value = response.data

    await loadReviews()
  } catch (error) {
    if (error.response?.status === 401) {
      sessionStorage.removeItem('token')
      sessionStorage.removeItem('user')
      router.push({ name: 'login' })
    } else {
      erreur.value = 'Impossible de charger les informations du livre'
    }
  }
})

// Publier une note et éventuellement un commentaire
async function submitComment() {
  if (publicationEnCours.value) return

  if (rating.value === null) {
    alert('Choisis une note')
    return
  }

  erreur.value = ''
  publicationEnCours.value = true
  let noteEnregistree = false

  try {
    await addRating({
      bookId: Number(route.params.id),
      rating: rating.value,
    })

    noteEnregistree = true

    if (text.value.trim()) {
      await addComment({
        bookId: Number(route.params.id),
        content: text.value.trim(),
      })

      text.value = ''
    }

    await loadReviews()

    alert('Votre avis a bien été enregistré')
  } catch {
    erreur.value = noteEnregistree
      ? 'Note enregistrée, mais une erreur est survenue ensuite'
      : "Erreur lors de la publication de l'avis"
  } finally {
    publicationEnCours.value = false
  }
}
</script>

<template>
  <div class="page book-detail">
    <header class="entete">
      <RouterLink class="logo" :to="{ name: 'home' }"> Passion lecture </RouterLink>

      <nav aria-label="Navigation principale">
        <RouterLink :to="{ name: 'home' }">Accueil</RouterLink>
        <RouterLink :to="{ name: 'books' }">Catalogue</RouterLink>
        <RouterLink :to="{ name: 'add-book' }"> Ajouter un livre </RouterLink>
        <RouterLink :to="{ name: 'my-books' }">Mes livres</RouterLink>
      </nav>
    </header>

    <section class="contenu" aria-label="Détail du livre">
      <RouterLink class="lien" :to="{ name: 'books' }"> ← Retour au catalogue </RouterLink>

      <p v-if="erreur" style="color: red">{{ erreur }}</p>

      <div class="container formulaire" v-if="book">
        <div class="presentation-livre">
          <div class="couverture grande">
            <img
              :src="book.coverImage || '/images/couverture-indisponible.jpg'"
              :alt="'Couverture de ' + book.title"
              @error.once="$event.target.src = '/images/couverture-indisponible.jpg'"
            />
          </div>

          <div class="informations-livre">
            <h1>{{ book.title }}</h1>
            <div>{{ book.pages }} pages</div>

            <p class="texte-manquant">{{ book.author?.firstName }} {{ book.author?.lastName }}</p>

            <p>Catégorie : {{ book.category?.name }}</p>
            <p>Éditeur : {{ book.publisher }}</p>
            <p>Année : {{ book.publicationYear }}</p>
            <p>Publié par : {{ book.user?.pseudo }}</p>

            <button v-if="book.excerpt" class="bouton" type="button" disabled>
              Lire l’extrait PDF
            </button>
          </div>
        </div>

        <h2 class="sous-titre">Résumé</h2>
        <p class="texte-manquant">{{ book.summary }}</p>

        <!-- Actions réservées au propriétaire et à l'administrateur -->
        <div class="actions" v-if="canEdit">
          <RouterLink
            :to="{ name: 'edit-book', params: { id: book.id } }"
            class="bouton secondaire"
          >
            Modifier mon ouvrage
          </RouterLink>

          <RouterLink
            :to="{ name: 'delete-book', params: { id: book.id } }"
            class="bouton secondaire"
          >
            Supprimer mon ouvrage
          </RouterLink>
        </div>

        <h2 class="sous-titre">Donner mon avis</h2>

        <form class="formulaire" @submit.prevent="submitComment">
          <div class="actions" aria-label="Note sur cinq">
            <button
              v-for="n in [0, 1, 2, 3, 4, 5]"
              :key="n"
              type="button"
              class="bouton"
              :class="{ secondaire: rating !== n }"
              :aria-pressed="rating === n"
              @click="rating = n"
            >
              {{ n }}
            </button>
          </div>

          <div class="champ">
            <label for="commentaire">Mon commentaire (facultatif)</label>
            <textarea
              id="commentaire"
              rows="3"
              placeholder="Écris ce que tu as pensé de ce livre…"
              v-model="text"
            ></textarea>
          </div>

          <button class="bouton" type="submit" :disabled="publicationEnCours">
            Publier mon avis
          </button>
        </form>

        <h2 class="sous-titre">Commentaires</h2>

        <p>
          {{ ratingCount }} appréciation(s) · Moyenne :
          {{ average === null ? 'Aucune note' : average.toFixed(1) + '/5' }}
        </p>

        <p v-if="comments.length === 0" class="texte-manquant">Aucun commentaire pour le moment.</p>

        <div v-for="comment in comments" :key="comment.id" class="ligne-api">
          <strong>{{ comment.user?.pseudo }}</strong>
          <p>{{ comment.content }}</p>
        </div>
      </div>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] · Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
