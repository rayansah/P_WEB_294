<script setup>
import { getBooks } from '@/services/BookService'
import { onMounted, ref } from 'vue'

const books = ref([])

onMounted(async () => {
  const response = await getBooks()
  books.value = response.data.sort((a, b) => b.id - a.id).slice(0, 5)
})
</script>

<template>
  <div class="page">
    <header class="entete">
      <RouterLink class="logo" :to="{ name: 'home' }">Passion lecture</RouterLink>
      <nav aria-label="Navigation principale">
        <RouterLink :to="{ name: 'home' }">Accueil</RouterLink>
        <RouterLink :to="{ name: 'books' }">Catalogue</RouterLink>
        <RouterLink :to="{ name: 'add-book' }">Ajouter un livre</RouterLink>
        <RouterLink :to="{ name: 'my-books' }">Mes livres</RouterLink>
      </nav>
    </header>
    <section class="contenu" aria-labelledby="accueil-titre">
      <div class="accueil-banniere">
        <h1 id="accueil-titre" class="titre-accueil">Partage ta passion pour la lecture</h1>
        <p class="introduction">
          Découvre des livres, propose tes lectures et échange avec les autres membres.
        </p>
        <RouterLink class="bouton" :to="{ name: 'books' }">Les livres</RouterLink>
      </div>
      <h2>Les 5 derniers ouvrages ajoutés</h2>
      <!-- Emplacement visuel seulement : le script de cette vue reste vide.
           Les cinq derniers livres seront reliés à l’API dans ton développement. -->
      <div class="grille-livres">
        <article v-for="book in books" class="carte-livre" :key="book.id">
          <RouterLink :to="{ name: 'book-detail', params: { id: book.id } }">
            <div class="couverture">
              <img :src="book.coverImage || '/images/couverture-indisponible.jpg'" :alt="'Couverture de ' + book.title" @error.once="$event.target.src = '/images/couverture-indisponible.jpg'" />
            </div>
            <h3>{{ book.title }}</h3>
            <p>{{ book.authorFirstName }}</p>
            <p class="categorie">{{ book.category }}</p>
          </RouterLink>
        </article>
      </div>
    </section>
    <footer>
      <strong>Passion lecture · Projet de classe</strong>
      <p>Créé par : [prénoms du groupe] · Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
