import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const cvUrl = `${import.meta.env.BASE_URL}${PROFILE.cvFilename}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <section id="contact" className="scroll-mt-28">
        <Reveal>
          <div className="relative rounded-3xl bg-gradient-to-b from-[#0D1528] to-[#080D18] border border-white/10 p-8 sm:p-14 text-center overflow-hidden">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-cyan-500/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center mx-auto mb-6">
                <Mail className="w-7 h-7 text-cyan-400" />
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
                Let&apos;s Connect
              </h2>
              <p className="mt-4 text-slate-300/90 text-base sm:text-lg leading-relaxed">
                Open to cybersecurity research collaborations, privacy-preserving ML initiatives, and software engineering opportunities worldwide.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition-all hover:-translate-y-0.5 shadow-[0_0_24px_rgba(34,211,238,0.2)]"
                >
                  <Mail className="w-4 h-4" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200 font-semibold text-sm hover:border-cyan-400/40 hover:text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-300">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-400" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#0A66C2]/90 hover:bg-[#0A66C2] text-white font-semibold text-sm transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={cvUrl}
                  download={PROFILE.cvFilename}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200 font-semibold text-sm hover:border-cyan-400/40 hover:text-white transition-colors"
                >
                  <Download className="w-4 h-4 text-cyan-400" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="mt-20 border-t border-white/[0.08] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2 text-white font-display font-semibold">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>{PROFILE.shortBrand}</span>
          </div>

          <p className="font-mono text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
