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
      <h1>Profil de Jeremie</h1>
      <p>Membre depuis le 15 septembre 2026</p>
      <div class="statistiques"><strong>1 ouvrage proposé</strong><strong>2 appréciations</strong><strong>2 commentaires</strong></div>
      <h2>Ouvrages proposés</h2>
      <div class="ligne-profil"><img src="/images/le-petit-prince.jpg" alt="Couverture du Petit Prince" class="image-livre miniature" /><button type="button" class="lien-visuel titre-livre">Le Petit Prince</button><span>Antoine de Saint-Exupéry</span><button type="button" class="bouton">Voir le livre</button></div>
    </section>

    <footer>
      <strong>Passion lecture · Projet de classe</strong>
      
      <p>Créé par : [prénoms du groupe] &nbsp; · &nbsp; Contact : [adresse e-mail du groupe]</p>
    </footer>
  </div>
</template>
