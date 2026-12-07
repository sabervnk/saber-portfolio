import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const english = readFileSync(new URL('index.html', root), 'utf8');
const translations = [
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
    ">Selected works<",
    ">نمونه‌کارهای منتخب<"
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
    "<div class=\"sectionhead mono\"><span>Contact</span></div>",
    "<div class=\"sectionhead mono\"><span>ارتباط با من</span></div>"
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
    "Let's <span>connect.</span>",
    "<span>با من</span> در ارتباط باشید."
  ],
  [
    ">Full name<",
    ">نام و نام خانوادگی<"
  ],
  [
    ">Email<",
    ">ایمیل<"
  ],
  [
    ">Subject<",
    ">موضوع<"
  ],
  [
    ">Message<",
    ">پیام<"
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
    "Your details will be sent via Formspree to respond to your inquiry.",
    "اطلاعات این فرم از طریق Formspree ارسال می‌شود تا بتوانم به پیام شما پاسخ دهم."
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
    "Tell me what you’re working on, what you’d like to build, or what you need help with.",
    "بگو روی چه چیزی کار می‌کنی، چه چیزی می‌خوای بسازی یا کجا به کمک نیاز داری."
  ],
  [
    "data-copy=\"nav-works\">Work<",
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
    "data-copy=\"skill-toggle\">Pause motion<",
    "data-copy=\"skill-toggle\">توقف حرکت<"
  ],
  [
    "data-copy=\"about-title\">About me<",
    "data-copy=\"about-title\">دربارهٔ من<"
  ],
  [
    "data-copy=\"practice-title\">From the first idea to the finished product<",
    "data-copy=\"practice-title\">از ایده تا محصول نهایی<"
  ],
  [
    "data-copy=\"practice-copy\">I start by understanding the problem, then design the interface and build it for the web. Both projects above came out of that process.<",
    "data-copy=\"practice-copy\">اول مسئله را می‌شناسم، بعد رابط را طراحی می‌کنم و آن را برای وب می‌سازم. هر دو پروژهٔ بالا با همین روش ساخته شده‌اند.<"
  ],
  [
    "data-copy=\"practice-focus-label\">Focus<",
    "data-copy=\"practice-focus-label\">تمرکز<"
  ],
  [
    "data-copy=\"practice-focus\">Digital products and interfaces<",
    "data-copy=\"practice-focus\">محصولات دیجیتال و رابط کاربری<"
  ],
  [
    "data-copy=\"practice-process-label\">Process<",
    "data-copy=\"practice-process-label\">روند کار<"
  ],
  [
    "data-copy=\"practice-process\">Research, design and development<",
    "data-copy=\"practice-process\">تحقیق، طراحی و توسعه<"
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
