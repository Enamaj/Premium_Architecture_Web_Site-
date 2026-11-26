# ATELIER NOIR — Site d'agence d'architecture

Site complet de **5 pages**, palette **noir & gris**, photos de chantier, animations au scroll, et contenu **entièrement modifiable sans toucher au code**.

## Ouvrir le site

Double-clique sur `index.html` (ou ouvre-le dans ton navigateur). Aucun serveur n'est nécessaire.

## Les 5 pages

| Fichier | Page |
|---|---|
| `index.html` | Accueil |
| `projets.html` | Projets (avec filtres + fenêtre de détail) |
| `cabinet.html` | Le cabinet / l'équipe |
| `services.html` | Expertises (avec accordéon + démarche) |
| `contact.html` | Contact (coordonnées, formulaire, carte) |

## Modifier les informations

**Ouvre `js/contenu.js`**, change le texte entre guillemets, enregistre, recharge la page. C'est tout.

Exemples :
- Le nom de l'agence → `agence.nom`
- Le téléphone → `agence.telephone`
- Les projets → copie/colle un bloc dans `projets`
- Une photo → remplace l'URL dans `images`

> Le formulaire de contact ouvre la messagerie de l'utilisateur avec un message pré-rempli. Pour recevoir les demandes directement sur un serveur, il faudra brancher un service comme Formspree, Netlify Forms ou un petit script PHP.

## Photos

Les photos sont chargées depuis Unsplash (libres de droits). Si tu n'as **pas Internet**, des illustrations vectorielles locales (`images/fallback-*.svg`) prennent automatiquement le relais : le site ne sera jamais vide.

## Mettre le site en ligne

Deux options gratuites :
1. **GitHub Pages** — crée un dépôt, dépose les fichiers, active « Pages » dans les paramètres.
2. **Netlify Drop** — glisse le dossier `architecture` sur `app.netlify.com/drop`. Le site est en ligne en 30 secondes.

## Animations incluses

- Révélations progressives au scroll
- Titre découpé qui se dévoile
- Parallaxe sur la photo d'accueil
- Barre de progression de lecture
- Compteurs animés (statistiques)
- Bandeau défilant
- Effets de zoom au survol des projets
- Filtres de projets et fenêtre de détail
- Accordéon des expertises
- Menu mobile, navigation active

## Usage commercial

Ce site peut servir de **démonstration à montrer à un client** (agence, architecte, promoteur). Remplace les informations fictives par les siennes et tu as une prestation à vendre.
