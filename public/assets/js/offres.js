// Page Offres : onglets Conception / Conseil et sélecteur des 4 formats.
(function () {
  var tabs = document.querySelectorAll('[role="tab"]');
  function setTab(nom) {
    tabs.forEach(function (b) {
      var on = b.dataset.tab === nom;
      b.setAttribute('aria-selected', String(on));
      var panel = document.getElementById(b.dataset.tab);
      if (panel) panel.hidden = !on;
    });
  }
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      setTab(b.dataset.tab);
      history.replaceState(null, '', b.dataset.tab === 'conseil' ? '#conseil' : location.pathname);
    });
  });
  if (location.hash === '#conseil') setTab('conseil');
  window.addEventListener('hashchange', function () { setTab(location.hash === '#conseil' ? 'conseil' : 'conception'); });

  var btns = document.querySelectorAll('.lvl-btn');
  var fill = document.querySelector('.scale .fill');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var lv = Number(b.dataset.lv);
      btns.forEach(function (x, i) {
        x.setAttribute('aria-pressed', String(i === lv));
        x.classList.toggle('past', i < lv);
        var p = document.getElementById('format-' + i);
        if (p) p.hidden = i !== lv;
      });
      if (fill) fill.style.width = 'calc((100% - 44px) * ' + lv * 0.25 + ')';
    });
  });
})();
