const root = document.documentElement;
const grid = document.querySelector('.projects');
const templates = [...grid.children].map(card => card.cloneNode(true));
const fields = {
  kicker: '.kicker', tagline: '.tagline', contact: '.contact-intro p',
  footer: 'footer > span:first-child', works: '#works .sectionhead > span:first-child',
  contactTitle: '#contact-title span',
};
const colors = ['bg', 'ink', 'lime', 'line', 'muted'];
const contact = document.querySelector('#contact');
const colorStyle = document.createElement('style');

function safeURL(value) {
  if (typeof value !== 'string' || !value.trim()) return undefined;
  try {
    const url = new URL(value, location.origin);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {}
}

function imageURL(value) {
  if (typeof value === 'string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value)) return value;
  return safeURL(value);
}

function setText(element, value) {
  if (typeof value === 'string') element.textContent = value;
}

function renderProjects(projects, lang) {
  const cards = projects.filter(project => project && typeof project === 'object').map((project, index) => {
    const card = templates[project.template === 1 ? 1 : 0].cloneNode(true);
    const copy = project[lang] ?? {};
    setText(card.querySelector('h2'), copy.title);
    setText(card.querySelector('p'), copy.description);
    setText(card.querySelector('.label'), copy.category);
    setText(card.querySelector('.side'), copy.side);
    card.querySelector('.project-top > span:first-child').textContent =
      new Intl.NumberFormat(lang, {minimumIntegerDigits: 2}).format(index + 1);
    const link = card.querySelector('.project-link');
    link.href = safeURL(project.url) ?? '#works';
    if (copy.title) {
      link.firstElementChild.textContent = lang === 'fa' ? 'مشاهدهٔ ' + copy.title : 'Open ' + copy.title;
    }
    const image = card.querySelector('img');
    const src = imageURL(project.image);
    if (src) {
      image.removeAttribute('srcset');
      image.src = src;
    }
    if (typeof copy.title === 'string') image.alt = copy.title;
    return card;
  });
  grid.replaceChildren(...cards);
  const count = new Intl.NumberFormat(lang).format(cards.length);
  document.querySelector('#works .sectionhead > span:last-child').textContent =
    lang === 'fa' ? count + ' پروژه' : count + (cards.length === 1 ? ' project' : ' projects');
}

function render(data) {
  const lang = root.lang === 'fa' ? 'fa' : 'en';
  const copy = data.texts?.[lang];
  for (const [field, selector] of Object.entries(fields)) setText(document.querySelector(selector), copy?.[field]);
  if (typeof copy?.hero === 'string') {
    const [first, ...rest] = copy.hero.split('|');
    const heading = document.querySelector('.hero h1');
    heading.textContent = first;
    if (rest.length) {
      const second = document.createElement('span');
      second.textContent = rest.join('|');
      heading.append(second);
    }
  }
  if (typeof data.seo?.[lang]?.title === 'string') document.title = data.seo[lang].title;
  if (typeof data.seo?.[lang]?.description === 'string') {
    document.querySelector('meta[name="description"]').content = data.seo[lang].description;
  }
  contact.hidden = data.settings?.contactEnabled === false;
  document.querySelector('.hero-actions a[href="#contact"]').hidden = contact.hidden;
  document.querySelector('.site-nav a[href="#contact"]').hidden = contact.hidden;
  root.toggleAttribute('data-static-wave', data.settings?.motion === false);
  if (Array.isArray(data.projects)) renderProjects(data.projects, lang);
}

try {
  const response = await fetch('/api/content', {cache: 'no-store'});
  if (response.ok) {
    const data = await response.json();
    if (data && Object.keys(data).length) {
      const declarations = colors.filter(color => typeof data.theme?.[color] === 'string' &&
        /^#[0-9a-f]{6}$/i.test(data.theme[color])).map(color => '--' + color + ':' + data.theme[color]);
      colorStyle.textContent = ':root:not([data-theme="light"]){' + declarations.join(';') + '}';
      document.head.append(colorStyle);
      render(data);
      new MutationObserver(() => render(data)).observe(root, {attributeFilter: ['lang']});
    }
  }
} catch {}
