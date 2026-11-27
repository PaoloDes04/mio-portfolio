import { Award, Briefcase, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import { CERTIFICATIONS_AND_WORK, EDUCATION } from '../data/portfolioData';
import { Reveal, SectionHeader } from './Reveal';

const CARD_ACCENTS = {
  amber: {
    bar: 'bg-amber-400',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
    link: 'bg-amber-500/10 border-amber-500/25 text-amber-300 hover:bg-amber-500/20',
  },
  emerald: {
    bar: 'bg-emerald-400',
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    link: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300 hover:bg-emerald-500/20',
  },
  cyan: {
    bar: 'bg-cyan-400',
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    link: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300 hover:bg-cyan-500/20',
  },
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-28">
      <Reveal>
        <SectionHeader
          eyebrow="Academic & Professional Timeline"
          title="Education, Honors & Experience"
          description="Academic grounding in computer engineering and cybersecurity paired with 240+ hours of Apple ecosystem training, team awards, and bilingual operations."
          icon={Briefcase}
        />
      </Reveal>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Column: Education */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-2.5 text-white font-display font-semibold text-lg mb-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <h3>Education</h3>
          </div>

          {EDUCATION.map((edu, index) => (
            <Reveal key={edu.degree} delay={index * 90}>
              <div className="relative rounded-2xl bg-[#0B1120]/90 border border-white/[0.08] p-6 pl-7 hover:border-cyan-500/30 transition-colors">
                <span className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-gradient-to-b from-cyan-400 to-sky-600" />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                    {edu.status}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                </div>

                <h4 className="font-display text-lg font-bold text-white leading-snug">
                  {edu.degree}
                </h4>
                <p className="text-sm text-cyan-300/90 font-medium mt-1">
                  {edu.institution} · <span className="text-slate-400">{edu.location}</span>
                </p>
                <p className="text-sm text-slate-400 leading-relaxed mt-3">
                  {edu.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Right Column: Honors, Certifications & Work */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-2.5 text-white font-display font-semibold text-lg mb-2">
            <Award className="w-5 h-5 text-emerald-400" />
            <h3>Honors, Certifications &amp; Work</h3>
          </div>

          {CERTIFICATIONS_AND_WORK.map((item, index) => {
            const accent = CARD_ACCENTS[item.accent] || CARD_ACCENTS.cyan;
            return (
              <Reveal key={item.title} delay={index * 90}>
                <div className="relative rounded-2xl bg-[#0B1120]/90 border border-white/[0.08] p-6 pl-7 hover:border-white/20 transition-colors">
                  <span
                    className={`absolute left-0 top-6 bottom-6 w-1 rounded-r-full ${accent.bar}`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-mono border ${accent.badge}`}
                      >
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{item.period}</span>
                    </div>
                    {item.accent === 'amber' && (
                      <Trophy className="w-4 h-4 text-amber-400" />
                    )}
                  </div>

                  <h4 className="font-display text-lg font-bold text-white">{item.title}</h4>
                  <p className="text-sm text-slate-300 font-medium mt-1">{item.org}</p>

                  <ul className="mt-3 space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  {item.links.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {item.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${accent.link}`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
