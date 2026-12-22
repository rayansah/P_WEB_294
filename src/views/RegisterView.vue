<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '@/services/Authservice.js'

const router = useRouter()

const user = ref({
  fullName: '',
  pseudo: '',
  email: '',
  password: '',
})

const confirmation = ref('')
const erreur = ref('')

async function handleSubmit() {
  erreur.value = ''

  if (user.value.password !== confirmation.value) {
    erreur.value = 'Les mots de passe ne correspondent pas'
    return
  }

  try {
    await register(user.value)

    alert('Votre compte a bien été créé')
    router.push({ name: 'login' })
  } catch (error) {
    erreur.value = error.response?.data?.errors?.[0]?.message || "Erreur lors de l'inscription"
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
        <RouterLink :to="{ name: 'login' }">Se connecter</RouterLink>
      </nav>
    </header>

    <section class="contenu">
      <h1>Créer un compte</h1>
      <p>Rejoins la communauté Passion lecture.</p>

      <form class="formulaire connexion" @submit.prevent="handleSubmit">
        <div class="champ">
          <label for="nom">Nom complet</label>
          <input id="nom" type="text" v-model="user.fullName" required />
        </div>

        <div class="champ">
          <label for="pseudo">Pseudo</label>
          <input
            id="pseudo"
            type="text"
            v-model="user.pseudo"
            minlength="3"
            maxlength="50"
            required
          />
        </div>

        <div class="champ">
          <label for="email">Adresse e-mail</label>
          <input id="email" type="email" v-model="user.email" required />
        </div>

        <div class="champ">
          <label for="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            v-model="user.password"
            autocomplete="new-password"
            minlength="8"
            required
          />
        </div>

        <div class="champ">
          <label for="confirmation"> Confirmer le mot de passe </label>
          <input
            id="confirmation"
            type="password"
            v-model="confirmation"
            autocomplete="new-password"
            required
          />
        </div>

        <p v-if="erreur" style="color: red">{{ erreur }}</p>

        <button class="bouton" type="submit">Créer mon compte</button>

        <RouterLink class="lien" :to="{ name: 'login' }">
          Déjà un compte ? Se connecter
        </RouterLink>
      </form>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] · Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
