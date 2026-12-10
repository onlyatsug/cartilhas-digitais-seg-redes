import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BOOKLETS, type AudienceId, type Booklet } from './data/booklets';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { ColorVisionFilters } from './components/ColorVisionFilters';
import { SkipLink } from './components/SkipLink';
import { Navbar, type AppView } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AudienceStrip } from './components/AudienceStrip';
import { BookletsSection } from './components/BookletsSection';
import { DefenseGuideSection } from './components/DefenseGuideSection';
import { QuickQuizSection } from './components/QuickQuizSection';
import { InstitutionalSection } from './components/InstitutionalSection';
import { AccessibilityPage } from './components/AccessibilityPage';
import { AccessibilityDrawer } from './components/AccessibilityDrawer';
import { BookletReaderModal } from './components/BookletReaderModal';
import { Footer } from './components/Footer';

function getViewFromHash(): AppView {
  return window.location.hash === '#acessibilidade' ? 'acessibilidade' : 'home';
}

function getBookletFromHash(): Booklet | null {
  const match = window.location.hash.match(/^#cartilha=(criancas|jovens|adultos|idosos)$/);
  if (!match) return null;
  const id = match[1] as AudienceId;
  return BOOKLETS.find((b) => b.id === id) ?? null;
}

const OBSERVED_SECTION_IDS = ['topo', 'cartilhas', 'regra-da-pausa', 'quiz', 'sobre'];

function AppShell() {
  const { forceReduceMotion } = useAccessibility();
  const [currentView, setCurrentView] = useState<AppView>(getViewFromHash);
  const [activeSection, setActiveSection] = useState<string>('topo');
  const [activeFilter, setActiveFilter] = useState<AudienceId | 'all'>('all');
  const [previewBooklet, setPreviewBooklet] = useState<Booklet | null>(getBookletFromHash);
  const [previewChapterId, setPreviewChapterId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const lastReaderTriggerRef = useRef<HTMLElement | null>(null);
  const lastDrawerTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Sincroniza visualização e deep-links (#acessibilidade e #cartilha=<id>) com o hash da URL
  useEffect(() => {
    const onHashChange = () => {
      const nextView = getViewFromHash();
      setCurrentView(nextView);

      const deepLinkedBooklet = getBookletFromHash();
      if (deepLinkedBooklet) {
        setPreviewChapterId(null);
        setPreviewBooklet(deepLinkedBooklet);
        return;
      }

      if (nextView === 'acessibilidade') {
        setPreviewBooklet(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Observa seção ativa para destacar no menu superior (Início, Cartilhas, Regra da Pausa, Quiz, Sobre)
  useEffect(() => {
    if (currentView !== 'home' || typeof IntersectionObserver === 'undefined') return;

    const elements = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentView]);

  // Atualiza <title> de acordo com a página ativa (WCAG 2.4.2)
  useEffect(() => {
    document.title =
      currentView === 'acessibilidade'
        ? 'Acessibilidade Digital · Cartilhas de Segurança da Informação · IC/UFMT'
        : previewBooklet
          ? `${previewBooklet.title} · Cartilhas de Segurança da Informação · IC/UFMT`
          : 'Cartilhas de Segurança da Informação · IC/UFMT';
  }, [currentView, previewBooklet]);

  // Atalhos globais seguros padrão eMAG / WCAG 2.2 SC 2.1.4 (com modificador Alt)
  useEffect(() => {
    const handleGlobalKeys = (event: KeyboardEvent) => {
      if (!event.altKey || event.ctrlKey || event.metaKey) return;
      const key = event.key.toLowerCase();

      if (key === '1') {
        event.preventDefault();
        const mainEl = document.getElementById('conteudo-principal');
        mainEl?.focus();
        mainEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (key === '2') {
        event.preventDefault();
        const firstNavLink = document.querySelector<HTMLElement>('#menu-principal a');
        firstNavLink?.focus();
      } else if (key === 'a') {
        event.preventDefault();
        setDrawerOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeys);
    return () => window.removeEventListener('keydown', handleGlobalKeys);
  }, []);

  const navigateToAccessibility = useCallback(() => {
    if (window.location.hash !== '#acessibilidade') {
      window.location.hash = '#acessibilidade';
    }
    setPreviewBooklet(null);
    setCurrentView('acessibilidade');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHomeSection = useCallback((sectionId: string) => {
    if (window.location.hash === '#acessibilidade' || window.location.hash.startsWith('#cartilha=')) {
      window.history.pushState(null, '', `#${sectionId}`);
    }
    setCurrentView('home');
    setActiveSection(sectionId);
    window.requestAnimationFrame(() => {
      if (sectionId === 'topo') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  }, []);

  const handleOpenPreview = useCallback(
    (booklet: Booklet, triggerEl: HTMLElement | null, chapterId?: string) => {
      lastReaderTriggerRef.current = triggerEl;
      setPreviewChapterId(chapterId ?? null);
      setPreviewBooklet(booklet);
    },
    []
  );

  const handleClosePreview = useCallback(() => {
    setPreviewBooklet(null);
    setPreviewChapterId(null);
    if (window.location.hash.startsWith('#cartilha=')) {
      window.history.replaceState(null, '', '#cartilhas');
    }
    window.requestAnimationFrame(() => {
      lastReaderTriggerRef.current?.focus();
    });
  }, []);

  const handleOpenDrawer = (triggerEl: HTMLButtonElement | null) => {
    lastDrawerTriggerRef.current = triggerEl;
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    window.requestAnimationFrame(() => {
      lastDrawerTriggerRef.current?.focus();
    });
  };

  return (
    <MotionConfig reducedMotion={forceReduceMotion ? 'always' : 'user'}>
      <ColorVisionFilters />
      <div className="flex min-h-screen flex-col bg-page text-ink-primary">
        <SkipLink />

        <Navbar
          currentView={currentView}
          activeSection={activeSection}
          onNavigateHomeSection={navigateHomeSection}
          onNavigateAccessibility={navigateToAccessibility}
          onOpenAccessibilityDrawer={handleOpenDrawer}
        />

        <main
          id="conteudo-principal"
          tabIndex={-1}
          className="cvd-scope flex-1 focus:outline-none"
        >
          {currentView === 'acessibilidade' ? (
            <AccessibilityPage
              onBackToHome={() => navigateHomeSection('cartilhas')}
              onOpenDrawer={() => setDrawerOpen(true)}
            />
          ) : (
            <>
              <HeroSection />
              <AudienceStrip
                activeFilter={activeFilter}
                onSelectAudience={(audience) => setActiveFilter(audience)}
              />
              <BookletsSection
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                onPreview={handleOpenPreview}
              />
              <DefenseGuideSection />
              <QuickQuizSection onOpenBookletChapter={handleOpenPreview} />
              <InstitutionalSection />
            </>
          )}
        </main>

        <Footer
          onNavigateAccessibility={navigateToAccessibility}
          onScrollTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />

        <AccessibilityDrawer
          open={drawerOpen}
          onClose={handleCloseDrawer}
          onNavigateToAccessibilityPage={navigateToAccessibility}
        />

        <BookletReaderModal
          booklet={previewBooklet}
          initialChapterId={previewChapterId}
          onClose={handleClosePreview}
        />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <AccessibilityProvider>
      <AppShell />
    </AccessibilityProvider>
  );
}
