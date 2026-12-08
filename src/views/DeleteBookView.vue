<script setup>
import { getBook, deletBook } from '@/services/BookService'
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const book = ref({})
//ne s'utilise que lorsque l'on à besoin de composant de base pour le chargement de la page
onMounted(async () => {
  try {
    const response = await getBook(route.params.id)
    book.value = response.data
  } finally {
  }
})

async function handleDelete() {
  await deletBook(route.params.id, book.value)
  alert('Votre livre a bien été supprimé ')
}
</script>
<template>
  <div class="page">
    <header class="entete">
      <button type="button" class="lien-visuel logo">Passion lecture</button>
      <nav aria-label="Navigation principale">
        <RouterLink :to="{ name: 'home' }">Accueil</RouterLink>
        <RouterLink :to="{ name: 'books' }">Catalogue</RouterLink>
        <RouterLink :to="{ name: 'add-book' }">Ajouter un livre</RouterLink>
        <button type="button" class="lien-visuel">Mon profil</button>
        <button type="button" class="bouton secondaire">Déconnexion</button>
      </nav>
    </header>

    <section class="contenu">
      <h1>Supprimer mon ouvrage</h1>
      <section class="confirmation" aria-labelledby="confirmation-titre">
        <h2 id="confirmation-titre">Supprimer {{ book.title }}</h2>
        <p>Cet ouvrage sera retiré du catalogue. Cette action est définitive.</p>
        <div class="actions">
          <RouterLink :to="{ name: 'book-detail' }">
            <button type="button" class="bouton secondaire">Annuler</button>
          </RouterLink>
          <button
            class="bouton danger"
            type="button"
            title="Maquette statique : action à programmer"
            @click="handleDelete"
          >
            Confirmer la suppression
          </button>
        </div>
      </section>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] &nbsp; · &nbsp; Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
