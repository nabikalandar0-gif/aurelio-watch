# Aurelio — Luxury Watch Landing

ساخته‌شده با Next.js 14 (App Router) + TypeScript + Tailwind CSS + GSAP/ScrollTrigger + Lenis + Framer Motion.

## اجرای محلی

```bash
npm install
npm run dev
```

بعد برو به http://localhost:3000

## ساختار

- `components/Hero.tsx` — هیرو با پین اسکرول: ساعت (SVG سفارشی) اول ظاهر می‌شه، بعد تایپوگرافی می‌آد، بعد قطعات ساعت از هم باز می‌شن (exploded view) — همه با یک GSAP timeline اسکراب‌شده.
- `components/WatchMark.tsx` — ساعت به‌صورت SVG دستی، هر قطعه (`case`, `bezel`, `dial`, `hands`, `crown`, `movement`) جدا انیمیت می‌شه. جایگزین ویدیوی تولیدشده با AI — نیازی به Sora/Runway نداره و فوراً کار می‌کنه.
- `components/Manifesto.tsx`, `Collection.tsx`, `Craft.tsx`, `Heritage.tsx`, `Reserve.tsx` — بخش‌های بعد از هیرو.
- `components/SmoothScroll.tsx` — اسکرول نرم Lenis، وصل به GSAP ScrollTrigger.

## اگه خواستی ویدیوی واقعی ۶ ثانیه‌ای جایگزین SVG کنی

۱. ویدیو رو با Sora/Runway/Kling بساز (طبق پرامپتی که داری) و به‌صورت `public/hero-loop.mp4` ذخیره کن.
۲. توی `Hero.tsx`، داخل `watchWrapRef` به‌جای `<WatchMark />` این رو بذار:

```tsx
<video
  autoPlay muted loop playsInline
  className="h-[70vh] w-auto max-w-[900px] object-cover rounded-sm"
>
  <source src="/hero-loop.mp4" type="video/mp4" />
</video>
```

انیمیشن reveal (اسکیل/فید/بالا اومدن) خودکار روی همون `watchWrapRef` اعمال می‌مونه، چون گسپ روی خود wrapper کار می‌کنه نه محتوای داخلش.

## دیپلوی

```bash
git init && git add . && git commit -m "feat: initial website build"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

بعد توی netlify.com → Add new site → Import from Git → ریپو رو انتخاب کن → Deploy.
