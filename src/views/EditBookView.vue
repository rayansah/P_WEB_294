<script setup>
import { getBook, updateBook } from '@/services/BookService'
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const book = ref({})
//ne s'utilise que lorsque l'on à besoin de composant de base pour le chargement de la page dans ce cas besoin des livre au chargement
onMounted(async () => {
  try {
    const response = await getBook(route.params.id)
    book.value = response.data
  } finally {
  }
})
//Cette fonction répond uniqment à un événement c'est pour cela qu'elle n'a pas besoin du unmounted
async function handleSubmit() {
  await updateBook(route.params.id, book.value)
}
</script>
<template>
  <div class="page">
    <header class="entete">
      <button type="button" class="lien-visuel logo">Passion lecture</button>
      <nav aria-label="Navigation principale">
        <button type="button" class="lien-visuel">Accueil</button>
        <button type="button" class="lien-visuel">Catalogue</button>
        <button type="button" class="lien-visuel">Ajouter un livre</button>
        <button type="button" class="lien-visuel">Mon profil</button>
        <button type="button" class="bouton secondaire">Déconnexion</button>
      </nav>
    </header>

    <section class="contenu">
      <h1>Modifier mon ouvrage</h1>
      <p>Renseigne les informations du livre. Tous les champs sont requis.</p>
      <form class="formulaire" @submit.prevent="handleSubmit">
        <div class="grille-formulaire">
          <div class="champ">
            <label for="titre">Titre</label>
            <input id="titre" name="titre" type="text" v-model="book.title" required />
          </div>
          <div class="champ">
            <label for="categorie">Catégorie</label
            ><select id="categorie" name="categorie" required v-model="book.category">
              <option value="">Choisir une catégorie</option>
              <option selected>Roman</option>
              <option>Bande dessinée</option>
              <option>Manga</option>
              <option>Livre</option>
            </select>
          </div>
          <div class="champ">
            <label for="prenom">Prénom de l’auteur</label>
            <input id="prenom" name="prenom" type="text" v-model="book.authorFirstName" required />
          </div>
          <div class="champ">
            <label for="nom">Nom de l’auteur</label>
            <input id="nom" name="nom" type="text" v-model="book.authorLastName" required />
          </div>
          <div class="champ">
            <label for="editeur">Éditeur</label>
            <input id="editeur" name="editeur" type="text" v-model="book.publisher" required />
          </div>
          <div class="champ">
            <label for="annee">Année d’édition</label>
            <input id="annee" name="annee" type="number" v-model="book.publicationYear" required />
          </div>
          <div class="champ">
            <label for="pages">Nombre de pages</label>
            <input
              id="pages"
              name="pages"
              type="number"
              v-model="book.numberOfPages"
              min="1"
              required
            />
          </div>
          <div class="champ">
            <label for="couverture">Image de couverture (chemin)</label>
            <input
              id="couverture"
              name="couverture"
              type="text"
              v-model="book.coverImage"
              required
            />
          </div>
        </div>
        <div class="champ">
          <label for="extrait">Extrait PDF (chemin relatif)</label>
          <input
            id="extrait"
            name="extrait"
            type="text"
            value="/extraits/petit-prince.pdf"
            placeholder="/extraits/mon-livre.pdf"
            required
          />
        </div>
        <div class="champ">
          <label for="resume">Résumé</label
          ><textarea id="resume" name="resume" rows="3" v-model="book.summary" required></textarea>
        </div>
        <div class="actions">
          <button class="bouton" type="submit" title="Maquette statique : action à programmer">
            Enregistrer les modifications
          </button>
          <RouterLink :to="{ name: 'book-detail', params: { id: book.id } }">
            <button type="button" class="bouton secondaire">Annuler</button>
          </RouterLink>
        </div>
      </form>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] &nbsp; · &nbsp; Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
