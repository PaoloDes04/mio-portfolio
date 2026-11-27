import { Terminal } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

const GROUP_DOT = {
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  sky: 'bg-sky-400',
  amber: 'bg-amber-400',
};

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-28">
      <Reveal>
        <SectionHeader
          eyebrow="Technical Matrix"
          title="Competencies & Stack"
          description="Hands-on proficiency across cryptographic privacy engineering, machine learning threat detection, mobile/web development, and Unix tooling."
          icon={Terminal}
        />
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-6">
        {SKILL_GROUPS.map((group, index) => (
          <Reveal key={group.title} delay={index * 70}>
            <div className="h-full rounded-2xl bg-[#0B1120]/90 border border-white/[0.08] p-6 hover:border-cyan-500/30 transition-colors">
              <div className="flex items-center gap-2.5 mb-5">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${GROUP_DOT[group.accent] || 'bg-cyan-400'}`}
                />
                <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-[#06090F] border border-white/[0.08] text-xs sm:text-sm text-slate-300 hover:border-cyan-500/35 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
