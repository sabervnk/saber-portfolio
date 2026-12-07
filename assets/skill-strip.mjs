const strip = document.querySelector('.skill-strip');
const mask = strip.querySelector('.skill-mask');
const track = strip.querySelector('.skill-track');
const list = track.querySelector('.skill-list');

function refreshCopies() {
  const width = list.getBoundingClientRect().width;
  if (!width || !mask.clientWidth) return;
  const half = Math.max(1, Math.ceil(mask.clientWidth / width));
  for (const copy of Array.from(track.children).slice(1)) copy.remove();
  for (let index = 1; index < half * 2; index++) {
    const copy = list.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    for (const item of copy.querySelectorAll('[data-copy]')) item.removeAttribute('data-copy');
    track.append(copy);
  }
  strip.setAttribute('data-active', '');
}

const size = new ResizeObserver(refreshCopies);
size.observe(mask);
size.observe(list);
new MutationObserver(refreshCopies).observe(document.documentElement,{attributeFilter:['lang']});
refreshCopies();
