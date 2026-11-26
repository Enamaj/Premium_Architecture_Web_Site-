/* ==========================================================================
   FICHIER À MODIFIER — ATELIER NOIR
   --------------------------------------------------------------------------
   C'est le SEUL fichier à éditer pour changer les informations du site.
   Les 5 pages (index, projets, cabinet, services, contact) lisent ce fichier.

   Pour modifier : ouvrir ce fichier, changer la valeur entre les guillemets,
   enregistrer, puis recharger la page dans le navigateur.
   Pour ajouter un projet : copier un bloc { ... } dans la liste "projets".
   Pour changer une photo : remplacer l'URL dans "images".
   ========================================================================== */

const CONTENU = {
  /* ---------- PHOTOS (vraies photographies, libres de droits) ---------- */
  images: {
    hero: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80",
    chantier: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80",
    chantier2: "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&w=1400&q=80",
    villa: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    tour: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
    moderne: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=80",
    interieur: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
    bureau: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80"
  },

  /* ---------- IDENTITÉ DE L'AGENCE ---------- */
  agence: {
    nom: "ATELIER NOIR",
    metier: "Architecture & Réalisation",
    telephone: "01 42 00 00 00",
    email: "contact@ateliernoir.fr",
    adresse: "18 rue des Architectes",
    codePostal: "75011 Paris",
    ville: "Paris",
    fondation: "2009",
    slogan: "Bâtir moins, bâtir mieux.",
    presentation: "Nous concevons des lieux qui durent. Architecture, réhabilitation et suivi de chantier : une même exigence du premier croquis à la remise des clés."
  },

  /* ---------- PAGE D'ACCUEIL ---------- */
  accueil: {
    surtitre: "ARCHITECTURE · CONSTRUCTION · RÉALISATION",
    titreLigne1: "Donner forme",
    titreLigne2: "à vos projets.",
    texteHero: "De l'esquisse à la livraison, nous dessinons des espaces justes, durables et profondément ancrés dans leur site.",
    introTitre: "Une architecture de la matière et du temps.",
    introTexte1: "ATELIER NOIR est un cabinet d'architecture basé à Paris. Nous travaillons sur des projets résidentiels, tertiaires et de réhabilitation, avec une conviction simple : un bâtiment réussi est un bâtiment qui vieillit bien.",
    introTexte2: "Chaque projet commence par une écoute, une analyse du lieu et une attention particulière portée à la lumière, aux matériaux et à l'usage. Le reste — la technique, le chantier, les détails — est notre métier.",
    citation: "« La beauté d'un bâtiment ne se décrète pas. Elle se construit, geste après geste. »",
    citationAuteur: "— Direction de l'agence"
  },

  statistiques: [
    { chiffre: 15, suffixe: " ans", label: "D'expérience" },
    { chiffre: 84, suffixe: "", label: "Projets livrés" },
    { chiffre: 12, suffixe: "", label: "Prix & distinctions" },
    { chiffre: 98, suffixe: "%", label: "Clients satisfaits" }
  ],

  /* ---------- PROJETS (ajoute ou modifie des blocs ici) ---------- */
  projets: [
    {
      titre: "Villa Cendre",
      categorie: "Résidentiel",
      lieu: "Lyon (69)",
      annee: "2024",
      surface: "280 m²",
      imageKey: "villa",
      description: "Une maison de béton brut et de verre, posée sur une pente douce. Le projet joue sur l'enchaînement de volumes fermés et de terrasses ouvertes vers la vallée."
    },
    {
      titre: "Tour Métropole",
      categorie: "Tertiaire",
      lieu: "Paris (75)",
      annee: "2023",
      surface: "6 400 m²",
      imageKey: "tour",
      description: "Réhabilitation d'une tour de bureaux des années 70. La façade est repensée comme une seconde peau, plus perméable à la lumière et plus sobre en énergie."
    },
    {
      titre: "Maison Roche",
      categorie: "Résidentiel",
      lieu: "Bordeaux (33)",
      annee: "2023",
      surface: "190 m²",
      imageKey: "moderne",
      description: "Une architectureblanche et silencieuse, organisée autour d'un patio central. La lumière naturelle traverse les espaces du matin au soir."
    },
    {
      titre: "Atelier Ferrand",
      categorie: "Réhabilitation",
      lieu: "Marseille (13)",
      annee: "2022",
      surface: "420 m²",
      imageKey: "interieur",
      description: "Un ancien atelier industriel transformé en espace de travail. La structure métallique d'origine est conservée et mise en dialogue avec des insertions contemporaines."
    },
    {
      titre: "Résidence Horizon",
      categorie: "Résidentiel",
      lieu: "Nantes (44)",
      annee: "2024",
      surface: "1 850 m²",
      imageKey: "bureau",
      description: "Vingt-quatre logements collectifs pensés comme une succession de seuils : halls ouverts, cours partagées et circulations baignées de lumière."
    },
    {
      titre: "Siège Nord",
      categorie: "Tertiaire",
      lieu: "Lille (59)",
      annee: "2021",
      surface: "3 200 m²",
      imageKey: "chantier",
      description: "Un siège social compact, construit en structure bois et bardage métallique noir. Le bâtiment se lit comme une ligne nette dans le paysage urbain."
    }
  ],

  /* ---------- EXPERTISES ---------- */
  services: [
    {
      titre: "Architecture",
      numero: "01",
      description: "Conception complète du projet, de l'esquisse au permis de construire. Une attention particulière à la qualité d'usage, à la lumière et au dialogue avec le site.",
      detail: "Études de faisabilité, esquisses, avant-projet, permis de construire, choix des matériaux et accompagnement jusqu'au chantier."
    },
    {
      titre: "Réhabilitation",
      numero: "02",
      description: "Redonner une vie nouvelle à l'existant. Nous travaillons avec ce qui est déjà là, pour conserver la mémoire des lieux tout en answering aux usages actuels.",
      detail: "Diagnostic, rénovation énergétique, redistribution des espaces, mise aux normes et suivi des travaux."
    },
    {
      titre: "Suivi de chantier",
      numero: "03",
      description: "Une présence continue sur le terrain pour garantir que le dessin initial devienne une réalité fidèle, dans le respect des délais et du budget.",
      detail: "Coordination des corps de métier, visites hebdomadaires, validation des matériaux, réception et levée des réserves."
    },
    {
      titre: " Urbanisme & conseil",
      numero: "04",
      description: "Accompagnement des porteurs de projet dans la lecture d'un site et la construction d'une réponse urbaine cohérente et durable.",
      detail: "Analyse de parcelle, règlementation, études d'implantation, concertation et dossiers de consultation."
    }
  ],

  /* ---------- ÉQUIPE ---------- */
  equipe: [
    { prenom: "Claire", nom: "Moreau", role: "Architecte associée", initiales: "CM" },
    { prenom: "Thomas", nom: "Bernard", role: "Architecte associé", initiales: "TB" },
    { prenom: "Inès", nom: "Leroy", role: "Architecte projet", initiales: "IL" },
    { prenom: "Yanis", nom: "Petit", role: "Chef de projet", initiales: "YP" }
  ],

  /* ---------- DÉMARCHE ---------- */
  etapes: [
    { numero: "01", titre: "Écoute", texte: "Nous commençons par comprendre vos usages, vos contraintes et votre/site." },
    { numero: "02", titre: "Conception", texte: "Esquisses, volumes, matériaux : le projet prend forme progressivement." },
    { numero: "03", titre: "Autorisation", texte: "Nous constituons et déposons l'ensemble des dossiers réglementaires." },
    { numero: "04", titre: "Réalisation", texte: "Le chantier est suivi jusqu'à la dernière finition et la remise des clés." }
  ],

  /* ---------- CONTACT ---------- */
  contact: {
    titre: "Parlons de votre projet.",
    texte: "Un terrain, un bâtiment à réinventer, une simple question : écrivez-nous, nous vous répondons sous 48 heures.",
    horaires: "Lundi – Vendredi · 9h00 – 18h00",
    maps: "https://www.openstreetmap.org/export/embed.html?bbox=2.3700%2C48.8550%2C2.3850%2C48.8650&layer=mapnik"
  },

  footer: {
    mention: "ATELIER NOIR — Architecture & Réalisation",
    texte: "Tous droits réservés. Site de démonstration — informations fictives.",
    lien1: "Mentions légales",
    lien2: "Politique de confidentialité"
  }
};
