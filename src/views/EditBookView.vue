<script setup>
import { getBook, updateBook, getCategories, findOrCreateAuthor } from '@/services/BookService'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const book = ref({})
const categories = ref([])
const erreur = ref('')
const pret = ref(false)

// Récupérer le livre et les catégories
onMounted(async () => {
  try {
    const response = await getBook(route.params.id)
    const data = response.data

    const user = JSON.parse(sessionStorage.getItem('user') || 'null')

    // Vérifier les permissions avant d'afficher le formulaire
    if (!user || (user.id !== data.userId && user.role !== 'admin')) {
      erreur.value = "Vous n'avez pas le droit de modifier ce livre"
      return
    }

    book.value = {
      ...data,
      authorFirstName: data.author?.firstName || '',
      authorLastName: data.author?.lastName || '',
    }

    const categoriesResponse = await getCategories()
    categories.value = categoriesResponse.data

    pret.value = true
  } catch {
    erreur.value = 'Impossible de récupérer le livre'
  }
})

// Enregistrer les modifications
async function handleSubmit() {
  erreur.value = ''

  try {
    const response = await findOrCreateAuthor({
      firstName: book.value.authorFirstName.trim(),
      lastName: book.value.authorLastName.trim(),
    })

    const author = response.data

    await updateBook(route.params.id, {
      title: book.value.title,
      pages: Number(book.value.pages),
      summary: book.value.summary,
      publisher: book.value.publisher,
      publicationYear: Number(book.value.publicationYear),
      coverImage: book.value.coverImage || null,
      excerpt: book.value.excerpt || null,
      categoryId: Number(book.value.categoryId),
      authorId: author.id,
    })

    alert('Votre livre a bien été modifié')

    router.push({
      name: 'book-detail',
      params: { id: route.params.id },
    })
  } catch (error) {
    erreur.value =
      error.response?.status === 403
        ? "Vous n'avez pas le droit de modifier ce livre"
        : error.response?.data?.errors?.[0]?.message || 'Erreur lors de la modification'
  }
}
</script>

<template>
  <div class="page">
    <header class="entete">
      <RouterLink class="logo" :to="{ name: 'home' }"> Passion lecture </RouterLink>

      <nav aria-label="Navigation principale">
        <RouterLink :to="{ name: 'home' }">Accueil</RouterLink>
        <RouterLink :to="{ name: 'books' }">Catalogue</RouterLink>
        <RouterLink :to="{ name: 'add-book' }"> Ajouter un livre </RouterLink>
        <RouterLink :to="{ name: 'my-books' }">Mes livres</RouterLink>
      </nav>
    </header>

    <section class="contenu">
      <h1>Modifier mon ouvrage</h1>
      <p>Renseigne les informations du livre.</p>

      <p v-if="erreur" style="color: red">{{ erreur }}</p>

      <form v-if="pret" class="formulaire" @submit.prevent="handleSubmit">
        <div class="grille-formulaire">
          <div class="champ">
            <label for="titre">Titre</label>
            <input id="titre" type="text" v-model="book.title" required />
          </div>

          <div class="champ">
            <label for="categorie">Catégorie</label>
            <select id="categorie" v-model="book.categoryId" required>
              <option disabled value="">Choisir une catégorie</option>

              <option v-for="category in categories" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select>
          </div>

          <div class="champ">
            <label for="prenom">Prénom de l’auteur</label>
            <input id="prenom" type="text" v-model="book.authorFirstName" required />
          </div>

          <div class="champ">
            <label for="nom">Nom de l’auteur</label>
            <input id="nom" type="text" v-model="book.authorLastName" required />
          </div>

          <div class="champ">
            <label for="editeur">Éditeur</label>
            <input id="editeur" type="text" v-model="book.publisher" required />
          </div>

          <div class="champ">
            <label for="annee">Année d’édition</label>
            <input id="annee" type="number" v-model.number="book.publicationYear" required />
          </div>

          <div class="champ">
            <label for="pages">Nombre de pages</label>
            <input id="pages" type="number" v-model.number="book.pages" min="1" required />
          </div>

          <div class="champ">
            <label for="couverture"> Image de couverture (facultatif) </label>
            <input id="couverture" type="text" v-model="book.coverImage" />
          </div>
        </div>

        <div class="champ">
          <label for="extrait">Extrait PDF (facultatif)</label>
          <input
            id="extrait"
            type="text"
            placeholder="/extraits/mon-livre.pdf"
            v-model="book.excerpt"
          />
        </div>

        <div class="champ">
          <label for="resume">Résumé</label>
          <textarea id="resume" rows="3" v-model="book.summary" required></textarea>
        </div>

        <div class="actions">
          <button class="bouton" type="submit">Enregistrer les modifications</button>

          <RouterLink
            :to="{
              name: 'book-detail',
              params: { id: route.params.id },
            }"
            class="bouton secondaire"
          >
            Annuler
          </RouterLink>
        </div>
      </form>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] · Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
