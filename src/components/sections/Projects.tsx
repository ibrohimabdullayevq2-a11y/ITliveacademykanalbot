import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../common/SectionHeader';
import { projectsData } from '../../data/projects';
import { Project, ProjectCategory } from '../../types';
import { ExternalLink, Github, ArrowUpRight, Layers } from 'lucide-react';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filterTabs: { label: string; value: ProjectCategory }[] = [
    { label: 'Barchasi', value: 'all' },
    { label: 'Fullstack Ilovalar', value: 'fullstack' },
    { label: 'Backend & Mikroservis', value: 'backend' },
    { label: 'Telegram Botlar', value: 'bot' },
    { label: 'Algoritm & Tizim', value: 'algorithm' },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 relative z-10 border-t border-borderLight dark:border-borderDark/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow="03 // TANLANGAN LOYIHALAR"
          title="Amaliy Tajriba va"
          titleGradient="Arxitektura Keyslari"
          description="Real biznes muammolarini yechish uchun ishlab chiqilgan, yuqori yuklamali va to'liq hujjatlashtirilgan dasturiy loyihalar."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                activeFilter === tab.value
                  ? 'bg-cyanAccent text-slate-950 font-semibold shadow-glow-cyan'
                  : 'bg-surface-light dark:bg-surface-dark text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-borderLight dark:border-borderDark'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl bg-surface-light dark:bg-surface-dark border border-borderLight dark:border-borderDark hover:border-cyanAccent/50 transition duration-300 overflow-hidden flex flex-col justify-between shadow-lg group"
            >
              <div>
                {/* Project Image Header */}
                <div
                  className="relative h-52 w-full overflow-hidden bg-slate-900 cursor-pointer"
                  onClick={() => onSelectProject(project)}
                >
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-light dark:from-surface-dark via-transparent to-black/30" />

                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider rounded-full bg-slate-900/80 text-cyanAccent border border-cyanAccent/30 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Year */}
                  <div className="absolute top-4 right-4 text-xs font-mono text-slate-300 bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {project.year}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3
                      onClick={() => onSelectProject(project)}
                      className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyanAccent transition cursor-pointer flex items-center justify-between"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-medium">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Problem & Solution Compact Box */}
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0e14] border border-borderLight dark:border-borderDark/80 space-y-2 text-xs">
                    <div>
                      <span className="font-semibold text-rose-500">Muammo: </span>
                      <span className="text-slate-600 dark:text-slate-400">{project.problem}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-emerald-500">Yechim: </span>
                      <span className="text-slate-600 dark:text-slate-400">{project.solution}</span>
                    </div>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-borderLight dark:border-borderDark"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 py-4 border-t border-borderLight dark:border-borderDark/80 bg-slate-50/50 dark:bg-[#0c0e14]/50 flex items-center justify-between">
                <button
                  onClick={() => onSelectProject(project)}
                  className="text-xs font-semibold text-cyan-600 dark:text-cyanAccent hover:underline flex items-center gap-1"
                >
                  <Layers className="w-3.5 h-3.5" />
                  Keys va Arxitekturani ko'rish →
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition"
                      title="GitHub kodini ko'rish"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-cyanAccent hover:bg-slate-200 dark:hover:bg-slate-800 transition"
                      title="Jonli versiyasini ko'rish"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
