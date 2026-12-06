const defaults = {
 required: ['این فیلد را تکمیل کنید.', 'Complete this field.'],
 email: ['یک نشانی ایمیل معتبر وارد کنید.', 'Enter a valid email address.'],
 long: ['متن را تا حد مجاز کوتاه کنید.', 'Shorten this entry to the allowed length.'],
 invalid: ['مقدار این فیلد را بررسی کنید.', 'Check the value in this field.'],
 verification: ['ابتدا بررسی امنیتی را تکمیل کنید.', 'Complete the security check first.'],
 failure: ['ارسال پیام انجام نشد. دوباره تلاش کنید.', 'Unable to send your message. Please try again.'],
};
const form = document.querySelector('#contact-form');
const submit = form.querySelector('button[type=submit],button:not([type])');
const status = form.querySelector('[role=status]');
const caption = submit.querySelector('span');
const errors = new Map();
let copy = {}, firstInvalid, focusFrame;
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
 field.removeAttribute('aria-invalid');
 field.removeAttribute('aria-describedby');
 errors.delete(field);
}
function show(field) {
 let warning = errors.get(field);
 if (!warning) {
  warning = document.createElement('span');
  warning.id = 'contact-warning-'+field.name;
  warning.className = 'contact-field-warning';
  warning.setAttribute('role','alert');
  field.after(warning);
  field.setAttribute('aria-invalid','true');
  field.setAttribute('aria-describedby',warning.id);
  errors.set(field,warning);
 }
 const validity = field.validity;
 warning.textContent = text(validity.valueMissing?'required':validity.typeMismatch?'email':validity.tooLong?'long':'invalid');
}
form.addEventListener('invalid',event=>{
 event.preventDefault();
 show(event.target);
 firstInvalid ??= event.target;
 if (!focusFrame) focusFrame = requestAnimationFrame(()=>{
  focusFrame = undefined;
  firstInvalid?.focus();
  firstInvalid = undefined;
 });
},true);
form.addEventListener('input',({target})=>{
 if (!errors.has(target)) return;
 if (target.validity.valid) clear(target);
 else show(target);
});
form.addEventListener('reset',()=>{ for (const field of errors.keys()) clear(field); });
function statusMessage(message, error=false) {
 status.textContent = message;
 status.classList.toggle('contact-field-warning',Boolean(message) && error);
}
new MutationObserver(()=>{
 for (const field of errors.keys()) show(field);
 if (!status.textContent) status.classList.remove('contact-field-warning');
}).observe(document.documentElement,{attributeFilter:['lang']});
form.addEventListener('submit',async event=>{
 event.preventDefault();
 const data = new FormData(form);
 if (!data.get('cf-turnstile-response')) {
  statusMessage(text('verification'),true);
  return;
 }
 submit.disabled = true;
 caption.textContent = t('در حال ارسال…','Sending…');
 statusMessage('');
 try {
  const response = await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}});
  if (!response.ok) throw new Error('Submission failed');
  form.reset();
  statusMessage(t('پیام شما با موفقیت ارسال شد. از تماس شما سپاسگزارم.','Message sent. Thank you for getting in touch.'));
 } catch {
  statusMessage(text('failure'),true);
 } finally {
  try { window.turnstile?.reset(); } catch {}
  submit.disabled = false;
  caption.textContent = t('ارسال پیام','Send message');
 }
});
fetch('https://melksanj.sabervanaki.ir/api/validation-copy',{credentials:'omit'})
 .then(response=>response.ok?response.json():{})
 .then(values=>{copy=values;for(const field of errors.keys())show(field);})
 .catch(()=>{});
