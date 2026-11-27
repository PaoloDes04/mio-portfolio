import { Lock, Cpu } from 'lucide-react';
import { RESEARCH_SPOTLIGHT } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

export default function ResearchSpotlight() {
  return (
    <section id="research" className="scroll-mt-28">
      <Reveal>
        <SectionHeader
          eyebrow={RESEARCH_SPOTLIGHT.eyebrow}
          title={RESEARCH_SPOTLIGHT.title}
          description={RESEARCH_SPOTLIGHT.description}
          icon={Lock}
        />
      </Reveal>

      <Reveal delay={100}>
        <div className="rounded-2xl bg-[#0B1120]/90 border border-white/[0.09] p-6 sm:p-8 lg:p-10 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

          {/* Lab Context */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                {RESEARCH_SPOTLIGHT.lab}
              </p>
              <p className="text-white font-medium text-base sm:text-lg mt-1">
                Thesis: <span className="text-slate-200">{RESEARCH_SPOTLIGHT.thesisTitle}</span>
              </p>
            </div>
            <div className="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>Supervisor: {RESEARCH_SPOTLIGHT.supervisor}</span>
            </div>
          </div>

          {/* Pipeline Architecture Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
            {RESEARCH_SPOTLIGHT.pipelineSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-[#06090F]/80 border border-white/[0.07] p-4 hover:border-cyan-500/35 transition-colors"
              >
                <span className="font-mono text-xs text-cyan-400">{item.step} //</span>
                <h3 className="font-display text-base font-semibold text-white mt-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Quantitative Benchmarks */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {RESEARCH_SPOTLIGHT.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-cyan-500/[0.05] border border-cyan-500/15 p-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300/80">
                  {metric.label}
                </p>
                <p className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-400 mt-1">{metric.note}</p>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-slate-500 uppercase mr-2">Research Stack:</span>
            {RESEARCH_SPOTLIGHT.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-white/10 text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
