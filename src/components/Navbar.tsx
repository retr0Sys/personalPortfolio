import { useEffect, useRef, useState } from 'react';
import { Command, Menu, Terminal, X } from 'lucide-react';
import { copy } from '../data/i18n';
import type { Lang } from '../types/portfolio';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenCommand: () => void;
  onOpenTerminal: () => void;
}

const observedIds = ['about', 'professions', 'timeline', 'projects', 'guides', 'certifications', 'contact'];

export function Navbar({
  lang,
  onToggleLang,
  onOpenCommand,
  onOpenTerminal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const progressRef = useRef<HTMLDivElement>(null);
  const t = copy[lang].nav;

  const links = [
    { id: 'about', href: '#about', label: t.about },
    { id: 'professions', href: '#professions', label: t.professions },
    { id: 'timeline', href: '#timeline', label: t.timeline },
    { id: 'projects', href: '#projects', label: t.projects },
    { id: 'guides', href: '#guides', label: t.guides },
    { id: 'certifications', href: '#certifications', label: t.certs },
    { id: 'contact', href: '#contact', label: t.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.25, rootMargin: '-80px 0px -50% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#060911]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-white"
          aria-label="Thiago Sosa Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] font-mono text-sm lens-text transition group-hover:border-white/25">
            TS
          </span>
          <span className="hidden text-sm font-medium text-slate-300 sm:inline">
            retr0Sys<span className="lens-text">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-[21px] left-0 h-0.5 rounded-full bg-current lens-text" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            aria-label={t.cmdHint}
          >
            <Command className="h-3.5 w-3.5 text-slate-400" />
            <span className="hidden sm:inline">{t.cmdHint}</span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="hidden rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white sm:inline-flex"
            title="Terminal (Ctrl+Alt+T)"
            aria-label="Open interactive terminal"
          >
            <Terminal className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08]"
            aria-label="Switch language"
          >
            {lang === 'es' ? 'ES' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Minimal 1px scroll progress bar */}
      <div className="h-[1px] w-full bg-transparent" aria-hidden="true">
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-current lens-text transition-transform duration-75"
        />
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#070b14] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/[0.05] hover:text-white ${
                  activeSection === link.id ? 'bg-white/[0.04] text-white' : 'text-slate-300'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-white/[0.06] pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTerminal();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200"
              >
                <Terminal className="h-3.5 w-3.5" />
                Terminal
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
