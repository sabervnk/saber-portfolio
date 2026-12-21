import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const english = readFileSync(new URL('index.html', root), 'utf8');
const translations = [
  ['How contact data is handled','نحوهٔ استفاده از اطلاعات تماس'],
  ['Privacy and browser data','حریم خصوصی و داده‌های مرورگر'],
  ['Your name, email, subject and message are sent through Formspree so Saber Vanaki can respond. Cloudflare Turnstile runs when you use the contact form to help prevent spam. The form also fetches validation wording from Melksanj without sending the fields you enter.','نام، ایمیل، موضوع و متن پیام از طریق Formspree ارسال می‌شوند تا صابر ونکی پاسخ دهد. هنگام استفاده از فرم تماس، Cloudflare Turnstile برای جلوگیری از پیام‌های ناخواسته اجرا می‌شود. متن راهنمای اعتبارسنجی از ملک‌سنج دریافت می‌شود و مقادیر واردشده در فرم به ملک‌سنج ارسال نمی‌شوند.'],
  ['Your display theme is saved on this device. For questions about contact data, or to ask for access, correction or deletion, email ','تنظیم ظاهر سایت در همین دستگاه ذخیره می‌شود. برای پرسش یا درخواست دسترسی، اصلاح یا حذف اطلاعات تماس، به این نشانی ایمیل بزنید. '],

  ["aria-label=\"Dark mode\"", "aria-label=\"حالت تاریک\""],
  [
    "<html lang=\"en\">",
    "<html lang=\"fa\" dir=\"rtl\">"
  ],
  [
    "name=\"description\" content=\"Saber Vanaki — selected digital experiences and independent design.\"",
    "name=\"description\" content=\"نمونه‌کارهای صابر ونکی در طراحی و توسعهٔ محصولات دیجیتال، از مدیریت کلاس تا محاسبات ملکی.\""
  ],
  [
    "<title>Saber Vanaki — Digital. By design.</title>",
    "<title>صابر ونکی — طراحی و توسعهٔ دیجیتال</title>"
  ],
  [
    "rel=\"canonical\" href=\"https://sabervanaki.ir/\"",
    "rel=\"canonical\" href=\"https://sabervanaki.ir/fa/\""
  ],
  [
    "href=\"/fa/\" lang=\"fa\" aria-label=\"Switch to Persian\">فارسی",
    "href=\"/\" lang=\"en\" aria-label=\"تغییر زبان به انگلیسی\">English"
  ],
  [
    ">Saber Vanaki.<",
    ">صابر ونکی<",
    2
  ],
  [
    "Design &amp; digital development</div>",
    "طراحی و توسعهٔ دیجیتال</div>"
  ],
  [
    "<h1>Digital.<span>By design.</span></h1>",
    "<h1>دیجیتال.<span>طراحی هدفمند.</span></h1>"
  ],
  [
    "Digital tools that solve real problems.",
    "راهکارهای دیجیتال برای نیازهای واقعی."
  ],
  [
    ">Creative Systems<",
    ">سامانه‌های خلاقانه<"
  ],
  [
    ">Digital Flow<",
    ">موج دیجیتال<"
  ],
  [
    "aria-label=\"Selected works\"",
    "aria-label=\"نمونه‌کارهای منتخب\""
  ],
  [
    "<div class=\"sectionhead mono\"><span>Selected works</span>",
    "<div class=\"sectionhead mono\"><span>نمونه‌کارهای منتخب</span>"
  ],
  [
    ">Two projects · 2026<",
    ">دو پروژه · ۲۰۲۶<"
  ],
  [
    ">01 — C<",
    ">۰۱ — C<"
  ],
  [
    ">ED / TECH<",
    ">فناوری آموزش<"
  ],
  [
    ">System 01 / Education<",
    ">پروژه ۰۱ / آموزش<"
  ],
  [
    "alt=\"Digital classroom with laptop, students, books and graduation cap\"",
    "alt=\"تصویر یک کلاس دیجیتال با لپ‌تاپ، دانش‌آموزان و کتاب\""
  ],
  [
    ">Classer.<",
    ">کلسر.<"
  ],
  [
    "I designed and built a classroom platform for teachers to manage lessons, requests and student communication.",
    "کلسر را طراحی و پیاده‌سازی کردم تا معلم‌ها بتوانند کلاس‌ها، درخواست‌ها و ارتباط با شاگردان را یک‌جا مدیریت کنند."
  ],
  [
    ">Open Classer<",
    ">مشاهدهٔ کلسر<"
  ],
  [
    ">02 — M<",
    ">۰۲ — M<"
  ],
  [
    ">PROP / TECH<",
    ">فناوری املاک<"
  ],
  [
    ">System 02 / Property<",
    ">پروژه ۰۲ / املاک<"
  ],
  [
    "alt=\"Modern house, trees, calculator and digital property chart\"",
    "alt=\"تصویر خانه و ماشین‌حساب محاسبات ملکی\""
  ],
  [
    ">Melksanj.<",
    ">ملک‌سنج.<"
  ],
  [
    "I designed and built a calculator for comparing rent, deposits and agency fees.",
    "ملک‌سنج را طراحی و پیاده‌سازی کردم تا مقایسهٔ اجاره، رهن و کمیسیون آسان‌تر شود."
  ],
  [
    ">Open Melksanj<",
    ">مشاهدهٔ ملک‌سنج<"
  ],
  [
    "aria-label=\"About\"",
    "aria-label=\"دربارهٔ من\""
  ],
  [
    "alt=\"Saber Vanaki\"",
    "alt=\"صابر ونکی\""
  ],
  [
    ">Designer &amp; digital product builder<",
    ">طراح و توسعه‌دهندهٔ محصولات دیجیتال<"
  ],
  [
    "I design and build clear, useful digital experiences — from idea to execution.",
    "محصولات دیجیتال ساده و کاربردی می‌سازم، از ایده تا اجرا."
  ],
  [
    "placeholder=\"Your name\"",
    "placeholder=\"نام شما\""
  ],
  [
    "placeholder=\"What is it about?\"",
    "placeholder=\"موضوع پیام شما\""
  ],
  [
    "placeholder=\"Tell me more...\"",
    "placeholder=\"متن پیام خود را بنویسید…\""
  ],
  [
    ">Retry security check<",
    ">تلاش دوباره برای بررسی امنیتی<"
  ],
  [
    ">Send message<",
    ">ارسال پیام<"
  ],
  [
    ">© 2026 Saber Vanaki.<",
    ">© ۲۰۲۶ صابر ونکی<"
  ],
  [
    ">Digital works / 01—02<",
    ">پروژه‌های دیجیتال / ۰۱–۰۲<"
  ],
  [
    "aria-label=\"Page sections\"",
    "aria-label=\"بخش‌های صفحه\""
  ],
  [
    "aria-label=\"Back to top\"",
    "aria-label=\"بازگشت به بالای صفحه\""
  ],
  [
    "data-copy=\"nav-works\">Works<",
    "data-copy=\"nav-works\">نمونه‌کارها<"
  ],
  [
    "data-copy=\"nav-about\">About<",
    "data-copy=\"nav-about\">دربارهٔ من<"
  ],
  [
    "data-copy=\"nav-contact\">Contact<",
    "data-copy=\"nav-contact\">تماس<"
  ],
  [
    "data-copy=\"hero-works\">View selected work<",
    "data-copy=\"hero-works\">دیدن نمونه‌کارها<"
  ],
  [
    "data-copy=\"hero-contact\">Start a conversation<",
    "data-copy=\"hero-contact\">شروع گفتگو<"
  ],
  [
    "data-copy=\"skill-product\">Product design<",
    "data-copy=\"skill-product\">طراحی محصول<"
  ],
  [
    "data-copy=\"skill-interface\">Interface design<",
    "data-copy=\"skill-interface\">طراحی رابط<"
  ],
  [
    "data-copy=\"skill-web\">Web development<",
    "data-copy=\"skill-web\">توسعهٔ وب<"
  ],
  [
    "data-copy=\"skill-prototype\">Prototyping<",
    "data-copy=\"skill-prototype\">ساخت نمونهٔ اولیه<"
  ],
  [
    "data-copy=\"skill-motion\">Motion &amp; interaction<",
    "data-copy=\"skill-motion\">موشن و تعامل<"
  ],
  [
    "data-copy=\"practice-focus-label\">Focus<",
    "data-copy=\"practice-focus-label\">تمرکز<"
  ],
  [
    "<span>Let’s connect.</span>",
    "<span>با من در ارتباط باشید.</span>"
  ],
  [
    "Have a project in mind, a question, or an idea? Get in touch.",
    "پروژه، سؤال یا ایده‌ای داری؟ با من در ارتباط باش."
  ],
  [
    "Your details are used only to reply to your inquiry. Message is limited to 500 characters.",
    "اطلاعاتت برای پاسخ به پیام استفاده می‌شه. متن پیام حداکثر ۵۰۰ نویسه است."
  ],
  [
    "aria-hidden=\"true\">0/500<",
    "aria-hidden=\"true\">۰/۵۰۰<"
  ],
  [
    "data-copy=\"about-title\">02 / About<",
    "data-copy=\"about-title\">۰۲ / دربارهٔ من<"
  ],
  [
    "data-copy=\"about-since\">Independent since 2019<",
    "data-copy=\"about-since\">فعالیت مستقل از ۲۰۱۹<"
  ],
  [
    "data-copy=\"profile-kicker\">03 / About<",
    "data-copy=\"profile-kicker\">۰۳ / دربارهٔ من<"
  ],
  [
    "data-copy=\"profile-action\">Get in touch →<",
    "data-copy=\"profile-action\">تماس با من ←<"
  ],
  [
    "data-copy=\"practice-title\">Small, independent practice. Product thinking first, pixels second.<",
    "data-copy=\"practice-title\">یک فعالیت مستقل با تمرکز بر محصول. اول مسئله را حل می‌کنم، بعد سراغ جزئیات بصری می‌روم.<"
  ],
  [
    "data-copy=\"practice-copy\">Every project starts with a real problem. I map the flow, shape the interface, then build it — so what ships is the same thing that was designed.<",
    "data-copy=\"practice-copy\">هر پروژه از یک مسئلهٔ واقعی شروع می‌شود. مسیر کاربر را ترسیم می‌کنم، رابط را طراحی می‌کنم و بعد همان چیزی را که طراحی شده می‌سازم.<"
  ],
  [
    "data-copy=\"practice-focus\">Digital products &amp; interface systems<",
    "data-copy=\"practice-focus\">محصولات دیجیتال و سیستم‌های رابط کاربری<"
  ],
  [
    "data-copy=\"practice-process-label\">Practice<",
    "data-copy=\"practice-process-label\">روش کار<"
  ],
  [
    "data-copy=\"practice-process\">Concept, design, build<",
    "data-copy=\"practice-process\">ایده‌پردازی، طراحی، ساخت<"
  ],
  [
    "data-copy=\"practice-status-label\">Status<",
    "data-copy=\"practice-status-label\">وضعیت<"
  ],
  [
    "data-copy=\"practice-status\">Open for selected projects<",
    "data-copy=\"practice-status\">آمادهٔ همکاری در پروژه‌های منتخب<"
  ],
  [
    "data-copy=\"contact-kicker\">04 / Contact<",
    "data-copy=\"contact-kicker\">۰۴ / تماس<"
  ],
  [
    "data-copy=\"reply-time\">Work inquiries<",
    "data-copy=\"reply-time\">پرسش‌های همکاری<"
  ],
  [
    "data-copy=\"contact-email\">Email<",
    "data-copy=\"contact-email\">ایمیل<"
  ],
  [
    "data-copy=\"contact-works\">Selected works<",
    "data-copy=\"contact-works\">نمونه‌کارهای منتخب<"
  ],
  [
    "data-copy=\"contact-works-caption\">Two products, one practice<",
    "data-copy=\"contact-works-caption\">دو محصول، یک رویکرد<"
  ],
  [
    "data-copy=\"field-name\">01 / Full name<",
    "data-copy=\"field-name\">۰۱ / نام و نام خانوادگی<"
  ],
  [
    "data-copy=\"field-email\">02 / Email<",
    "data-copy=\"field-email\">۰۲ / ایمیل<"
  ],
  [
    "data-copy=\"field-subject\">03 / Subject<",
    "data-copy=\"field-subject\">۰۳ / موضوع<"
  ],
  [
    "data-copy=\"field-message\">04 / Message<",
    "data-copy=\"field-message\">۰۴ / پیام<"
  ],
  [
    "data-copy=\"header-portfolio\">Independent / Portfolio<",
    "data-copy=\"header-portfolio\">مستقل / پورتفولیو<"
  ],
  [
    "data-copy=\"header-index\">Index 2026<",
    "data-copy=\"header-index\">مجموعهٔ ۲۰۲۶<"
  ]
];
let persian = english;
for (const [original, translation, expected = 1] of translations) {
  if (persian.split(original).length - 1 !== expected) {
    throw new Error('Unexpected translation source: ' + original);
  }
  persian = persian.replaceAll(original, () => translation);
}

const directory = new URL('fa/', root);
const output = new URL('index.html', directory);
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== persian) throw new Error('Run node scripts/build-locales.mjs to regenerate the Persian page.');
} else {
  mkdirSync(directory, { recursive: true });
  writeFileSync(output, persian);
}
