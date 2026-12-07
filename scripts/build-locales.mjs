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
    "<a class=\"top-contact\" href=\"#contact\">Contact</a>",
    "<a class=\"top-contact\" href=\"#contact\">تماس</a>"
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
    ">Independent / Portfolio<",
    ">طراح مستقل / نمونه‌کارها<"
  ],
  [
    "</i>Index 2026",
    "</i>مجموعه ۲۰۲۶"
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
    ">About<",
    ">دربارهٔ من<"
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
    "Have a project in mind, a question, or an idea? Get in touch.",
    "برای همکاری، طرح ایده یا پرسش‌های خود پیام بفرستید."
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
