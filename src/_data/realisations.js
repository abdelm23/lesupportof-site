// Liste des modules présentés dans la page Réalisations (4 modules maximum par formation).
// Les modules sont dans public/modules/<slug>/, importés tels quels par scripts/importer-modules.ps1.
// `url` = page de lancement du module. Laisser `url` vide masque le bouton « Lancer ».
export default [
  { secteur: 'Diagnostic immobilier', formation: 'DPE avec mention',
    modules: [
      { titre: 'Module 1 · Les fondamentaux du DPE avec mention', taille: '76 Mo', url: '/modules/dpe-mention-m01/res/index.html' },
      { titre: 'Module 2 · Les textes réglementaires du DPE avec mention', taille: '17 Mo', url: '/modules/dpe-mention-m02/res/index.html' },
    ] },
  { secteur: 'Diagnostic immobilier', formation: 'DPE sans mention',
    modules: [
      { titre: 'Module 1 · Introduction au DPE', taille: '108 Mo', url: '/modules/dpe-intro-m01/res/index.html' },
    ] },
  { secteur: 'Diagnostic immobilier', formation: 'Loi Carrez : le mesurage',
    modules: [
      { titre: "Leçon M01-L04 · Les surfaces de l'immobilier", taille: '15 Mo', url: '/modules/carrez-m01-l04/HTML5/practice.html' },
      { titre: 'Leçon M05-L03 · Le croquis coté', taille: '12 Mo', url: '/modules/carrez-m05-l03/HTML5/practice.html' },
      { titre: 'Leçon M05-L04 · Calculer les surfaces', taille: '14 Mo', url: '/modules/carrez-m05-l04/HTML5/practice.html' },
      { titre: 'Leçon M05-L05 · Mesurer un appartement complet', taille: '14 Mo', url: '/modules/carrez-m05-l05/HTML5/practice.html' },
    ] },
  { secteur: 'IA au travail', formation: "Améliorer l'efficacité de sa TPE avec l'IA (RS7311)",
    modules: [
      { titre: "Compétence 1 · Leçon 1.1 · Comprendre l'IA", taille: '14 Mo', url: '/modules/rs7311-c1-l1-1/res/index.html' },
      { titre: "Compétence 1 · Leçon 1.2 · Les outils de l'IA", taille: '14 Mo', url: '/modules/rs7311-c1-l1-2/res/index.html' },
      { titre: "Compétence 4 · Leçon 4.1 · Choisir l'outil selon les données", taille: '13 Mo', url: '/modules/rs7311-c4-l4-1/res/index.html' },
      { titre: "Compétence 5 · Leçon 5.1 · Comprendre l'automatisation", taille: '14 Mo', url: '/modules/rs7311-c5-l5-1/res/index.html' },
    ] },
  { secteur: 'Formation professionnelle', formation: 'Qualiopi',
    modules: [
      { titre: 'Module 3 · RNQ et Qualiopi', taille: '39 Mo', url: '/modules/qualiopi-m03/res/index.html' },
      { titre: 'Module 4 · Obtenir Qualiopi', taille: '31 Mo', url: '/modules/qualiopi-m04/res/index.html' },
    ] },
  { secteur: 'Marketing digital', formation: 'Développer son activité avec le webmarketing',
    modules: [
      { titre: 'Module 2 · Concevoir la stratégie webmarketing', taille: '25 Mo', url: '/modules/webmarketing-m02/index.html' },
      { titre: "Module 3 · Définir les objectifs webmarketing de l'entreprise", taille: '17 Mo', url: '/modules/webmarketing-m03/index.html' },
    ] },
  { secteur: 'Hôtellerie et services', formation: 'Accueil et service clientèle VIP',
    modules: [
      { titre: 'Module 3 · Les gestes qui font la différence', taille: '8 Mo', url: '/modules/vip-m03/index.html' },
    ] },
  { secteur: 'Culture et loisirs', formation: 'Accueillir tous les publics au cinéma (parcours adaptatif)',
    modules: [
      { titre: 'Le parcours du spectateur', taille: '5 Mo', url: '/modules/cinema-parcours/index.html' },
    ] },
];
