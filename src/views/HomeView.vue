<script setup>
import { getBooks } from '@/services/BookService'
import { logout } from '@/services/Authservice.js'
import { onMounted, ref } from 'vue'

const books = ref([])
const user = ref(
  sessionStorage.getItem('token') ? JSON.parse(sessionStorage.getItem('user') || 'null') : null,
)

onMounted(async () => {
  const response = await getBooks()
  books.value = response.data.sort((a, b) => b.id - a.id).slice(0, 5)
})

// Déconnexion
async function handleLogout() {
  try {
    await logout()
    sessionStorage.removeItem('user')
    user.value = null

    alert('Vous êtes déconnecté')
  } catch (error) {
    if (error.response?.status === 401) {
      sessionStorage.removeItem('token')
      sessionStorage.removeItem('user')
      user.value = null
    } else {
      alert('Erreur lors de la déconnexion')
    }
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

        <template v-if="user">
          <RouterLink :to="{ name: 'add-book' }"> Ajouter un livre </RouterLink>

          <RouterLink :to="{ name: 'my-books' }"> Mes livres </RouterLink>

          <span>{{ user.pseudo }}</span>

          <button class="bouton" @click="handleLogout">Se déconnecter</button>
        </template>

        <RouterLink v-else :to="{ name: 'login' }"> Se connecter </RouterLink>
      </nav>
    </header>

    <section class="contenu" aria-labelledby="accueil-titre">
      <div class="accueil-banniere">
        <h1 id="accueil-titre" class="titre-accueil">Partage ta passion pour la lecture</h1>

        <p class="introduction">
          Découvre des livres, propose tes lectures et échange avec les autres membres.
        </p>

        <RouterLink class="bouton" :to="{ name: 'books' }"> Les livres </RouterLink>
      </div>

      <h2>Les 5 derniers ouvrages ajoutés</h2>

      <div class="grille-livres">
        <article v-for="book in books" class="carte-livre" :key="book.id">
          <RouterLink :to="{ name: 'book-detail', params: { id: book.id } }">
            <div class="couverture">
              <img
                :src="book.coverImage || '/images/couverture-indisponible.jpg'"
                :alt="'Couverture de ' + book.title"
                @error.once="$event.target.src = '/images/couverture-indisponible.jpg'"
              />
            </div>

            <h3>{{ book.title }}</h3>

            <p>{{ book.author?.firstName }} {{ book.author?.lastName }}</p>

            <p class="categorie">{{ book.category?.name }}</p>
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
