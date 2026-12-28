(() => {
  const current = document.documentElement.lang;
  const selected = new URLSearchParams(location.search).get('lang');
  // The canonical Japanese URL must not redirect returning visitors to English.
  const language = ['ja','en'].includes(selected) ? selected : current;
  if (language && language !== current) {
    const link = document.querySelector('link[hreflang="' + language + '"]');
    location.replace(link.href + location.search + location.hash);
  }
  document.addEventListener('DOMContentLoaded', () => {
    for (const link of document.querySelectorAll('.languages a')) {
      link.addEventListener('click', () => { link.hash = location.hash; });
    }
    if (selected === 'ja' || selected === 'en') {
      for (const link of document.querySelectorAll('a[href="index.html"],a[href="privacy.html"]')) {
        link.search = '?lang=' + current;
      }
    }
  });
})();
