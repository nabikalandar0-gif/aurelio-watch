export type Locale = "en" | "fa";
export type Direction = "ltr" | "rtl";

export const dictionaries = {
  en: {
    brand: "Valmont",
    dir: "ltr" as Direction,
    nav: { collection: "Collection", craft: "Craft", heritage: "Heritage", reserve: "Reserve" },
    hero: {
      headlinePre: "The measure of",
      headlineEmph: "time",
      headlinePost: ", held to a standard.",
      sub: "Valmont — cased in brushed steel, regulated by hand, worn for a lifetime.",
      scroll: "Scroll",
    },
    manifesto: {
      label: "Manifesto",
      text: "Every Valmont movement is regulated by a single watchmaker, cased once, and worn for decades — not replaced with seasons.",
    },
    collection: {
      label: "Collection",
      title: "Three cases. One standard.",
      placeholder: "reference image",
      pieces: [
        { name: "The Meridian", detail: "41mm · Gunmetal case · Copper sunburst dial", price: "from €6,400", image: "/watches/meridian.jpg" },
        { name: "The Sovereign", detail: "36mm · Yellow gold case · Roman numerals", price: "from €7,150", image: "/watches/sovereign.jpg" },
        { name: "The Reserve", detail: "40mm · Gold-tone case · Multi-dial chronograph", price: "from €8,900", image: "/watches/reserve.jpg" },
      ],
    },
    craft: {
      label: "Craft",
      title: "Four stages. No shortcuts.",
      steps: [
        { n: "01", title: "Casing", body: "316L surgical steel is turned, brushed, and polished by hand across eleven separate passes." },
        { n: "02", title: "Movement", body: "A Swiss automatic caliber is regulated across six positions before it ever sees a dial." },
        { n: "03", title: "Dial & hands", body: "Indices are applied one at a time under magnification; dauphine hands are hand-blued." },
        { n: "04", title: "Finishing", body: "Every case is timed for 96 hours, then paired for life with the movement inside it." },
      ],
    },
    heritage: {
      stats: [
        { value: "1987", label: "Founded, Le Locle" },
        { value: "96hrs", label: "Timed per case" },
        { value: "27", label: "Jewels per movement" },
        { value: "100m", label: "Water resistance" },
      ],
    },
    reserve: {
      label: "Private viewing",
      title: "Try one on, before you own one.",
      sub: "Reserve a seat at our atelier and a watchmaker will walk you through the collection in person.",
      emailPlaceholder: "you@email.com",
      button: "Reserve a seat",
      success: "Reserved. We'll be in touch within one business day.",
      footerLocation: "Le Locle, Switzerland.",
    },
  },
  fa: {
    brand: "والمونت",
    dir: "rtl" as Direction,
    nav: { collection: "کالکشن", craft: "صنعتگری", heritage: "میراث", reserve: "رزرو" },
    hero: {
      headlinePre: "معیار",
      headlineEmph: "زمان",
      headlinePost: "، در استانداردی ثابت.",
      sub: "والمونت — بدنه‌ای از فولاد برس‌شده، تنظیم‌شده با دست، همراهی برای یک عمر.",
      scroll: "اسکرول کنید",
    },
    manifesto: {
      label: "بیانیه برند",
      text: "هر موومنت والمونت توسط یک ساعت‌ساز به‌تنهایی تنظیم می‌شود، یک‌بار قاب‌گیری می‌شود، و برای دهه‌ها همراه شماست — نه چیزی که با فصل‌ها عوض شود.",
    },
    collection: {
      label: "کالکشن",
      title: "سه بدنه. یک استاندارد.",
      placeholder: "تصویر نمونه",
      pieces: [
        { name: "مریدین", detail: "۴۱ میلی‌متر · بدنه‌ی گان‌متال · صفحه‌ی مسی سان‌برست", price: "از ۶٬۴۰۰ یورو", image: "/watches/meridian.jpg" },
        { name: "سوورین", detail: "۳۶ میلی‌متر · بدنه‌ی طلای زرد · اعداد رومی", price: "از ۷٬۱۵۰ یورو", image: "/watches/sovereign.jpg" },
        { name: "ریزرو", detail: "۴۰ میلی‌متر · بدنه‌ی طلایی · کرنوگراف چندصفحه", price: "از ۸٬۹۰۰ یورو", image: "/watches/reserve.jpg" },
      ],
    },
    craft: {
      label: "صنعتگری",
      title: "چهار مرحله. بدون میان‌بر.",
      steps: [
        { n: "۰۱", title: "قاب‌سازی", body: "فولاد جراحی ۳۱۶L در یازده مرحله‌ی جداگانه تراش، برس و پولیش می‌شود." },
        { n: "۰۲", title: "موومنت", body: "کالیبر اتوماتیک سوئیسی در شش وضعیت مختلف تنظیم می‌شود، پیش از آنکه به صفحه برسد." },
        { n: "۰۳", title: "صفحه و عقربه", body: "نشانگرها یک‌به‌یک زیر ذره‌بین نصب می‌شوند؛ عقربه‌های دوفین با دست آبی‌کاری می‌شوند." },
        { n: "۰۴", title: "پرداخت نهایی", body: "هر بدنه ۹۶ ساعت زمان‌سنجی می‌شود، سپس برای همیشه با موومنت داخلش جفت می‌شود." },
      ],
    },
    heritage: {
      stats: [
        { value: "۱۹۸۷", label: "تأسیس، لو لوکل" },
        { value: "۹۶ ساعت", label: "زمان‌سنجی هر بدنه" },
        { value: "۲۷", label: "یاقوت در هر موومنت" },
        { value: "۱۰۰ متر", label: "مقاومت در برابر آب" },
      ],
    },
    reserve: {
      label: "بازدید اختصاصی",
      title: "قبل از خرید، امتحانش کنید.",
      sub: "یک وقت در آتلیه‌ی ما رزرو کنید تا یک ساعت‌ساز شخصاً کالکشن را برایتان معرفی کند.",
      emailPlaceholder: "ایمیل شما",
      button: "رزرو وقت",
      success: "رزرو شد. ظرف یک روز کاری با شما تماس می‌گیریم.",
      footerLocation: "لو لوکل، سوئیس.",
    },
  },
};
