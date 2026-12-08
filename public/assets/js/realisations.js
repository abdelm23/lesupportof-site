// Page Réalisations : cartes à retourner, filtres, module ouvert dans une fenêtre,
// compteur de modules consultés (retenu dans le navigateur du visiteur).
(function () {
  var modules = JSON.parse(document.getElementById('data-realisations').textContent);
  function $(id) { return document.getElementById(id); }
  var KEY = 'lsof-consultes';
  var vus = {};
  try { vus = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { vus = {}; }
  function sauver() { try { localStorage.setItem(KEY, JSON.stringify(vus)); } catch (e) {} }

  function maj() {
    var n = 0;
    document.querySelectorAll('.rl-card').forEach(function (c) {
      var vu = !!vus[c.dataset.id];
      c.classList.toggle('is-vu', vu);
      if (vu) n++;
    });
    $('rl-vus').textContent = n;
    $('rl-bar').style.width = Math.round((n / modules.length) * 100) + '%';
  }

  var modal = $('rl-modal');
  var screen = $('rl-m-screen');
  var courant = null;

  function ouvrir(m) {
    courant = m;
    $('rl-m-form').textContent = m.formation;
    $('rl-m-title').textContent = m.titre;
    var fr = document.createElement('iframe');
    fr.src = m.url;
    fr.title = m.titre;
    fr.allow = 'fullscreen; autoplay';
    fr.setAttribute('allowfullscreen', '');
    screen.innerHTML = '';
    screen.appendChild(fr);
    if (modal.showModal) modal.showModal(); else modal.setAttribute('open', '');
    document.documentElement.style.overflow = 'hidden';
    vus[m.id] = true;
    sauver();
    maj();
  }
  function fermer() {
    screen.innerHTML = '';
    if (modal.close) modal.close(); else modal.removeAttribute('open');
  }
  modal.addEventListener('close', function () { screen.innerHTML = ''; document.documentElement.style.overflow = ''; });
  modal.addEventListener('click', function (e) { if (e.target === modal) fermer(); });
  $('rl-m-close').addEventListener('click', fermer);
  $('rl-m-full').addEventListener('click', function () {
    var fr = screen.querySelector('iframe');
    if (fr && fr.requestFullscreen) fr.requestFullscreen().catch(function () {});
  });
  $('rl-m-tab').addEventListener('click', function () { if (courant) window.open(courant.url, '_blank', 'noopener'); });

  document.querySelectorAll('.rl-card').forEach(function (c) {
    var m = modules.find(function (x) { return x.id === c.dataset.id; });
    var front = c.querySelector('.rl-front');
    var back = c.querySelector('.rl-back');
    function retourner() {
      var verso = c.classList.toggle('is-flipped');
      front.setAttribute('aria-hidden', String(verso));
      back.setAttribute('aria-hidden', String(!verso));
      front.querySelectorAll('button').forEach(function (b) { b.tabIndex = verso ? -1 : 0; });
      back.querySelectorAll('button').forEach(function (b) { b.tabIndex = verso ? 0 : -1; });
      (verso ? back : front).querySelector('.rl-flip').focus({ preventScroll: true });
    }
    c.querySelectorAll('.rl-flip').forEach(function (b) { b.addEventListener('click', retourner); });
    c.querySelectorAll('.rl-open').forEach(function (b) { b.addEventListener('click', function () { ouvrir(m); }); });
  });

  document.querySelectorAll('.rl-filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.f;
      document.querySelectorAll('.rl-filters button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      document.querySelectorAll('.rl-card').forEach(function (c) { c.hidden = f !== 'Tous' && c.dataset.domaine !== f; });
    });
  });
  maj();
})();
