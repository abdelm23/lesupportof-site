// Page Réalisations : sommaire, filtres, lecteur de modules et progression (retenue dans le navigateur du visiteur).
(function () {
  var formations = JSON.parse(document.getElementById('data-realisations').textContent);
  var modules = [];
  formations.forEach(function (f, gi) {
    f.modules.forEach(function (m, mi) { modules.push({ id: gi + '-' + mi, gi: gi, titre: m.titre, taille: m.taille, url: m.url }); });
  });
  function $(id) { return document.getElementById(id); }
  var KEY = 'lsof-vus';
  var vus = {};
  try { vus = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { vus = {}; }
  function sauver() { try { localStorage.setItem(KEY, JSON.stringify(vus)); } catch (e) {} }
  var courant = modules[0];
  var screen = $('screen');
  var contenuEcran = screen.innerHTML;

  function majSommaire() {
    document.querySelectorAll('.mod').forEach(function (b) {
      var vu = !!vus[b.dataset.id];
      b.classList.toggle('done', vu);
      b.querySelector('.etat').textContent = vu ? 'Vu' : 'À consulter';
      if (b.dataset.id === courant.id) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    formations.forEach(function (_, gi) {
      var mods = modules.filter(function (m) { return m.gi === gi; });
      var el = document.querySelector('[data-cnt="' + gi + '"]');
      if (el) el.textContent = mods.filter(function (m) { return vus[m.id]; }).length + '/' + mods.length;
    });
    var pct = Math.round((modules.filter(function (m) { return vus[m.id]; }).length / modules.length) * 100);
    $('prog-txt').textContent = pct + ' %';
    $('prog-bar').style.width = pct + '%';
    $('mark').textContent = vus[courant.id] ? 'Vu' : 'Marquer comme vu';
  }

  function afficher(m) {
    courant = m;
    var f = formations[m.gi];
    screen.innerHTML = contenuEcran;
    $('st-sector').textContent = f.secteur;
    $('st-title').textContent = m.titre;
    $('sc-formation').textContent = f.formation;
    $('sc-title').textContent = m.titre;
    $('sc-size').textContent = 'Module autonome de ' + m.taille + ', comptez quelques secondes de chargement.';
    var dispo = !!m.url;
    $('btn-launch').disabled = !dispo;
    if (!dispo) $('sc-desc').textContent = 'Ce module sera bientôt disponible en ligne.';
    $('btn-full').disabled = true;
    $('btn-tab').disabled = !dispo;
    $('btn-launch').addEventListener('click', lancer);
    majSommaire();
  }

  function lancer() {
    if (!courant.url) return;
    var fr = document.createElement('iframe');
    fr.src = courant.url;
    fr.title = courant.titre;
    fr.allow = 'fullscreen; autoplay';
    fr.setAttribute('allowfullscreen', '');
    screen.innerHTML = '';
    screen.appendChild(fr);
    $('btn-full').disabled = false;
    vus[courant.id] = true;
    sauver();
    majSommaire();
  }

  document.querySelectorAll('.mod').forEach(function (b) {
    b.addEventListener('click', function () {
      afficher(modules.find(function (m) { return m.id === b.dataset.id; }));
      if (window.innerWidth < 900) document.querySelector('.stage').scrollIntoView({ block: 'start' });
    });
  });
  document.querySelectorAll('.filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = b.dataset.f;
      document.querySelectorAll('.filters button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      document.querySelectorAll('.group').forEach(function (g) { g.hidden = s !== 'Tous' && g.dataset.secteur !== s; });
    });
  });
  $('mark').addEventListener('click', function () { vus[courant.id] = !vus[courant.id]; sauver(); majSommaire(); });
  $('btn-full').addEventListener('click', function () {
    var fr = screen.querySelector('iframe');
    if (fr && fr.requestFullscreen) fr.requestFullscreen().catch(function () {});
  });
  $('btn-tab').addEventListener('click', function () { if (courant.url) window.open(courant.url, '_blank', 'noopener'); });
  afficher(courant);
})();
