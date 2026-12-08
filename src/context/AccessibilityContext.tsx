import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';
export type ContrastMode = 'standard' | 'high-dark' | 'high-light';
export type CvdMode = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia';
export type FontScale = 100 | 112.5 | 125;

export interface AccessibilityPreferences {
  themeMode: ThemeMode;
  contrastMode: ContrastMode;
  cvdMode: CvdMode;
  fontScale: FontScale;
  wideSpacing: boolean;
  forceReduceMotion: boolean;
}

export const DEFAULT_A11Y_PREFS: AccessibilityPreferences = {
  themeMode: 'system',
  contrastMode: 'standard',
  cvdMode: 'none',
  fontScale: 100,
  wideSpacing: false,
  forceReduceMotion: false,
};

const STORAGE_KEY = 'ufmt-a11y-prefs';

function loadInitialPreferences(): AccessibilityPreferences {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AccessibilityPreferences>;
      return {
        themeMode:
          parsed.themeMode === 'light' || parsed.themeMode === 'dark' || parsed.themeMode === 'system'
            ? parsed.themeMode
            : 'system',
        contrastMode:
          parsed.contrastMode === 'standard' ||
          parsed.contrastMode === 'high-dark' ||
          parsed.contrastMode === 'high-light'
            ? parsed.contrastMode
            : 'standard',
        cvdMode:
          parsed.cvdMode === 'none' ||
          parsed.cvdMode === 'protanopia' ||
          parsed.cvdMode === 'deuteranopia' ||
          parsed.cvdMode === 'tritanopia' ||
          parsed.cvdMode === 'achromatopsia'
            ? parsed.cvdMode
            : 'none',
        fontScale:
          parsed.fontScale === 100 || parsed.fontScale === 112.5 || parsed.fontScale === 125
            ? parsed.fontScale
            : 100,
        wideSpacing: Boolean(parsed.wideSpacing),
        forceReduceMotion: Boolean(parsed.forceReduceMotion),
      };
    }

    const prefersMoreContrast = window.matchMedia?.('(prefers-contrast: more)').matches;
    return {
      ...DEFAULT_A11Y_PREFS,
      contrastMode: prefersMoreContrast ? 'high-dark' : 'standard',
    };
  } catch {
    return DEFAULT_A11Y_PREFS;
  }
}

interface AccessibilityContextValue extends AccessibilityPreferences {
  resolvedTheme: ResolvedTheme;
  activeCustomCount: number;
  setThemeMode: (mode: ThemeMode) => void;
  toggleQuickTheme: () => void;
  setContrastMode: (mode: ContrastMode) => void;
  setCvdMode: (mode: CvdMode) => void;
  setFontScale: (scale: FontScale) => void;
  setWideSpacing: (enabled: boolean) => void;
  setForceReduceMotion: (enabled: boolean) => void;
  resetPreferences: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<AccessibilityPreferences>(loadInitialPreferences);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches)
  );

  // Escuta mudanças em tempo real do tema do sistema operacional
  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!media) return;
    const onChange = (event: MediaQueryListEvent) => setSystemPrefersDark(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme: ResolvedTheme =
    prefs.themeMode === 'system' ? (systemPrefersDark ? 'dark' : 'light') : prefs.themeMode;

  // Sincroniza atributos data-* na raiz <html> e salva em localStorage
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', resolvedTheme);
    root.setAttribute('data-contrast', prefs.contrastMode);
    root.setAttribute('data-cvd', prefs.cvdMode);
    root.setAttribute('data-spacing', prefs.wideSpacing ? 'wide' : 'normal');
    root.setAttribute('data-reduce-motion', prefs.forceReduceMotion ? 'true' : 'false');
    root.style.fontSize = `${prefs.fontScale}%`;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignora em contextos com storage bloqueado
    }
  }, [prefs, resolvedTheme]);

  const activeCustomCount = useMemo(() => {
    let count = 0;
    if (prefs.themeMode !== 'system') count += 1;
    if (prefs.contrastMode !== 'standard') count += 1;
    if (prefs.cvdMode !== 'none') count += 1;
    if (prefs.fontScale !== 100) count += 1;
    if (prefs.wideSpacing) count += 1;
    if (prefs.forceReduceMotion) count += 1;
    return count;
  }, [prefs]);

  const value = useMemo<AccessibilityContextValue>(
    () => ({
      ...prefs,
      resolvedTheme,
      activeCustomCount,
      setThemeMode: (themeMode) => setPrefs((prev) => ({ ...prev, themeMode })),
      toggleQuickTheme: () =>
        setPrefs((prev) => {
          const currentResolved =
            prev.themeMode === 'system' ? (systemPrefersDark ? 'dark' : 'light') : prev.themeMode;
          return {
            ...prev,
            themeMode: currentResolved === 'dark' ? 'light' : 'dark',
          };
        }),
      setContrastMode: (contrastMode) => setPrefs((prev) => ({ ...prev, contrastMode })),
      setCvdMode: (cvdMode) => setPrefs((prev) => ({ ...prev, cvdMode })),
      setFontScale: (fontScale) => setPrefs((prev) => ({ ...prev, fontScale })),
      setWideSpacing: (wideSpacing) => setPrefs((prev) => ({ ...prev, wideSpacing })),
      setForceReduceMotion: (forceReduceMotion) =>
        setPrefs((prev) => ({ ...prev, forceReduceMotion })),
      resetPreferences: () => setPrefs(DEFAULT_A11Y_PREFS),
    }),
    [prefs, resolvedTheme, activeCustomCount, systemPrefersDark]
  );

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility deve ser usado dentro de AccessibilityProvider');
  }
  return ctx;
}
