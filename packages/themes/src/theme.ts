/**
 * Theme management system for SONORA
 * Handles theme switching, persistence, and customization
 */

import type { ThemeMode, CSSCustomProperty } from '@sonora/shared';

/** Complete theme configuration */
export interface ThemeConfig {
  mode: ThemeMode;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  fontSize: number; // base font size in px
  uiScale: number; // 0.8 - 1.3
  cardStyle: 'flat' | 'elevated' | 'outlined';
  animations: boolean;
  backgroundPattern: 'none' | 'dots' | 'grid' | 'lines';
  sidebarState: 'expanded' | 'collapsed';
  customProperties: Record<CSSCustomProperty, string>;
}

/** Default theme configuration */
export const DEFAULT_THEME: ThemeConfig = {
  mode: 'system',
  primaryColor: '#D9FF43',
  secondaryColor: '#171717',
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: 16,
  uiScale: 1,
  cardStyle: 'elevated',
  animations: true,
  backgroundPattern: 'none',
  sidebarState: 'expanded',
  customProperties: {}
};

/** Theme storage key */
export const THEME_STORAGE_KEY = 'sonora-theme';

/** Get effective theme mode (resolve 'system') */
export function getEffectiveThemeMode(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'system') {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
  return mode;
}

/** Apply theme to document */
export function applyTheme(theme: ThemeConfig): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  const effectiveMode = getEffectiveThemeMode(theme.mode);

  // Set theme attribute
  root.setAttribute('data-theme', effectiveMode);

  // Apply custom properties
  Object.entries(theme.customProperties).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });

  // Apply primary color
  root.style.setProperty('--color-primary-400', theme.primaryColor);
  root.style.setProperty('--accent-primary', theme.primaryColor);

  // Apply secondary color
  root.style.setProperty('--color-neutral-900', theme.secondaryColor);
  root.style.setProperty('--accent-secondary', theme.secondaryColor);
  root.style.setProperty('--border-primary', theme.secondaryColor);

  // Apply font family
  root.style.setProperty('--font-family-sans', theme.fontFamily);

  // Apply font size
  root.style.setProperty('font-size', `${theme.fontSize}px`);

  // Apply UI scale
  root.style.setProperty('--ui-scale', String(theme.uiScale));

  // Apply card style
  root.style.setProperty('--card-style', theme.cardStyle);

  // Apply animations
  if (!theme.animations) {
    root.style.setProperty('--duration-fast', '0ms');
    root.style.setProperty('--duration-normal', '0ms');
    root.style.setProperty('--duration-slow', '0ms');
    root.style.setProperty('--duration-slower', '0ms');
  }

  // Apply background pattern
  root.style.setProperty('--bg-pattern', theme.backgroundPattern);

  // Apply sidebar state
  root.style.setProperty('--sidebar-state', theme.sidebarState);
}

/** Load theme from localStorage */
export function loadTheme(): ThemeConfig {
  if (typeof window === 'undefined') return DEFAULT_THEME;

  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<ThemeConfig>;
      return { ...DEFAULT_THEME, ...parsed };
    }
  } catch {
    // Ignore parse errors
  }
  return DEFAULT_THEME;
}

/** Save theme to localStorage */
export function saveTheme(theme: ThemeConfig): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
  } catch {
    // Ignore storage errors (private browsing, quota exceeded)
  }
}

/** Export theme as JSON */
export function exportTheme(theme: ThemeConfig): string {
  return JSON.stringify(theme, null, 2);
}

/** Import theme from JSON */
export function importTheme(json: string): ThemeConfig {
  try {
    const parsed = JSON.parse(json) as Partial<ThemeConfig>;
    return { ...DEFAULT_THEME, ...parsed };
  } catch {
    return DEFAULT_THEME;
  }
}

/** Generate CSS custom properties from theme */
export function generateThemeCSSVariables(theme: ThemeConfig): Record<CSSCustomProperty, string> {
  const vars: Record<CSSCustomProperty, string> = {} as Record<CSSCustomProperty, string>;

  // Primary color variations
  const primaryHsl = hexToHsl(theme.primaryColor);
  vars['--color-primary-400' as CSSCustomProperty] = theme.primaryColor;
  vars['--accent-primary' as CSSCustomProperty] = theme.primaryColor;
  vars['--color-primary-300' as CSSCustomProperty] = hslToHex(primaryHsl.h, primaryHsl.s, Math.min(100, primaryHsl.l + 10));
  vars['--color-primary-500' as CSSCustomProperty] = hslToHex(primaryHsl.h, primaryHsl.s, Math.max(0, primaryHsl.l - 10));

  // Secondary color variations
  const secondaryHsl = hexToHsl(theme.secondaryColor);
  vars['--color-neutral-900' as CSSCustomProperty] = theme.secondaryColor;
  vars['--accent-secondary' as CSSCustomProperty] = theme.secondaryColor;
  vars['--border-primary' as CSSCustomProperty] = theme.secondaryColor;
  vars['--color-neutral-800' as CSSCustomProperty] = hslToHex(secondaryHsl.h, secondaryHsl.s, Math.min(100, secondaryHsl.l + 5));
  vars['--color-neutral-700' as CSSCustomProperty] = hslToHex(secondaryHsl.h, secondaryHsl.s, Math.min(100, secondaryHsl.l + 15));

  // Font family
  vars['--font-family-sans' as CSSCustomProperty] = theme.fontFamily;

  // Font size
  vars['--base-font-size' as CSSCustomProperty] = `${theme.fontSize}px`;

  // UI Scale
  vars['--ui-scale' as CSSCustomProperty] = String(theme.uiScale);

  // Card style
  vars['--card-style' as CSSCustomProperty] = theme.cardStyle;

  // Animations
  vars['--animations-enabled' as CSSCustomProperty] = theme.animations ? '1' : '0';

  // Background pattern
  vars['--bg-pattern' as CSSCustomProperty] = theme.backgroundPattern;

  // Sidebar state
  vars['--sidebar-state' as CSSCustomProperty] = theme.sidebarState;

  return vars;
}

/** Convert hex to HSL */
function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.slice(0, 2), 16) / 255;
  const g = parseInt(cleanHex.slice(2, 4), 16) / 255;
  const b = parseInt(cleanHex.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

/** Convert HSL to hex */
function hslToHex(h: number, s: number, l: number): string {
  h /= 360;
  s /= 100;
  l /= 100;

  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  let r, g, b;
  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  const toHex = (c: number) => {
    const hex = Math.round(c * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/** Listen for system theme changes */
export function watchSystemTheme(callback: (mode: 'light' | 'dark') => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const handler = (e: MediaQueryListEvent) => callback(e.matches ? 'dark' : 'light');

  mediaQuery.addEventListener('change', handler);
  return () => mediaQuery.removeEventListener('change', handler);
}

/** Initialize theme system */
export function initTheme(): ThemeConfig {
  const theme = loadTheme();
  applyTheme(theme);
  return theme;
}