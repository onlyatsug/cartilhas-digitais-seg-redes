import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { AudienceId, Booklet } from './data/booklets';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { ColorVisionFilters } from './components/ColorVisionFilters';
import { SkipLink } from './components/SkipLink';
import { Navbar, type AppView } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AudienceStrip } from './components/AudienceStrip';
import { BookletsSection } from './components/BookletsSection';
import { DefenseGuideSection } from './components/DefenseGuideSection';
import { InstitutionalSection } from './components/InstitutionalSection';
import { AccessibilityPage } from './components/AccessibilityPage';
import { AccessibilityDrawer } from './components/AccessibilityDrawer';
import { BookletReaderModal } from './components/BookletReaderModal';
import { Footer } from './components/Footer';

function getViewFromHash(): AppView {
  return window.location.hash === '#acessibilidade' ? 'acessibilidade' : 'home';
}

function AppShell() {
  const { forceReduceMotion } = useAccessibility();
  const [currentView, setCurrentView] = useState<AppView>(getViewFromHash);
  const [activeFilter, setActiveFilter] = useState<AudienceId | 'all'>('all');
  const [previewBooklet, setPreviewBooklet] = useState<Booklet | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const lastReaderTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lastDrawerTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Sincroniza visualização com o hash da URL (#acessibilidade funciona em qualquer servidor estático)
  useEffect(() => {
    const onHashChange = () => {
      const nextView = getViewFromHash();
      setCurrentView(nextView);
      if (nextView === 'acessibilidade') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Atualiza <title> de acordo com a página ativa (WCAG 2.4.2)
  useEffect(() => {
    document.title =
      currentView === 'acessibilidade'
        ? 'Acessibilidade Digital · Cartilhas de Segurança da Informação · IC/UFMT'
        : 'Cartilhas de Segurança da Informação · IC/UFMT';
  }, [currentView]);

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
    setCurrentView('acessibilidade');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHomeSection = useCallback((sectionId: string) => {
    if (window.location.hash === '#acessibilidade') {
      window.history.pushState(null, '', `#${sectionId}`);
    }
    setCurrentView('home');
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

  const handleOpenPreview = (booklet: Booklet, triggerEl: HTMLButtonElement | null) => {
    lastReaderTriggerRef.current = triggerEl;
    setPreviewBooklet(booklet);
  };

  const handleClosePreview = () => {
    setPreviewBooklet(null);
    window.requestAnimationFrame(() => {
      lastReaderTriggerRef.current?.focus();
    });
  };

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

        <BookletReaderModal booklet={previewBooklet} onClose={handleClosePreview} />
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
