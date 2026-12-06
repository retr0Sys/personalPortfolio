import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { certifications } from '../data/certifications';
import { projects } from '../data/projects';
import { copy, getContactEmail, tText } from '../data/i18n';
import type { Lang, LensId } from '../types/portfolio';

interface TerminalModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onChangeLang: (lang: Lang) => void;
  onChangeLens: (lens: LensId) => void;
}

interface LogLine {
  id: number;
  kind: 'cmd' | 'out' | 'err' | 'info';
  text: string;
}

export function TerminalModal({
  open,
  lang,
  onClose,
  onChangeLang,
  onChangeLens,
}: TerminalModalProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histCursor, setHistCursor] = useState(-1);
  const [lines, setLines] = useState<LogLine[]>([
    {
      id: 1,
      kind: 'info',
      text:
        lang === 'es'
          ? 'Bienvenido al shell de Thiago (retr0Sys@portfolio). Escribí "help" para listar comandos.'
          : 'Welcome to Thiago’s shell (retr0Sys@portfolio). Type "help" for available commands.',
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  if (!open) return null;

  function appendLine(kind: LogLine['kind'], text: string) {
    setLines((prev) => [...prev, { id: Date.now() + Math.random(), kind, text }]);
  }

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistCursor(-1);
    appendLine('cmd', `$ ${trimmed}`);

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);
    const arg = args[0];

    switch (cmd) {
      case 'help':
        appendLine(
          'out',
          [
            'whoami                  — Perfil e identidad',
            'ls                      — Secciones del portfolio',
            'cat philosophy.txt      — Filosofía docente',
            'skills                  — Stack técnico y pedagógico',
            'projects                — Proyectos y recursos abiertos',
            'certs                   — Resumen de certificaciones',
            'lens <all|educacion|cybersec|dev|tecnico>',
            'lang <es|en>            — Cambiar idioma',
            'contact                 — Canales de contacto',
            'clear                   — Limpiar consola',
            'exit                    — Cerrar terminal',
          ].join('\n')
        );
        break;

      case 'whoami':
        appendLine(
          'out',
          [
            '┌──────────────────────────────────────────┐',
            '│ Thiago Sosa (@retr0Sys) · Uruguay        │',
            '├──────────────────────────────────────────┤',
            '│ 🎓 Estudiante Prof. Informática (CeRP)   │',
            '│ 🛡️  Ciberseguridad & Redes               │',
            '│ 💻 Desarrollo Web / Java / Python / TS   │',
            '│ 🔧 Técnico IT & Auxiliar Contable        │',
            '└──────────────────────────────────────────┘',
          ].join('\n')
        );
        break;

      case 'ls':
        appendLine(
          'out',
          'about/   pillars/   stack/   timeline/   projects/   vault-certs/   contact/   philosophy.txt'
        );
        break;

      case 'cat':
        if (arg === 'philosophy.txt') {
          appendLine(
            'out',
            `${copy[lang].hero.bento.quoteText} ${copy[lang].hero.bento.quoteAuthor}\n\n${copy[lang].hero.subtitle}`
          );
        } else {
          appendLine('err', `cat: ${arg || '(missing file)'}: No such file`);
        }
        break;

      case 'skills':
        appendLine(
          'out',
          [
            'Lenguajes: HTML5, CSS3/Tailwind, JS/TS, Java, Python, PHP, SQL, Bash',
            'CyberSec : SIEM, Wireshark, Nmap, Firewall, IDS/IPS, IAM, EDR, SOAR, Kali',
            'Sistemas : Linux, Arch, Windows Server, Google Cloud, Proxmox, Packet Tracer',
            'EdTech   : Scratch, Micro:Bit, Plan Ceibal REA, Pedagogía y Didáctica',
          ].join('\n')
        );
        break;

      case 'projects':
        appendLine(
          'out',
          projects.map((p) => `• ${tText(p.title, lang)} → ${p.url}`).join('\n')
        );
        break;

      case 'certs':
        appendLine(
          'out',
          `Total histórico: 73+ certificaciones | Verificables en bóveda: ${certifications.length}\nEmisores: Google, Cisco, Fortinet, UTEC / AGESIC, OPSWAT\nLinkedIn: https://www.linkedin.com/in/thiago-sosa-993a673a6/`
        );
        break;

      case 'lens':
        if (arg && ['all', 'educacion', 'cybersec', 'dev', 'tecnico'].includes(arg)) {
          onChangeLens(arg as LensId);
          appendLine('info', `Lens updated -> ${arg}`);
        } else {
          appendLine('err', 'Uso: lens <all|educacion|cybersec|dev|tecnico>');
        }
        break;

      case 'lang':
        if (arg === 'es' || arg === 'en') {
          onChangeLang(arg);
          appendLine('info', `Language switched -> ${arg.toUpperCase()}`);
        } else {
          appendLine('err', 'Uso: lang <es|en>');
        }
        break;

      case 'contact':
        appendLine(
          'out',
          `Email   : ${getContactEmail()}\nGitHub  : https://github.com/retr0Sys\nLinkedIn: https://www.linkedin.com/in/thiago-sosa-993a673a6/`
        );
        break;

      case 'clear':
        setLines([]);
        break;

      case 'exit':
        onClose();
        break;

      default:
        appendLine('err', `command not found: ${cmd}. Type "help".`);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const next = Math.min(histCursor + 1, history.length - 1);
        setHistCursor(next);
        setInput(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histCursor > 0) {
        const next = histCursor - 1;
        setHistCursor(next);
        setInput(history[next]);
      } else {
        setHistCursor(-1);
        setInput('');
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Terminal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[480px] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#070b14] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0b101b] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-xs text-slate-400">retr0Sys@portfolio:~</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Close terminal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={bodyRef}
          onClick={() => inputRef.current?.focus()}
          className="flex-1 space-y-2.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]"
        >
          {lines.map((line) => (
            <pre
              key={line.id}
              className={`whitespace-pre-wrap break-words ${
                line.kind === 'cmd'
                  ? 'font-semibold text-white'
                  : line.kind === 'err'
                    ? 'text-rose-400'
                    : line.kind === 'info'
                      ? 'lens-text'
                      : 'text-slate-300'
              }`}
            >
              {line.text}
            </pre>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-white/[0.08] bg-[#090e18] px-4 py-3 font-mono text-xs sm:text-[13px]">
          <span className="lens-text font-semibold">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="help"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-white placeholder:text-slate-600 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
