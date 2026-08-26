import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { skillsData } from '../../data/skills';
import { CheckCircle2 } from 'lucide-react';
import { SkillLevel } from '../../types';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Hammasi');

  const categories = ['Hammasi', ...skillsData.map((c) => c.category)];

  const filteredCategories =
    selectedCategory === 'Hammasi'
      ? skillsData
      : skillsData.filter((c) => c.category === selectedCategory);

  const getLevelBadgeClass = (level: SkillLevel) => {
    switch (level) {
      case 'Expert':
        return 'bg-cyan-500/15 text-cyan-600 dark:text-cyanAccent border-cyan-500/30';
      case 'Advanced':
        return 'bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30';
      case 'Exploring':
        return 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30';
      default:
        return 'bg-slate-500/15 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <section id="skills" className="py-20 relative z-10 border-t border-borderLight dark:border-borderDark/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow="02 // TEXNOLOGIK STEK"
          title="Foydalaniladigan Texnologiyalar &"
          titleGradient="Muhandislik Qobiliyatlari"
          description="Sun'iy foizlarsiz, real ishlab chiqarish tajribasi va chuqur amaliy bilimga ega bo'lgan toifalangan texnologiyalar matritsasi."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                selectedCategory === cat
                  ? 'bg-cyanAccent text-slate-950 font-semibold shadow-glow-cyan'
                  : 'bg-surface-light dark:bg-surface-dark text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-borderLight dark:border-borderDark'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="space-y-10">
          {filteredCategories.map((catGroup, catIdx) => (
            <motion.div
              key={catGroup.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIdx * 0.1 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-8 bg-cyanAccent" />
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-mono">
                  {catGroup.category}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {catGroup.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark hover:border-cyanAccent/50 transition group shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyanAccent transition">
                          {skill.name}
                        </span>
                        <span
                          className={`px-2 py-0.5 text-[10px] font-mono font-semibold rounded-full border ${getLevelBadgeClass(
                            skill.level
                          )}`}
                        >
                          {skill.level}
                        </span>
                      </div>

                      {skill.description && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                          {skill.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-3 pt-3 border-t border-borderLight dark:border-borderDark/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span className="flex items-center gap-1 text-emerald-500">
                        <CheckCircle2 className="w-3 h-3" /> Production-ready
                      </span>
                      <span>Verified</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
