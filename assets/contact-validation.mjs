const defaults = {
 required: ['این فیلد را تکمیل کنید.', 'Complete this field.'],
 email: ['یک نشانی ایمیل معتبر وارد کنید.', 'Enter a valid email address.'],
 long: ['متن را تا حد مجاز کوتاه کنید.', 'Shorten this entry to the allowed length.'],
 invalid: ['مقدار این فیلد را بررسی کنید.', 'Check the value in this field.'],
 timeout: ['پاسخ ارسال نرسید. ممکن است پیام رسیده باشد؛ قبل از ارسال دوباره کمی صبر کنید.', 'The request timed out. Your message may have arrived. Wait before trying again.'],
 sending: ['در حال ارسال…', 'Sending…'],
 success: ['پیام شما با موفقیت ارسال شد. از تماس شما سپاسگزارم.', 'Message sent. Thank you for getting in touch.'],
 verification: ['ابتدا بررسی امنیتی را تکمیل کنید.', 'Complete the security check first.'],
 failure: ['ارسال پیام انجام نشد. دوباره تلاش کنید.', 'Unable to send your message. Please try again.'],
};
import { setupVerification } from './contact-verification.mjs?v=light-2';

const form = document.querySelector('#contact-form');
const verification = setupVerification(form);
const messageField = form.elements.namedItem('message');
const characterCount = form.querySelector('#contact-character-count');
function updateCharacterCount() {
 const numbers = new Intl.NumberFormat(document.documentElement.lang, {useGrouping:false});
 characterCount.textContent = numbers.format(messageField.value.length) + '/' + numbers.format(messageField.maxLength);
}
messageField.addEventListener('input', updateCharacterCount);
form.addEventListener('reset', () => queueMicrotask(updateCharacterCount));
updateCharacterCount();
const submit = form.querySelector('button[type=submit],button:not([type])');
const status = form.querySelector('.contact-feedback');
const caption = submit.querySelector('span');
const errors = new Map();
let copy = {}, firstInvalid, focusFrame, message, sending = false;
const locale = () => document.documentElement.lang === 'fa' ? 'fa' : 'en';
const t = (fa,en) => locale() === 'fa' ? fa : en;
function text(reason) {
 const customized = copy['validation.portfolio.'+reason]?.[locale()];
 return typeof customized === 'string' && customized.trim() || t(...defaults[reason]);
}
function clear(field) {
 const warning = errors.get(field);
 if (!warning) return;
 warning.remove();
 warning.positionWarning?.();
 field.removeAttribute('aria-invalid');
 field.removeAttribute('aria-describedby');
 errors.delete(field);
}
function attachWarning(field, warning) {
 warning.dataset.fieldPopover = '';
 const topLayer = typeof warning.showPopover === 'function';
 if (topLayer) warning.setAttribute('popover','manual');
 document.body.appendChild(warning);
 if (topLayer) warning.showPopover();
 function position() {
  if (!warning.isConnected || !field.isConnected) {
   window.removeEventListener('scroll',position,true);
   window.removeEventListener('resize',position);
   return;
  }
  const rect = field.getBoundingClientRect();
  const {width,height} = warning.getBoundingClientRect();
  const center = rect.left + rect.width/2;
  const left = Math.max(10,Math.min(center-width/2,document.documentElement.clientWidth-width-10));
  const above = rect.bottom+height+12>window.innerHeight && rect.top>height+12;
  warning.style.left = left+'px';
  warning.style.top = (above?rect.top-height-9:rect.bottom+9)+'px';
  warning.style.visibility = rect.bottom<=0||rect.top>=window.innerHeight?'hidden':'';
  warning.dataset.side = above?'above':'below';
  warning.style.setProperty('--field-arrow',Math.max(12,Math.min(width-12,center-left))+'px');
 }
 window.addEventListener('scroll',position,true);
 window.addEventListener('resize',position);
 return position;
}
function show(field) {
 let warning = errors.get(field);
 if (!warning) {
  warning = document.createElement('span');
  warning.id = 'contact-warning-'+field.name;
  warning.className = 'contact-field-warning';
  warning.setAttribute('role','alert');
  warning.positionWarning = attachWarning(field, warning);
  field.setAttribute('aria-invalid','true');
  field.setAttribute('aria-describedby',warning.id);
  errors.set(field,warning);
 }
 const validity = field.validity;
 warning.textContent = text(validity.valueMissing?'required':validity.typeMismatch?'email':validity.tooLong?'long':'invalid');
 warning.positionWarning();
}
form.addEventListener('invalid',event=>{
 event.preventDefault();
 firstInvalid ??= event.target;
 if (!focusFrame) focusFrame = requestAnimationFrame(()=>{
  focusFrame = undefined;
  if(firstInvalid){firstInvalid.focus();show(firstInvalid);}
  firstInvalid = undefined;
 });
},true);
document.addEventListener('focusin',event=>{
 for(const field of errors.keys())if(field!==event.target)clear(field);
});
form.addEventListener('input',({target})=>{
 if (!errors.has(target)) return;
 if (target.validity.valid) clear(target);
 else show(target);
});
form.addEventListener('reset',()=>{ for (const field of errors.keys()) clear(field); });
function renderStatus() {
 status.textContent = message ? text(message) : '';
 status.classList.toggle('contact-field-warning', Boolean(message && message !== 'success'));
 caption.textContent = sending ? text('sending') : t('ارسال پیام','Send message');
}
function setStatus(reason) {
 message = reason;
 renderStatus();
}
new MutationObserver(() => {
 for (const field of errors.keys()) show(field);
 renderStatus();
 updateCharacterCount();
}).observe(document.documentElement,{attributeFilter:['lang']});
form.addEventListener('submit', async event => {
 event.preventDefault();
 if (sending) return;
 const data = new FormData(form);
 if (!data.get('cf-turnstile-response')) {
  verification.load();
  setStatus('verification');
  return;
 }
 sending = true;
 submit.disabled = true;
 setStatus(undefined);
 let outcome;
 const signal = AbortSignal.timeout(15000);
 try {
  const response = await fetch(form.action, {
   method: 'POST', body: data, headers: {Accept:'application/json'}, signal,
  });
  if (!response.ok) throw new Error('Submission failed');
  form.reset();
  outcome = 'success';
 } catch {
  outcome = signal.aborted ? 'timeout' : 'failure';
 } finally {
  verification.reset();
  sending = false;
  submit.disabled = false;
  setStatus(outcome);
 }
});

async function loadCustomCopy() {
 try {
  const response = await fetch('https://melksanj.sabervanaki.ir/api/validation-copy', {
   credentials: 'omit', signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) return;
  copy = await response.json();
  for (const field of errors.keys()) show(field);
  renderStatus();
 } catch {}
}
form.addEventListener('focusin', loadCustomCopy, {once:true});
