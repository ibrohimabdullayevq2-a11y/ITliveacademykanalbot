import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { experienceData } from '../../data/experience';
import { Calendar, MapPin, Award, Trophy, Star, CheckCircle2 } from 'lucide-react';

export const Experience: React.FC = () => {
  const achievements = [
    {
      icon: <Trophy className="w-5 h-5 text-amber-400" />,
      title: "1-o'rin G'olibi",
      sub: "Respublika FinTech Hackathon 2024",
      desc: "Distributed payment gateway arxitekturasi uchun bosh mukofot"
    },
    {
      icon: <Award className="w-5 h-5 text-cyanAccent" />,
      title: "AWS Solutions Architect",
      sub: "Associate Certified (Cloud & Microservices)",
      desc: "Cloud infratuzilma va xavfsizlik bo'yicha xalqaro sertifikat"
    },
    {
      icon: <Star className="w-5 h-5 text-violet-400" />,
      title: "Open Source Contributor",
      sub: "500+ Stars GitHub repositories",
      desc: "Go va Python bo'yicha ochiq kodli kutubxona muallifi"
    }
  ];

  return (
    <section id="experience" className="py-20 relative z-10 border-t border-borderLight dark:border-borderDark/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow="04 // AMALIY KARYERA"
          title="Ish Tajribasi va"
          titleGradient="Kasbiy Yutuqlar"
          description="Har bir lavozimda erishilgan o'lchanadigan natijalar, jamoa yetakchiligi va texnologik xronologiya."
        />

        {/* Timeline Component */}
        <div className="relative max-w-4xl mx-auto mt-12">
          
          {/* Vertical Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-cyanAccent via-violetAccent to-transparent opacity-40" />

          <div className="space-y-12">
            {experienceData.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node / Dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-surface-light dark:bg-[#0c0d14] border-2 border-cyanAccent shadow-glow-cyan flex items-center justify-center z-20">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyanAccent" />
                  </div>

                  {/* Empty spacing for other side */}
                  <div className="hidden sm:block w-1/2" />

                  {/* Experience Card */}
                  <div
                    className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${
                      isEven ? 'sm:pr-10' : 'sm:pl-10'
                    }`}
                  >
                    <div className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark hover:border-cyanAccent/40 transition shadow-md group">
                      
                      {/* Period Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-cyan-600 dark:text-cyanAccent bg-cyanAccent/10 px-2.5 py-1 rounded-full border border-cyanAccent/20">
                          <Calendar className="w-3 h-3" />
                          {item.period}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {item.type}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyanAccent transition">
                        {item.role}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium">
                        <span className="text-slate-800 dark:text-slate-200 font-semibold">{item.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {item.location}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <div className="space-y-1.5 mb-4">
                        {item.highlights.map((hl, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-1 pt-2 border-t border-borderLight dark:border-borderDark/60">
                        {item.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-400 border border-borderLight dark:border-borderDark"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Key Achievements Grid */}
        <div className="mt-20">
          <h3 className="text-center text-xs font-mono uppercase tracking-widest text-slate-500 mb-8">
            // MAXSUS YUTUQLAR VA SERTIFIKATLAR
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark hover:border-cyanAccent/40 transition shadow-sm flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs font-semibold text-cyan-600 dark:text-cyanAccent mt-0.5">
                    {item.sub}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
