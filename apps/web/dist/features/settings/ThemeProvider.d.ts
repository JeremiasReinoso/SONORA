/**
 * Theme Provider - Manages theme state and persistence
 */
import React from 'react';
import { type ThemeConfig } from '@sonora/themes';
interface ThemeContextValue {
    theme: ThemeConfig;
    updateTheme: (updates: Partial<ThemeConfig>) => void;
    resetTheme: () => void;
    exportTheme: () => string;
    importTheme: (json: string) => void;
}
export declare function ThemeProvider({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
export declare function useTheme(): ThemeContextValue;
export {};
//# sourceMappingURL=ThemeProvider.d.ts.map