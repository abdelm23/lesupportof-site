// Page Contact : copie de l'email et envoi du formulaire (via Web3Forms quand la clé est renseignée).
(function () {
  var mail = document.getElementById('mail');
  var copy = document.getElementById('copy');
  copy.addEventListener('click', function () {
    var fin = function (t) { copy.textContent = t; setTimeout(function () { copy.textContent = 'Copier'; }, 1800); };
    var selection = function () {
      var r = document.createRange(); r.selectNodeContents(mail);
      var s = getSelection(); s.removeAllRanges(); s.addRange(r); fin('Sélectionné');
    };
    if (navigator.clipboard) navigator.clipboard.writeText(mail.textContent).then(function () { fin('Copié'); }, selection);
    else selection();
  });

  var form = document.getElementById('form');
  var msg = document.getElementById('form-msg');
  var send = document.getElementById('f-send');
  function dire(t, erreur) { msg.textContent = t; msg.classList.toggle('err', !!erreur); msg.hidden = false; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var email = form.dataset.email;
    var key = form.dataset.key;
    if (!key) { dire("L'envoi direct n'est pas encore activé. Écrivez-moi à " + email + ', je réponds sous 48 heures.', true); return; }
    var donnees = Object.fromEntries(new FormData(form).entries());
    donnees.access_key = key;
    donnees.replyto = donnees.email;
    send.disabled = true; send.textContent = 'Envoi…';
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(donnees),
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j.success) { form.reset(); dire('Merci, votre message est bien parti. Je vous réponds sous 48 heures.'); }
        else dire("Le message n'est pas parti. Réessayez, ou écrivez-moi à " + email + '.', true);
      })
      .catch(function () { dire("Le message n'est pas parti (connexion). Réessayez, ou écrivez-moi à " + email + '.', true); })
      .finally(function () { send.disabled = false; send.textContent = 'Envoyer le message'; });
  });
})();
