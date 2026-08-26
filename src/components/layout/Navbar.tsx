import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Terminal, Menu, X, Send } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { personalData } from '../../data/personal';

interface NavbarProps {
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal }) => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Haqimda', href: '#about' },
    { label: 'Texnologiyalar', href: '#skills' },
    { label: 'Loyihalar', href: '#projects' },
    { label: 'Tajriba', href: '#experience' },
    { label: 'Aloqa', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-xl border-b border-borderLight dark:border-borderDark shadow-lg'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyanAccent to-violetAccent p-[1.5px] shadow-glow-cyan">
            <div className="w-full h-full bg-background-light dark:bg-background-dark rounded-[7px] flex items-center justify-center font-mono font-bold text-sm text-cyan-600 dark:text-cyanAccent group-hover:bg-transparent group-hover:text-black dark:group-hover:text-black transition">
              &lt;/&gt;
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-mono font-bold text-sm tracking-tight text-slate-900 dark:text-white">
              {personalData.name}
            </span>
            <span className="text-[10px] font-mono text-cyan-600 dark:text-cyanAccent">
              System Architect
            </span>
          </div>
        </a>

        {/* Status Badge (Desktop) */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Available for new projects</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-xs lg:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyanAccent hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-lg transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Interactive Terminal Trigger Button */}
          <button
            onClick={onOpenTerminal}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-900/80 border border-borderLight dark:border-borderDark text-slate-700 dark:text-slate-300 hover:border-cyanAccent/50 hover:text-cyanAccent transition shadow-sm"
            title="Terminalni ochish (Ctrl + K)"
          >
            <Terminal className="w-3.5 h-3.5 text-cyanAccent" />
            <span>CLI</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-slate-200 dark:bg-slate-800 rounded text-slate-500">
              Ctrl+K
            </kbd>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900/80 border border-borderLight dark:border-borderDark text-slate-700 dark:text-slate-300 hover:text-cyanAccent transition"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Resume CTA */}
          <a
            href="#contact"
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-cyanAccent text-slate-950 hover:opacity-90 shadow-glow-cyan transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Bog'lanish</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-slate-700 dark:text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-borderLight dark:border-borderDark bg-surface-light dark:bg-surface-dark px-4 py-4 space-y-2 shadow-2xl"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Available for new projects</span>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-cyanAccent hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-lg"
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-mono bg-slate-900 border border-cyanAccent/30 text-cyanAccent"
            >
              <Terminal className="w-4 h-4" />
              Terminal / CLI rejimini ochish
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
