(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference;
  try { preference = localStorage.getItem('dusk-mode'); } catch {}
  function apply() {
    root.dataset.mode = preference || (system.matches ? 'dark' : 'light');
  }
  apply();
  document.addEventListener("pjax:success", () => {
    document.body.classList.remove("site-nav-on");
    document.querySelector(".site-nav-toggle .toggle").classList.remove("toggle-close");
  });
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('#mode').addEventListener('click', () => {
      preference = root.dataset.mode === 'dark' ? 'light' : 'dark';
      apply();
      try { localStorage.setItem('dusk-mode', preference); } catch {}
    });
  });
})();

// PJAX replaces the article on navigation, but keeps the same window.
(() => {
  const desktop = matchMedia('(min-width:1180px)');
  let links = [];
  let active;

  function highlightSection() {
    const current = links.findLast(({heading}) => heading.getBoundingClientRect().top <= 64);
    if (current === active) return;
    active?.link.removeAttribute('aria-current');
    active = current;
    if (!active) return;
    active.link.setAttribute('aria-current', 'location');
    if (!desktop.matches) return;
    const panel = active.link.closest('nav');
    const bounds = panel.getBoundingClientRect();
    const rect = active.link.getBoundingClientRect();
    if (rect.top < bounds.top || rect.bottom > bounds.bottom) {
      panel.scrollTop += rect.top - bounds.top - panel.clientHeight / 2;
    }
  }

  function initContents() {
    const contents = document.querySelector('.contents');
    active?.link.removeAttribute('aria-current');
    active = null;
    links = [];
    if (!contents) return;
    contents.open = desktop.matches;
    for (const link of contents.querySelectorAll('a')) {
      const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (heading) links.push({ link, heading });
    }
    highlightSection();
  }

  desktop.addEventListener('change', initContents);
  document.addEventListener('DOMContentLoaded', initContents);
  document.addEventListener('pjax:success', initContents);
  window.addEventListener('scroll', highlightSection, { passive: true });
})();
