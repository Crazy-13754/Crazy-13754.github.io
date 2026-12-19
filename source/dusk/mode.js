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
