<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { logout } from '@/services/Authservice.js'

const router = useRouter()

const user = ref(
  sessionStorage.getItem('token') ? JSON.parse(sessionStorage.getItem('user') || 'null') : null,
)

async function handleLogout() {
  try {
    await logout()
  } catch (error) {
    if (error.response?.status !== 401) {
      alert('Erreur lors de la déconnexion')
      return
    }
  }

  sessionStorage.removeItem('token')
  sessionStorage.removeItem('user')
  user.value = null

  router.push({ name: 'home' })
}
</script>

<template>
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

      <template v-else>
        <RouterLink :to="{ name: 'login' }"> Se connecter </RouterLink>

        <RouterLink :to="{ name: 'register' }"> S'inscrire </RouterLink>
      </template>
    </nav>
  </header>
</template>
