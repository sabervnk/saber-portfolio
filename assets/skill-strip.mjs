const strip = document.querySelector('.skill-strip');
const list = strip.querySelector('.skill-list');
const button = strip.querySelector('.skill-pause');
const duplicate = list.cloneNode(true);
duplicate.setAttribute('aria-hidden', 'true');
for (const item of duplicate.querySelectorAll('[data-copy]')) item.removeAttribute('data-copy');
list.after(duplicate);
strip.setAttribute('data-active', '');
button.hidden = false;

function updateButton() {
  const paused = strip.hasAttribute('data-paused');
  const persian = document.documentElement.lang === 'fa';
  button.setAttribute('aria-pressed', String(paused));
  button.textContent = paused
    ? (persian ? 'ادامهٔ حرکت' : 'Resume motion')
    : (persian ? 'توقف حرکت' : 'Pause motion');
}

button.addEventListener('click', () => {
  strip.toggleAttribute('data-paused');
  updateButton();
});
new MutationObserver(() => {
  Array.from(list.children).forEach((item, index) => {
    duplicate.children[index].textContent = item.textContent;
  });
  updateButton();
}).observe(document.documentElement, {attributeFilter: ['lang']});
