import { useMemo, useState } from 'react';
import { copy } from '../data/i18n';
import { techItems } from '../data/skills';
import type { Lang, LensId, TechCategory } from '../types/portfolio';
import { FocusBadge } from './FocusBadge';

interface TechStackSectionProps {
  lang: Lang;
  activeLens: LensId;
  onClearLens: () => void;
}

const categories: Array<'all' | TechCategory> = [
  'all',
  'lenguajes',
  'ciberseguridad',
  'cloud',
  'herramientas',
];

export function TechStackSection({ lang, activeLens, onClearLens }: TechStackSectionProps) {
  const t = copy[lang].tech;
  const [selectedCategory, setSelectedCategory] = useState<'all' | TechCategory>('all');
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    return techItems.filter((item) => {
      const catMatch = selectedCategory === 'all' || item.category === selectedCategory;
      const lensMatch = activeLens === 'all' || item.lens.includes(activeLens);
      return catMatch && lensMatch;
    });
  }, [selectedCategory, activeLens]);

  const INITIAL_VISIBLE = 12;
  const visibleItems =
    selectedCategory === 'all' && activeLens === 'all' && !expanded
      ? filtered.slice(0, INITIAL_VISIBLE)
      : filtered;

  return (
    <section id="tech" className="border-b border-white/[0.06] py-20 sm:py-24">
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

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={t.title}>
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setExpanded(false);
                  }}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                    active
                      ? 'border lens-border lens-bg-soft text-white'
                      : 'border border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200'
                  }`}
                >
                  {t.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0b101b] p-4 transition hover:border-white/20 hover:bg-[#0f1626]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-100">{item.name}</span>
                {item.badge && (
                  <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center gap-1.5" aria-label={`Level ${item.level} of 5`}>
                {[1, 2, 3, 4, 5].map((pip) => (
                  <span
                    key={pip}
                    className={`h-1.5 flex-1 rounded-full transition ${
                      pip <= item.level ? 'bg-current lens-text opacity-90' : 'bg-white/[0.08]'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {selectedCategory === 'all' && activeLens === 'all' && filtered.length > INITIAL_VISIBLE && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-2 font-mono text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              {expanded ? t.showLess : `${t.showAll} (${filtered.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
