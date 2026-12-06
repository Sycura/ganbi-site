# موقع جنبي Ganbi — ganbi.app

موقع Next.js بيتبني كصفحات ثابتة (static export)، وبيتنشر على Cloudflare Pages.

## قبل النشر
افتح `app/page.js`، وغيّر أول 3 سطور:
- `WHATSAPP_NUMBER`: رقم الواتساب بكود الدولة ومن غير + (مثال: 201000000000)
- `PHONE` و `EMAIL`

ولو أسماء المحلات اللي في شكل التطبيق (pros) مش هتستخدمها، سيبها زي ما هي أو غيّرها.

## النشر على Cloudflare Pages
1. ارفع الفولدر ده على GitHub في repo جديد (مثلًا `ganbi-site`).
2. من Cloudflare: Workers & Pages ← Create ← Pages ← Connect to Git، واختار الـ repo.
3. إعدادات البناء:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npx next build`
   - Build output directory: `out`
   - Environment variable: `NODE_VERSION` = `20`
4. بعد ما يخلص: Custom domains ← أضف `ganbi.app` و `www.ganbi.app`.

## الدومينات
- انقل الـ DNS بتاع ganbi.app لـ Cloudflare (غيّر الـ Nameservers من Namecheap للي Cloudflare بيديهولك).
- getganbi.com / getganby.com: ضيفهم على Cloudflare، واعمل Redirect Rule يحوّل كل حاجة لـ `https://ganbi.app` (301).

## التشغيل على جهازك (اختياري)
```
npm install
npm run dev
```
وافتح http://localhost:3000
