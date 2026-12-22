<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { findUser } from '@/services/Authservice.js'

const router = useRouter()

const motDePasse = ref('')
const pseudo = ref('')
const erreur = ref('')

async function handleLoginSubmit() {
  erreur.value = ''

  try {
    const response = await findUser(pseudo.value, motDePasse.value)

    sessionStorage.setItem('user', JSON.stringify(response.data.user))

    alert('Vous êtes connecté')

    router.push({ name: 'books' })
  } catch (error) {
    erreur.value =
      error.response?.status === 400 || error.response?.status === 401
        ? 'Pseudo ou mot de passe incorrect'
        : 'Impossible de se connecter'
  }
}
</script>

<template>
  <div class="page">
    <header class="entete">
      <button type="button" class="lien-visuel logo">Passion lecture</button>

      <nav aria-label="Navigation principale">
        <button type="button" class="lien-visuel">Accueil</button>

        <RouterLink :to="{ name: 'books' }" class="lien-visuel"> Catalogue </RouterLink>

        <button type="button" class="bouton">Se connecter</button>
      </nav>
    </header>

    <section class="contenu">
      <h1>Se connecter</h1>
      <p>Accède aux livres, aux profils et aux commentaires.</p>

      <form @submit.prevent="handleLoginSubmit" class="formulaire connexion">
        <div class="champ">
          <label for="pseudo">Pseudo</label>
          <input
            id="pseudo"
            name="pseudo"
            autocomplete="username"
            placeholder="Saisir…"
            v-model="pseudo"
            required
          />
        </div>

        <div class="champ">
          <label for="mot-de-passe">Mot de passe</label>
          <input
            id="mot-de-passe"
            type="password"
            autocomplete="current-password"
            placeholder="Saisir…"
            v-model="motDePasse"
            required
          />
        </div>

        <p v-if="erreur" style="color: red">{{ erreur }}</p>

        <button type="submit" class="bouton">Se connecter</button>
      </form>
      <RouterLink :to="{ name: 'register' }" class="lien">
        Pas encore de compte ? S'inscrire
      </RouterLink>

      <RouterLink :to="{ name: 'books' }" class="lien-visuel lien">
        Retour au catalogue
      </RouterLink>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] &nbsp; · &nbsp; Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
