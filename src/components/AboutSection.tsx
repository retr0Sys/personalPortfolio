import { GraduationCap, Laptop, MapPin, ShieldCheck } from 'lucide-react';
import { copy } from '../data/i18n';
import type { Lang } from '../types/portfolio';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = copy[lang].about;

  const statColors = [
    'border-t-cyan-400/60',
    'border-t-violet-400/60',
    'border-t-emerald-400/60',
    'border-t-amber-400/60',
  ];

  return (
    <section id="about" className="relative overflow-hidden border-b border-white/[0.06] py-20 sm:py-24">
      <div className="bg-section-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <div className="lens-gradient-bg mt-3 h-0.5 w-14 rounded-full opacity-90" />
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 border-l border-white/[0.08] pl-5 text-[15px] leading-relaxed text-slate-300 lg:col-span-7">
            {t.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="flex flex-wrap gap-2 pt-3">
              {t.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/[0.08] bg-[#0b101b]/80 px-3 py-1 font-mono text-xs text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 lg:col-span-5">
            <div className="tech-card w-full max-w-md rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#0e1422]/90 to-[#0b101b]/90 p-6 text-center transition hover:border-emerald-400/30">
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300/80">
                    {t.cards.degreeLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">{t.cards.degreeValue}</p>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">{t.cards.degreeSub}</p>
                </div>
              </div>
            </div>

            <div className="tech-card w-full max-w-md rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#0e1422]/90 to-[#0b101b]/90 p-6 transition hover:border-cyan-400/30">
              <div className="flex items-center justify-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300/85">
                  {t.cards.practiceLabel}
                </p>
              </div>

              <div className="mt-4 space-y-3">
                {t.cards.practiceItems.map((item, index) => {
                  const Icon = index === 0 ? MapPin : index === 1 ? Laptop : ShieldCheck;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3.5 py-2.5"
                    >
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed font-medium text-slate-200">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {t.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`tech-card rounded-2xl border border-white/[0.08] border-t-2 ${statColors[idx % statColors.length]} bg-[#0b101b]/75 p-5 text-center transition hover:border-white/20 sm:text-left`}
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
