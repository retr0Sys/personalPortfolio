import { useMemo, useState } from 'react';
import { Award, CheckCircle2, ExternalLink, Maximize2, Search, X } from 'lucide-react';
import { certifications } from '../data/certifications';
import { copy, tText } from '../data/i18n';
import {
  toThumbPath,
  type CertCategory,
  type CertIssuer,
  type Certification,
  type Lang,
  type LensId,
} from '../types/portfolio';
import { FocusBadge } from './FocusBadge';

interface CertificationsVaultProps {
  lang: Lang;
  activeLens: LensId;
  onClearLens: () => void;
  onInspectCert: (cert: Certification, visibleList: Certification[]) => void;
}

const issuers: Array<'all' | CertIssuer> = [
  'all',
  'Google',
  'Cisco',
  'Fortinet',
  'UTEC / AGESIC',
  'OPSWAT',
  'Otros',
];

const categories: Array<'all' | CertCategory> = ['all', 'cybersec', 'networks', 'ai-data', 'it-support'];

export function CertificationsVault({
  lang,
  activeLens,
  onClearLens,
  onInspectCert,
}: CertificationsVaultProps) {
  const t = copy[lang].certs;
  const [query, setQuery] = useState('');
  const [issuer, setIssuer] = useState<'all' | CertIssuer>('all');
  const [category, setCategory] = useState<'all' | CertCategory>('all');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return certifications.filter((cert) => {
      const lensOk = activeLens === 'all' || cert.lens.includes(activeLens);
      const issuerOk = issuer === 'all' || cert.issuer === issuer;
      const catOk = category === 'all' || cert.category === category;
      if (!lensOk || !issuerOk || !catOk) return false;
      if (!q) return true;
      const haystack = `${cert.title.es} ${cert.title.en} ${cert.description.es} ${cert.description.en} ${cert.issuer}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query, issuer, category, activeLens]);

  const isFiltered =
    query.trim() !== '' || issuer !== 'all' || category !== 'all' || activeLens !== 'all';
  const COMPACT_COUNT = 6;
  const displayed = isFiltered || showAll ? filtered : filtered.slice(0, COMPACT_COUNT);

  return (
    <section id="certifications" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <div className="section-bar" />
            <p className="mt-4 text-sm text-slate-400 sm:text-base">{t.subtitle}</p>
            <FocusBadge lang={lang} activeLens={activeLens} onClear={onClearLens} />
          </div>
          <div className="font-mono text-xs text-slate-400">
            {t.showing} <span className="font-semibold text-white">{displayed.length}</span> {t.of}{' '}
            <span className="font-semibold text-white">{filtered.length}</span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 space-y-4 rounded-2xl border border-white/[0.08] bg-[#0b101b]/80 p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-7">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full rounded-xl border border-white/10 bg-[#05080f] py-2.5 pr-9 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="md:col-span-5">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as 'all' | CertCategory)}
                aria-label={t.allCategories}
                className="w-full rounded-xl border border-white/10 bg-[#05080f] px-3.5 py-2.5 text-sm text-slate-200 focus:border-cyan-400/50 focus:outline-none"
              >
                <option value="all">{t.allCategories}</option>
                {categories
                  .filter((c): c is CertCategory => c !== 'all')
                  .map((cat) => (
                    <option key={cat} value={cat}>
                      {t.categories[cat]}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {issuers.map((iss) => {
              const active = issuer === iss;
              return (
                <button
                  key={iss}
                  type="button"
                  onClick={() => setIssuer(iss)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs transition ${
                    active
                      ? 'border lens-border lens-bg-soft text-white'
                      : 'border border-white/[0.06] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200'
                  }`}
                >
                  {iss === 'all' ? t.allIssuers : iss}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        {displayed.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-white/10 p-10 text-center text-sm text-slate-400">
            {t.empty}
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((cert) => {
              const title = tText(cert.title, lang);
              return (
                <article
                  key={cert.id}
                  className="tech-card group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-white/20"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <button
                        type="button"
                        onClick={() => onInspectCert(cert, displayed)}
                        className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-slate-950"
                        aria-label={`Preview ${title}`}
                      >
                        <img
                          src={toThumbPath(cert.image)}
                          alt={title}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                          <Maximize2 className="h-3.5 w-3.5 text-white" />
                        </span>
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                            <Award className="h-2.5 w-2.5 lens-text" />
                            {cert.issuer}
                          </span>
                          <span className="font-mono text-[10px] text-slate-500">
                            {t.categories[cert.category]}
                          </span>
                        </div>
                        <h3 className="mt-1.5 line-clamp-2 font-display text-sm font-semibold leading-snug text-white">
                          {title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {tText(cert.description, lang)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium lens-text hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>{t.verify}</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{t.verifiedLocal}</span>
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onInspectCert(cert, displayed)}
                      className="font-mono text-[11px] text-slate-400 transition hover:text-white"
                    >
                      {lang === 'es' ? 'Ampliar' : 'Preview'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          {!isFiltered && filtered.length > COMPACT_COUNT ? (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              {showAll ? t.showLess : `${t.showMore} (${filtered.length})`}
            </button>
          ) : (
            <div />
          )}

          <a
            href="https://www.linkedin.com/in/thiago-sosa-993a673a6/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition hover:text-white"
          >
            <span>{t.moreLinkedin}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
