// Réglages communs à tous les articles du dossier src/blog/.
// Un article avec `brouillon: true` n'est ni publié, ni listé.
export default {
  layout: 'article.njk',
  eleventyComputed: {
    permalink: (data) => (data.brouillon ? false : `/blog/${data.page.fileSlug}/`),
    eleventyExcludeFromCollections: (data) => !!data.brouillon,
  },
};
