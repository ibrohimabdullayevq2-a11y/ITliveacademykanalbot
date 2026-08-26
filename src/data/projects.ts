import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: "fintech-core-api",
    title: "FinTech High-Throughput Core Banking Engine",
    tagline: "Sekundiga 15,000+ tranzaksiyani xatosiz qayta ishlovchi moliyaviy mikroservis arxitekturasi",
    category: "backend",
    problem: "Yuqori yuklama paytida an'anaviy tranzaksiya tizimlarida deadlock, 2x to'lov xatolari va kechikishlar yuzaga kelardi.",
    solution: "Distributed Lock (Redis Redlock), Idempotency Keys va PostgreSQL Row-level locking orqali 99.99% tranzaksiya yaxlitligi ta'minlandi.",
    architectureDetails: [
      "Event-Driven arxitektura: Apache Kafka orqali hisob-kitoblar va audit loglar ajratilgan",
      "Two-Phase Commit (2PC) va Saga Orchestration naqshlari qo'llanilgan",
      "Prometheus & Grafana orqali real-vaqtli latency va throughput monitoringi",
      "Docker & Kubernetes clusterida avtomatik autoscaling (HPA)"
    ],
    techStack: ["Go (Golang)", "FastAPI", "PostgreSQL", "Redis", "Apache Kafka", "Docker", "Grafana"],
    metrics: [
      "15,000+ RPS yuklamada 28ms o'rtacha javob vaqti",
      "0% tranzaksiya dublikatsiyasi va to'liq audit xronologiyasi",
      "99.99% Uptime SLA darajasi"
    ],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com/demo",
    featured: true,
    year: 2024
  },
  {
    id: "omnichannel-ecommerce",
    title: "OmniChannel E-Commerce & Warehouse Sync Engine",
    tagline: "Real-vaqtli ombor qoldig'i, to'lov shlyuzi va analitika bilan to'liq Fullstack platforma",
    category: "fullstack",
    problem: "Mijozlar buyurtma berganda ko'p sonli savdo nuqtalari o'rtasida ombor qoldiqlari kechikib sinxronlashar edi.",
    solution: "WebSocket + Redis Pub/Sub va Server-Sent Events (SSE) orqali har bir ombor harakatini real-vaqtda barcha filiallar ekranida sinxronlashtirish tizimi qurildi.",
    architectureDetails: [
      "Next.js 14 App Router, Server Components va Optimistic UI updates",
      "Stripe, Payme, Click va Uzum to'lov agregatorlari bilan to'g'ridan-to'g'ri integratsiya",
      "Redis Caching layer orqali DB yuklamasi 70% ga kamaytirildi",
      "Elasticsearch orqali millionlab tovarlar ichidan millisekundlarda qidiruv"
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Redis", "Tailwind CSS"],
    metrics: [
      "Oyiga $250K+ tovar aylanmasi qayta ishlanadi",
      "Ombor sinxronizatsiya tezligi 5 soniyadan <80ms ga tushirildi",
      "Lighthouse Performance: 98/100"
    ],
    thumbnail: "https://images.unsplash.com/photo-1556742049-0a67e5572263?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com/demo",
    featured: true,
    year: 2024
  },
  {
    id: "telegram-enterprise-bot",
    title: "Enterprise AI-Driven Telegram Automation Bot",
    tagline: "50,000+ faol foydalanuvchiga xizmat ko'rsatuvchi, sun'iy intellekt integratsiyali avtomatizatsiya boti",
    category: "bot",
    problem: "Mijozlar bilan ishlashda 20+ operator doimiy bir xil savollarga javob berishga vaqt sarflardi.",
    solution: "Aiogram 3 (Python) + OpenAI Vector Database (RAG) asosida aqlli kontekstli avtojavob va to'lov qabul qilish tizimi yaratildi.",
    architectureDetails: [
      "Asinxron Aiogram 3.x va Webhook asosida Nginx orqali so'rovlar marshrutlash",
      "Redis FSM (Finite State Machine) orqali murakkab ko'p bosqichli buyurtma ssenariylari",
      "Celery / Redis orqali ommaviy xabarnomalar (broadcasts) tezligi oshirilgan",
      "PDF hisob-faktura va cheklarni avtomatik generatsiya qilish servisi"
    ],
    techStack: ["Python", "Aiogram 3", "OpenAI API", "PostgreSQL", "Redis", "Docker"],
    metrics: [
      "50,000+ oylik faol foydalanuvchi (MAU)",
      "Operatorlar yuklamasi 85% ga qisqardi",
      "O'rtacha javob qaytarish tezligi 0.4 soniya"
    ],
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com",
    liveUrl: "https://t.me",
    featured: true,
    year: 2023
  },
  {
    id: "distributed-rate-limiter",
    title: "Distributed Token Bucket & Leaky Bucket Rate Limiter",
    tagline: "Mikroservislararo DDoS va haddan tashqari so'rovlarni cheklovchi o'ta yengil kutubxona",
    category: "algorithm",
    problem: "Tarmoqdagi xizmatlar kutilmagan traffic spike (tirbandlik) paytida kaskadli nosozlikka uchrayotgan edi.",
    solution: "Lua script bilan atomar ishlaydigan Redis sliding-window counter va Go da Token Bucket algoritmi ishlab chiqildi.",
    architectureDetails: [
      "Atomic Redis Lua skriptlari orqali race condition bartaraf etilgan",
      "Zero-allocation memory optimization bilan o'ta yuqori throughput",
      "Middleware sifatida Gin, Fiber, Express va FastAPI uchun tayyor paket",
      "Ochiq kodli paket (Open Source) sifatida GitHub da e'lon qilingan"
    ],
    techStack: ["Go (Golang)", "Redis", "Lua", "Algorithms", "Benchmarking"],
    metrics: [
      "100,000+ ops/sec single-node benchmarking natijasi",
      "Memory footprint < 2MB",
      "GitHub da 300+ yulduzcha (stars)"
    ],
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com",
    featured: false,
    year: 2023
  }
];
