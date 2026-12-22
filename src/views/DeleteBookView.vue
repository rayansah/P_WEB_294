<script setup>
import { getBook, deletBook } from '@/services/BookService'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const book = ref({})
const erreur = ref('')
const pret = ref(false)
const suppressionEnCours = ref(false)

// Récupérer le livre
onMounted(async () => {
  try {
    const response = await getBook(route.params.id)
    book.value = response.data

    const user = JSON.parse(sessionStorage.getItem('user') || 'null')

    // Vérifier les permissions
    if (!user || (user.id !== book.value.userId && user.role !== 'admin')) {
      erreur.value = "Vous n'avez pas le droit de supprimer ce livre"
      return
    }

    pret.value = true
  } catch {
    erreur.value = 'Impossible de récupérer le livre'
  }
})

// Supprimer le livre
async function handleDelete() {
  if (suppressionEnCours.value) return

  suppressionEnCours.value = true
  erreur.value = ''

  try {
    await deletBook(route.params.id)

    alert('Votre livre a bien été supprimé')

    router.push({ name: 'books' })
  } catch (error) {
    erreur.value =
      error.response?.status === 403
        ? "Vous n'avez pas le droit de supprimer ce livre"
        : 'Erreur lors de la suppression'
  } finally {
    suppressionEnCours.value = false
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
        <RouterLink :to="{ name: 'add-book' }"> Ajouter un livre </RouterLink>
        <RouterLink :to="{ name: 'my-books' }">Mes livres</RouterLink>
      </nav>
    </header>

    <section class="contenu">
      <h1>Supprimer mon ouvrage</h1>

      <p v-if="erreur" style="color: red">{{ erreur }}</p>

      <section v-if="pret" class="confirmation" aria-labelledby="confirmation-titre">
        <h2 id="confirmation-titre">Supprimer {{ book.title }}</h2>

        <p>Cet ouvrage sera retiré du catalogue. Cette action est définitive.</p>

        <div class="actions">
          <RouterLink
            :to="{
              name: 'book-detail',
              params: { id: route.params.id },
            }"
            class="bouton secondaire"
          >
            Annuler
          </RouterLink>

          <button
            class="bouton danger"
            type="button"
            :disabled="suppressionEnCours"
            @click="handleDelete"
          >
            Confirmer la suppression
          </button>
        </div>
      </section>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] · Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
