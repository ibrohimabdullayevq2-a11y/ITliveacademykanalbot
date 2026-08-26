# 📄 TEXNIK VAZIFA (TZ) — SHAXSIY PORTFOLIO VEB-SAYTI
### Dasturchi (Fullstack / Backend / Software Engineer) uchun
**Versiya:** 1.0.0 | **Sana:** 2026-08-25 | **Holati:** Tasdiqlashga tayyor

---

## 1. LOYIHA HAQIDA VA MAQSAD

### 1.1 Loyihaning Qisqa Ta'rifi

Ushbu hujjat — tajribali dasturchi (Fullstack / Backend / Software Engineer) uchun xalqaro standartlarga javob beruvchi shaxsiy portfolio veb-saytini ishlab chiqish bo'yicha to'liq texnik vazifadir. Sayt — ishchi vosita sifatida loyihalashtiriladi: u CV o'rnini bosuvchi, ish beruvchilarni jalb qiluvchi va texnik kompetensiyani isbot qiluvchi asosiy raqamli platforma bo'ladi.

### 1.2 Asosiy Maqsadlar

| # | Maqsad | Metrika |
|---|--------|---------|
| 1 | **Lead Generation** — Ish beruvchilar va mijozlardan murojaat olish | Aloqa formasidan oyiga ≥5 ta sifatli lead |
| 2 | **HR / Recruiter Diqqatini Jalb Qilish** — Ish qidirish jarayonida portfolio link yuborish | CV bilan birga yuborilib, callback ehtimolini oshirish |
| 3 | **Tech Lead Review** — Texnik kompetensiyani kodni va loyihalarni ko'rish orqali isbotlash | GitHub faoliyati, loyiha arxitekturasi namoyishi |
| 4 | **Personal Branding** — Yagona professional identitet yaratish | Barcha platformalarda bir xil aloqa nuqtasi |

### 1.3 Maqsadli Auditoriya (Target Audience)

**Birlamchi foydalanuvchilar:**
- 🎯 **HR-Menejerlar / Recruiterlar** — Portfelni tez ko'rib chiqib, murojaat qilish yoki yo'q qilish qarorini qabul qiladi (o'rtacha 30-60 soniya sarflaydi)
- 🎯 **Tech Leadlar / CTO-lar** — Texnik loyihalar, arxitektura qarorlari va kod sifatini baholaydi (3-7 daqiqa sarflaydi)
- 🎯 **Potentsial mijozlar / Startup asoschilar** — Freelance yoki to'liq stavkali hamkorlik uchun murojaat qiladi

**Ikkilamchi foydalanuvchilar:**
- 👥 Dasturchilar jamoatchiligidan hamkorlar (Open Source, mentee-lar)
- 👥 Konferensiya va meetuplarda tanishganlar

### 1.4 UX/UI Konseptual Talablar

**Dizayn Falsafasi: "Clean Engineering Aesthetic"**

```
Minimal → Toza → Tez → Ishonchli
```

- **Minimalizm:** Keraksiz elementlarni yo'q qilish. Har bir UI komponenti ma'lumot berishi yoki harakat qildirishi shart
- **Dark Mode birlamchi:** Default holatda Dark mode, Light mode qo'shimcha opsiya sifatida
- **Tipografiya:** Inter yoki JetBrains Mono (code-style elementlar uchun) — Google Fonts
- **Rang palitra:**
  - Dark: `#0A0A0B` (asos), `#1A1A2E` (panel), `#00D4FF` (aksent/cyan), `#7C3AED` (ikkilamchi aksent/violet)
  - Light: `#FAFAFA` (asos), `#F0F0F5` (panel), `#0066CC` (aksent)
- **Animatsiya tamoyili:** Subtle, purposeful — faqat UX-ni yaxshilovchi animatsiyalar (chalinish, yuklash, hover)
- **Responsivlik:** Mobile-first yondashuv, Breakpoints: `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`

---

## 2. TAVSIYA ETILADIGAN TEXNIK STEK

### 2.1 Frontend Arxitektura

```
┌─────────────────────────────────────────┐
│           Next.js 14+ (App Router)      │
│  ┌──────────────┬──────────────────┐   │
│  │  TypeScript  │   Tailwind CSS   │   │
│  └──────────────┴──────────────────┘   │
│  ┌──────────────┬──────────────────┐   │
│  │ Framer Motion│  Lucide Icons    │   │
│  └──────────────┴──────────────────┘   │
└─────────────────────────────────────────┘
```

| Texnologiya | Versiya | Sababi |
|-------------|---------|--------|
| **Next.js** | 14+ (App Router) | SSG/SSR, built-in SEO, Image optimization, routing |
| **TypeScript** | 5+ | Type safety, developer experience, xato kamayishi |
| **Tailwind CSS** | 3.4+ | Utility-first, JIT, dark mode support |
| **Framer Motion** | 11+ | Deklarativ, performant animatsiyalar |
| **next-themes** | latest | Dark/Light mode switching (SSR-safe) |
| **Lucide React** | latest | Yengil, consistent SVG ikonka to'plami |

### 2.2 Kontent Boshqaruvi

```
/content
  /projects    → projects.ts  (TypeScript array / JSON)
  /experience  → experience.ts
  /skills      → skills.ts
```

> **Qaror:** Headless CMS ishlatilmaydi. Barcha kontent `src/data/` papkasidagi TypeScript konstantalarida saqlanadi. Bu zero-dependency va maksimal performance ni ta'minlaydi.

### 2.3 Qo'shimcha Kutubxonalar

| Kutubxona | Maqsad |
|-----------|--------|
| `react-intersection-observer` | Scroll-triggered animatsiyalar |
| `next-mdx-remote` | (Ixtiyoriy) Blog sahifalari uchun MDX |
| `emailjs-browser` | Aloqa formasi — backend kerak emas |
| `react-hot-toast` | Form yuborilganda toast notification |
| `@vercel/analytics` | Traffic tahlili |
| `sharp` | Next.js Image optimization (server-side) |

### 2.4 Performance va SEO Strategiyasi

**Core Web Vitals Maqsad:**
```
LCP  (Largest Contentful Paint)  < 2.5s  ✓
FID  (First Input Delay)         < 100ms ✓
CLS  (Cumulative Layout Shift)   < 0.1   ✓
Lighthouse Score                 ≥ 95/100 ✓
```

**Optimizatsiya usullari:**
- `next/image` orqali barcha rasmlar WebP formatida, lazy loaded
- Font subsetting (faqat kerakli belgilar yuklanadi)
- Route-level code splitting (Next.js avtomatik)
- `next/font` orqali FOUT (Flash of Unstyled Text) yo'q qilish
- Static Site Generation (SSG) — build vaqtida sahifalar generatsiya
- `preconnect` va `dns-prefetch` tashqi resurslarga

### 2.5 Deployment va CI/CD

```
GitHub Repository
      │
      ▼
GitHub Actions (CI)
  ├── npm run lint
  ├── npm run type-check
  └── npm run build
      │
      ▼
Vercel (CD — Auto Deploy)
  ├── Preview URL (PR har biri uchun)
  └── Production URL (main branch)
```

**Asosiy konfiguratsiya:**
- **Hosting:** Vercel (Next.js bilan native integratsiya, Edge Network, Free tier yetarli)
- **Domain:** Custom domain Vercel DNS orqali sozlanadi
- **SSL:** Avtomatik Let's Encrypt
- **Environment Variables:** Vercel Dashboard orqali EmailJS kalitlari

---

## 3. SAYT STRUKTURASI VA SAHIFALAR ARXITEKTURASI

### 3.1 Umumiy Sahifa Xaritasi (Sitemap)

```
/                   → Asosiy sahifa (Single Page Application)
  ├── #hero
  ├── #about
  ├── #skills
  ├── #projects
  ├── #experience
  └── #contact

/projects/[slug]    → Individual loyiha sahifasi (ixtiyoriy)
/blog               → (Keyingi bosqich, ixtiyoriy)
/blog/[slug]
```

### 3.2 Header / Navbar

**Funktsional talablar:**

| Element | Ta'rif |
|---------|--------|
| **Logo / Ismi** | Chap tomonda, monospace fontda `<AliDev />` — kod stili |
| **Navigatsiya linklari** | O'ng tomonda: About · Skills · Projects · Experience · Contact |
| **Theme Switcher** | 🌙 / ☀️ Toggle — `next-themes` kutubxonasi, icon animatsiyali |
| **Status Badge** | `● Available for new projects` — yashil pulsatsiyalovchi nuqta bilan |
| **Sticky / Scroll behavior** | Yuqoriga scroll qilganda paydo bo'ladi (hide on scroll down, show on scroll up) |
| **Hamburger Menu (Mobile)** | sm ekranlarda hamburger, sidebar/drawer navigatsiya |

**Texnik amalga oshirish:**
```tsx
// Navbar scroll behavior
const [isScrolled, setIsScrolled] = useState(false);
const [isVisible, setIsVisible] = useState(true);
// IntersectionObserver yoki scroll event listener

// Active section highlight
// URL hash yoki Intersection Observer orqali aktiv bo'lim aniqlanadi
```

**UI Ko'rinishi:**
```
┌──────────────────────────────────────────────────────────┐
│  <AliDev />    About  Skills  Projects  Experience  Contact  🌙  │
│                                    ● Available for new projects  │
└──────────────────────────────────────────────────────────┘
```

---

### 3.3 Hero Section

**Maqsad:** Birinchi 5 soniyada foydalanuvchini ushlab qolish va asosiy value ni etkazish.

**Kontent Strukturasi:**

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  👋 Salom, men                                  │
│                                                 │
│  ████████████████████████████                   │
│  Fullstack Engineer &          ← Typewriter     │
│  Backend Architect             ← animatsiya     │
│  ████████████████████████████                   │
│                                                 │
│  Node.js · Python · React bilan                 │
│  ishonchli, o'lchanadigan va tez                │
│  ishlovchi tizimlar quraman.                    │
│                                                 │
│  [→ Loyihalarni Ko'rish]  [↓ CV Yuklab Olish]  │
│                                                 │
│  ─────────────────────────────────────────────  │
│  GitHub: 847 commits  |  3 yil tajriba  |  12 loyiha │
└─────────────────────────────────────────────────┘
```

**Animatsiyalar:**
- **Typewriter effect:** `react-type-animation` yoki custom Framer Motion variant — "Fullstack Engineer", "Backend Architect", "API Designer" kalit so'zlari almashinadi
- **Fade-in:** Har bir matn qatori pastdan yuqoriga siljib keladi (staggered, 100ms delay)
- **CTA tugmalari:** Hover da gradient border animatsiyasi
- **Statistika raqamlari:** Counter animation (0 dan target raqamga)

**CTA Tugmalari:**

| Tugma | Funksiya | Dizayn |
|-------|----------|--------|
| `→ Loyihalarni Ko'rish` | `#projects` ga smooth scroll | Primary, gradient background |
| `↓ CV Yuklab Olish` | PDF fayl yuklanadi (public papkasida) | Secondary, outline |
| `✉ Bog'lanish` | `#contact` ga smooth scroll | Ghost/text |

---

### 3.4 About Me / Falsafa Bo'limi

**Maqsad:** Texnik emas foydalanuvchilar uchun ham tushunarli, lekin Engineer'ni qiziqtiradigan narrative.

**Kontent Strukturasi (2 ustunli layout):**

```
┌──────────────────────┬────────────────────────────┐
│   [Rasm / Avatar]    │  Muhandislik falsafam...    │
│   Professional Foto  │                             │
│   yoki Illustrated   │  "Muammo muhim — kod vosita │
│   Avatar             │   Tizimni quraman, feature  │
│                      │   emas."                    │
│   [Quick Stats]      │                             │
│   3+ yil tajriba     │  ● Backend architecture    │
│   15+ loyiha         │  ● API design va integration│
│   5 ta texnologiya   │  ● Performance optimization │
└──────────────────────┴────────────────────────────┘
```

**Matn Tonaligi:** Birinchi shaxs, qisqa jumlalar, texnik atamalar bor lekin tushuntirilgan. Maksimal 150 so'z.

**"Fun Facts" yoki Qiziqarli faktlar:** (Optional) Ikonka bilan 3-4 ta qisqa fakt:
- 🕐 GMT+5 sohasida ishlaydi, remote-ready
- 🔧 Clean code evangelisti
- 📖 Har hafta 1 texnik kitob / blog

---

### 3.5 Tech Stack & Skills Bo'limi

**Dizayn qaror:** Foizli progress bar ishlatilmaydi — ular noto'g'ri va ishga yoqmaydi. O'rniga **kategoriyalangan interaktiv chip/badge tizimi** qo'llaniladi.

**Kontent Strukturasi:**

```tsx
const skills = {
  "Languages": [
    { name: "TypeScript", icon: "SiTypescript", level: "Expert" },
    { name: "Python",     icon: "SiPython",     level: "Expert" },
    { name: "Go",         icon: "SiGo",         level: "Intermediate" },
    { name: "Rust",       icon: "SiRust",       level: "Learning" },
  ],
  "Frontend": [
    { name: "React",      icon: "SiReact",      level: "Expert" },
    { name: "Next.js",    icon: "SiNextdotjs",  level: "Expert" },
    { name: "Tailwind",   icon: "SiTailwindcss",level: "Expert" },
  ],
  "Backend & API": [
    { name: "Node.js",    icon: "SiNodedotjs",  level: "Expert" },
    { name: "FastAPI",    icon: "SiFastapi",    level: "Expert" },
    { name: "GraphQL",    icon: "SiGraphql",    level: "Intermediate" },
  ],
  "Databases": [
    { name: "PostgreSQL", icon: "SiPostgresql", level: "Expert" },
    { name: "MongoDB",    icon: "SiMongodb",    level: "Expert" },
    { name: "Redis",      icon: "SiRedis",      level: "Intermediate" },
  ],
  "DevOps & Tools": [
    { name: "Docker",     icon: "SiDocker",     level: "Expert" },
    { name: "Kubernetes", icon: "SiKubernetes", level: "Intermediate" },
    { name: "AWS",        icon: "SiAmazonaws",  level: "Intermediate" },
    { name: "Git/GitHub", icon: "SiGithub",     level: "Expert" },
  ]
}
```

**UI Ko'rinishi:**
- Kategoriyalar tabs yoki accordion sifatida
- Har bir chip: ikonka + matn + `level` rang kodi (Expert=cyan, Intermediate=violet, Learning=gray)
- Hover: tooltip yoki subtle glow effekti
- Ikonkalar: `react-icons/si` (Simple Icons) paketi

---

### 3.6 Featured Projects (Eng Asosiy Bo'lim)

**Bu bo'lim portfolio ning "yuragi"dir.**

#### 3.6.1 Loyiha Kartochkasi Strukturasi

```
┌─────────────────────────────────────────────────┐
│  [Loyiha screenshoti yoki GIF — hover da play]  │
│  ┌─────────────────────────────────────────────┐│
│  │ 🚀 E-Commerce Platform                      ││
│  │                                             ││
│  │ Muammo: Real-time inventory boshqaruvi      ││
│  │ Yechim: WebSocket + Redis queue tizimi      ││
│  │                                             ││
│  │ [Node.js] [PostgreSQL] [Redis] [Docker]     ││
│  │                                             ││
│  │ [GitHub ↗]  [Live Demo ↗]  [Case Study →]  ││
│  └─────────────────────────────────────────────┘│
└─────────────────────────────────────────────────┘
```

**Har bir loyiha kartochkasidagi majburiy ma'lumotlar:**

```typescript
interface Project {
  id: string;
  title: string;
  tagline: string;               // 1 qator: "Real-time inventory management system"
  type: "fullstack" | "backend" | "bot" | "algorithm" | "open-source";
  thumbnail: string;             // /images/projects/project-name.webp
  gifDemo?: string;              // Hover da ko'rsatiladigan GIF
  problem: string;               // Muammo ta'rifi (1-2 jumlа)
  solution: string;              // Yechim ta'rifi (1-2 jumlа)
  techStack: string[];           // ["Node.js", "PostgreSQL", "Redis"]
  highlights: string[];          // ["50% tezroq", "10K foydalanuvchi"]
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  featured: boolean;
  status: "live" | "development" | "archived";
  year: number;
}
```

#### 3.6.2 Loyiha Grid Layout

```
┌──────────────────┬──────────────────┐
│  Featured Loyiha │  Featured Loyiha │  ← 2 ustunli, katta kartochka
│  (Katta)         │  (Katta)         │
├────────┬─────────┴──────────────────┤
│ Mini   │ Mini    │ Mini             │  ← 3 ustunli, kichik kartochka
│ Loyiha │ Loyiha  │ Loyiha           │
└────────┴─────────┴──────────────────┘
```

**Filter / Tabs:**
```
Hammasi | Fullstack | Backend | Telegram Bot | Open Source
```

#### 3.6.3 Loyiha Turlari va Misol Ko'rinish

**Production Telegram Bot:**
- Ta'rif: Real foydalanuvchilar bilan ishlaydigan Telegram bot
- Ko'rsatiladigan: MAU (Monthly Active Users), command'lar ro'yxati, architecture diagramma

**Fullstack Web App:**
- Ta'rif: Frontend + Backend + Database
- Ko'rsatiladigan: Live demo linki, screenshotlar, texnik stack

**Complex Backend / Algorithm:**
- Ta'rif: Algoritm, mikroservis, API
- Ko'rsatiladigan: Benchmark natijalar, API dokumentatsiya linki, arxitektura diagrammasi

---

### 3.7 Experience / Timeline Bo'limi

**Dizayn:** Vertikal timeline, chap tomonda vaqt, o'ng tomonda tafsilot.

```
2024 ──●── Senior Backend Engineer @ StartupX
       │   ● Node.js + PostgreSQL + Redis arxitekturasi
       │   ● 10K+ foydalanuvchi ishlatiladigan API
       │   ● 5 kishilik backend jamoasiga yetakchilik
       │
2023 ──●── Fullstack Developer @ AgencyY
       │   ● 8 ta klient loyihasi yetkazildi
       │   ● React + Next.js + FastAPI stack
       │
2022 ──●── Junior Developer @ CompanyZ
           ● Birinchi production code
           ● Mentorlik qabul qilish
```

**Komponent Interfeysi:**
```typescript
interface Experience {
  company: string;
  role: string;
  period: { start: string; end: string | "present" };
  location: string;
  type: "full-time" | "part-time" | "freelance" | "contract";
  highlights: string[];
  techStack: string[];
}
```

**Achievements / Yutuqlar (qo'shimcha bo'lim):**
```
┌──────────────┬──────────────┬──────────────┐
│  🏆 1st Place │  📜 AWS Cert │  ⭐ 500 Stars │
│  Hackathon   │  Solutions   │  GitHub Repo │
│  2024        │  Architect   │  open-source │
└──────────────┴──────────────┴──────────────┘
```

---

### 3.8 Interactive Features (Farqli va Esda Qoladigan Element)

**Variant A: Terminal / CLI Rejimi** *(Tavsiya etiladi)*

Sahifa pastida yashirin terminal — `Ctrl+K` yoki maxsus tugma bilan ochiladi.

```bash
$ help
Available commands:
  about       → About me
  skills      → Tech stack
  projects    → Loyihalar ro'yxati
  contact     → Aloqa ma'lumotlari
  hire        → "Available" statusni ko'rish
  github      → GitHub profilni ochish
  clear       → Terminalda tozalash

$ projects --filter=backend
Loading projects...
[ ✓ ] API Gateway         Node.js | 2024
[ ✓ ] Real-time Chat      WebSocket + Redis | 2023
[ ✓ ] Auth Microservice   JWT + OAuth2 | 2023

$ hire
● Status: Available for new projects
  Location: Remote (GMT+5)
  Start date: Immediate
  Contact: ali@example.com
```

**Texnik amalga oshirish:**
- Custom React component — `<Terminal />`
- Command registry — `Map<string, CommandHandler>` pattern
- Framer Motion bilan smooth open/close animatsiya
- Keyboard shortcut: `Ctrl+K` yoki `` ` `` (backtick)

**Variant B: Interaktiv Skills Graph** *(Qo'shimcha)*
- D3.js yoki custom SVG bilan texnologiyalar orasidagi aloqani ko'rsatuvchi graph

---

### 3.9 Contact & Footer

**Aloqa Formasi Tuzilishi:**

```
┌─────────────────────────────────────────┐
│  📨 Bog'laning                          │
│                                         │
│  Ism ________________________________   │
│  Email ______________________________   │
│  Mavzu [Dropdown: Job Offer / Project   │
│          / Collaboration / Other]       │
│  Xabar _______________________________  │
│         _______________________________  │
│                                         │
│  [✉ Xabar Yuborish]                    │
│                                         │
│  Yoki to'g'ridan-to'g'ri:              │
│  📱 Telegram  💼 LinkedIn  📧 Email    │
└─────────────────────────────────────────┘
```

**Backend integratsiya opsiyalari:**

| Opsiya | Afzalliklari | Kamchiliklari |
|--------|-------------|---------------|
| **EmailJS** | Backend kerak yo'q, bepul | Rate limiting cheklangan |
| **Resend API** | Professional, developer-friendly | API key kerak |
| **Telegram Bot API** | Mobil bildirishnoma | Bot setup kerak |
| **Formspree** | Eng oddiy, bepul tier | Branding |

> **Tavsiya:** EmailJS (birlamchi) + Telegram Bot webhook (bildirishnoma uchun) kombinatsiyasi.

**Telegram Bot Bildirishnoma Logikasi:**
```
Foydalanuvchi form → EmailJS (email jo'natadi) → Vercel Serverless Function → Telegram Bot API → Admin Telegram ga xabar keladi
```

**Footer Tuzilishi:**
```
┌──────────────────────────────────────────────────┐
│  <AliDev />                                       │
│  Fullstack Engineer · Remote · GMT+5             │
│                                                  │
│  [GitHub] [Telegram] [LinkedIn] [X/Twitter]      │
│                                                  │
│  © 2026 — MIT License · Built with Next.js       │
│  Lighthouse: ⚡ 98/100                            │
└──────────────────────────────────────────────────┘
```

---

## 4. NOFUNKSIONAL TALABLAR

### 4.1 Xavfsizlik

| Xavf | Yechim | Amalga oshirish |
|------|--------|-----------------|
| **Form spam** | hCaptcha yoki Cloudflare Turnstile | Client-side widget |
| **Rate limiting** | IP-based limiting | Vercel Edge Middleware |
| **XSS** | React avtomatik escaping + DOMPurify (MDX uchun) | Kutubxona |
| **Environment secrets** | `.env.local` + Vercel Env Vars | Hech qachon client-side |
| **Hotlink Protection** | Vercel Headers config | `next.config.js` |

**`next.config.js` security headers:**
```javascript
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control',   value: 'on' },
  { key: 'X-XSS-Protection',         value: '1; mode=block' },
  { key: 'X-Frame-Options',          value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options',   value: 'nosniff' },
  { key: 'Referrer-Policy',          value: 'origin-when-cross-origin' },
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; img-src *; script-src 'self' 'unsafe-eval'"
  }
];
```

### 4.2 Performance va Optimallashtirish

**Asset Optimizatsiya Strategiyasi:**
- Barcha rasmlar: WebP format, max 200KB
- GIF demolar: Video (MP4/WebM) formatiga konvertatsiya — 5-10x kichikroq
- SVG ikonkalar: Inline yoki sprite
- Fontlar: `next/font` orqali preload, `font-display: swap`
- Bundle analyzer: `@next/bundle-analyzer` orqali monitoring

**Lazy Loading Strategiyasi:**
```
Immediate load:  Hero, Navbar (LCP uchun muhim)
Deferred load:   Projects GIF-lar, About rasm
On-demand:       Terminal komponenti (foydalanuvchi ochganda)
```

**`next.config.js` image domains:**
```javascript
images: {
  domains: ['github.com', 'avatars.githubusercontent.com'],
  formats: ['image/avif', 'image/webp'],
}
```

### 4.3 SEO va Open Graph

**`layout.tsx` metadata konfiguratsiyasi:**
```typescript
export const metadata: Metadata = {
  title: 'Ali Dev | Fullstack Engineer',
  description: 'Node.js · Python · React bilan ishonchli backend tizimlar va fullstack ilovalar quradigan muhandis.',
  keywords: ['fullstack developer', 'backend engineer', 'Node.js', 'Python', 'React', 'portfolio'],
  authors: [{ name: 'Ali Dev' }],
  openGraph: {
    type: 'website',
    url: 'https://alidev.uz',
    title: 'Ali Dev | Fullstack Engineer',
    description: 'Backend · API · Fullstack — Remote Ready',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ali Dev | Fullstack Engineer',
    description: 'Backend · API · Fullstack — Remote Ready',
    images: ['/og-image.png'],
  },
};
```

**OG Image (1200×630px):**
- Statik PNG rasm: Professional dizayn, ism, lavozim, asosiy texnologiyalar
- Yoki: `@vercel/og` bilan dynamic OG image (Vercel Edge Function)

**Robots va Sitemap:**
```
/public/robots.txt    → Barcha crawlerlar uchun
/app/sitemap.ts       → Dynamic sitemap (Next.js built-in)
```

### 4.4 Loyiha Fayl Strukturasi

```
portfolio/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout + metadata
│   ├── page.tsx                  # Asosiy sahifa
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx          # Individual loyiha sahifasi
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   └── sitemap.ts                # SEO sitemap
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ThemeProvider.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   ├── ui/                       # Qayta ishlatiladigan UI komponentlar
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── SkillChip.tsx
│   │   ├── Timeline.tsx
│   │   └── Terminal.tsx
│   └── common/
│       ├── AnimatedSection.tsx   # Scroll-triggered wrapper
│       ├── ScrollProgress.tsx
│       └── SectionHeader.tsx
│
├── data/                         # Barcha kontent ma'lumotlari
│   ├── projects.ts
│   ├── skills.ts
│   ├── experience.ts
│   └── personal.ts
│
├── lib/                          # Yordamchi funksiyalar
│   ├── utils.ts                  # cn(), formatDate(), etc.
│   ├── constants.ts
│   └── validations.ts            # Zod schemas (form validation)
│
├── hooks/                        # Custom React hooks
│   ├── useScrollSpy.ts           # Aktiv nav section
│   ├── useTheme.ts
│   └── useTerminal.ts
│
├── public/
│   ├── cv.pdf                    # CV fayl
│   ├── og-image.png              # Open Graph rasm (1200×630)
│   ├── favicon.ico
│   └── images/
│       └── projects/             # Loyiha rasmlari (WebP)
│
├── styles/
│   └── globals.css               # Tailwind directives + custom CSS vars
│
├── types/
│   └── index.ts                  # Global TypeScript types
│
├── .env.local                    # API keys (git ignore)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 5. BOSQICHMA-BOSQICH ISH REJASI (Sprint Roadmap)

### Sprint 0: Tayyorgarlik (1-2 kun)

- [ ] GitHub repository yaratish (portfolio nomi + Private/Public qaror)
- [ ] Next.js 14 + TypeScript + Tailwind loyihasini yaratish
  ```bash
  npx create-next-app@latest portfolio --typescript --tailwind --app --src-dir
  ```
- [ ] Zaruriy paketlarni o'rnatish (framer-motion, next-themes, lucide-react, react-icons)
- [ ] Tailwind konfiguratsiyasi: rang palitrasini sozlash
- [ ] Vercel bilan GitHub repository ulash
- [ ] Custom domain sozlash

**Deliverable:** "Hello World" production-da ishlaydi.

---

### Sprint 1: UI Foundation va Dizayn Tizimi (3-5 kun)

- [ ] `globals.css` — CSS custom properties (ranglar, fontlar, spacing tokens)
- [ ] Tailwind `tailwind.config.ts` — kengaytirilgan rang palitra
- [ ] `ThemeProvider` komponenti (dark/light mode)
- [ ] `Button`, `Badge`, `SectionHeader` baza komponentlari
- [ ] `AnimatedSection` wrapper (Framer Motion + Intersection Observer)
- [ ] `Navbar` komponenti: navigatsiya, theme switcher, status badge, mobile menu
- [ ] `Footer` komponenti
- [ ] Responsivlik tekshirish (mobile, tablet, desktop)

**Deliverable:** Bo'sh lekin chiroyli sahifa, working navbar va footer.

---

### Sprint 2: Asosiy Bo'limlar (5-7 kun)

- [ ] **Hero Section:** Typewriter, CTA tugmalar, statistika counters
- [ ] **About Section:** 2-ustunli layout, matn va rasm
- [ ] **Skills Section:** Kategoriyalangan chip-lar, ikonkalar, filter tabs
- [ ] **Experience Section:** Vertikal timeline, hover animatsiyalar
- [ ] `data/skills.ts` — barcha skills ma'lumotlari
- [ ] `data/experience.ts` — barcha tajriba ma'lumotlari

**Deliverable:** Animatsion, content-to'la sahifaning 70%.

---

### Sprint 3: Projects va Interaktiv Elementlar (5-7 kun)

- [ ] **Projects Section:** Grid layout, filter tabs, projekt kartochkalar
- [ ] `ProjectCard` komponenti (rasm, problem/solution, tech badges, linklar)
- [ ] `data/projects.ts` — barcha loyihalar (kamida 3-5 ta)
- [ ] Loyiha rasmlarini tayyorlash (screenshotlar → WebP konvertatsiya)
- [ ] (Ixtiyoriy) `/projects/[slug]` individual sahifalar
- [ ] **Terminal komponenti** — CLI interaktiv rejim
- [ ] Barcha animatsiyalarni final tuning

**Deliverable:** To'liq funksional portfolio. Ichki demo tayyor.

---

### Sprint 4: Backend, SEO, Test va Deploy (3-5 kun)

**Aloqa integratsiyasi:**
- [ ] `ContactForm` komponenti (react-hook-form + Zod validation)
- [ ] EmailJS sozlash va test
- [ ] (Ixtiyoriy) Telegram bot webhook — `/api/contact/route.ts`
- [ ] Form rate limiting — Vercel middleware
- [ ] hCaptcha / Cloudflare Turnstile spam himoyasi

**SEO va Texnik:**
- [ ] `metadata` konfiguratsiyasi barcha sahifalarga
- [ ] OG Image yaratish (Figma yoki Vercel OG)
- [ ] `robots.txt` va `sitemap.ts`
- [ ] Security headers (`next.config.js`)
- [ ] Google Analytics / Vercel Analytics

**Testing va Optimizatsiya:**
- [ ] Lighthouse audit: 95+ ball maqsad
- [ ] Core Web Vitals tekshirish
- [ ] Barcha linklar tekshirish (GitHub, Live Demo)
- [ ] Mobile testing (iOS Safari, Android Chrome)
- [ ] Cross-browser testing (Chrome, Firefox, Safari)
- [ ] `CV.pdf` fayl yuklanishini tekshirish

**Final Deploy:**
- [ ] Production deploy va monitoring
- [ ] Uptime monitoring sozlash (Vercel avtomatik)

**Deliverable:** 🚀 Ishga tayyor, 95+ Lighthouse, production portfolio.

---

## 6. QABUL MEZONLARI (Acceptance Criteria)

Loyiha muvaffaqiyatli deb hisoblanadi, quyidagi shartlar bajarilganda:

| # | Mezon | Tekshirish usuli |
|---|-------|-----------------|
| 1 | Lighthouse Performance ≥ 95 | `npm run build && lighthouse` |
| 2 | Lighthouse SEO ≥ 95 | Lighthouse audit |
| 3 | Lighthouse Accessibility ≥ 90 | Lighthouse audit |
| 4 | Mobile-first responsiv | Chrome DevTools, real qurilma |
| 5 | Dark / Light mode switching | Manual test |
| 6 | Contact form ishlaydi (email keladi) | Integration test |
| 7 | CV.pdf yuklanadi | Manual test |
| 8 | GitHub va Live Demo linklari ishlaydi | Manual test |
| 9 | OG Image to'g'ri ko'rinadi | opengraph.xyz test tool |
| 10 | Terminal rejim ishlaydi | Manual test |

---

## 7. TEXNIK QARZ VA KELAJAK REJASI (Technical Debt & Future Roadmap)

**v2.0 (Keyingi bosqich):**
- [ ] Blog bo'limi (MDX asosida)
- [ ] Admin panel — loyihalarni dynamic boshqarish (Sanity CMS yoki Contentful)
- [ ] I18n (ko'p tilli: O'zbekcha / Inglizcha)
- [ ] Dark/Light yonida Auto (OS preference) rejimi
- [ ] Visitor analytics dashboard (Vercel Analytics)
- [ ] "Now Playing" Spotify widget

**v3.0:**
- [ ] AI-powered chat assistant ("Portfolio'im haqida savol bering")
- [ ] 3D elementlar (Three.js) — ehtiyotkorlik bilan, performance uchun

---

*Hujjat muallifi: Lead Software Architect · Versiya 1.0.0 · 2026-08-25*
*Barcha huquqlar himoyalangan. Ushbu TZ faqat loyiha egasi uchun tayyorlangan.*
