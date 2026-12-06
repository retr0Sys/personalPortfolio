import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CertificationsVault } from './components/CertificationsVault';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { GuidesSection } from './components/GuidesSection';
import { HeroBento } from './components/HeroBento';
import { LightboxModal, type LightboxPayload } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { ProfessionsSection } from './components/ProfessionsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { TerminalModal } from './components/TerminalModal';
import { TimelineSection } from './components/TimelineSection';
import { getContactEmail, tText } from './data/i18n';
import type { Certification, Lang, LensId } from './types/portfolio';

const VALID_LENSES: LensId[] = ['all', 'educacion', 'cybersec', 'dev', 'tecnico'];

function getInitialLens(): LensId {
  const param = new URLSearchParams(window.location.search).get('focus');
  if (param && VALID_LENSES.includes(param as LensId)) {
    return param as LensId;
  }
  return 'all';
}

export function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [activeLens, setActiveLens] = useState<LensId>(getInitialLens);
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [guideModalOpen, setGuideModalOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [lightboxItems, setLightboxItems] = useState<LightboxPayload[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  const anyModalOpen =
    commandOpen || terminalOpen || projectModalOpen || guideModalOpen || lightboxIdx >= 0;

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-lens', activeLens);
    const url = new URL(window.location.href);
    if (activeLens === 'all') {
      url.searchParams.delete('focus');
    } else {
      url.searchParams.set('focus', activeLens);
    }
    window.history.replaceState({}, '', url.toString());
  }, [activeLens]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyModalOpen]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const emailAddress = getContactEmail();
    try {
      await navigator.clipboard.writeText(emailAddress);
      notify(lang === 'es' ? 'Correo copiado al portapapeles' : 'Email copied to clipboard');
    } catch {
      window.location.href = `mailto:${emailAddress}`;
    }
  }, [lang, notify]);

  const handleInspectProject = useCallback((image: string, title: string, url?: string) => {
    setLightboxItems([{ image, title, url }]);
    setLightboxIdx(0);
  }, []);

  const handleInspectCert = useCallback(
    (cert: Certification, visibleList: Certification[]) => {
      const payloads: LightboxPayload[] = visibleList.map((c) => ({
        image: c.image,
        title: tText(c.title, lang),
        url: c.verifyUrl,
      }));
      const idx = visibleList.findIndex((c) => c.id === cert.id);
      setLightboxItems(payloads);
      setLightboxIdx(idx >= 0 ? idx : 0);
    },
    [lang]
  );

  const clearLens = useCallback(() => setActiveLens('all'), []);

  return (
    <div className="min-h-screen bg-[#060911] text-slate-200">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main>
        <HeroBento
          lang={lang}
          activeLens={activeLens}
          onChangeLens={setActiveLens}
          onOpenTerminal={() => setTerminalOpen(true)}
          onNotify={notify}
        />

        <AboutSection lang={lang} />

        <ProfessionsSection
          lang={lang}
          activeLens={activeLens}
          onSelectLens={setActiveLens}
        />

        <TechStackSection lang={lang} activeLens={activeLens} onClearLens={clearLens} />

        <TimelineSection lang={lang} activeLens={activeLens} onClearLens={clearLens} />

        <ProjectsSection
          lang={lang}
          activeLens={activeLens}
          onClearLens={clearLens}
          onInspectImage={handleInspectProject}
          onModalToggle={setProjectModalOpen}
        />

        <GuidesSection
          lang={lang}
          activeLens={activeLens}
          onClearLens={clearLens}
          onModalToggle={setGuideModalOpen}
        />

        <CertificationsVault
          lang={lang}
          activeLens={activeLens}
          onClearLens={clearLens}
          onInspectCert={handleInspectCert}
        />

        <ContactFooter
          lang={lang}
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
          onNotify={notify}
        />
      </main>

      <CommandPalette
        open={commandOpen}
        lang={lang}
        onClose={() => setCommandOpen(false)}
        onToggleLang={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
        onSelectLens={setActiveLens}
        onOpenTerminal={() => setTerminalOpen(true)}
        onCopyEmail={handleCopyEmail}
      />

      <TerminalModal
        open={terminalOpen}
        lang={lang}
        onClose={() => setTerminalOpen(false)}
        onChangeLang={setLang}
        onChangeLens={setActiveLens}
      />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onChangeIndex={setLightboxIdx}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-white/15 bg-[#0b101b]/95 px-4 py-2 font-mono text-xs text-white shadow-xl backdrop-blur"
        >
          {toast}
        </div>
      )}

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-5 bottom-5 z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0b101b]/90 text-slate-200 shadow-lg backdrop-blur transition hover:border-white/30 hover:text-white"
          aria-label={lang === 'es' ? 'Volver arriba' : 'Back to top'}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
