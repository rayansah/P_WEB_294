<script setup>
import { getBook } from '@/services/BookService'
import { updateBook } from '@/services/BookService'
import { getComments } from '@/services/BookService'
import { addComment } from '@/services/BookService'
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const book = ref(null)
const comments = ref([])

onMounted(async () => {
  try {
    const response = await getBook(route.params.id)
    book.value = response.data

    const responseComments = await getComments(route.params.id)
    comments.value = responseComments.data
  } finally {
  }
})

const ratingCount = computed(() => comments.value.length)

const average = computed(() => {
  if (comments.value.length === 0) return 0
  const total = comments.value.reduce((sum, c) => sum + c.rating, 0)
  return (total / comments.value.length).toFixed(1)
})

const rating = ref(null)
const text = ref('')

async function submitComment() {
  if (rating.value === null) {
    alert('Choisis une note')
    return
  }
  await addComment({
    bookId: Number(route.params.id),
    pseudo: 'Jeremy', // provisoire, remplacé quand la connexion sera finie
    rating: rating.value,
    text: text.value,
  })
  const response = await getComments(route.params.id)
  comments.value = response.data
  rating.value = null
  text.value = ''
}
</script>

<template>
  <div class="page book-detail">
    <header class="entete">
      <RouterLink class="logo" :to="{ name: 'home' }">Passion lecture</RouterLink>
      <nav aria-label="Navigation principale">
        <RouterLink :to="{ name: 'home' }">Accueil</RouterLink>
        <RouterLink :to="{ name: 'books' }">Catalogue</RouterLink>
        <RouterLink :to="{ name: 'add-book' }">Ajouter un livre</RouterLink>
        <RouterLink :to="{ name: 'my-books' }">Mes livres</RouterLink>
      </nav>
    </header>
    <section class="contenu" aria-label="Détail du livre">
      <RouterLink class="lien" :to="{ name: 'books' }">← Retour au catalogue</RouterLink>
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
            <button class="bouton" type="button">Lire l’extrait PDF</button>
          </div>
        </div>
        <h2 class="sous-titre">Résumé</h2>
        <p class="texte-manquant">{{ book.summary }}</p>
        <!-- Actions visuelles seulement. Les droits et fonctions seront ajoutés plus tard. -->
        <div class="actions">
          <RouterLink :to="{ name: 'edit-book', params: { id: book.id } }">
            <button class="bouton secondaire" type="button">Modifier mon ouvrage</button>
          </RouterLink>

          <RouterLink :to="{ name: 'delete-book', params: { id: book.id } }">
            <button class="bouton secondaire" type="button">Supprimer mon ouvrage</button>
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
              @click="rating = n"
            >
              {{ n }}
            </button>
          </div>
          <div class="champ">
            <label for="commentaire">Mon commentaire</label>
            <textarea
              id="commentaire"
              rows="3"
              placeholder="Écris ce que tu as pensé de ce livre…"
              v-model="text"
              required
            ></textarea>
          </div>
          <button class="bouton" type="submit">Publier mon avis</button>
        </form>
        <h2 class="sous-titre">Commentaires</h2>
        <p>{{ ratingCount }} appréciation(s) · moyenne : {{ average }}/5</p>
        <p v-if="comments.length === 0" class="texte-manquant">Aucun commentaire pour le moment.</p>
        <div v-for="comment in comments" :key="comment.id" class="ligne-api">
          <strong>{{ comment.pseudo }}</strong>
          <span>Note : {{ comment.rating }}/5</span>
          <p>{{ comment.text }}</p>
        </div>
      </div>
    </section>
    <footer>
      <strong>Passion lecture · Projet de classe</strong>
      <p>Créé par : [prénoms du groupe] · Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
