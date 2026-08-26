import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, BarChart3, Layers } from 'lucide-react';
import { Project } from '../../types';

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark rounded-2xl shadow-2xl overflow-hidden my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/70 text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Image */}
          <div className="relative h-64 md:h-80 w-full overflow-hidden bg-slate-900">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-light dark:from-surface-dark via-transparent to-black/40" />

            <div className="absolute bottom-6 left-6 right-6">
              <span className="px-3 py-1 text-xs font-mono font-semibold uppercase tracking-wider rounded-full bg-cyanAccent/20 text-cyan-600 dark:text-cyanAccent border border-cyanAccent/30 backdrop-blur-md">
                {project.category}
              </span>
              <h3 className="mt-2 text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
                {project.title}
              </h3>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 mt-1">
                {project.tagline}
              </p>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 md:p-8 space-y-6">
            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-rose-500/5 dark:bg-rose-500/10 border border-rose-500/20">
                <h4 className="text-sm font-semibold text-rose-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  ⚠️ Muammo & Chaqiriq
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20">
                <h4 className="text-sm font-semibold text-emerald-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Arxitektura Yechimi
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Architecture Highlights */}
            <div className="p-5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-borderLight dark:border-borderDark">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyanAccent" /> Asosiy Arxitektura Detallari
              </h4>
              <ul className="space-y-2">
                {project.architectureDetails.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className="text-cyanAccent font-bold mt-0.5">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metrics */}
            <div className="p-5 rounded-xl bg-cyan-500/5 dark:bg-cyan-500/10 border border-cyan-500/20">
              <h4 className="text-sm font-semibold text-cyan-600 dark:text-cyanAccent uppercase tracking-wider mb-3 flex items-center gap-2">
                <BarChart3 className="w-4 h-4" /> Erishilgan Metrikalar & Natijalar
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-surface-light dark:bg-surface-dark border border-cyan-500/20 text-xs md:text-sm font-medium text-slate-800 dark:text-slate-200">
                    ⚡ {metric}
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Chips */}
            <div>
              <h4 className="text-xs font-mono uppercase text-slate-500 mb-2">Texnologiyalar Steki</h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-borderLight dark:border-borderDark"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-borderLight dark:border-borderDark">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-medium text-sm flex items-center gap-2 transition"
                >
                  <Github className="w-4 h-4" />
                  GitHub Code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2 rounded-lg bg-cyanAccent text-slate-950 font-semibold text-sm hover:opacity-90 shadow-glow-cyan flex items-center gap-2 transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Preview / Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
