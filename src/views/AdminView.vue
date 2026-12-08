<!-- Page visuelle autonome : aucun script, import, routeur ni CSS externe. -->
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
      <h1>Gestion des ouvrages</h1>
      <p>Administrateur · Tu peux modifier ou supprimer tous les ouvrages.</p>
      <button type="button" class="bouton">Ajouter un ouvrage</button>

      <ul class="liste-livres">
        <li class="ligne-admin">
          <img src="/images/le-petit-prince.jpg" alt="Couverture : Le Petit Prince" class="image-livre miniature" />
          <button type="button" class="lien-visuel titre-livre">Le Petit Prince</button
          ><span>Par Jeremie</span>
          <div class="actions">
            <button type="button" class="bouton secondaire">Modifier</button
            ><button type="button" class="bouton secondaire">Supprimer</button>
          </div>
        </li>
        <li class="ligne-admin">
          <img src="/images/tintin-au-tibet.jpg" alt="Couverture : Tintin au Tibet" class="image-livre miniature" />
          <button type="button" class="lien-visuel titre-livre">Tintin au Tibet</button
          ><span>Par Alex</span>
          <div class="actions">
            <button type="button" class="bouton secondaire">Modifier</button
            ><button type="button" class="bouton secondaire">Supprimer</button>
          </div>
        </li>
        <li class="ligne-admin">
          <img src="/images/one-piece---tome-1.jpg" alt="Couverture : One Piece · Tome 1" class="image-livre miniature" />
          <button type="button" class="lien-visuel titre-livre">One Piece · Tome 1</button
          ><span>Par Léa</span>
          <div class="actions">
            <button type="button" class="bouton secondaire">Modifier</button
            ><button type="button" class="bouton secondaire">Supprimer</button>
          </div>
        </li>
        <li class="ligne-admin">
          <img src="/images/letranger.jpg" alt="Couverture : L’Étranger" class="image-livre miniature" />
          <button type="button" class="lien-visuel titre-livre">L’Étranger</button
          ><span>Par Sam</span>
          <div class="actions">
            <button type="button" class="bouton secondaire">Modifier</button
            ><button type="button" class="bouton secondaire">Supprimer</button>
          </div>
        </li>
        <li class="ligne-admin">
          <img src="/images/le-tour-du-monde-en-quatre-vingts-jours.jpg" alt="Couverture : Le Tour du monde" class="image-livre miniature" />
          <button type="button" class="lien-visuel titre-livre">Le Tour du monde</button
          ><span>Par Nina</span>
          <div class="actions">
            <button type="button" class="bouton secondaire">Modifier</button
            ><button type="button" class="bouton secondaire">Supprimer</button>
          </div>
        </li>
      </ul>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>

      <p>Créé par : [prénoms du groupe] &nbsp; · &nbsp; Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
