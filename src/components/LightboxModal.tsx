import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';

export interface LightboxPayload {
  image: string;
  title: string;
  url?: string;
}

interface LightboxModalProps {
  items: LightboxPayload[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({ items, activeIndex, onClose, onChangeIndex }: LightboxModalProps) {
  const item = activeIndex >= 0 ? items[activeIndex] : undefined;

  useEffect(() => {
    if (!item) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    }

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, items.length, activeIndex, onClose, onChangeIndex]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b101b] shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5">
          <p className="truncate font-display text-sm font-semibold text-white sm:text-base">
            {item.title}
          </p>
          <div className="flex items-center gap-2">
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-white/30"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Abrir enlace</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#05080f] p-4">
          {items.length > 1 && (
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              className="absolute left-3 rounded-full border border-white/15 bg-black/70 p-2 text-white transition hover:bg-black"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          <img
            src={item.image}
            alt={item.title}
            className="max-h-[72vh] w-auto rounded-lg object-contain"
          />

          {items.length > 1 && (
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              className="absolute right-3 rounded-full border border-white/15 bg-black/70 p-2 text-white transition hover:bg-black"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
