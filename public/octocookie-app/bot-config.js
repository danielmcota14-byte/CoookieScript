(function () {
  try { localStorage.removeItem('octo_owner_token'); } catch (e) {}
  window.OCTO_BOT_CONFIG = {
    url: (typeof location !== 'undefined' && /^https?:/.test(location.origin) ? location.origin : '') + '/bot',
  };
})();
