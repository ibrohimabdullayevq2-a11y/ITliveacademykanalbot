import React, { useState, useEffect } from 'react';
import { Github, Send, Linkedin, Twitter, Mail, Zap, ArrowUp } from 'lucide-react';
import { personalData } from '../../data/personal';

export const Footer: React.FC = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { timeZone: 'Asia/Tashkent', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-borderLight dark:border-borderDark bg-surface-light dark:bg-[#08090d] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1: Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-lg text-slate-900 dark:text-white">
                &lt;{personalData.name} /&gt;
              </span>
              <span className="px-2 py-0.5 text-[10px] font-mono bg-cyanAccent/10 text-cyan-600 dark:text-cyanAccent rounded border border-cyanAccent/20">
                v2.4 Production
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
              Yuqori yuklamali backend tizimlari, mikroservislar arxitekturasi va zamonaviy web platformalar ishlab chiquvchi muhandis.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-500 pt-2">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Tashkent: {time || '16:00:00'} (GMT+5)
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-cyan-600 dark:text-cyanAccent">
                <Zap className="w-3.5 h-3.5" /> Lighthouse: 98/100
              </span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-3">
              Tezkor O'tish
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-slate-600 dark:text-slate-400 hover:text-cyanAccent transition">Haqimda</a></li>
              <li><a href="#skills" className="text-slate-600 dark:text-slate-400 hover:text-cyanAccent transition">Texnologiyalar</a></li>
              <li><a href="#projects" className="text-slate-600 dark:text-slate-400 hover:text-cyanAccent transition">Loyihalar</a></li>
              <li><a href="#experience" className="text-slate-600 dark:text-slate-400 hover:text-cyanAccent transition">Ish Tajribasi</a></li>
              <li><a href="#contact" className="text-slate-600 dark:text-slate-400 hover:text-cyanAccent transition">Aloqa</a></li>
            </ul>
          </div>

          {/* Col 3: Socials */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-3">
              Ijtimoiy Tarmoqlar
            </h4>
            <div className="flex flex-wrap gap-2">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-slate-700 dark:text-slate-300 hover:text-cyanAccent hover:border-cyanAccent/40 transition"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.telegram}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-slate-700 dark:text-slate-300 hover:text-cyanAccent hover:border-cyanAccent/40 transition"
                title="Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-slate-700 dark:text-slate-300 hover:text-cyanAccent hover:border-cyanAccent/40 transition"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-slate-700 dark:text-slate-300 hover:text-cyanAccent hover:border-cyanAccent/40 transition"
                title="X (Twitter)"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalData.socials.email}`}
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-slate-700 dark:text-slate-300 hover:text-cyanAccent hover:border-cyanAccent/40 transition"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-borderLight dark:border-borderDark/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {personalData.name}. Barcha huquqlar himoyalangan.
          </p>

          <div className="flex items-center gap-4">
            <span>Built with React, TypeScript & Tailwind</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-borderLight dark:border-borderDark hover:text-cyanAccent transition"
              title="Yuqoriga qaytish"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
