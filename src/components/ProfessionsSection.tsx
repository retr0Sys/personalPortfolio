import {
  BookOpen,
  Code2,
  FlaskConical,
  Globe,
  GraduationCap,
  Lightbulb,
  Sprout,
  Users,
  Wrench,
} from 'lucide-react';
import { copy, tText } from '../data/i18n';
import { eduValues, professions } from '../data/profile';
import type { EduValue, Lang, LensId, Profession } from '../types/portfolio';

interface ProfessionsSectionProps {
  lang: Lang;
  activeLens: LensId;
  onSelectLens: (lens: LensId) => void;
}

const professionColors: Record<Profession['id'], { icon: string; hover: string; tag: string }> = {
  educacion: {
    icon: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
    hover: 'hover:border-emerald-400/35',
    tag: 'text-emerald-300/90',
  },
  cybersec: {
    icon: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-300',
    hover: 'hover:border-cyan-400/35',
    tag: 'text-cyan-300/90',
  },
  dev: {
    icon: 'border-violet-500/25 bg-violet-500/10 text-violet-300',
    hover: 'hover:border-violet-400/35',
    tag: 'text-violet-300/90',
  },
  tecnico: {
    icon: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
    hover: 'hover:border-amber-400/35',
    tag: 'text-amber-300/90',
  },
};

function ProfessionIcon({ id }: { id: Profession['id'] }) {
  switch (id) {
    case 'educacion':
      return <GraduationCap className="h-5 w-5" />;
    case 'cybersec':
      return <ShieldHalvedIcon />;
    case 'dev':
      return <Code2 className="h-5 w-5" />;
    case 'tecnico':
      return <Wrench className="h-5 w-5" />;
  }
}

function ShieldHalvedIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="M12 2v20" />
    </svg>
  );
}

function EduIcon({ name }: { name: EduValue['iconName'] }) {
  switch (name) {
    case 'seedling':
      return <Sprout className="h-4 w-4" />;
    case 'users':
      return <Users className="h-4 w-4" />;
    case 'lightbulb':
      return <Lightbulb className="h-4 w-4" />;
    case 'flask':
      return <FlaskConical className="h-4 w-4" />;
    case 'globe':
      return <Globe className="h-4 w-4" />;
    case 'book':
      return <BookOpen className="h-4 w-4" />;
  }
}

export function ProfessionsSection({ lang, activeLens, onSelectLens }: ProfessionsSectionProps) {
  const t = copy[lang].professions;
  const tEdu = copy[lang].education;

  return (
    <section id="professions" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <div className="section-bar" />
          <p className="mt-4 text-sm text-slate-400 sm:text-base">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {professions.map((prof) => {
            const isSelected = activeLens === prof.id;
            const isDimmed = activeLens !== 'all' && !isSelected;
            const palette = professionColors[prof.id];

            return (
              <button
                key={prof.id}
                type="button"
                onClick={() => onSelectLens(isSelected ? 'all' : prof.id)}
                className={`tech-card group flex flex-col justify-between rounded-2xl border p-6 text-left transition duration-200 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'lens-border bg-[#0e1525]'
                    : isDimmed
                      ? 'border-white/[0.05] bg-[#090d16] opacity-55 hover:opacity-90'
                      : `border-white/[0.08] bg-[#0b101b] ${palette.hover} hover:bg-[#0e1422]`
                }`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${palette.icon}`}
                    >
                      <ProfessionIcon id={prof.id} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {tText(prof.title, lang)}
                      </h3>
                      <p className={`font-mono text-[11px] ${palette.tag}`}>
                        {tText(prof.tagline, lang)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {tText(prof.description, lang)}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {prof.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tText(skill, lang)}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Educational Values */}
        <div
          className={`mt-16 rounded-2xl border border-white/[0.08] bg-[#090d16]/80 p-6 transition sm:p-8 ${
            activeLens !== 'all' && activeLens !== 'educacion' ? 'opacity-70' : ''
          }`}
        >
          <div className="border-b border-white/[0.07] pb-5">
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              {tEdu.title}
            </h3>
            <p className="mt-1 text-sm text-slate-400">{tEdu.subtitle}</p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {eduValues.map((val) => (
              <div
                key={val.id}
                className="rounded-xl border border-white/[0.06] bg-[#0c1220]/70 p-4 transition hover:border-emerald-400/25"
              >
                <div className="flex items-center gap-2.5 text-emerald-400">
                  <EduIcon name={val.iconName} />
                  <h4 className="font-display text-sm font-semibold text-white">
                    {tText(val.title, lang)}
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {tText(val.description, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
