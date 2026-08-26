import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { Server, Shield, Zap, Code2, Layers } from 'lucide-react';
import { personalData } from '../../data/personal';

export const About: React.FC = () => {
  const principles = [
    {
      icon: <Server className="w-5 h-5 text-cyanAccent" />,
      title: "System Design & Scalability",
      description: "Tizimni yuklama 10 barobar oshganda ham o'zini yo'qotmaydigan, gorizontal kengayuvchan (horizontal scaling) qilib loyihalash."
    },
    {
      icon: <Layers className="w-5 h-5 text-violet-400" />,
      title: "Clean & Hexagonal Architecture",
      description: "Biznes mantiqni (core domain) ma'lumotlar bazasi va frameworklardan to'liq ajratib, oson testlanadigan va qo'llab-quvvatlanadigan qilish."
    },
    {
      icon: <Zap className="w-5 h-5 text-emerald-400" />,
      title: "High-Throughput & Low-Latency",
      description: "Keshlash (Redis), connection pooling va asinxron I/O orqali millisekund darajasidagi tezkor API lar taqdim etish."
    },
    {
      icon: <Shield className="w-5 h-5 text-amber-400" />,
      title: "Security & Zero Trust",
      description: "JWT/OAuth2, Role-based Access Control (RBAC), SQL injection va DDoS xavfsizlik himoyasini arxitekturaning poydevoriga aylantirish."
    }
  ];

  return (
    <section id="about" className="py-20 relative z-10 border-t border-borderLight dark:border-borderDark/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow="01 // FALSAFA VA YONDASHUV"
          title="Muhandislik Falsafam va"
          titleGradient="Arxitektura Yondashuvim"
          description="Kodni shunchaki yozish emas, balki biznes ehtiyojlarini barqaror, o'lchanadigan va oson boshqariladigan dasturiy ta'minotga aylantirish san'ati."
        />

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Left Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 md:p-8 rounded-2xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyanAccent/10 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-cyan-600 dark:text-cyanAccent" />
                <span>"Kod — vosita, arxitektura — poydevor"</span>
              </h3>

              <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  Mening dasturiy ta'minot yaratishdagi asosiy qoidam — <strong>ortiqcha murakkabliksiz eng samarali natijaga erishish</strong>. Har qanday murakkab biznes muammosini kichik, mustaqil va tushunarli modullarga ajratish orqali yechish tarafdoriman.
                </p>
                <p>
                  So'nggi yillarda asosiy e'tiborimni <strong>Go, Node.js, Python, PostgreSQL va Next.js</strong> ekotizimida yuqori yuklamali (high-load) tizimlar, moliyaviy tranzaksion agregatorlar va real-time servislar qurishga qaratdim.
                </p>
              </div>

              {/* Quick Spec List */}
              <div className="mt-6 pt-6 border-t border-borderLight dark:border-borderDark/80 grid grid-cols-2 gap-3 text-xs font-mono">
                <div>
                  <span className="text-slate-400 block">Ishlash formati:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Remote / Full-time / B2B</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Vaqt mintaqasi:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{personalData.timezone} (Moslashuvchan)</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Asosiy yo'nalish:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Backend & Distributed Systems</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Dasturlash stili:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Clean, Typed & Tested</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 4 Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {principles.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark hover:border-cyanAccent/40 transition group shadow-sm hover:shadow-glow-cyan"
              >
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 inline-block mb-4 group-hover:scale-110 transition duration-300">
                  {item.icon}
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyanAccent transition">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
