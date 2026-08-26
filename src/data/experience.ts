import { ExperienceItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    period: "2023 — Hozirgi vaqtgacha",
    role: "Lead Backend & Distributed Systems Engineer",
    company: "Apex Tech Labs",
    location: "Tashkent / Remote",
    type: "Full-time",
    description: "Katta hajmdagi moliyaviy va logistika mahsulotlari uchun backend arxitekturasini loyihalashtirish, mikroservislarni orkestratsiya qilish va 7 kishilik muhandislar jamoasiga texnik yetakchilik.",
    highlights: [
      "Tranzaksiyalar tezligini 45% ga oshirish va infratuzilma xarajatlarini 30% ga kamaytirishga erishildi",
      "Event-driven Kafka streaming tizimini noldan muvaffaqiyatli joriy qilindi",
      "Kompaniya bo'ylab qat'iy Code Review, CI/CD va Test-Driven Development (TDD) standartlari o'rnatildi"
    ],
    technologies: ["Go", "Node.js", "PostgreSQL", "Kafka", "Redis", "Docker", "Kubernetes", "AWS"]
  },
  {
    period: "2021 — 2023",
    role: "Senior Fullstack Engineer",
    company: "Global Digital Solutions",
    location: "Tashkent",
    type: "Full-time",
    description: "Xalqaro mijozlar uchun Enterprise darajasidagi web ilovalar, SaaS platformalar va integratsiya shlyuzlarini yaratish.",
    highlights: [
      "12+ ta yirik mijoz loyihalari o'z vaqtida va nol kritik xatolik bilan yetkazib berildi",
      "Next.js va REST/GraphQL API arxitekturasi orqali frontend yuklanish tezligi 2.2 baravar yaxshilandi",
      "Junior va Middle dasturchilar uchun ichki mentorlik dasturini yo'lga qo'ydi"
    ],
    technologies: ["TypeScript", "React", "Next.js", "Python", "FastAPI", "MongoDB", "Tailwind CSS"]
  },
  {
    period: "2019 — 2021",
    role: "Backend Developer",
    company: "NextGen Software",
    location: "Tashkent",
    type: "Full-time",
    description: "E-commerce platformalari va Telegram avtomatizatsiya botlari uchun server tomoni funksionalini yozish va ma'lumotlar bazasi modellarini yaratish.",
    highlights: [
      "50,000+ foydalanuvchiga ega Telegram bot infratuzilmasini sozlash",
      "Murakkab SQL so'rovlarini optimallashtirib, DB response time 60% ga pasaytirildi"
    ],
    technologies: ["Python", "Django", "PostgreSQL", "Redis", "Nginx", "Linux"]
  }
];
