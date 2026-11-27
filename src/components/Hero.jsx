import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, ShieldCheck } from 'lucide-react';
import profilePhoto from '../assets/profile_photo.jpg';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export default function Hero() {
  const cvUrl = `${import.meta.env.BASE_URL}${PROFILE.cvFilename}`;

  return (
    <section id="hero" className="pt-28 sm:pt-36 pb-12">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-6">
          <Reveal delay={50}>
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>B.Sc. Cybersecurity Candidate · Open to Opportunities</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-3">
              <p className="font-mono text-sm text-cyan-400 tracking-wide">
                {PROFILE.name} — {PROFILE.role}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.08]">
                Engineering{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-emerald-300">
                  Secure Systems
                </span>{' '}
                &amp; Privacy-Preserving AI.
              </h1>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <p className="text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-2xl">
              {PROFILE.summary}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition-all hover:-translate-y-0.5 shadow-[0_0_25px_rgba(34,211,238,0.22)]"
              >
                <span>Explore Featured Builds</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={cvUrl}
                download={PROFILE.cvFilename}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-semibold text-sm hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download CV</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Paolo Desiderio GitHub Profile"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Paolo Desiderio LinkedIn Profile"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email to Paolo Desiderio"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Portrait Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <Reveal delay={200} className="w-full max-w-sm">
            <div className="relative rounded-2xl bg-[#0B1120] border border-white/10 p-3 shadow-2xl">
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-500/20 via-transparent to-emerald-500/20 pointer-events-none" />
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-900">
                <img
                  src={profilePhoto}
                  alt="Paolo Desiderio portrait"
                  className="w-full h-full object-cover object-[50%_18%]"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06090F] via-[#06090F]/70 to-transparent" />
                <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{PROFILE.location}</span>
                    </div>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      Parthenope NetSec Lab
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-mono text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    PPML / FHE
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Highlights Bento Strip */}
      <Reveal delay={300}>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PROFILE.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 sm:p-5 hover:border-cyan-500/30 transition-colors"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {item.label}
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
                {item.value}
              </p>
              <p className="text-xs text-slate-400 mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
