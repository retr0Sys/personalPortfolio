import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Globe,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { copy, getContactEmail } from '../data/i18n';
import type { Lang, LensId } from '../types/portfolio';

interface CommandPaletteProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onToggleLang: () => void;
  onSelectLens: (lens: LensId) => void;
  onOpenTerminal: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: 'navigation' | 'actions' | 'lens';
  label: string;
  hint?: string;
  run: () => void;
}

export function CommandPalette({
  open,
  lang,
  onClose,
  onToggleLang,
  onSelectLens,
  onOpenTerminal,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const t = copy[lang];

  const items = useMemo<CommandItem[]>(() => {
    const jumpTo = (hash: string) => {
      onClose();
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      { id: 'nav-about', group: 'navigation', label: t.nav.about, hint: '#about', run: () => jumpTo('#about') },
      { id: 'nav-prof', group: 'navigation', label: t.nav.professions, hint: '#professions', run: () => jumpTo('#professions') },
      { id: 'nav-tech', group: 'navigation', label: t.tech.title, hint: '#tech', run: () => jumpTo('#tech') },
      { id: 'nav-timeline', group: 'navigation', label: t.nav.timeline, hint: '#timeline', run: () => jumpTo('#timeline') },
      { id: 'nav-projects', group: 'navigation', label: t.nav.projects, hint: '#projects', run: () => jumpTo('#projects') },
      { id: 'nav-guides', group: 'navigation', label: t.nav.guides, hint: '#guides', run: () => jumpTo('#guides') },
      { id: 'nav-certs', group: 'navigation', label: t.nav.certs, hint: '#certifications', run: () => jumpTo('#certifications') },
      { id: 'nav-contact', group: 'navigation', label: t.nav.contact, hint: '#contact', run: () => jumpTo('#contact') },

      {
        id: 'act-terminal',
        group: 'actions',
        label: lang === 'es' ? 'Abrir Terminal Interactiva' : 'Open Interactive Terminal',
        hint: 'Ctrl+Alt+T',
        run: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: lang === 'es' ? 'Cambiar idioma a English (EN)' : 'Switch language to Español (ES)',
        hint: lang.toUpperCase(),
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'actions',
        label: lang === 'es' ? 'Copiar correo electrónico' : 'Copy email address',
        hint: getContactEmail(),
        run: () => {
          onCopyEmail();
          onClose();
        },
      },

      { id: 'lens-all', group: 'lens', label: t.lens.options.all, run: () => { onSelectLens('all'); onClose(); } },
      { id: 'lens-edu', group: 'lens', label: t.lens.options.educacion, run: () => { onSelectLens('educacion'); onClose(); } },
      { id: 'lens-cyber', group: 'lens', label: t.lens.options.cybersec, run: () => { onSelectLens('cybersec'); onClose(); } },
      { id: 'lens-dev', group: 'lens', label: t.lens.options.dev, run: () => { onSelectLens('dev'); onClose(); } },
      { id: 'lens-tec', group: 'lens', label: t.lens.options.tecnico, run: () => { onSelectLens('tecnico'); onClose(); } },
    ];
  }, [lang, onClose, onCopyEmail, onOpenTerminal, onSelectLens, onToggleLang, t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!open) return null;

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].run();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  }

  function renderIcon(item: CommandItem) {
    if (item.id === 'act-terminal') return <Terminal className="h-4 w-4 lens-text" />;
    if (item.id === 'act-lang') return <Globe className="h-4 w-4 lens-text" />;
    if (item.id === 'act-email') return <Copy className="h-4 w-4 lens-text" />;
    if (item.group === 'lens') return <Sparkles className="h-4 w-4 lens-text" />;
    return <ArrowRight className="h-4 w-4 text-slate-500" />;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b101b] shadow-2xl"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.cmd.placeholder}
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">{t.cmd.empty}</p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    active ? 'bg-white/[0.08] text-white' : 'text-slate-300 hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {renderIcon(item)}
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {item.hint ?? t.cmd.groups[item.group]}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
