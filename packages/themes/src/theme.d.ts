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
    fontSize: number;
    uiScale: number;
    cardStyle: 'flat' | 'elevated' | 'outlined';
    animations: boolean;
    backgroundPattern: 'none' | 'dots' | 'grid' | 'lines';
    sidebarState: 'expanded' | 'collapsed';
    customProperties: Record<CSSCustomProperty, string>;
}
/** Default theme configuration */
export declare const DEFAULT_THEME: ThemeConfig;
/** Theme storage key */
export declare const THEME_STORAGE_KEY = "sonora-theme";
/** Get effective theme mode (resolve 'system') */
export declare function getEffectiveThemeMode(mode: ThemeMode): 'light' | 'dark';
/** Apply theme to document */
export declare function applyTheme(theme: ThemeConfig): void;
/** Load theme from localStorage */
export declare function loadTheme(): ThemeConfig;
/** Save theme to localStorage */
export declare function saveTheme(theme: ThemeConfig): void;
/** Export theme as JSON */
export declare function exportTheme(theme: ThemeConfig): string;
/** Import theme from JSON */
export declare function importTheme(json: string): ThemeConfig;
/** Generate CSS custom properties from theme */
export declare function generateThemeCSSVariables(theme: ThemeConfig): Record<CSSCustomProperty, string>;
/** Listen for system theme changes */
export declare function watchSystemTheme(callback: (mode: 'light' | 'dark') => void): () => void;
/** Initialize theme system */
export declare function initTheme(): ThemeConfig;
//# sourceMappingURL=theme.d.ts.map