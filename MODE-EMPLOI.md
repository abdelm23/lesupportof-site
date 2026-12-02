# Site lesupportof.fr : mode d'emploi

Le site est construit avec **Eleventy** (générateur de site statique en JavaScript, sans programme natif : compatible avec la protection Windows du PC).

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| L'email, le lien de rendez-vous, LinkedIn, Malt, la durée de l'échange | `src/_data/site.js` |
| La liste des modules de la page Réalisations | `src/_data/realisations.js` |
| Les textes de l'accueil | `src/index.njk` |
| Conception digital (les 4 formats et le tableau comparatif) | `src/conception.njk` (textes dans l'en-tête du fichier) |
| Conseil | `src/conseil.njk` |
| La page À propos (et la photo) | `src/a-propos.njk` |
| Les mentions légales | `src/mentions-legales.njk` |
| Les couleurs, les polices, la mise en page | `public/assets/css/site.css` |
| Les images | `public/images/` |

## Écrire un article de blog

1. Copier `src/blog/modele-article.md` dans le même dossier, avec un nouveau nom (ex. `structure-elearning.md`).
2. Changer `titre`, `description`, `date`.
3. Écrire le texte sous les trois tirets (`##` pour un intertitre).
4. Mettre `brouillon: false`.

## Voir le site sur le PC

Dans un terminal ouvert dans ce dossier :

```
npm run dev
```

Puis ouvrir http://localhost:8080 dans le navigateur. Le site se reconstruit à chaque enregistrement de fichier : appuyer sur F5 pour voir le changement.

## Ajouter un module e-learning dans Réalisations

1. Déposer le zip (SCORM ou HTML) dans `Documents\Portfolio\réalisations`.
2. Ajouter une ligne dans `scripts/importer-modules.ps1` (une adresse courte sans accent = le nom du zip).
3. Lancer `powershell -ExecutionPolicy Bypass -File scripts\importer-modules.ps1` : le module est décompressé tel quel dans `public/modules/` et le script affiche son adresse de lancement.
4. Ajouter le module dans `src/_data/realisations.js` avec cette adresse (4 modules maximum par formation).
5. Aucun fichier ne doit dépasser 25 Mo (limite de Cloudflare Pages) : le script prévient si c'est le cas.

## Construire le site pour la mise en ligne

```
npm run build
```

Le site prêt à publier est dans le dossier `dist/`.
