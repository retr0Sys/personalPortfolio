import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Github,
  GraduationCap,
  Languages,
  Link2,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import { copy, getContactEmail } from '../data/i18n';
import { toThumbPath, type Lang, type LensId } from '../types/portfolio';

interface HeroBentoProps {
  lang: Lang;
  activeLens: LensId;
  onChangeLens: (lens: LensId) => void;
  onNotify: (msg: string) => void;
}

const heroPills: Array<{ id: Exclude<LensId, 'all'>; es: string; en: string; cls: string }> = [
  {
    id: 'educacion',
    es: 'Profesorado',
    en: 'Teaching',
    cls: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400/50',
  },
  {
    id: 'cybersec',
    es: 'Ciberseguridad',
    en: 'Cybersecurity',
    cls: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400/50',
  },
  {
    id: 'dev',
    es: 'Desarrollo',
    en: 'Development',
    cls: 'border-violet-500/25 bg-violet-500/10 text-violet-300 hover:border-violet-400/50',
  },
  {
    id: 'tecnico',
    es: 'Técnico & Contable',
    en: 'IT & Accounting',
    cls: 'border-amber-500/25 bg-amber-500/10 text-amber-300 hover:border-amber-400/50',
  },
];

export function HeroBento({
  lang,
  activeLens,
  onChangeLens,
  onNotify,
}: HeroBentoProps) {
  const t = copy[lang].hero;
  const lensCopy = copy[lang].lens;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [copiedFocus, setCopiedFocus] = useState(false);

  const nameParts = t.name.split(' ');
  const firstName = nameParts[0] ?? t.name;
  const lastName = nameParts.slice(1).join(' ');

  useEffect(() => {
    setRoleIndex(0);
    setDisplayed('');
    setDeleting(false);
  }, [lang]);

  useEffect(() => {
    const roles = t.roles;
    const current = roles[roleIndex % roles.length];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (displayed.length < current.length) {
            setDisplayed(current.slice(0, displayed.length + 1));
          } else {
            setDeleting(true);
          }
        } else {
          if (displayed.length > 0) {
            setDisplayed(current.slice(0, displayed.length - 1));
          } else {
            setDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      !deleting && displayed.length === current.length ? 1800 : deleting ? 28 : 55
    );

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex, t.roles]);

  async function handleCopyFocusLink() {
    const url = new URL(window.location.href);
    url.searchParams.set('focus', activeLens);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedFocus(true);
      onNotify(lensCopy.copiedLink);
      setTimeout(() => setCopiedFocus(false), 2000);
    } catch {
      onNotify(url.toString());
    }
  }

  return (
    <section id="hero" className="relative overflow-hidden border-b border-white/[0.06] pt-10 pb-14 sm:pt-16 sm:pb-18">
      <div className="pointer-events-none absolute inset-0 bg-subtle-glow" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Open Editorial Intro */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {t.location}
            </p>

            <p className="mt-6 text-sm font-medium tracking-wide text-slate-400">{t.greeting}</p>
            <h1 className="mt-1 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {firstName}{' '}
              {lastName && <span className="lens-gradient-text">{lastName}</span>}
            </h1>

            <div className="mt-4 flex min-h-[2rem] items-center gap-2 font-mono text-sm sm:text-base">
              <span className="lens-text font-semibold">&gt;</span>
              <span className="text-slate-100">{displayed}</span>
              <span className="inline-block h-4 w-0.5 animate-pulse bg-current lens-text" />
            </div>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              {t.subtitle}
            </p>

            {/* Quick Area Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {heroPills.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => onChangeLens(activeLens === pill.id ? 'all' : pill.id)}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition ${pill.cls} ${
                    activeLens === pill.id ? 'ring-1 ring-white/40' : ''
                  }`}
                >
                  {lang === 'es' ? pill.es : pill.en}
                </button>
              ))}
              {activeLens !== 'all' && (
                <div className="inline-flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyFocusLink}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-white/25 hover:text-white"
                    title={lensCopy.copyLink}
                  >
                    {copiedFocus ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <Link2 className="h-3 w-3 lens-text" />
                    )}
                    <span>{copiedFocus ? lensCopy.copiedLink : lensCopy.copyLink}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLens('all')}
                    className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] font-mono text-[11px] text-slate-400 transition hover:border-white/25 hover:text-white"
                    aria-label={lensCopy.clear}
                    title={lensCopy.clear}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>

            {/* CTAs + Socials */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="lens-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:brightness-110"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.08]"
              >
                {t.ctaSecondary}
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href="https://github.com/retr0Sys"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/thiago-sosa-993a673a6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${getContactEmail()}`}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Portrait Showcase */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative flex items-center justify-center py-4 sm:px-6">
              {/* Local dot backdrop & soft glow behind portrait */}
              <div
                className="bg-portrait-dots pointer-events-none absolute -inset-4 rounded-full opacity-50 [mask-image:radial-gradient(closest-side,black,transparent)]"
                aria-hidden="true"
              />
              <div
                className="lens-gradient-bg pointer-events-none absolute h-64 w-64 rounded-full opacity-20 blur-3xl sm:h-72 sm:w-72"
                aria-hidden="true"
              />

              {/* Geometric segmented accent frame */}
              <div className="relative">
                <div
                  className="pointer-events-none absolute -top-2.5 -left-2.5 h-10 w-10 rounded-tl-2xl border-t-2 border-l-2 lens-border"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-10 w-10 rounded-br-2xl border-r-2 border-b-2 lens-border"
                  aria-hidden="true"
                />

                <div className="lens-gradient-bg rounded-[28px] p-[2px] shadow-2xl">
                  <div className="overflow-hidden rounded-[26px] bg-[#060911] p-1.5">
                    <img
                      src={toThumbPath('assets/photo-profiles.png')}
                      alt="Thiago Sosa"
                      className="h-64 w-64 rounded-[21px] object-cover object-top sm:h-72 sm:w-72 lg:h-80 lg:w-80"
                      loading="eager"
                    />
                  </div>
                </div>

                {/* Top-right floating mini code badge */}
                <div className="hidden rounded-xl border border-white/15 bg-[#0b101b]/90 px-3 py-2 font-mono text-[11px] shadow-xl backdrop-blur-md sm:block sm:absolute sm:-top-4 sm:-right-6">
                  <div className="mb-1 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <p className="text-slate-400">
                    <span className="text-cyan-300">user</span>:{' '}
                    <span className="text-emerald-300">&quot;@retr0Sys&quot;</span>
                  </p>
                </div>

                {/* Bottom-left floating stat badge */}
                <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0b101b]/90 px-3.5 py-2 shadow-xl backdrop-blur-md sm:mt-0 sm:justify-start sm:absolute sm:-bottom-4 sm:-left-6">
                  <Award className="h-4 w-4 shrink-0 lens-text" />
                  <span className="font-mono text-xs font-semibold text-white">73+</span>
                  <span className="text-xs text-slate-400">
                    {lang === 'es' ? 'Certificaciones' : 'Certifications'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact 3-Column Bento Info Strip */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="tech-card rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-4 transition hover:border-white/20">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-300">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {t.bento.statusLabel}
                </p>
                <p className="mt-1 text-xs font-semibold text-white">{t.bento.statusValue}</p>
                <p className="mt-0.5 truncate text-[11px] text-slate-400">{t.bento.focusValue}</p>
              </div>
            </div>
          </div>

          <div className="tech-card rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-4 transition hover:border-white/20">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                <Languages className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {t.bento.langLabel}
                </p>
                <p className="mt-1 text-xs leading-relaxed font-medium text-slate-200">
                  {t.bento.langValue}
                </p>
              </div>
            </div>
          </div>

          <div className="tech-card rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-4 transition hover:border-white/20">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-300">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {t.bento.quoteLabel}
                </p>
                <p className="mt-1 text-xs italic leading-relaxed text-slate-200">{t.bento.quoteText}</p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">{t.bento.quoteAuthor}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
