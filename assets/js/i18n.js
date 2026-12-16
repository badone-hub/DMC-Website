(function () {
  const selector = document.getElementById('languageSelect');
  const dictionaries = window.DMC_TRANSLATIONS || {};
  let saved = 'en';
  try { saved = localStorage.getItem('dmc-language') || 'en'; } catch (_) {}
  function applyLanguage(lang) {
    const chosen = dictionaries[lang] ? lang : 'en';
    document.documentElement.lang = chosen;
    document.documentElement.dir = chosen === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = dictionaries[chosen] && dictionaries[chosen][key];
      if (typeof value === 'string' && value.length) el.textContent = value;
    });
    if (selector) selector.value = chosen;
    try { localStorage.setItem('dmc-language', chosen); } catch (_) {}
  }
  if (selector) selector.addEventListener('change', () => applyLanguage(selector.value));
  applyLanguage(saved);
})();