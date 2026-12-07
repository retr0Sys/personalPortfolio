import { useState } from 'react';
import { copy, tText } from '../data/i18n';
import { timelineEntries } from '../data/profile';
import type { Lang, LensId } from '../types/portfolio';
import { FocusBadge } from './FocusBadge';

interface TimelineSectionProps {
  lang: Lang;
  activeLens: LensId;
  onClearLens: () => void;
}

export function TimelineSection({ lang, activeLens, onClearLens }: TimelineSectionProps) {
  const t = copy[lang].timeline;
  const [filter, setFilter] = useState<'all' | 'formal' | 'autodidacta'>('all');

  const items = timelineEntries.filter((entry) => {
    const typeMatch = filter === 'all' || entry.type === filter;
    const lensMatch = activeLens === 'all' || entry.lens.includes(activeLens);
    return typeMatch && lensMatch;
  });

  return (
    <section id="timeline" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <div className="section-bar" />
            <p className="mt-4 text-sm text-slate-400 sm:text-base">{t.subtitle}</p>
            <FocusBadge lang={lang} activeLens={activeLens} onClear={onClearLens} />
          </div>

          <div className="flex gap-1.5" role="group" aria-label={t.title}>
            {(['all', 'formal', 'autodidacta'] as const).map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                    active
                      ? 'border lens-border lens-bg-soft text-white'
                      : 'border border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200'
                  }`}
                >
                  {t.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mt-10 space-y-5 border-l border-white/[0.1] pl-6 sm:pl-8">
          {items.map((item) => (
            <article
              key={item.id}
              className="tech-card relative rounded-2xl border border-white/[0.08] bg-[#0b101b] p-5 transition hover:border-white/20 sm:p-6"
            >
              <span
                className={`absolute top-6 -left-[31px] h-3 w-3 rounded-full border-2 border-[#05080f] sm:-left-[39px] ${
                  item.highlight ? 'bg-current lens-text' : 'bg-slate-500'
                }`}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium lens-text">
                  {tText(item.date, lang)}
                </span>
                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {t.filters[item.type]}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-white">
                {tText(item.title, lang)}
              </h3>
              {item.institution && (
                <p className="mt-0.5 font-mono text-xs text-slate-400">{item.institution}</p>
              )}
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {tText(item.description, lang)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
