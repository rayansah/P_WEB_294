<!-- Page visuelle autonome : aucun script, import, routeur ni CSS externe. -->
<script setup>
import { addBook, getBooks } from '@/services/BookService'
import { ref } from 'vue'
import { findAuthor, addAuthor } from '@/services/Authorservice'
const book = ref({})

async function handleSubmit() {
  const firstName = book.value.authorFirstName.trim()
  const lastName = book.value.authorLastName.trim()

  const response = await findAuthor(firstName, lastName)

  if (response.data.length === 0) {
    await addAuthor({ firstName, lastName })
  }

  await addBook({
    ...book.value,
    authorFirstName: firstName,
    authorLastName: lastName,
    postedBy: 'Jeremy',
  })

  alert('Votre livre a bien été enregistré')
}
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

    <section class="contenu">
      <h1>Ajouter un ouvrage</h1>
      <p>Renseigne les informations du livre. Tous les champs sont requis.</p>
      <form @submit.prevent="handleSubmit" class="formulaire">
        <div class="grille-formulaire">
          <div class="champ">
            <label for="titre">Titre</label>
            <input
              id="titre"
              name="titre"
              type="text"
              value=""
              placeholder="Saisir…"
              v-model="book.title"
              required
            />
          </div>
          <div class="champ">
            <label for="categorie">Catégorie</label
            ><select id="categorie" name="categorie" v-model="book.category" required>
              <option value="">Choisir une catégorie</option>
              <option>Roman</option>
              <option>Bande dessinée</option>
              <option>Manga</option>
              <option>Livre</option>
            </select>
          </div>
          <div class="champ">
            <label for="prenom">Prénom de l’auteur</label>
            <input
              id="prenom"
              name="prenom"
              type="text"
              value=""
              placeholder="Saisir…"
              v-model="book.authorFirstName"
              required
            />
          </div>
          <div class="champ">
            <label for="nom">Nom de l’auteur</label>
            <input
              id="nom"
              name="nom"
              type="text"
              value=""
              placeholder="Saisir…"
              required
              v-model="book.authorLastName"
            />
          </div>
          <div class="champ">
            <label for="editeur">Éditeur</label>
            <input
              id="editeur"
              name="editeur"
              type="text"
              value=""
              placeholder="Saisir…"
              v-model="book.publisher"
              required
            />
          </div>
          <div class="champ">
            <label for="annee">Année d’édition</label>
            <input
              id="annee"
              name="annee"
              type="number"
              value=""
              placeholder="Saisir…"
              v-model="book.publicationYear"
              required
            />
          </div>
          <div class="champ">
            <label for="pages">Nombre de pages</label>
            <input
              id="pages"
              name="pages"
              type="number"
              value=""
              placeholder="Saisir…"
              min="1"
              v-model="book.numberOfPages"
              required
            />
          </div>
          <div class="champ">
            <label for="couverture">Image de couverture (chemin)</label>
            <input
              id="couverture"
              name="couverture"
              type="text"
              value=""
              placeholder="Saisir…"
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
            value=""
            placeholder="/extraits/mon-livre.pdf"
            v-model="book.excerpt"
            required
          />
        </div>
        <div class="champ">
          <label for="resume">Résumé</label
          ><textarea
            id="resume"
            name="resume"
            rows="3"
            placeholder="Saisir…"
            v-model="book.summary"
            required
          ></textarea>
        </div>
        <div class="actions">
          <button class="bouton" type="submit" title="Maquette statique : action à programmer">
            Ajouter le livre</button
          ><button type="button" class="bouton secondaire">Annuler</button>
        </div>
      </form>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] &nbsp; · &nbsp; Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
