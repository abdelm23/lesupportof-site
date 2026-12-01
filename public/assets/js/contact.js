// Page Contact : bouton « Copier » de l'adresse email.
(function () {
  var mail = document.getElementById('mail');
  var copy = document.getElementById('copy');
  if (!mail || !copy) return;
  copy.addEventListener('click', function () {
    var fin = function (t) { copy.textContent = t; setTimeout(function () { copy.textContent = 'Copier'; }, 1800); };
    var selection = function () {
      var r = document.createRange(); r.selectNodeContents(mail);
      var s = getSelection(); s.removeAllRanges(); s.addRange(r); fin('Sélectionné');
    };
    if (navigator.clipboard) navigator.clipboard.writeText(mail.textContent).then(function () { fin('Copié'); }, selection);
    else selection();
  });
})();
