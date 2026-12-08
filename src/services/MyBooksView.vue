<script setup>
import { getBooks } from '@/services/BookService'
import { onMounted, ref } from 'vue'

const currentPseudo = 'Jeremy' // le même que dans AddBookView
const myBooks = ref([])

onMounted(async () => {
  const response = await getBooks()
  myBooks.value = response.data.filter((book) => book.postedBy === currentPseudo)
})
</script>

<template>
  <div class="page mes-livres">
    <header class="entete">
      <RouterLink class="logo" :to="{ name: 'home' }">Passion lecture</RouterLink>
      <nav aria-label="Navigation principale">
        <RouterLink :to="{ name: 'home' }">Accueil</RouterLink>
        <RouterLink :to="{ name: 'books' }">Catalogue</RouterLink>
        <RouterLink :to="{ name: 'add-book' }">Ajouter un livre</RouterLink>
        <RouterLink :to="{ name: 'my-books' }">Mes livres</RouterLink>
      </nav>
    </header>
    <section class="contenu">
      <h1>Mes livres</h1>
      <p v-if="myBooks.length === 0" class="texte-manquant">Tu n'as pas encore ajouté de livre.</p>
      <ul class="liste-livres">
        <li class="ligne-api" v-for="book in myBooks" :key="book.id">
          <img :src="book.coverImage || '/images/couverture-indisponible.jpg'" :alt="'Couverture de ' + book.title" class="image-livre" loading="lazy" @error.once="$event.target.src = '/images/couverture-indisponible.jpg'" />
          <h2 class="titre-livre">{{ book.title }}</h2>
          <RouterLink
            class="bouton secondaire"
            :to="{ name: 'book-detail', params: { id: book.id } }"
            >Voir les détails du livre</RouterLink
          >
        </li>
      </ul>
    </section>
    <footer>
      <strong>Passion lecture · Projet de classe</strong>
      <p>Créé par : [prénoms du groupe] · Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
