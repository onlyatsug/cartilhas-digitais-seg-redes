import { useEffect, useState } from 'react';
import {
  Menu,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

export type AppView = 'home' | 'acessibilidade';

interface NavbarProps {
  currentView: AppView;
  onNavigateHomeSection: (sectionId: string) => void;
  onNavigateAccessibility: () => void;
  onOpenAccessibilityDrawer: (triggerEl: HTMLButtonElement | null) => void;
}

const HOME_LINKS = [
  { id: 'cartilhas', label: 'Cartilhas' },
  { id: 'regra-da-pausa', label: 'Regra da Pausa' },
  { id: 'sobre', label: 'Sobre o Projeto' },
];

export function Navbar({
  currentView,
  onNavigateHomeSection,
  onNavigateAccessibility,
  onOpenAccessibilityDrawer,
}: NavbarProps) {
  const { resolvedTheme, activeCustomCount, toggleQuickTheme } = useAccessibility();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="themed-header sticky top-0 z-40 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Marca institucional */}
        <a
          href="#topo"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHomeSection('topo');
          }}
          aria-label="Segurança de Redes IC UFMT — Ir para a página inicial"
          className="cvd-scope group flex items-center gap-3 rounded-lg py-1"
        >
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-header text-gold shadow-sm"
          >
            <ShieldCheck className="h-6 w-6" aria-hidden="true" focusable="false" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-wider text-ink-heading sm:text-[1.7rem]">
              SEGURANÇA DE REDES
            </span>
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-ink-secondary">
              IC · UFMT · 2026/2
            </span>
          </span>
        </a>

        {/* Navegação principal desktop */}
        <nav
          id="menu-principal"
          aria-label="Navegação principal"
          className="hidden items-center gap-4 lg:flex"
        >
          <ul className="flex items-center gap-4">
            {HOME_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHomeSection(link.id);
                  }}
                  className="rounded px-2 py-2 text-[0.95rem] font-semibold text-ink-accent transition-colors hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#acessibilidade"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateAccessibility();
                }}
                aria-current={currentView === 'acessibilidade' ? 'page' : undefined}
                className={`rounded px-2.5 py-2 text-[0.95rem] font-semibold transition-colors ${
                  currentView === 'acessibilidade'
                    ? 'bg-subtle text-ink-heading underline underline-offset-4'
                    : 'text-ink-accent hover:underline'
                }`}
              >
                Acessibilidade
              </a>
            </li>
          </ul>

          {/* Controles rápidos de Acessibilidade (WCAG 2.2: alvos >= 44×44px) */}
          <div className="flex items-center gap-2 border-l border-border-token pl-4">
            <button
              type="button"
              onClick={toggleQuickTheme}
              aria-label={
                resolvedTheme === 'dark'
                  ? 'Alternar para modo claro'
                  : 'Alternar para modo escuro'
              }
              title={resolvedTheme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border-token bg-subtle text-ink-primary transition-colors hover:bg-page"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-5 w-5" aria-hidden="true" focusable="false" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" focusable="false" />
              )}
            </button>

            <button
              type="button"
              onClick={(e) => onOpenAccessibilityDrawer(e.currentTarget)}
              aria-haspopup="dialog"
              aria-label="Abrir painel de preferências de acessibilidade (Alt + A)"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-gold-border bg-surface px-4 py-2 text-xs font-bold text-ink-primary transition-colors hover:bg-subtle"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" focusable="false" />
              <span>Preferências A11y</span>
              {activeCustomCount > 0 && (
                <span
                  aria-label={`${activeCustomCount} ajustes personalizados ativos`}
                  className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-cta-bg px-1.5 text-[0.7rem] font-bold text-cta-text"
                >
                  {activeCustomCount}
                </span>
              )}
            </button>

            <a
              href="#cartilhas"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHomeSection('cartilhas');
              }}
              aria-label="Ir para a seção de download das 4 cartilhas digitais"
              className="inline-flex min-h-[44px] items-center rounded-full bg-cta-bg px-5 py-2 text-sm font-bold text-cta-text shadow-sm transition-colors hover:bg-cta-hover"
            >
              Baixar Cartilhas
            </a>
          </div>
        </nav>

        {/* Controles rápidos mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={(e) => onOpenAccessibilityDrawer(e.currentTarget)}
            aria-haspopup="dialog"
            aria-label="Abrir preferências de acessibilidade"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-token bg-subtle text-ink-primary"
          >
            <SlidersHorizontal className="h-5 w-5" aria-hidden="true" focusable="false" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-token bg-surface text-ink-heading"
          >
            {menuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" focusable="false" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" focusable="false" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile acessível */}
      {menuOpen && (
        <div
          id="menu-mobile"
          className="border-t border-border-token bg-surface px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Navegação mobile">
            <ul className="flex flex-col gap-1">
              {HOME_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setMenuOpen(false);
                      onNavigateHomeSection(link.id);
                    }}
                    className="block rounded-lg px-3 py-3 text-base font-semibold text-ink-accent hover:bg-subtle"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#acessibilidade"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    onNavigateAccessibility();
                  }}
                  aria-current={currentView === 'acessibilidade' ? 'page' : undefined}
                  className="block rounded-lg px-3 py-3 text-base font-semibold text-ink-accent hover:bg-subtle"
                >
                  Guia de Acessibilidade
                </a>
              </li>
            </ul>
          </nav>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-border-token pt-4">
            <button
              type="button"
              onClick={toggleQuickTheme}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-border-token bg-subtle px-4 py-2 text-sm font-bold text-ink-primary"
            >
              {resolvedTheme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4" aria-hidden="true" focusable="false" />
                  Modo Claro
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" aria-hidden="true" focusable="false" />
                  Modo Escuro
                </>
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                setMenuOpen(false);
                onOpenAccessibilityDrawer(e.currentTarget);
              }}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-cta-bg px-4 py-2 text-sm font-bold text-cta-text"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" focusable="false" />
              Preferências A11y
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
