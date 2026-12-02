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
    link.hidden = false;
  }
}

if (appSelector) {
  const requestedApp = new URLSearchParams(location.search).get('app');
  const option = Array.from(appSelector.options).find((item) => item.dataset.slug === requestedApp);
  if (option) appSelector.value = option.value;
  appSelector.addEventListener('change', setEmailLinks);
}

setEmailLinks();
