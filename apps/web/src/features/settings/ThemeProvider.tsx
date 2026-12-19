/**
 * Theme Provider - Manages theme state and persistence
 */

import React, { createContext, useContext, useEffect, useMemo, useCallback } from 'react';
import { loadTheme, saveTheme, applyTheme, generateThemeCSSVariables, DEFAULT_THEME, watchSystemTheme, type ThemeConfig } from '@sonora/themes';

interface ThemeContextValue {
  theme: ThemeConfig;
  updateTheme: (updates: Partial<ThemeConfig>) => void;
  resetTheme: () => void;
  exportTheme: () => string;
  importTheme: (json: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<ThemeConfig>(DEFAULT_THEME);
  const [mounted, setMounted] = React.useState(false);

  // Load theme on mount
  useEffect(() => {
    const loadedTheme = loadTheme();
    setTheme(loadedTheme);
    applyTheme(loadedTheme);
    setMounted(true);
  }, []);

  // Watch for system theme changes
  useEffect(() => {
    if (theme.mode !== 'system') return;
    const cleanup = watchSystemTheme(() => {
      applyTheme(theme);
    });
    return cleanup;
  }, [theme.mode, theme]);

  const updateTheme = useCallback((updates: Partial<ThemeConfig>) => {
    setTheme(prev => {
      const newTheme = { ...prev, ...updates };
      saveTheme(newTheme);
      applyTheme(newTheme);
      return newTheme;
    });
  }, []);

  const resetTheme = useCallback(() => {
    setTheme(DEFAULT_THEME);
    saveTheme(DEFAULT_THEME);
    applyTheme(DEFAULT_THEME);
  }, []);

  const exportThemeFn = useCallback(() => {
    return JSON.stringify(theme, null, 2);
  }, [theme]);

  const importThemeFn = useCallback((json: string) => {
    try {
      const imported = JSON.parse(json);
      const newTheme = { ...DEFAULT_THEME, ...imported };
      setTheme(newTheme);
      saveTheme(newTheme);
      applyTheme(newTheme);
    } catch {
      throw new Error('Invalid theme JSON');
    }
  }, []);

  const value = useMemo(() => ({
    theme,
    updateTheme,
    resetTheme,
    exportTheme: exportThemeFn,
    importTheme: importThemeFn
  }), [theme, updateTheme, resetTheme, exportThemeFn, importThemeFn]);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}