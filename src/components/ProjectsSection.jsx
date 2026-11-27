import { useState } from 'react';
import {
  Activity,
  Brain,
  Code,
  Database,
  ExternalLink,
  Gamepad2,
  Github,
  Key,
  Layers,
  Server,
  Shield,
  Trophy,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeader } from './Reveal';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'security', label: 'Security & AI' },
  { id: 'software', label: 'Software & Apple' },
];

const ACCENT_STYLES = {
  rose: {
    border: 'hover:border-rose-500/45',
    badge: 'bg-rose-500/10 text-rose-300 border-rose-500/25',
    tag: 'text-rose-400',
    glow: 'from-rose-500/15 via-orange-500/5 to-transparent',
    icon: Gamepad2,
  },
  cyan: {
    border: 'hover:border-cyan-500/45',
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    tag: 'text-cyan-400',
    glow: 'from-cyan-500/15 via-sky-500/5 to-transparent',
    icon: Brain,
  },
  emerald: {
    border: 'hover:border-emerald-500/45',
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    tag: 'text-emerald-400',
    glow: 'from-emerald-500/15 via-teal-500/5 to-transparent',
    icon: Key,
  },
  sky: {
    border: 'hover:border-sky-500/45',
    badge: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
    tag: 'text-sky-400',
    glow: 'from-sky-500/15 via-indigo-500/5 to-transparent',
    icon: Server,
  },
  amber: {
    border: 'hover:border-amber-500/45',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
    tag: 'text-amber-400',
    glow: 'from-amber-500/15 via-yellow-500/5 to-transparent',
    icon: Trophy,
  },
};

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="scroll-mt-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeader
          eyebrow="Selected Engineering"
          title="Featured Projects"
          description="Applied cybersecurity tools, machine learning threat classifiers, RBAC enterprise systems, and native Apple ecosystem applications."
          icon={Code}
        />

        <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.08] self-start md:self-auto mb-4 md:mb-12">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? 'bg-cyan-400 text-slate-950 font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredProjects.map((project, index) => {
          const style = ACCENT_STYLES[project.accent] || ACCENT_STYLES.cyan;
          const HeaderIcon = style.icon;
          const isFeaturedWide = index === 0 && filteredProjects.length % 2 === 1;

          return (
            <div
              key={project.id}
              className={isFeaturedWide ? 'md:col-span-2' : ''}
            >
              <article
                className={`group h-full rounded-2xl bg-[#0B1120]/90 border border-white/[0.08] ${style.border} transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-1`}
              >
                {/* Visual Header */}
                <div className="relative h-36 px-6 flex items-center justify-between bg-[#06090F] border-b border-white/[0.06] overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${style.glow} opacity-80`}
                  />
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <HeaderIcon className={`w-5 h-5 ${style.tag}`} />
                    </div>
                    <div>
                      <span className={`font-mono text-[11px] uppercase tracking-wider ${style.tag}`}>
                        {project.visualTag}
                      </span>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{project.year}</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono border ${style.badge}`}
                    >
                      {project.badge}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-400 font-medium mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {project.secondaryLink && (
                        <a
                          href={project.secondaryLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={project.secondaryLink.label}
                          aria-label={project.secondaryLink.label}
                          className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                        >
                          <Database className="w-4 h-4" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="View Source on GitHub"
                          aria-label={`View ${project.title} on GitHub`}
                          className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.externalLink && (
                        <a
                          href={project.externalLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={project.externalLink.label}
                          aria-label={project.externalLink.label}
                          className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:text-amber-300 hover:border-amber-400/40 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-300/90 text-sm leading-relaxed mt-4">
                    {project.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-slate-300 flex-1">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        {project.category === 'security' ? (
                          <Shield className={`w-4 h-4 mt-0.5 shrink-0 ${style.tag}`} />
                        ) : project.id === 'redpal' ? (
                          <Activity className={`w-4 h-4 mt-0.5 shrink-0 ${style.tag}`} />
                        ) : (
                          <Layers className={`w-4 h-4 mt-0.5 shrink-0 ${style.tag}`} />
                        )}
                        <span className="text-slate-300/90">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#06090F] border border-white/[0.08] text-xs font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
