// Version web : pas de plateforme, le module se lit normalement, rien n'est enregistré.
(function () {
  var v = {'cmi.completion_status': 'unknown', 'cmi.success_status': 'unknown', 'cmi.entry': 'ab-initio',
           'cmi.mode': 'normal', 'cmi.credit': 'credit', 'cmi.learner_name': 'Visiteur', 'cmi.learner_id': 'web',
           'cmi.location': '', 'cmi.suspend_data': '', 'cmi.launch_data': '', 'cmi._version': '1.0'};
  window.API_1484_11 = {
    Initialize: function () { return 'true'; }, Terminate: function () { return 'true'; },
    GetValue: function (k) { return Object.prototype.hasOwnProperty.call(v, k) ? String(v[k]) : ''; },
    SetValue: function (k, x) { v[k] = x; return 'true'; }, Commit: function () { return 'true'; },
    GetLastError: function () { return '0'; }, GetErrorString: function () { return ''; },
    GetDiagnostic: function () { return ''; }
  };
})();
