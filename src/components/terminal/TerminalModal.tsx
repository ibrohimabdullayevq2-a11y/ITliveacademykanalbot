import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, CornerDownLeft } from 'lucide-react';
import { personalData } from '../../data/personal';
import { skillsData } from '../../data/skills';
import { projectsData } from '../../data/projects';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistoryItem {
  command: string;
  output: React.ReactNode;
  timestamp: string;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-cyanAccent font-semibold">⚡ AliDev Interactive Shell (v2.4.0-release)</p>
          <p className="text-slate-400">Tizimga xush kelibsiz! Mavjud buyruqlarni ko'rish uchun <span className="text-amber-400 font-mono">help</span> deb yozing.</p>
          <p className="text-xs text-slate-500">Maslahat: "projects", "skills", "hire", yoki "cat cv" buyruqlarini sinab ko'ring.</p>
        </div>
      ),
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    const time = new Date().toLocaleTimeString();

    if (!trimmed) return;

    let outputNode: React.ReactNode = null;

    switch (trimmed) {
      case 'help':
        outputNode = (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono py-1">
            <div className="flex gap-2"><span className="text-cyanAccent font-bold w-20">about</span> <span className="text-slate-400">Muhandis va falsafa haqida</span></div>
            <div className="flex gap-2"><span className="text-cyanAccent font-bold w-20">skills</span> <span className="text-slate-400">Barcha texnologiyalar steki</span></div>
            <div className="flex gap-2"><span className="text-cyanAccent font-bold w-20">projects</span> <span className="text-slate-400">Loyiha va arxitekturalar</span></div>
            <div className="flex gap-2"><span className="text-cyanAccent font-bold w-20">hire</span> <span className="text-slate-400">Ishga qabul qilish / status</span></div>
            <div className="flex gap-2"><span className="text-cyanAccent font-bold w-20">contact</span> <span className="text-slate-400">Aloqa ma'lumotlari</span></div>
            <div className="flex gap-2"><span className="text-cyanAccent font-bold w-20">cat cv</span> <span className="text-slate-400">CV rezyumeni ko'rish</span></div>
            <div className="flex gap-2"><span className="text-cyanAccent font-bold w-20">clear</span> <span className="text-slate-400">Ekranni tozalash</span></div>
            <div className="flex gap-2"><span className="text-cyanAccent font-bold w-20">exit</span> <span className="text-slate-400">Terminalni yopish</span></div>
          </div>
        );
        break;

      case 'about':
        outputNode = (
          <div className="space-y-2 text-slate-300 text-xs md:text-sm">
            <p className="text-cyanAccent font-semibold">{personalData.name} — {personalData.titles[0]}</p>
            <p>{personalData.bio}</p>
            <p className="text-slate-400">📍 Manzil: {personalData.location} | Vaqt mintaqasi: {personalData.timezone}</p>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-2 text-xs font-mono">
            {skillsData.map((cat, idx) => (
              <div key={idx} className="border-l-2 border-cyanAccent/40 pl-2">
                <span className="text-cyanAccent font-semibold">{cat.category}:</span>
                <p className="text-slate-300 mt-0.5">{cat.skills.map(s => `${s.name} [${s.level}]`).join(' • ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-2 text-xs font-mono">
            <p className="text-emeraldAccent font-semibold">⚡ Eng asosiy loyihalar:</p>
            {projectsData.map((proj, idx) => (
              <div key={idx} className="p-2 bg-slate-900/60 rounded border border-slate-800">
                <div className="flex justify-between text-cyanAccent font-bold">
                  <span>{proj.title}</span>
                  <span className="text-slate-500">[{proj.category.toUpperCase()}]</span>
                </div>
                <p className="text-slate-300 mt-1">{proj.tagline}</p>
                <p className="text-slate-400 text-[11px] mt-1">Stack: {proj.techStack.join(', ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'hire':
        outputNode = (
          <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded text-xs space-y-1">
            <p className="text-emerald-400 font-bold text-sm">● Status: Available for Immediate Hire / Contract</p>
            <p className="text-slate-300">Senior Fullstack / Backend / System Architect rollari uchun ochiqman.</p>
            <p className="text-slate-400">To'g'ridan-to'g'ri aloqa: <span className="text-cyanAccent font-mono">{personalData.socials.email}</span></p>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <p>✉️ Email: <span className="text-cyanAccent">{personalData.socials.email}</span></p>
            <p>📱 Telegram: <a href={personalData.socials.telegram} target="_blank" rel="noreferrer" className="text-cyanAccent underline">@alidev</a></p>
            <p>💼 LinkedIn: <a href={personalData.socials.linkedin} target="_blank" rel="noreferrer" className="text-cyanAccent underline">{personalData.socials.linkedin}</a></p>
            <p>🐙 GitHub: <a href={personalData.socials.github} target="_blank" rel="noreferrer" className="text-cyanAccent underline">{personalData.socials.github}</a></p>
          </div>
        );
        break;

      case 'cat cv':
      case 'cv':
        outputNode = (
          <div className="space-y-2 text-xs font-mono">
            <p className="text-amber-400 font-bold">📄 CURRICULUM VITAE — ALI DEV</p>
            <p className="text-slate-300">5+ yillik Fullstack & Backend muhandisligi. High-load, event-driven tizimlar, REST/gRPC API lar, React/Next.js interfeyslari.</p>
            <div className="pt-1">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-block px-3 py-1 bg-cyanAccent/20 text-cyanAccent border border-cyanAccent/40 rounded hover:bg-cyanAccent/30"
              >
                Aloqa bo'limiga o'tish →
              </a>
            </div>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      case 'sudo':
      case 'sudo rm -rf /':
        outputNode = (
          <p className="text-rose-400 font-mono text-xs">
            Permission denied: You are in guest read-only mode! 😉 Lekin siz bilan ishlashdan mamnun bo'laman.
          </p>
        );
        break;

      default:
        outputNode = (
          <p className="text-rose-400 text-xs font-mono">
            Buyruq topilmadi: "{cmdStr}". Barcha mavjud buyruqlarni ko'rish uchun <span className="text-cyanAccent font-bold">help</span> deb yozing.
          </p>
        );
    }

    setHistory(prev => [
      ...prev,
      {
        command: cmdStr,
        output: outputNode,
        timestamp: time
      }
    ]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-3xl h-[520px] bg-[#0c0d14] border border-cyanAccent/30 rounded-xl shadow-2xl overflow-hidden flex flex-col font-mono text-sm relative"
          >
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#131520] border-b border-slate-800 select-none">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer hover:opacity-100" onClick={onClose} />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 cursor-pointer" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 cursor-pointer" />
                <span className="ml-2 text-xs text-slate-400 flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-cyanAccent" />
                  guest@alidev-core:~ (zsh)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  title="Yopish (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 scanline text-slate-200">
              {history.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="text-emeraldAccent font-semibold">➜</span>
                    <span className="text-cyanAccent font-semibold">alidev-core</span>
                    <span className="text-slate-500 font-mono">({item.timestamp})</span>
                    <span className="text-slate-100 font-bold">$ {item.command}</span>
                  </div>
                  <div className="pl-4">{item.output}</div>
                </div>
              ))}

              <div ref={bottomRef} />
            </div>

            {/* Terminal Prompt Input */}
            <div className="p-3 bg-[#131520] border-t border-slate-800 flex items-center gap-2">
              <span className="text-emeraldAccent font-bold">➜</span>
              <span className="text-cyanAccent text-xs font-semibold">guest@alidev:$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Buyruq kiriting (masalan: help)..."
                className="flex-1 bg-transparent border-none outline-none text-slate-100 text-sm font-mono placeholder:text-slate-600"
                autoFocus
              />
              <button
                onClick={() => handleCommand(input)}
                className="px-2.5 py-1 text-xs bg-cyanAccent/10 text-cyanAccent border border-cyanAccent/30 rounded hover:bg-cyanAccent/20 flex items-center gap-1 transition"
              >
                <CornerDownLeft className="w-3 h-3" />
                Run
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
