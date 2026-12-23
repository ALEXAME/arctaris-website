const toggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#primary-navigation');
const mobile = window.matchMedia('(max-width: 43rem)');

function closeMenu() {
  if (navigation.contains(document.activeElement)) toggle.focus();
  toggle.setAttribute('aria-expanded', 'false');
}

if (toggle && navigation) {
  document.documentElement.classList.add('nav-ready');
  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    } else {
      toggle.setAttribute('aria-expanded', 'true');
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobile.matches && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  mobile.addEventListener('change', () => {
    if (mobile.matches && navigation.contains(document.activeElement)) {
      toggle.setAttribute('aria-expanded', 'true');
    } else {
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const emailLinks = document.querySelectorAll('[data-email]');
const appSelector = document.querySelector('#support-app');
const settings = window.arctarisSettings;

function setEmailLinks() {
  if (!settings?.email) return;
  for (const link of emailLinks) {
    const app = link.dataset.email === 'support' ? appSelector?.value : '';
    const subject = app ? `?subject=${encodeURIComponent(`Support request: ${app}`)}` : '';
    link.href = `mailto:${settings.email}${subject}`;
    link.textContent = settings.email;
  }
}

if (appSelector) {
  const requestedApp = new URLSearchParams(location.search).get('app');
  const option = Array.from(appSelector.options).find((item) => item.dataset.slug === requestedApp);
  if (option) appSelector.value = option.value;
  appSelector.addEventListener('change', setEmailLinks);
}

setEmailLinks();

const navList = document.querySelector('.nav-list');

if (navList && window.arctarisTheme) {
  const german = document.documentElement.lang === 'de';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';
  button.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<g class="icon-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></g>'
    + '<path class="icon-moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>';
  const label = () => {
    const light = document.documentElement.dataset.theme === 'light';
    const text = german ? `Zum ${light ? 'dunklen' : 'hellen'} Design wechseln` : `Switch to ${light ? 'dark' : 'light'} theme`;
    button.setAttribute('aria-label', text);
    button.title = text;
  };
  button.addEventListener('click', () => window.arctarisTheme.toggle());
  document.addEventListener('themechange', label);
  label();
  const item = document.createElement('li');
  item.append(button);
  navList.append(item);
}
