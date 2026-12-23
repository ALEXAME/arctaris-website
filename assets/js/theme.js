// Loaded without defer, so the theme is set before the first paint.
// Follows the system until the visitor picks a theme in the navigation.
(() => {
  const key = 'arctaris.theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: light)');
  let stored = null;
  try { stored = localStorage.getItem(key); } catch { /* storage blocked */ }
  if (stored !== 'light' && stored !== 'dark') stored = null;

  function apply() {
    const theme = stored ?? (system.matches ? 'light' : 'dark');
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#ffffff' : '#080e1a');
    document.dispatchEvent(new Event('themechange'));
  }

  window.arctarisTheme = {
    toggle() {
      stored = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(key, stored); } catch { /* applies to this page only */ }
      apply();
    },
  };
  system.addEventListener('change', apply);
  window.addEventListener('storage', (event) => {
    if (event.key !== key) return;
    stored = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
    apply();
  });
  apply();
})();
