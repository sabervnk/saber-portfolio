const selectors = [".brand-name",".kicker","h1",".tagline",".wave-label span",".wave-label strong","section[aria-label]>.sectionhead>span:first-child","section[aria-label]>.sectionhead>span:last-child",".project:not(.property) .project-top>span:first-child",".project:not(.property) .label",".project:not(.property) .side",".project:not(.property) h2",".project:not(.property) p",".property .project-top>span:first-child",".property .label",".property .side",".property h2",".property p",".profile-kicker",".profile-name",".profile-role",".profile-bio",".contact>.sectionhead>span","#contact-title",".contact-intro p",".contact-form label:nth-of-type(1)>span",".contact-form label:nth-of-type(2)>span",".contact-form label:nth-of-type(3)>span",".contact-form label:nth-of-type(4)>span",".contact-send>span:first-child",".contact-note","footer>span:first-child","footer>span:last-child",".project:not(.property) .project-link>span:first-child",".property .project-link>span:first-child"];
const attributeSelectors = [["input[name=name]","placeholder"],["input[name=email]","placeholder"],["input[name=subject]","placeholder"],["textarea[name=message]","placeholder"],[".project:not(.property) img","alt"],[".property img","alt"],[".profile-card img","alt"],[".profile-card","aria-label"],["section[aria-label]","aria-label"],[".section-nav","aria-label"],[".brand","aria-label"],["#lang-switch","href"],["#lang-switch","lang"],["#lang-switch","aria-label"]];
const languageLink = document.querySelector('#lang-switch');
const pages = new Map([[location.pathname, document.cloneNode(true)]]);
let requested = 0;

async function loadLanguage(url) {
  const saved = pages.get(url.pathname);
  if (saved) return saved;
  const response = await fetch(url.pathname);
  if (!response.ok) throw new Error('Could not load this language');
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  if (!page.querySelector('#lang-switch') || page.documentElement.lang === document.documentElement.lang) {
    throw new Error('Language page unavailable');
  }
  pages.set(url.pathname, page);
  return page;
}

async function switchLanguage(url, push) {
  const sequence = ++requested;
  try {
    const page = await loadLanguage(url);
    if (sequence !== requested) return;

    for (const selector of [...selectors, '#lang-switch']) {
      const source = page.querySelector(selector);
      const target = document.querySelector(selector);
      if (source && target) target.replaceChildren(...Array.from(source.childNodes, node => node.cloneNode(true)));
    }
    const localized = new Map(Array.from(page.querySelectorAll('[data-copy]'), element => [element.dataset.copy, element.textContent]));
    for (const element of document.querySelectorAll('[data-copy]')) {
      const wording = localized.get(element.dataset.copy);
      if (wording !== undefined) element.textContent = wording;
    }
    for (const [selector, attribute] of attributeSelectors) {
      const value = page.querySelector(selector)?.getAttribute(attribute);
      if (value !== null && value !== undefined) document.querySelector(selector)?.setAttribute(attribute, value);
    }

    document.title = page.title;
    for (const selector of ['meta[name="description"]', 'link[rel="canonical"]']) {
      const attribute = selector.startsWith('meta') ? 'content' : 'href';
      const value = page.querySelector(selector)?.getAttribute(attribute);
      if (value) document.querySelector(selector)?.setAttribute(attribute, value);
    }
    document.documentElement.dir = page.documentElement.dir;
    document.documentElement.lang = page.documentElement.lang;
    if (push) history.pushState(null, '', url);
  } catch {
    if (sequence !== requested) return;
    if (push) location.assign(url);
    else location.reload();
  }
}

languageLink.addEventListener('click', event => {
  if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  const url = new URL(languageLink.href);
  url.hash = location.hash;
  void switchLanguage(url, true);
});
window.addEventListener('popstate', () => {
  if ((location.pathname === '/fa/') !== (document.documentElement.lang === 'fa')) {
    void switchLanguage(new URL(location.href), false);
  }
});
