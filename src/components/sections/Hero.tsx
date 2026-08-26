import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal, Check, Copy, ShieldCheck, Zap, Database, GitBranch } from 'lucide-react';
import { personalData } from '../../data/personal';

interface HeroProps {
  onOpenTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal }) => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % personalData.titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const copyQuickCommand = () => {
    navigator.clipboard.writeText('npx alidev@latest');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono bg-cyanAccent/10 border border-cyanAccent/30 text-cyan-600 dark:text-cyanAccent shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-cyanAccent animate-pulse" />
              <span>Salom, men {personalData.name} — Fullstack Muhandis</span>
            </motion.div>

            {/* Main Headline with Animated Rotating Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Ishonchli va Tezkor{' '}
                <span className="block h-[1.3em] overflow-hidden">
                  <motion.span
                    key={currentTitleIndex}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -40, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="block gradient-text-cyan"
                  >
                    {personalData.titles[currentTitleIndex]}
                  </motion.span>
                </span>
              </h1>
            </motion.div>

            {/* Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Yuqori yuklamali backend tizimlari, mikroservislar va modern frontend platformalari. Har bir loyihada{' '}
              <span className="text-cyan-600 dark:text-cyanAccent font-medium">99.9% Uptime</span>, optimal arxitektura va toza kod kafolati.
            </motion.p>

            {/* Quick npx command bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex items-center justify-center lg:justify-start"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-light dark:bg-[#11131c] border border-borderLight dark:border-borderDark font-mono text-xs text-slate-700 dark:text-slate-300 shadow-sm">
                <span className="text-emerald-500 font-bold">$</span>
                <span>npx alidev@latest</span>
                <button
                  onClick={copyQuickCommand}
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-cyanAccent transition ml-1"
                  title="Nusxalash"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-cyanAccent text-slate-950 font-semibold text-sm hover:opacity-90 shadow-glow-cyan flex items-center gap-2 transition group"
              >
                <span>Loyihalarni Ko'rish</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-surface-light dark:bg-surface-dark hover:bg-surfaceHover-light dark:hover:bg-surfaceHover-dark text-slate-800 dark:text-white font-semibold text-sm border border-borderLight dark:border-borderDark flex items-center gap-2 transition shadow-sm"
              >
                <Download className="w-4 h-4 text-cyan-600 dark:text-cyanAccent" />
                <span>Rezyumeni Yuklash (CV)</span>
              </a>

              <button
                onClick={onOpenTerminal}
                className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-slate-700 dark:text-slate-300 hover:border-cyanAccent/40 hover:text-cyanAccent flex items-center gap-2 text-sm font-mono transition"
              >
                <Terminal className="w-4 h-4 text-cyanAccent" />
                <span>CLI Mode</span>
              </button>
            </motion.div>

            {/* Key Metrics Counter Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-borderLight dark:border-borderDark/60 max-w-lg mx-auto lg:mx-0"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                  {personalData.yearsOfExperience}+ <span className="text-cyan-600 dark:text-cyanAccent text-base font-normal">yil</span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Amaliy tajriba</p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                  {personalData.completedProjects}+ <span className="text-violet-500 text-base font-normal">loyiha</span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Muvaffaqiyatli topshirilgan</p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                  {personalData.githubCommits}+ <span className="text-emerald-500 text-base font-normal">commit</span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">GitHub faolligi</p>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Interactive Code & Architecture Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-surface-light dark:bg-[#0e1017] border border-borderLight dark:border-borderDark p-1 shadow-2xl overflow-hidden group">
              
              {/* Subtle top glow bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyanAccent to-violetAccent" />

              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-[#141622] rounded-t-xl border-b border-borderLight dark:border-borderDark/80">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <GitBranch className="w-3.5 h-3.5 text-cyanAccent" />
                  <span>architect.spec.ts</span>
                </div>
                <div className="w-4" />
              </div>

              {/* Code Snippet Content */}
              <div className="p-5 font-mono text-xs leading-relaxed overflow-x-auto text-slate-800 dark:text-slate-300 space-y-2 bg-slate-50 dark:bg-[#0a0b10]">
                <div>
                  <span className="text-violet-600 dark:text-violet-400">const</span>{' '}
                  <span className="text-cyan-600 dark:text-cyanAccent font-bold">engineer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-slate-500">name:</span> <span className="text-emerald-600 dark:text-emerald-400">"{personalData.name}"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-500">role:</span> <span className="text-emerald-600 dark:text-emerald-400">"Backend & Fullstack Architect"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-500">coreStrengths:</span> [
                  <div className="pl-4 text-amber-600 dark:text-amber-300">
                    "High-Throughput Distributed Systems",<br />
                    "Kafka & Event-Driven Pipelines",<br />
                    "Database Partitioning & Query Tuning",<br />
                    "Zero-Downtime CI/CD Infras"
                  </div>
                  ],
                </div>
                <div className="pl-4">
                  <span className="text-slate-500">status:</span> <span className="text-emerald-500 font-semibold">"Ready for High-Impact Projects"</span>
                </div>
                <div>&#125;;</div>

                <div className="pt-2 border-t border-borderLight dark:border-borderDark/60 text-slate-500">
                  <span className="text-slate-400">// System Health check</span>
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>All microservices operational (99.99%)</span>
                  </div>
                </div>
              </div>

              {/* Floating Architecture Pills */}
              <div className="p-4 bg-slate-100 dark:bg-[#12141e] border-t border-borderLight dark:border-borderDark flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono bg-cyanAccent/10 text-cyan-600 dark:text-cyanAccent border border-cyanAccent/20">
                  <Zap className="w-3 h-3" /> Microservices
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono bg-violetAccent/10 text-violet-600 dark:text-violet-400 border border-violetAccent/20">
                  <Database className="w-3 h-3" /> High-Load DB
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono bg-emeraldAccent/10 text-emerald-600 dark:text-emerald-400 border border-emeraldAccent/20">
                  <ShieldCheck className="w-3 h-3" /> Clean Code
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
