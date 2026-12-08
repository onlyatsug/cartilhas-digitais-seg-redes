import { useEffect, useRef } from 'react';
import {
  Accessibility,
  Contrast,
  Eye,
  Monitor,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Type,
  X,
} from 'lucide-react';
import {
  useAccessibility,
  type ContrastMode,
  type CvdMode,
  type FontScale,
  type ThemeMode,
} from '../context/AccessibilityContext';

interface AccessibilityDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigateToAccessibilityPage: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const THEME_OPTIONS: { id: ThemeMode; label: string; icon: typeof Monitor }[] = [
  { id: 'system', label: 'Sistema', icon: Monitor },
  { id: 'light', label: 'Claro', icon: Sun },
  { id: 'dark', label: 'Escuro', icon: Moon },
];

const CONTRAST_OPTIONS: { id: ContrastMode; label: string; desc: string }[] = [
  { id: 'standard', label: 'Padrão (WCAG AA/AAA)', desc: 'Paleta institucional equilibrada' },
  { id: 'high-dark', label: 'Alto Contraste Escuro', desc: 'Fundo preto, texto branco e amarelo (~19:1)' },
  { id: 'high-light', label: 'Alto Contraste Claro', desc: 'Fundo branco, tinta preta e bordas sólidas (21:1)' },
];

const CVD_OPTIONS: { id: CvdMode; label: string; desc: string; swatches: string[] }[] = [
  {
    id: 'none',
    label: 'Sem filtro (Original)',
    desc: 'Cores originais da interface e das cartilhas',
    swatches: ['#0A4273', '#1E7A38', '#E2C576', '#D94646'],
  },
  {
    id: 'protanopia',
    label: 'Protanopia',
    desc: 'Otimiza a distinção para redução de vermelho',
    swatches: ['#0A4273', '#2B7BBB', '#E2C576', '#8C6D1F'],
  },
  {
    id: 'deuteranopia',
    label: 'Deuteranopia',
    desc: 'Otimiza a distinção entre verde e vermelho',
    swatches: ['#0A4273', '#1E6F9F', '#D9A726', '#7A5412'],
  },
  {
    id: 'tritanopia',
    label: 'Tritanopia',
    desc: 'Otimiza a distinção entre azul e amarelo',
    swatches: ['#006D77', '#E63946', '#F4A261', '#264653'],
  },
  {
    id: 'achromatopsia',
    label: 'Acromatopsia (Escala de Cinzas)',
    desc: 'Monocromático com reforço de luminância',
    swatches: ['#111111', '#4A4A4A', '#8E8E8E', '#D4D4D4'],
  },
];

export function AccessibilityDrawer({
  open,
  onClose,
  onNavigateToAccessibilityPage,
}: AccessibilityDrawerProps) {
  const {
    themeMode,
    contrastMode,
    cvdMode,
    fontScale,
    wideSpacing,
    forceReduceMotion,
    setThemeMode,
    setContrastMode,
    setCvdMode,
    setFontScale,
    setWideSpacing,
    setForceReduceMotion,
    resetPreferences,
  } = useAccessibility();

  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="a11y-drawer-title"
        className="flex h-full w-full max-w-md flex-col bg-surface text-ink-primary shadow-2xl"
        style={{ borderLeft: 'var(--border-width) solid var(--border-subtle)' }}
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between gap-3 border-b border-border-token px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-subtle text-ink-accent"
            >
              <Accessibility className="h-5 w-5" aria-hidden="true" focusable="false" />
            </span>
            <div>
              <h2
                id="a11y-drawer-title"
                className="font-display text-2xl uppercase tracking-wide text-ink-heading"
              >
                Preferências de Acessibilidade
              </h2>
              <p className="text-xs text-ink-secondary">
                Aplicado na interface e dentro das cartilhas (Atalho: Alt + A)
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar painel de preferências de acessibilidade"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-token bg-subtle text-ink-primary hover:bg-page"
          >
            <X className="h-5 w-5" aria-hidden="true" focusable="false" />
          </button>
        </div>

        {/* Corpo com controles */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* 1. Modo de Cor (Light / Dark / Sistema) */}
          <fieldset>
            <legend className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-accent">
              <Moon className="h-4 w-4" aria-hidden="true" focusable="false" />
              1. Aparência (Modo Claro / Escuro)
            </legend>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {THEME_OPTIONS.map((option) => {
                const Icon = option.icon;
                const active = themeMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setThemeMode(option.id)}
                    aria-pressed={active}
                    className={`flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      active
                        ? 'border-transparent bg-cta-bg text-cta-text'
                        : 'border-border-token bg-subtle text-ink-primary hover:bg-page'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" focusable="false" />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Ajuste de Contraste */}
          <fieldset>
            <legend className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-accent">
              <Contrast className="h-4 w-4" aria-hidden="true" focusable="false" />
              2. Nível de Contraste
            </legend>
            <div className="mt-2.5 space-y-2">
              {CONTRAST_OPTIONS.map((option) => {
                const active = contrastMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setContrastMode(option.id)}
                    aria-pressed={active}
                    className={`flex min-h-[48px] w-full flex-col rounded-xl border px-4 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-transparent bg-cta-bg text-cta-text'
                        : 'border-border-token bg-subtle text-ink-primary hover:bg-page'
                    }`}
                  >
                    <span className="text-sm font-bold">{option.label}</span>
                    <span
                      className={`text-xs ${active ? 'opacity-90' : 'text-ink-secondary'}`}
                    >
                      {option.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Filtros para Daltonismo */}
          <fieldset>
            <legend className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-accent">
              <Eye className="h-4 w-4" aria-hidden="true" focusable="false" />
              3. Filtro para Daltonismo
            </legend>
            <p className="mt-1 text-xs text-ink-secondary">
              Ajusta a paleta visual do portal e das páginas das cartilhas em tempo real.
            </p>
            <div className="mt-2.5 space-y-2">
              {CVD_OPTIONS.map((option) => {
                const active = cvdMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setCvdMode(option.id)}
                    aria-pressed={active}
                    className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-transparent bg-cta-bg text-cta-text'
                        : 'border-border-token bg-subtle text-ink-primary hover:bg-page'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-bold">{option.label}</span>
                      <span
                        className={`block text-xs ${
                          active ? 'opacity-90' : 'text-ink-secondary'
                        }`}
                      >
                        {option.desc}
                      </span>
                    </div>
                    <span aria-hidden="true" className="flex shrink-0 items-center gap-1">
                      {option.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-3.5 w-3.5 rounded-full border border-white/50"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 4. Tipografia e Espaçamento */}
          <fieldset>
            <legend className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-accent">
              <Type className="h-4 w-4" aria-hidden="true" focusable="false" />
              4. Tipografia e Leitura (WCAG 1.4.4 / 1.4.12)
            </legend>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {([100, 112.5, 125] as FontScale[]).map((scale) => {
                const active = fontScale === scale;
                return (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => setFontScale(scale)}
                    aria-pressed={active}
                    aria-label={`Definir tamanho do texto em ${scale}%`}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-sm font-bold transition-colors ${
                      active
                        ? 'border-transparent bg-cta-bg text-cta-text'
                        : 'border-border-token bg-subtle text-ink-primary hover:bg-page'
                    }`}
                  >
                    {scale === 100 ? 'A (100%)' : scale === 112.5 ? 'A+ (112%)' : 'A++ (125%)'}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setWideSpacing(!wideSpacing)}
              aria-pressed={wideSpacing}
              className={`mt-2.5 flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-bold transition-colors ${
                wideSpacing
                  ? 'border-transparent bg-cta-bg text-cta-text'
                  : 'border-border-token bg-subtle text-ink-primary hover:bg-page'
              }`}
            >
              <span>Espaçamento Ampliado de Leitura</span>
              <span className="text-xs uppercase">{wideSpacing ? 'Ativo' : 'Padrão'}</span>
            </button>
          </fieldset>

          {/* 5. Movimento */}
          <fieldset>
            <legend className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-accent">
              <Sparkles className="h-4 w-4" aria-hidden="true" focusable="false" />
              5. Movimento e Animações
            </legend>
            <button
              type="button"
              onClick={() => setForceReduceMotion(!forceReduceMotion)}
              aria-pressed={forceReduceMotion}
              className={`mt-2.5 flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-bold transition-colors ${
                forceReduceMotion
                  ? 'border-transparent bg-cta-bg text-cta-text'
                  : 'border-border-token bg-subtle text-ink-primary hover:bg-page'
              }`}
            >
              <span>Forçar Redução de Animações</span>
              <span className="text-xs uppercase">
                {forceReduceMotion ? 'Ativo' : 'Automático (SO)'}
              </span>
            </button>
          </fieldset>
        </div>

        {/* Rodapé do Painel */}
        <div className="space-y-2.5 border-t border-border-token px-5 py-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigateToAccessibilityPage();
            }}
            className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-border-token bg-subtle px-4 py-2.5 text-sm font-bold text-ink-accent hover:bg-page"
          >
            Guia Completo de Acessibilidade e Atalhos →
          </button>

          <button
            type="button"
            onClick={resetPreferences}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-border-token bg-surface px-4 py-2 text-xs font-bold text-ink-secondary hover:bg-subtle hover:text-ink-primary"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" focusable="false" />
            Restaurar Padrões Iniciais
          </button>
        </div>
      </div>
    </div>
  );
}
