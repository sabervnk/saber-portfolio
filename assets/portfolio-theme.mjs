const root = document.documentElement;
const toggle = document.querySelector('#theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.dataset.theme = theme;
  toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeColor.content = getComputedStyle(root).getPropertyValue('--bg').trim();
}

applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
toggle.hidden = false;
toggle.addEventListener('click', () => {
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(theme);
  try { localStorage.setItem('portfolio-theme', theme); } catch {}
});

const header = document.querySelector('.site-header');
function updateHeaderBackground() {
  header.toggleAttribute('data-scrolled', window.scrollY > 0);
}

window.addEventListener('scroll', updateHeaderBackground, {passive: true});
window.addEventListener('pageshow', updateHeaderBackground);
updateHeaderBackground();
