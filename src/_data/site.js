// Coordonnées et réglages du site. C'est ici qu'on change un lien, un email ou une durée.
export default {
  nom: 'Le Support OF',
  url: 'https://lesupportof.fr',
  description:
    "Conception de formations e-learning et conseil pour les organismes de formation et les entreprises. Des modules SCORM interactifs, de votre programme jusqu'à votre LMS.",
  email: 'abdel@lesupportof.fr',
  // Lien de prise de rendez-vous (échange découverte de 30 minutes)
  rdv: 'https://tidycal.com/abdel-claritzy/echange-strategique',
  rdvDuree: '30 min',
  // Code d'intégration Tidycal : laisser vide tant qu'il n'est pas fourni (le bouton suffit).
  tidycalEmbed: '',
  linkedin: 'https://www.linkedin.com/in/abdelmoumen-chouichi/',
  malt: 'https://www.malt.fr/profile/abdelmoumenchouichi',
  siret: '841 570 898 00046',
  // Clé du service d'envoi du formulaire (Web3Forms). Vide : le formulaire propose l'email à la place.
  web3formsKey: '',
  annee: new Date().getFullYear(),
  menu: [
    { href: '/', label: 'Accueil' },
    { href: '/offres/', label: 'Offres' },
    { href: '/realisations/', label: 'Réalisations' },
    { href: '/a-propos/', label: 'À propos' },
    { href: '/blog/', label: 'Blog' },
    { href: '/contact/', label: 'Contact' },
  ],
};
