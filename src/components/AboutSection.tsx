import { Code2, GraduationCap, Languages } from 'lucide-react';
import { copy } from '../data/i18n';
import type { Lang } from '../types/portfolio';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = copy[lang].about;

  return (
    <section id="about" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <div className="mt-3 h-0.5 w-12 rounded-full bg-current lens-text opacity-80" />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-[15px] leading-relaxed text-slate-300 lg:col-span-7">
            {t.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="flex flex-wrap gap-2 pt-3">
              {t.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0b101b] p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] lens-text">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {t.cards.degreeLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{t.cards.degreeValue}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0b101b] p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] lens-text">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {t.cards.focusLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{t.cards.focusValue}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0b101b] p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] lens-text">
                  <Languages className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {t.cards.langLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{t.cards.langValue}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {t.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.08] bg-[#0b101b]/70 p-5 text-center sm:text-left"
            >
              <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                {stat.value}
                <span className="lens-text">{stat.suffix}</span>
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
