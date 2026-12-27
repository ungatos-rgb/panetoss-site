(() => {
  const current = document.documentElement.lang;
  const selected = new URLSearchParams(location.search).get('lang');
  const key = 'panetoss.language';
  let language;
  if (selected === 'ja' || selected === 'en') {
    language = selected;
    try { localStorage.setItem(key, selected); } catch {}
  } else if (current === 'ja') {
    try { language = localStorage.getItem(key); } catch {}
    if (!['ja','en'].includes(language)) {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      language = (zone ? zone === 'Asia/Tokyo' || zone === 'Japan' : navigator.language.startsWith('ja')) ? 'ja' : 'en';
    }
  }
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
