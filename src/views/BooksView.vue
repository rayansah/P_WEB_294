<script setup>
import { getBooks } from '@/services/BookService'
import { onMounted, ref } from 'vue'
import FavoriteButton from '@/component/FavoriteButton.vue'

const books = ref([])
const favoriteIds = ref([])

onMounted(async () => {
  const response = await getBooks()
  books.value = response.data
})

function handlfavorite(id) {
  if (favoriteIds.value.includes(id)) {
    favoriteIds.value = favoriteIds.value.filter((favoriteId) => favoriteId !== id)
  } else {
    favoriteIds.value.push(id)
  }
}
</script>

<template>
  <div class="page catalogue">
    <header class="entete">
      <RouterLink class="logo" :to="{ name: 'home' }">Passion lecture</RouterLink>
      <nav aria-label="Navigation principale">
        <RouterLink :to="{ name: 'home' }">Accueil</RouterLink>
        <RouterLink :to="{ name: 'books' }">Catalogue</RouterLink>
        <RouterLink :to="{ name: 'add-book' }">Ajouter un livre</RouterLink>
        <RouterLink :to="{ name: 'my-books' }">Mes livres</RouterLink>
      </nav>
    </header>
    <section class="contenu" aria-labelledby="catalogue-titre">
      <h1 id="catalogue-titre">Catalogue des ouvrages</h1>
      <RouterLink class="lien" :to="{ name: 'home' }">Homepage</RouterLink>
      <!-- Filtres visuels uniquement : aucune fonction n’a été ajoutée. -->
      <div class="actions" aria-label="Catégories">
        <button class="bouton" type="button">Tous</button>
        <button class="bouton secondaire" type="button">Roman</button>
        <button class="bouton secondaire" type="button">Bande dessinée</button>
        <button class="bouton secondaire" type="button">Manga</button>
        <button class="bouton secondaire" type="button">Livre</button>
      </div>
      <!-- Ta boucle et ton lien dynamique sont conservés. -->
      <ul class="liste-livres">
        <li class="ligne-api" v-for="book in books" :key="book.id">
          <img :src="book.coverImage || '/images/couverture-indisponible.jpg'" loading="lazy" @error.once="$event.target.src = '/images/couverture-indisponible.jpg'" :alt="'Couverture de ' + book.title" class="image-livre" />
          <h2 class="titre-livre">{{ book.title }}</h2>
          <RouterLink
            class="bouton secondaire"
            :to="{ name: 'book-detail', params: { id: book.id } }"
            >Voir les détails du livre</RouterLink
          >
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
