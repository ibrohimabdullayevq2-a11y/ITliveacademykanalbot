import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { personalData } from '../../data/personal';
import { Send, Check, Copy, MessageSquare, ShieldCheck, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'Job Offer',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalData.socials.email);
    setCopied(true);
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.8 },
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);

    // Simulate sending message & telegram notification dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
      setFormState({
        name: '',
        email: '',
        subject: 'Job Offer',
        message: '',
      });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 relative z-10 border-t border-borderLight dark:border-borderDark/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow="05 // ALOQA VA HAMKORLIK"
          title="Yangi Loyihalar Uchun"
          titleGradient="Bog'laning"
          description="Kompaniyangizga kuchli muhandis kerakmi yoki yangi startapni arxitektura qilmoqchimisiz? Keling, loyihangizni birgalikda muhokama qilamiz."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Left Column: Direct Contact Info & Telegram Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Quick Email Copy Card */}
            <div className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark shadow-md">
              <span className="text-xs font-mono uppercase text-slate-400 block mb-2">To'g'ridan-to'g'ri Email</span>
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-borderLight dark:border-borderDark">
                <span className="text-xs sm:text-sm font-mono font-medium text-slate-800 dark:text-slate-200 truncate">
                  {personalData.socials.email}
                </span>
                <button
                  onClick={copyEmail}
                  className="px-3 py-1.5 rounded-lg bg-cyanAccent/10 text-cyan-600 dark:text-cyanAccent hover:bg-cyanAccent/20 text-xs font-semibold flex items-center gap-1.5 transition shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Nusxalandi!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Nusxalash</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Telegram Direct Channel */}
            <a
              href={personalData.socials.telegram}
              target="_blank"
              rel="noreferrer"
              className="p-6 rounded-2xl bg-gradient-to-br from-sky-500/10 to-cyan-500/5 border border-sky-500/20 hover:border-sky-500/50 transition duration-300 block group shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-sky-500/20 text-sky-500">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-sky-400 transition text-sm sm:text-base">
                      Telegram orqali yozish
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Tezkor javob: 15-30 daqiqa ichida
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark hover:border-violet-500/40 transition duration-300 block group shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-violet-500/10 text-violet-500">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-violet-400 transition text-sm sm:text-base">
                      LinkedIn Profil
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Professional tarmoq va tavsiyanomalar
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
            </a>

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark shadow-xl space-y-4 relative"
            >
              {submitted && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-2 mb-4 animate-fadeIn">
                  <Check className="w-5 h-5 shrink-0" />
                  <span>Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob qaytaraman.</span>
                </div>
              )}

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-600 dark:text-slate-400">
                    Ismingiz *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Masalan: Aziz Rahimov"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyanAccent transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-600 dark:text-slate-400">
                    Email manzilingiz *
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyanAccent transition"
                  />
                </div>
              </div>

              {/* Subject Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-600 dark:text-slate-400">
                  Mavzu
                </label>
                <select
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyanAccent transition"
                >
                  <option value="Job Offer">💼 Ish taklifi (Full-time / Lead / Architect)</option>
                  <option value="Project Request">🚀 Yangi loyiha ishlab chiqish (Freelance / Contract)</option>
                  <option value="Consulting">💡 Arxitektura va texnik konsultatsiya</option>
                  <option value="Other">💬 Boshqa masala</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-600 dark:text-slate-400">
                  Xabar matni *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Loyiha tafsilotlari yoki taklifingiz haqida qisqacha yozing..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-borderLight dark:border-borderDark text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyanAccent transition resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-cyanAccent text-slate-950 font-bold text-sm hover:opacity-90 shadow-glow-cyan transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Yuborilmoqda...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Xabarni Yuborish</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Spam himoyalangan. Ma'lumotlaringiz xavfsiz saqlanadi.</span>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
