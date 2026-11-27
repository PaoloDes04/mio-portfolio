import { useEffect, useState } from 'react';
import { Download, Menu, ShieldCheck, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cvUrl = `${import.meta.env.BASE_URL}${PROFILE.cvFilename}`;

  const handleNavClick = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06090F]/85 backdrop-blur-xl border-b border-white/[0.08] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="inline-flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight group"
        >
          <span className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center group-hover:border-cyan-400/60 transition-colors">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
          </span>
          <span>{PROFILE.shortBrand}</span>
        </a>

        <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.03] border border-white/[0.07] px-2 py-1.5 backdrop-blur-md">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="px-3.5 py-1.5 rounded-full text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={cvUrl}
            download={PROFILE.cvFilename}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition-colors shadow-[0_0_20px_rgba(34,211,238,0.18)]"
          >
            <Download className="w-4 h-4" />
            <span>Resume CV</span>
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-3 mx-4 rounded-2xl bg-[#0B1120]/95 backdrop-blur-xl border border-white/10 p-4 flex flex-col gap-2 shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="text-left px-3 py-2.5 rounded-lg text-slate-200 hover:bg-white/5 hover:text-cyan-300 font-medium transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href={cvUrl}
            download={PROFILE.cvFilename}
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download CV (PDF)</span>
          </a>
        </div>
      )}
    </header>
  );
}
