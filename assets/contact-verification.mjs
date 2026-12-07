export function setupVerification(form) {
 const container = form.querySelector('.cf-turnstile');
 const status = form.querySelector('.verification-status');
 const retry = form.querySelector('.verification-retry');
 const messages = {
  loading: ['در حال بارگیری بررسی امنیتی…','Loading the security check…'],
  failed: ['بررسی امنیتی بارگیری نشد یا کامل نشد. دوباره تلاش کنید.','The security check did not finish. Please try again.'],
 };
 let state = 'idle';
 let widgetId;
 let timer;

 function renderStatus() {
  const fa = document.documentElement.lang === 'fa';
  status.textContent = messages[state]?.[fa ? 0 : 1] ?? '';
  retry.textContent = fa ? 'تلاش دوباره برای بررسی امنیتی' : 'Retry security check';
  retry.hidden = state !== 'failed';
 }

 function setState(next) {
  state = next;
  renderStatus();
 }

 function renderWidget() {
  try {
   widgetId = window.turnstile.render(container, {
    sitekey: container.dataset.sitekey,
    theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
    size: container.dataset.size,
    retry: 'never',
    callback: () => setState('ready'),
    'error-callback': () => setState('failed'),
    'expired-callback': () => setState('failed'),
    'timeout-callback': () => setState('failed'),
   });
   if (state === 'loading') setState('ready');
  } catch {
   setState('failed');
  }
 }

 function load() {
  if (state !== 'idle') return;
  setState('loading');
  if (window.turnstile) {
   renderWidget();
   return;
  }
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  script.async = true;
  const fail = () => {
   clearTimeout(timer);
   script.remove();
   setState('failed');
  };
  script.addEventListener('load', () => {
   clearTimeout(timer);
   renderWidget();
  }, {once:true});
  script.addEventListener('error', fail, {once:true});
  timer = setTimeout(fail, 12000);
  document.head.append(script);
 }

 function reset() {
  if (widgetId === undefined) return;
  try {
   window.turnstile.reset(widgetId);
   setState('ready');
  } catch {
   widgetId = undefined;
   setState('failed');
  }
 }

 retry.addEventListener('click', () => {
  if (widgetId !== undefined) reset();
  else {
   setState('idle');
   load();
  }
 });
 new MutationObserver(renderStatus).observe(document.documentElement,{attributeFilter:['lang']});
 if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
   if (!entries.some(entry => entry.isIntersecting)) return;
   observer.disconnect();
   load();
  }, {rootMargin:'320px 0px'});
  observer.observe(form);
 } else load();
 form.addEventListener('focusin', load);
 return {load, reset};
}
