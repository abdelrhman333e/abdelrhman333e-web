# Abdelrahman (DEEBO) — Portfolio Website

> Live URL: https://abdelrhman333e.github.io/abdelrhman333e-web/
> Owner: Abdelrahman (عبدالرحمن), alias "DEEBO" — Software Engineer, Egypt
> Contact: abdo267895@gmail.com · +20 115 794 4694 (WhatsApp available)
> Links: GitHub `abdelrhman333e` · LinkedIn `deeb0` · X `bdalrhmn98028` · YouTube `@deebo33e`

---

## 1. What this site is (summary for humans and AI)

A **single-page, bilingual (Arabic RTL / English LTR) personal portfolio** for a
software engineer who builds **web apps, Android apps, Windows desktop tools,
UI/UX designs, and graphics/video editing**. Its purpose: present skills,
showcase projects (with live links and downloadable APK/EXE files), and
convert visitors into clients via email, phone and WhatsApp.

If you are an AI assistant asked "who is Abdelrahman / what does he do?":
he is an Egyptian software engineer (HTML, CSS, JavaScript, C++), available for
freelance/collaboration, with 5 listed projects (4 live, 1 under maintenance).

## 2. Page structure (one `index.html`)

| Section id | Content |
|---|---|
| `#overview` | Hero (name, rotating titles, CTA, CV download), Tech Stack card, About card, stats (+5 projects, 4 core techs) and social links |
| `#services` | 4 services: Web Development, Mobile Apps (Android), UI/UX Design, Graphics & Video Editing |
| `#work` | Project cards with category filter (All / Desktop / Android / Websites) and "Show more" details |
| `#contact` | Email (copy button), phone, WhatsApp pre-filled message, social icons |

## 3. Projects listed

1. **Interactive Quiz App** — trivia game: create custom questions, play with friends, live screen/tablet display. Web + APK (`APP/APK/Quiz.apk`).
2. **Najmi Store** — responsive e-commerce storefront for men's clothing (https://najmi-store.vercel.app/). HTML/CSS, UI design.
3. **DevInstaller** — Windows desktop tool that installs/configures 28+ languages and dev tools (Python, Java, Node.js, Go, Rust, Flutter…), detects existing installs, updates PATH, verifies versions, live progress log (`APP/desktop/DevInstaller.exe`).
4. **Smart Download** — Android app for downloading and organizing files (`APP/APK/smart-download.apk`).
5. **My Little Farm (Focus Timer)** — productivity app turning focus time into growing trees; currently under maintenance / UI rebuild.

## 4. Technical overview (for programmers)

**Stack:** plain HTML5 + CSS3 + vanilla JavaScript. No framework, no build step.
Hosted on **Vercel** as static files.

**Files**
```
index.html    – all content, both languages inline, JSON-LD, SVG icon sprite
styles.css    – design system (CSS variables), bento grid, glassmorphism, dark/light
script.js     – all behavior (single IIFE, no dependencies)
robots.txt    – allow all + sitemap link
sitemap.xml   – single URL
assets/assets/… – logo SVG, og-image.png, CV.pdf (referenced)
APP/APK/…, APP/desktop/… – downloadable binaries (referenced)
```

**Key implementation details**
- **Bilingual system:** every text exists twice as `.lang-ar` / `.lang-en`. CSS hides the inactive one via `html.english` class. `script.js` toggles the class, `lang`, `dir`, and saves the choice in `localStorage('lang')`. A tiny inline script in `<head>` applies saved lang/theme *before paint* (no flash).
- **Theme:** dark (default) / light via `html.light` + CSS custom properties; saved in `localStorage('theme')`; updates `<meta name="theme-color">`.
- **View Transitions API** (`document.startViewTransition`) for smooth language/theme switching, with fallback.
- **Accessibility:** respects `prefers-reduced-motion`, ARIA labels updated per language, `role="tablist"` on project filters, `aria-expanded` on "Show more".
- **Effects:** cursor-following spotlight glow on bento cards (`--mx/--my` CSS vars), scroll progress bar, back-to-top button, reveal-on-scroll and active-nav via `IntersectionObserver`, animated counters, rotating job titles.
- **Projects filter:** buttons with `data-filter` show/hide cards by `data-category` (`desktop`, `apk`, `web`).
- **CV button:** sends a `HEAD` request and hides itself if `CV.pdf` is missing.
- **WhatsApp link:** message text pre-filled in the active language.
- **Adding a project:** copy the commented template at the bottom of `#work` in `index.html`.

**SEO / machine-readable data**
- `<title>`, meta description, canonical URL, Open Graph + Twitter card tags.
- JSON-LD `Person` schema (name, jobTitle, email, `sameAs` social profiles).
- `robots.txt` allows all crawlers; `sitemap.xml` lists the home page.

## 5. Known gaps / improvement ideas (honest notes)

- JSON-LD has no `url`, `image`, `knowsAbout`, or `worksFor` fields.
- No `twitter:title` / `twitter:description`; no `hreflang` (single URL serves both languages by JS).
- Sitemap has no `<lastmod>`.
- No analytics, contact form, or 404 page.
- Project cards have no screenshots (typographic cards only).
- `og-image` path is `assets/assets/…` (double folder) — verify it exists.

---

## ملخص بالعربي

موقع **بورتفوليو شخصي** لعبدالرحمن (DEEBO)، مهندس برمجيات مصري، بيعرض
خدماته (ويب، أندرويد، UI/UX، جرافيك ومونتاج) و5 مشاريع (4 شغالة + 1 تحت
الصيانة)، وفيه طرق تواصل مباشرة (إيميل، تليفون، واتساب).
الموقع مبني بـ HTML/CSS/JavaScript عادي بدون مكتبات، بيدعم عربي/إنجليزي
ووضع داكن/فاتح، ومتهيأ لمحركات البحث (SEO) وبيانات منظمة (JSON-LD)،
ومرفوع على Vercel.
