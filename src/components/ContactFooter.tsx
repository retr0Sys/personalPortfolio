import { useState } from 'react';
import { Check, Command, Copy, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { copy, getContactEmail } from '../data/i18n';
import type { Lang } from '../types/portfolio';

interface ContactFooterProps {
  lang: Lang;
  onOpenTerminal: () => void;
  onOpenCommand: () => void;
  onNotify: (msg: string) => void;
}

export function ContactFooter({
  lang,
  onOpenTerminal,
  onOpenCommand,
  onNotify,
}: ContactFooterProps) {
  const t = copy[lang].contact;
  const f = copy[lang].footer;
  const [copied, setCopied] = useState(false);

  const emailAddress = getContactEmail();

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      onNotify(lang === 'es' ? 'Correo copiado al portapapeles' : 'Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${emailAddress}`;
    }
  }

  return (
    <>
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">{t.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {/* Email Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b] p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] lens-text">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{t.emailTitle}</h3>
                <p className="mt-1 font-mono text-xs text-slate-400">{emailAddress}</p>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href={`mailto:${emailAddress}?subject=${encodeURIComponent('Contacto desde el Portfolio')}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  {lang === 'es' ? 'Escribir' : 'Send mail'}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-white/30"
                  aria-label={t.copyEmail}
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? t.copied : t.copyEmail}</span>
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href="https://github.com/retr0Sys"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b] p-6 transition hover:border-white/25"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 group-hover:text-white">
                  <Github className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">GitHub</h3>
                <p className="mt-1 text-sm text-slate-400">{t.githubDesc}</p>
              </div>
              <span className="mt-5 font-mono text-xs lens-text group-hover:underline">
                github.com/retr0Sys →
              </span>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/thiago-sosa-993a673a6/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b101b] p-6 transition hover:border-white/25"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 group-hover:text-white">
                  <Linkedin className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">LinkedIn</h3>
                <p className="mt-1 text-sm text-slate-400">{t.linkedinDesc}</p>
              </div>
              <span className="mt-5 font-mono text-xs lens-text group-hover:underline">
                /in/thiago-sosa →
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.07] bg-[#04070d] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-1">
            <p className="text-sm text-slate-300">{f.built}</p>
            <p className="font-mono text-xs text-slate-500">{f.rights}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-white/25 hover:text-white"
              title={f.cmdHint}
            >
              <Command className="h-3.5 w-3.5" />
              <span>Ctrl+K</span>
            </button>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-white/25 hover:text-white"
              title={f.terminalHint}
            >
              <Terminal className="h-3.5 w-3.5 lens-text" />
              <span>&gt;_ Ctrl+Alt+T</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
