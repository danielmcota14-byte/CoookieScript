(function () {
  var KEY = 'octo_owner_token';
  try { if (location.hash === '#trocar-senha') localStorage.removeItem(KEY); } catch (e) {}
  window.OCTO_BOT_CONFIG = {
    url: (typeof location !== 'undefined' && /^https?:/.test(location.origin) ? location.origin : '') + '/bot',
    get token() {
      var t = '';
      try { t = localStorage.getItem(KEY) || ''; } catch (e) {}
      if (!t && navigator.userActivation && navigator.userActivation.isActive) {
        t = (prompt('Senha do dono (OWNER_TOKEN):') || '').trim();
        if (t.length >= 24) { try { localStorage.setItem(KEY, t); } catch (e) {} }
      }
      return t;
    },
  };
})();
