import { X } from 'lucide-react';
import { copy } from '../data/i18n';
import type { Lang, LensId } from '../types/portfolio';

interface FocusBadgeProps {
  lang: Lang;
  activeLens: LensId;
  onClear: () => void;
}

export function FocusBadge({ lang, activeLens, onClear }: FocusBadgeProps) {
  if (activeLens === 'all') return null;

  const lensCopy = copy[lang].lens;

  return (
    <div className="mt-3 inline-flex items-center gap-2 rounded-lg border lens-border lens-bg-soft px-2.5 py-1 font-mono text-[11px] text-slate-200">
      <span>
        {lensCopy.activePrefix}{' '}
        <strong className="font-semibold text-white">{lensCopy.options[activeLens]}</strong>
      </span>
      <button
        type="button"
        onClick={onClear}
        className="inline-flex items-center gap-0.5 rounded px-1 py-0.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
        aria-label={lensCopy.clear}
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}
