<script setup>
import { ref } from 'vue'

const motDePasse = ref('')
const pseudo = ref('')

async function handleLoginSubmit() {
  await addBook(login.value)
  alert('Vous vous êtes connecté')
}
</script>
<template>
  <div class="page">
    <header class="entete">
      <button type="button" class="lien-visuel logo">Passion lecture</button>
      <nav aria-label="Navigation principale">
        <button type="button" class="lien-visuel">Accueil</button>
        <RouterLink :to="{ name: 'books' }" class="lien-visuel">Catalogue</RouterLink>

        <button type="button" class="bouton">Se connecter</button>
      </nav>
    </header>

    <section class="contenu">
      <h1>Se connecter</h1>
      <p>Accède aux livres, aux profils et aux commentaires.</p>
      <form @submit.prevent="handleLoginSubmit" class="formulaire connexion">
        <div class="champ">
          <label for="pseudo">Pseudo</label
          ><input
            id="pseudo"
            name="pseudo"
            autocomplete="username"
            placeholder="Saisir…"
            v-model="pseudo"
            required
          />
        </div>
        <div class="champ">
          <label for="mot-de-passe">Mot de passe</label
          ><input
            id="mot-de-passe"
            type="password"
            autocomplete="current-password"
            placeholder="Saisir…"
            v-model="motDePasse"
            required
          />
        </div>

        <button type="button" class="bouton">Se connecter</button>
      </form>
      <button type="button" class="lien-visuel lien">Retour au catalogue</button>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] &nbsp; · &nbsp; Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
