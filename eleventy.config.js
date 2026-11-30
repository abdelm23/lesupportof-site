// Configuration Eleventy du site lesupportof.fr.
// Sources dans src/, fichiers statiques (images, CSS, JS) dans public/, site construit dans dist/.
const icones = {
  doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
  shield: '<path d="M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  lms: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9h6M7 12h4"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chain: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  tick: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  full: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
  ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
};
const etoile = '<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z"/>';

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ public: '/' });
  // Serveur local : pas d'injection de script de rechargement, qui casse certains modules e-learning (F5 pour actualiser).
  eleventyConfig.setServerOptions({ liveReload: false, domDiff: false });

  // {% icon "doc" %} : icône au trait
  eleventyConfig.addShortcode('icon', (nom, taille) => {
    const sw = nom === 'tick' ? 2.6 : nom === 'arrow' || nom === 'back' ? 2.2 : 1.8;
    const t = taille ? ` width="${taille}" height="${taille}"` : '';
    return `<svg viewBox="0 0 24 24"${t} fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icones[nom] || ''}</svg>`;
  });
  // {% stars %} : cinq étoiles
  eleventyConfig.addShortcode('stars', () =>
    `<span class="stars" role="img" aria-label="5 étoiles sur 5">${'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' .concat(etoile, '</svg>').repeat(5)}</span>`);

  eleventyConfig.addFilter('dateFr', (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }));
  eleventyConfig.addFilter('lecture', (html) => {
    const mots = String(html || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(mots / 220));
  });
  eleventyConfig.addFilter('absUrl', (chemin, base) => new URL(chemin, base).toString());
  // Lien du menu actif : l'accueil seulement sur "/", les autres sur leur rubrique et ses sous-pages
  eleventyConfig.addFilter('actif', (href, url) => {
    if (typeof url !== 'string') return false;
    return href === '/' ? url === '/' : url.startsWith(href);
  });
  eleventyConfig.addFilter('secteurs', (formations) => [...new Set(formations.map((f) => f.secteur))]);
  eleventyConfig.addFilter('json', (v) => JSON.stringify(v).replace(/</g, '\\u003c'));

  // Articles publiés, du plus récent au plus ancien
  eleventyConfig.addCollection('articles', (api) =>
    api.getFilteredByGlob('src/blog/*.md').filter((a) => !a.data.brouillon).sort((a, b) => b.date - a.date));

  return {
    dir: { input: 'src', output: 'dist', includes: '_includes', data: '_data' },
    templateFormats: ['njk', 'md'],
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  };
}
