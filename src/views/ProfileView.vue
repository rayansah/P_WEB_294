<script setup>
import { getUserProfile } from '@/services/BookService'
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/component/AppHeader.vue'

const route = useRoute()
const user = ref(null)
const erreur = ref('')

onMounted(async () => {
  try {
    const response = await getUserProfile(route.params.id)
    user.value = response.data
  } catch {
    erreur.value = 'Impossible de récupérer le profil'
  }
})
</script>

<template>
  <div class="page">
    <AppHeader />

    <section class="contenu">
      <p v-if="erreur">{{ erreur }}</p>

      <template v-if="user">
        <h1>Profil de {{ user.pseudo }}</h1>

        <p>
          Membre depuis le
          {{ new Date(user.createdAt).toLocaleDateString('fr-CH') }}
        </p>

        <div class="statistiques">
          <strong>{{ user.booksCount }} ouvrage(s) proposé(s)</strong>
          <strong>{{ user.ratingsCount }} appréciation(s)</strong>
          <strong>{{ user.commentsCount }} commentaire(s)</strong>
        </div>

        <h2>Ouvrages proposés</h2>

        <p v-if="user.books.length === 0">Aucun ouvrage proposé pour le moment.</p>

        <div v-for="book in user.books" :key="book.id" class="ligne-profil">
          <img
            :src="book.coverImage || '/images/couverture-indisponible.jpg'"
            :alt="'Couverture de ' + book.title"
            class="image-livre miniature"
            @error.once="$event.target.src = '/images/couverture-indisponible.jpg'"
          />

          <strong>{{ book.title }}</strong>

          <span> {{ book.author?.firstName }} {{ book.author?.lastName }} </span>

          <RouterLink class="bouton" :to="{ name: 'book-detail', params: { id: book.id } }">
            Voir le livre
          </RouterLink>
        </div>
      </template>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>
      <p>Créé par : [prénoms du groupe] · Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
