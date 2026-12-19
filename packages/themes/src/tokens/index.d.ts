/**
 * Design tokens for SONORA Neo-Brutalism design system
 * Music belongs to you
 */
import type { CSSCustomProperty } from '@sonora/shared';
/** Color palette - Neo-Brutalism */
export declare const colors: {
    /** Primary brand color - Lime Green */
    readonly primary: {
        readonly 50: "#F8FFE3";
        readonly 100: "#F0FFC6";
        readonly 200: "#E1FF8C";
        readonly 300: "#CDFF52";
        readonly 400: "#D9FF43";
        readonly 500: "#C4E83A";
        readonly 600: "#9DBB2E";
        readonly 700: "#768D23";
        readonly 800: "#56661B";
        readonly 900: "#3D4C16";
        readonly 950: "#212A0C";
    };
    /** Neutral colors */
    readonly neutral: {
        readonly 50: "#FAFAFA";
        readonly 100: "#F5F5F5";
        readonly 200: "#E5E5E5";
        readonly 300: "#D4D4D4";
        readonly 400: "#A3A3A3";
        readonly 500: "#777777";
        readonly 600: "#525252";
        readonly 700: "#404040";
        readonly 800: "#262626";
        readonly 900: "#171717";
        readonly 950: "#0A0A0A";
    };
    /** Surface colors - Cream */
    readonly surface: {
        readonly 50: "#FEFDFB";
        readonly 100: "#F5F0E8";
        readonly 200: "#E8E0D0";
        readonly 300: "#DCCCB5";
        readonly 400: "#C8B592";
        readonly 500: "#B8A078";
        readonly 600: "#A08860";
        readonly 700: "#85704D";
        readonly 800: "#6B5A3E";
        readonly 900: "#564833";
        readonly 950: "#2E261B";
    };
    /** White */
    readonly white: "#FFFFFF";
    /** Semantic colors */
    readonly semantic: {
        readonly success: {
            readonly light: "#86EFAC";
            readonly main: "#22C55E";
            readonly dark: "#166534";
        };
        readonly warning: {
            readonly light: "#FDE047";
            readonly main: "#EAB308";
            readonly dark: "#713F12";
        };
        readonly error: {
            readonly light: "#FCA5A5";
            readonly main: "#EF4444";
            readonly dark: "#991B1B";
        };
        readonly info: {
            readonly light: "#93C5FD";
            readonly main: "#3B82F6";
            readonly dark: "#1E40AF";
        };
    };
    /** Overlay colors */
    readonly overlay: {
        readonly light: "rgba(255, 255, 255, 0.8)";
        readonly dark: "rgba(23, 23, 23, 0.8)";
        readonly backdrop: "rgba(0, 0, 0, 0.5)";
    };
};
/** Typography scale */
export declare const typography: {
    /** Font families */
    readonly fontFamily: {
        readonly sans: string;
        readonly mono: string;
        readonly display: string;
    };
    /** Font sizes (rem) */
    readonly fontSize: {
        readonly xs: "0.75rem";
        readonly sm: "0.875rem";
        readonly base: "1rem";
        readonly lg: "1.125rem";
        readonly xl: "1.25rem";
        readonly '2xl': "1.5rem";
        readonly '3xl': "1.875rem";
        readonly '4xl': "2.25rem";
        readonly '5xl': "3rem";
        readonly '6xl': "3.75rem";
        readonly '7xl': "4.5rem";
        readonly '8xl': "6rem";
        readonly '9xl': "8rem";
    };
    /** Font weights */
    readonly fontWeight: {
        readonly thin: 100;
        readonly extralight: 200;
        readonly light: 300;
        readonly normal: 400;
        readonly medium: 500;
        readonly semibold: 600;
        readonly bold: 700;
        readonly extrabold: 800;
        readonly black: 900;
    };
    /** Line heights */
    readonly lineHeight: {
        readonly none: 1;
        readonly tight: 1.1;
        readonly snug: 1.375;
        readonly normal: 1.5;
        readonly relaxed: 1.625;
        readonly loose: 2;
    };
    /** Letter spacing */
    readonly letterSpacing: {
        readonly tighter: "-0.05em";
        readonly tight: "-0.025em";
        readonly normal: "0";
        readonly wide: "0.025em";
        readonly wider: "0.05em";
        readonly widest: "0.1em";
    };
};
/** Spacing scale (rem) */
export declare const spacing: {
    readonly 0: "0";
    readonly 1: "0.25rem";
    readonly 2: "0.5rem";
    readonly 3: "0.75rem";
    readonly 4: "1rem";
    readonly 5: "1.25rem";
    readonly 6: "1.5rem";
    readonly 7: "1.75rem";
    readonly 8: "2rem";
    readonly 9: "2.25rem";
    readonly 10: "2.5rem";
    readonly 11: "2.75rem";
    readonly 12: "3rem";
    readonly 14: "3.5rem";
    readonly 16: "4rem";
    readonly 20: "5rem";
    readonly 24: "6rem";
    readonly 28: "7rem";
    readonly 32: "8rem";
    readonly 36: "9rem";
    readonly 40: "10rem";
    readonly 44: "11rem";
    readonly 48: "12rem";
    readonly 52: "13rem";
    readonly 56: "14rem";
    readonly 60: "15rem";
    readonly 64: "16rem";
    readonly 72: "18rem";
    readonly 80: "20rem";
    readonly 96: "24rem";
};
/** Border radius */
export declare const borderRadius: {
    readonly none: "0";
    readonly sm: "0.125rem";
    readonly DEFAULT: "0.25rem";
    readonly md: "0.375rem";
    readonly lg: "0.5rem";
    readonly xl: "0.75rem";
    readonly '2xl': "1rem";
    readonly '3xl': "1.5rem";
    readonly full: "9999px";
};
/** Border width */
export declare const borderWidth: {
    readonly 0: "0";
    readonly 1: "1px";
    readonly 2: "2px";
    readonly 3: "3px";
    readonly 4: "4px";
    readonly 6: "6px";
    readonly 8: "8px";
};
/** Shadows - Neo-Brutalism hard shadows */
export declare const shadows: {
    readonly none: "none";
    readonly xs: "2px 2px 0 0";
    readonly sm: "3px 3px 0 0";
    readonly DEFAULT: "4px 4px 0 0";
    readonly md: "6px 6px 0 0";
    readonly lg: "8px 8px 0 0";
    readonly xl: "12px 12px 0 0";
    readonly '2xl': "16px 16px 0 0";
    readonly inner: "inset 2px 2px 0 0";
    readonly focus: "0 0 0 3px";
};
/** Transitions */
export declare const transitions: {
    readonly duration: {
        readonly instant: "0ms";
        readonly fast: "100ms";
        readonly normal: "200ms";
        readonly slow: "300ms";
        readonly slower: "500ms";
    };
    readonly easing: {
        readonly linear: "linear";
        readonly in: "cubic-bezier(0.4, 0, 1, 1)";
        readonly out: "cubic-bezier(0, 0, 0.2, 1)";
        readonly inOut: "cubic-bezier(0.4, 0, 0.2, 1)";
        readonly bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)";
    };
};
/** Z-index scale */
export declare const zIndex: {
    readonly hide: -1;
    readonly base: 0;
    readonly dropdown: 100;
    readonly sticky: 200;
    readonly fixed: 300;
    readonly modalBackdrop: 400;
    readonly modal: 500;
    readonly popover: 600;
    readonly tooltip: 700;
    readonly toast: 800;
    readonly max: 9999;
};
/** Breakpoints */
export declare const breakpoints: {
    readonly xs: "0px";
    readonly sm: "640px";
    readonly md: "768px";
    readonly lg: "1024px";
    readonly xl: "1280px";
    readonly '2xl': "1536px";
};
/** Container max widths */
export declare const container: {
    readonly sm: "640px";
    readonly md: "768px";
    readonly lg: "1024px";
    readonly xl: "1280px";
    readonly '2xl': "1400px";
    readonly full: "100%";
};
/** Component specific tokens */
export declare const components: {
    readonly button: {
        readonly height: {
            readonly sm: "2rem";
            readonly DEFAULT: "2.75rem";
            readonly lg: "3.5rem";
            readonly xl: "4rem";
        };
        readonly padding: {
            readonly sm: "0 0.75rem";
            readonly DEFAULT: "0 1.5rem";
            readonly lg: "0 2rem";
            readonly xl: "0 2.5rem";
        };
        readonly fontSize: {
            readonly sm: "0.875rem";
            readonly DEFAULT: "1rem";
            readonly lg: "1.125rem";
            readonly xl: "1.25rem";
        };
        readonly fontWeight: 600;
        readonly borderWidth: "2px";
        readonly borderRadius: "0.375rem";
    };
    readonly input: {
        readonly height: "2.75rem";
        readonly padding: "0 1rem";
        readonly fontSize: "1rem";
        readonly borderWidth: "2px";
        readonly borderRadius: "0.375rem";
        readonly placeholderColor: "#A3A3A3";
    };
    readonly card: {
        readonly borderWidth: "2px";
        readonly borderRadius: "0.5rem";
        readonly padding: "1.5rem";
        readonly shadow: "4px 4px 0 0";
    };
    readonly sidebar: {
        readonly width: {
            readonly expanded: "16rem";
            readonly collapsed: "4.5rem";
        };
        readonly mobileWidth: "18rem";
    };
    readonly player: {
        readonly height: "5.5rem";
        readonly mobileHeight: "6rem";
        readonly progressHeight: "0.25rem";
        readonly progressHoverHeight: "0.5rem";
    };
    readonly avatar: {
        readonly size: {
            readonly xs: "1.5rem";
            readonly sm: "2rem";
            readonly DEFAULT: "2.5rem";
            readonly lg: "3rem";
            readonly xl: "4rem";
            readonly '2xl': "5rem";
            readonly '3xl': "6rem";
            readonly '4xl': "8rem";
            readonly '5xl': "12rem";
        };
    };
};
/** Generate CSS custom property name */
export declare function cssVar(name: string): CSSCustomProperty;
/** Generate all color CSS variables */
export declare function generateColorCSSVariables(): Record<string, string>;
/** Generate spacing CSS variables */
export declare function generateSpacingCSSVariables(): Record<string, string>;
/** Generate typography CSS variables */
export declare function generateTypographyCSSVariables(): Record<string, string>;
/** Generate all design token CSS variables */
export declare function generateAllCSSVariables(): Record<string, string>;
//# sourceMappingURL=index.d.ts.map