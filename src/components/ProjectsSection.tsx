import { useEffect, useState } from 'react';
import { ExternalLink, FileText, Github, Maximize2, X } from 'lucide-react';
import { copy, tText } from '../data/i18n';
import { projects } from '../data/projects';
import { toThumbPath, type Lang, type LensId, type ProjectItem } from '../types/portfolio';
import { FocusBadge } from './FocusBadge';

interface ProjectsSectionProps {
  lang: Lang;
  activeLens: LensId;
  onClearLens: () => void;
  onInspectImage: (image: string, title: string, externalUrl?: string) => void;
  onModalToggle?: (open: boolean) => void;
}

export function ProjectsSection({
  lang,
  activeLens,
  onClearLens,
  onInspectImage,
  onModalToggle,
}: ProjectsSectionProps) {
  const t = copy[lang].projects;
  const [filter, setFilter] = useState<'all' | 'desarrollo' | 'recurso'>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    onModalToggle?.(selectedProject !== null);
  }, [selectedProject, onModalToggle]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const items = projects.filter((project) => {
    const typeMatch = filter === 'all' || project.type === filter;
    const lensMatch = activeLens === 'all' || project.lens.includes(activeLens);
    return typeMatch && lensMatch;
  });

  return (
    <section id="projects" className="border-b border-white/[0.06] py-20 sm:py-24">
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

          <div className="flex flex-wrap gap-1.5" role="group" aria-label={t.title}>
            {(['all', 'desarrollo', 'recurso'] as const).map((key) => {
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

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((project) => {
            const title = tText(project.title, lang);
            return (
              <article
                key={project.id}
                className="tech-card group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b101b] transition duration-200 hover:-translate-y-0.5 hover:border-white/20"
              >
                <button
                  type="button"
                  onClick={() => onInspectImage(project.image, title, project.url)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 text-left"
                  aria-label={`${t.zoom}: ${title}`}
                >
                  <img
                    src={toThumbPath(project.image)}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#05080f]/80 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#05080f]/90 px-2.5 py-1 font-mono text-[11px] text-white">
                      <Maximize2 className="h-3 w-3 lens-text" />
                      {t.zoom}
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider lens-text">
                      {t.filters[project.type]}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {tText(project.description, lang)}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.08]"
                      >
                        {project.linkType === 'github' ? (
                          <>
                            <Github className="h-3.5 w-3.5" />
                            <span>{t.viewGithub}</span>
                          </>
                        ) : (
                          <>
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{t.viewResource}</span>
                          </>
                        )}
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-transparent px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-white/25 hover:text-white"
                      >
                        <FileText className="h-3.5 w-3.5 lens-text" />
                        <span>{t.details}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={tText(selectedProject.title, lang)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b101b] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider lens-text">
                  {t.filters[selectedProject.type]}
                </span>
                <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                  {tText(selectedProject.title, lang)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                aria-label={t.caseStudy.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#05080f]">
                <img
                  src={toThumbPath(selectedProject.image)}
                  alt={tText(selectedProject.title, lang)}
                  className="max-h-60 w-full object-cover"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                <div className="rounded-xl border border-white/[0.07] bg-[#070b14] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider lens-text">
                    {t.caseStudy.context}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {tText(selectedProject.caseStudy.context, lang)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#070b14] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider lens-text">
                    {t.caseStudy.approach}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {tText(selectedProject.caseStudy.approach, lang)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#070b14] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider lens-text">
                    {t.caseStudy.takeaway}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {tText(selectedProject.caseStudy.takeaway, lang)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  {selectedProject.linkType === 'github' ? (
                    <>
                      <Github className="h-3.5 w-3.5" />
                      <span>{t.viewGithub}</span>
                    </>
                  ) : (
                    <>
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{t.viewResource}</span>
                    </>
                  )}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
