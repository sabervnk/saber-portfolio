const strip = document.querySelector('.skill-strip');
const list = strip.querySelector('.skill-list');
const duplicate = list.cloneNode(true);
duplicate.setAttribute('aria-hidden', 'true');
for (const item of duplicate.querySelectorAll('[data-copy]')) item.removeAttribute('data-copy');
list.after(duplicate);
strip.setAttribute('data-active', '');

new MutationObserver(() => {
  Array.from(list.children).forEach((item, index) => {
    duplicate.children[index].textContent = item.textContent;
  });
}).observe(document.documentElement, {attributeFilter: ['lang']});
