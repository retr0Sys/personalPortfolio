import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  GraduationCap,
  Languages,
  Link2,
  Terminal,
} from 'lucide-react';
import { copy } from '../data/i18n';
import { toThumbPath, type Lang, type LensId } from '../types/portfolio';

interface HeroBentoProps {
  lang: Lang;
  activeLens: LensId;
  onChangeLens: (lens: LensId) => void;
  onOpenTerminal: () => void;
  onNotify: (msg: string) => void;
}

const lensOrder: LensId[] = ['all', 'educacion', 'cybersec', 'dev', 'tecnico'];

export function HeroBento({
  lang,
  activeLens,
  onChangeLens,
  onOpenTerminal,
  onNotify,
}: HeroBentoProps) {
  const t = copy[lang].hero;
  const lensCopy = copy[lang].lens;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [copiedFocus, setCopiedFocus] = useState(false);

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
    <section id="hero" className="relative overflow-hidden border-b border-white/[0.06] pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="pointer-events-none absolute inset-0 bg-subtle-glow" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Identity */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b]/70 p-7 sm:p-10 lg:col-span-7">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {t.location}
              </p>

              <p className="mt-6 text-sm font-medium text-slate-400">{t.greeting}</p>
              <h1 className="mt-1 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {t.name}
              </h1>

              <div className="mt-4 flex min-h-[2rem] items-center gap-2 font-mono text-sm sm:text-base">
                <span className="lens-text font-semibold">&gt;</span>
                <span className="text-slate-100">{displayed}</span>
                <span className="inline-block h-4 w-0.5 animate-pulse bg-current lens-text" />
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
                {t.subtitle}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.07]"
              >
                {t.ctaSecondary}
              </a>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#070b14] px-4 py-2.5 font-mono text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                <Terminal className="h-3.5 w-3.5 lens-text" />
                <span>{t.ctaTerminal}</span>
              </button>
            </div>
          </div>

          {/* Right Bento Summary */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0b101b]/90 p-5 sm:col-span-2">
              <div className="flex items-center gap-5">
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-slate-900 sm:h-32 sm:w-32">
                  <img
                    src={toThumbPath('assets/photo-profiles.png')}
                    alt="Thiago Sosa"
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {t.bento.statusLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{t.bento.statusValue}</p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0 lens-text" />
                    <span className="truncate">{t.bento.focusValue}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0b101b]/85 p-4 sm:col-span-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] lens-text">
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

            <div className="rounded-2xl border border-white/[0.08] bg-[#0b101b]/85 p-5 sm:col-span-2">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <BookOpen className="h-3.5 w-3.5 lens-text" />
                <span>{t.bento.quoteLabel}</span>
              </div>
              <p className="mt-2.5 text-sm italic leading-relaxed text-slate-200">{t.bento.quoteText}</p>
              <p className="mt-1.5 font-mono text-xs text-slate-400">{t.bento.quoteAuthor}</p>
            </div>
          </div>
        </div>

        {/* Focus Filter Bar */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#0b101b]/60 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            <strong className="font-semibold text-slate-200">{lensCopy.label}:</strong>{' '}
            {lensCopy.hint}
          </p>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={lensCopy.label}>
            {lensOrder.map((lens) => {
              const active = activeLens === lens;
              return (
                <button
                  key={lens}
                  type="button"
                  onClick={() => onChangeLens(lens)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                    active
                      ? 'border lens-border lens-bg-soft text-white'
                      : 'border border-white/[0.06] bg-white/[0.02] text-slate-400 hover:border-white/15 hover:text-slate-200'
                  }`}
                >
                  {lensCopy.options[lens]}
                </button>
              );
            })}
            {activeLens !== 'all' && (
              <button
                type="button"
                onClick={handleCopyFocusLink}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-white/25 hover:text-white"
                title={lensCopy.copyLink}
              >
                {copiedFocus ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Link2 className="h-3 w-3 lens-text" />
                )}
                <span>{copiedFocus ? lensCopy.copiedLink : lensCopy.copyLink}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
