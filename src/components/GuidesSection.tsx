import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpenText, Clock, ExternalLink, X } from 'lucide-react';
import { guides } from '../data/guides';
import { copy, tText } from '../data/i18n';
import type { GuideItem, Lang, LensId } from '../types/portfolio';
import { FocusBadge } from './FocusBadge';

interface GuidesSectionProps {
  lang: Lang;
  activeLens: LensId;
  onClearLens: () => void;
  onModalToggle?: (open: boolean) => void;
}

export function GuidesSection({
  lang,
  activeLens,
  onClearLens,
  onModalToggle,
}: GuidesSectionProps) {
  const t = copy[lang].guides;
  const [activeGuide, setActiveGuide] = useState<GuideItem | null>(null);

  useEffect(() => {
    onModalToggle?.(activeGuide !== null);
  }, [activeGuide, onModalToggle]);

  useEffect(() => {
    if (!activeGuide) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGuide(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeGuide]);

  const items = guides.filter((g) => activeLens === 'all' || g.lens.includes(activeLens));

  return (
    <section id="guides" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">{t.subtitle}</p>
          <FocusBadge lang={lang} activeLens={activeLens} onClear={onClearLens} />
        </div>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-400">
            {t.empty}
          </div>
        ) : (
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {items.map((guide) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => setActiveGuide(guide)}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b] p-6 text-left transition hover:border-white/20 hover:bg-[#0e1422]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] lens-text">
                      {tText(guide.tag, lang)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" />
                      {tText(guide.readTime, lang)}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                    {tText(guide.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {tText(guide.summary, lang)}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition group-hover:text-white">
                  <BookOpenText className="h-3.5 w-3.5 lens-text" />
                  <span>{t.read}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Guide Reader Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={tText(activeGuide.title, lang)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveGuide(null);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b101b] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div>
                <p className="font-mono text-[11px] lens-text">
                  {tText(activeGuide.tag, lang)} · {tText(activeGuide.readTime, lang)}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {tText(activeGuide.title, lang)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                aria-label={t.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <p className="text-sm leading-relaxed text-slate-300">
                {tText(activeGuide.summary, lang)}
              </p>

              {activeGuide.sections.map((sec, idx) => (
                <div key={idx} className="space-y-2.5 border-t border-white/[0.06] pt-4">
                  <h4 className="font-display text-sm font-semibold text-white">
                    {tText(sec.heading, lang)}
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {tText(sec.body, lang)}
                  </p>
                  {sec.code && (
                    <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#05080f] p-3.5 font-mono text-xs leading-relaxed text-slate-200">
                      <code>{sec.code}</code>
                    </pre>
                  )}
                </div>
              ))}

              {activeGuide.externalUrl && activeGuide.externalLabel && (
                <div className="border-t border-white/[0.07] pt-4">
                  <a
                    href={activeGuide.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{tText(activeGuide.externalLabel, lang)}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
