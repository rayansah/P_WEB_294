<script setup>
import { getBooks, getFavorites, addFavorite, removeFavorite } from '@/services/BookService'

import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import FavoriteButton from '@/component/FavoriteButton.vue'
import AppHeader from '@/component/AppHeader.vue'

const router = useRouter()

const books = ref([])
const favoriteIds = ref([])
const selectedCategory = ref(null)
const modificationEnCours = ref(false)

// Récupérer les catégories présentes dans le catalogue
const categories = computed(() => {
  const result = new Map()

  books.value.forEach((book) => {
    if (book.category) {
      result.set(book.category.id, book.category.name)
    }
  })

  return Array.from(result, ([id, name]) => ({ id, name }))
})

// Filtrer les livres
const filteredBooks = computed(() => {
  if (selectedCategory.value === null) {
    return books.value
  }

  return books.value.filter((book) => book.categoryId === selectedCategory.value)
})

onMounted(async () => {
  try {
    const response = await getBooks()
    books.value = response.data

    if (sessionStorage.getItem('token')) {
      const responseFavorites = await getFavorites()

      favoriteIds.value = responseFavorites.data.map((favorite) => favorite.bookId)
    }
  } catch {
    alert('Impossible de charger les données')
  }
})

// Ajouter ou retirer un favori
async function handlfavorite(id) {
  if (!sessionStorage.getItem('token')) {
    router.push({ name: 'login' })
    return
  }

  if (modificationEnCours.value) return
  modificationEnCours.value = true

  try {
    if (favoriteIds.value.includes(id)) {
      await removeFavorite(id)

      favoriteIds.value = favoriteIds.value.filter((favoriteId) => favoriteId !== id)
    } else {
      await addFavorite(id)
      favoriteIds.value.push(id)
    }
  } catch (error) {
    if (error.response?.status === 401) {
      sessionStorage.removeItem('token')
      sessionStorage.removeItem('user')
      router.push({ name: 'login' })
    } else {
      alert('Erreur lors de la modification des favoris')
    }
  } finally {
    modificationEnCours.value = false
  }
}
</script>

<template>
  <div class="page catalogue">
    <AppHeader />

    <section class="contenu" aria-labelledby="catalogue-titre">
      <h1 id="catalogue-titre">Catalogue des ouvrages</h1>

      <RouterLink class="lien" :to="{ name: 'home' }"> Retour à l'accueil </RouterLink>

      <div class="actions" aria-label="Catégories">
        <button
          class="bouton"
          type="button"
          :class="{ secondaire: selectedCategory !== null }"
          @click="selectedCategory = null"
        >
          Tous
        </button>

        <button
          v-for="category in categories"
          :key="category.id"
          class="bouton"
          type="button"
          :class="{ secondaire: selectedCategory !== category.id }"
          @click="selectedCategory = category.id"
        >
          {{ category.name }}
        </button>
      </div>

      <p v-if="filteredBooks.length === 0">Aucun ouvrage trouvé.</p>

      <ul class="liste-livres">
        <li class="ligne-api" v-for="book in filteredBooks" :key="book.id">
          <img
            :src="book.coverImage || '/images/couverture-indisponible.jpg'"
            :alt="'Couverture de ' + book.title"
            class="image-livre"
            loading="lazy"
            @error.once="$event.target.src = '/images/couverture-indisponible.jpg'"
          />

          <div>
            <h2 class="titre-livre">
              <RouterLink :to="{ name: 'book-detail', params: { id: book.id } }">
                {{ book.title }}
              </RouterLink>
            </h2>

            <p>{{ book.author?.firstName }} {{ book.author?.lastName }}</p>

            <p v-if="book.user">
              Publié par :
              <RouterLink :to="{ name: 'user-profile', params: { id: book.user.id } }">
                {{ book.user.pseudo }}
              </RouterLink>
            </p>

            <p class="categorie">{{ book.category?.name }}</p>
          </div>

          <RouterLink
            class="bouton secondaire"
            :to="{ name: 'book-detail', params: { id: book.id } }"
          >
            Voir les détails du livre
          </RouterLink>

          <FavoriteButton
            :isFavorite="favoriteIds.includes(book.id)"
            @toggleFavorite="handlfavorite(book.id)"
          />
        </li>
      </ul>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] · Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
