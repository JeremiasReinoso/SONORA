/**
 * Design tokens for SONORA Neo-Brutalism design system
 * Music belongs to you
 */
/** Color palette - Neo-Brutalism */
export const colors = {
    /** Primary brand color - Lime Green */
    primary: {
        50: '#F8FFE3',
        100: '#F0FFC6',
        200: '#E1FF8C',
        300: '#CDFF52',
        400: '#D9FF43', // Main brand color
        500: '#C4E83A',
        600: '#9DBB2E',
        700: '#768D23',
        800: '#56661B',
        900: '#3D4C16',
        950: '#212A0C'
    },
    /** Neutral colors */
    neutral: {
        50: '#FAFAFA',
        100: '#F5F5F5',
        200: '#E5E5E5',
        300: '#D4D4D4',
        400: '#A3A3A3',
        500: '#777777', // Specified gray
        600: '#525252',
        700: '#404040',
        800: '#262626',
        900: '#171717', // Specified black
        950: '#0A0A0A'
    },
    /** Surface colors - Cream */
    surface: {
        50: '#FEFDFB',
        100: '#F5F0E8', // Specified cream
        200: '#E8E0D0',
        300: '#DCCCB5',
        400: '#C8B592',
        500: '#B8A078',
        600: '#A08860',
        700: '#85704D',
        800: '#6B5A3E',
        900: '#564833',
        950: '#2E261B'
    },
    /** White */
    white: '#FFFFFF',
    /** Semantic colors */
    semantic: {
        success: {
            light: '#86EFAC',
            main: '#22C55E',
            dark: '#166534'
        },
        warning: {
            light: '#FDE047',
            main: '#EAB308',
            dark: '#713F12'
        },
        error: {
            light: '#FCA5A5',
            main: '#EF4444',
            dark: '#991B1B'
        },
        info: {
            light: '#93C5FD',
            main: '#3B82F6',
            dark: '#1E40AF'
        }
    },
    /** Overlay colors */
    overlay: {
        light: 'rgba(255, 255, 255, 0.8)',
        dark: 'rgba(23, 23, 23, 0.8)',
        backdrop: 'rgba(0, 0, 0, 0.5)'
    }
};
/** Typography scale */
export const typography = {
    /** Font families */
    fontFamily: {
        sans: [
            'Inter',
            'system-ui',
            '-apple-system',
            'BlinkMacSystemFont',
            'Segoe UI',
            'Roboto',
            'Helvetica Neue',
            'Arial',
            'sans-serif'
        ].join(', '),
        mono: [
            'JetBrains Mono',
            'Fira Code',
            'Consolas',
            'Monaco',
            'monospace'
        ].join(', '),
        display: [
            'Space Grotesk',
            'Inter',
            'system-ui',
            'sans-serif'
        ].join(', ')
    },
    /** Font sizes (rem) */
    fontSize: {
        xs: '0.75rem', // 12px
        sm: '0.875rem', // 14px
        base: '1rem', // 16px
        lg: '1.125rem', // 18px
        xl: '1.25rem', // 20px
        '2xl': '1.5rem', // 24px
        '3xl': '1.875rem', // 30px
        '4xl': '2.25rem', // 36px
        '5xl': '3rem', // 48px
        '6xl': '3.75rem', // 60px
        '7xl': '4.5rem', // 72px
        '8xl': '6rem', // 96px
        '9xl': '8rem' // 128px
    },
    /** Font weights */
    fontWeight: {
        thin: 100,
        extralight: 200,
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
        black: 900
    },
    /** Line heights */
    lineHeight: {
        none: 1,
        tight: 1.1,
        snug: 1.375,
        normal: 1.5,
        relaxed: 1.625,
        loose: 2
    },
    /** Letter spacing */
    letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.025em',
        normal: '0',
        wide: '0.025em',
        wider: '0.05em',
        widest: '0.1em'
    }
};
/** Spacing scale (rem) */
export const spacing = {
    0: '0',
    1: '0.25rem', // 4px
    2: '0.5rem', // 8px
    3: '0.75rem', // 12px
    4: '1rem', // 16px
    5: '1.25rem', // 20px
    6: '1.5rem', // 24px
    7: '1.75rem', // 28px
    8: '2rem', // 32px
    9: '2.25rem', // 36px
    10: '2.5rem', // 40px
    11: '2.75rem', // 44px
    12: '3rem', // 48px
    14: '3.5rem', // 56px
    16: '4rem', // 64px
    20: '5rem', // 80px
    24: '6rem', // 96px
    28: '7rem', // 112px
    32: '8rem', // 128px
    36: '9rem', // 144px
    40: '10rem', // 160px
    44: '11rem', // 176px
    48: '12rem', // 192px
    52: '13rem', // 208px
    56: '14rem', // 224px
    60: '15rem', // 240px
    64: '16rem', // 256px
    72: '18rem', // 288px
    80: '20rem', // 320px
    96: '24rem' // 384px
};
/** Border radius */
export const borderRadius = {
    none: '0',
    sm: '0.125rem', // 2px
    DEFAULT: '0.25rem', // 4px
    md: '0.375rem', // 6px
    lg: '0.5rem', // 8px
    xl: '0.75rem', // 12px
    '2xl': '1rem', // 16px
    '3xl': '1.5rem', // 24px
    full: '9999px'
};
/** Border width */
export const borderWidth = {
    0: '0',
    1: '1px',
    2: '2px',
    3: '3px',
    4: '4px',
    6: '6px',
    8: '8px'
};
/** Shadows - Neo-Brutalism hard shadows */
export const shadows = {
    none: 'none',
    xs: '2px 2px 0 0',
    sm: '3px 3px 0 0',
    DEFAULT: '4px 4px 0 0',
    md: '6px 6px 0 0',
    lg: '8px 8px 0 0',
    xl: '12px 12px 0 0',
    '2xl': '16px 16px 0 0',
    inner: 'inset 2px 2px 0 0',
    focus: '0 0 0 3px'
};
/** Transitions */
export const transitions = {
    duration: {
        instant: '0ms',
        fast: '100ms',
        normal: '200ms',
        slow: '300ms',
        slower: '500ms'
    },
    easing: {
        linear: 'linear',
        in: 'cubic-bezier(0.4, 0, 1, 1)',
        out: 'cubic-bezier(0, 0, 0.2, 1)',
        inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
        bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
    }
};
/** Z-index scale */
export const zIndex = {
    hide: -1,
    base: 0,
    dropdown: 100,
    sticky: 200,
    fixed: 300,
    modalBackdrop: 400,
    modal: 500,
    popover: 600,
    tooltip: 700,
    toast: 800,
    max: 9999
};
/** Breakpoints */
export const breakpoints = {
    xs: '0px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
};
/** Container max widths */
export const container = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1400px',
    full: '100%'
};
/** Component specific tokens */
export const components = {
    button: {
        height: {
            sm: '2rem', // 32px
            DEFAULT: '2.75rem', // 44px
            lg: '3.5rem', // 56px
            xl: '4rem' // 64px
        },
        padding: {
            sm: '0 0.75rem',
            DEFAULT: '0 1.5rem',
            lg: '0 2rem',
            xl: '0 2.5rem'
        },
        fontSize: {
            sm: typography.fontSize.sm,
            DEFAULT: typography.fontSize.base,
            lg: typography.fontSize.lg,
            xl: typography.fontSize.xl
        },
        fontWeight: typography.fontWeight.semibold,
        borderWidth: borderWidth[2],
        borderRadius: borderRadius.md
    },
    input: {
        height: '2.75rem', // 44px
        padding: '0 1rem',
        fontSize: typography.fontSize.base,
        borderWidth: borderWidth[2],
        borderRadius: borderRadius.md,
        placeholderColor: colors.neutral[400]
    },
    card: {
        borderWidth: borderWidth[2],
        borderRadius: borderRadius.lg,
        padding: spacing[6],
        shadow: shadows.DEFAULT
    },
    sidebar: {
        width: {
            expanded: '16rem', // 256px
            collapsed: '4.5rem' // 72px
        },
        mobileWidth: '18rem' // 288px
    },
    player: {
        height: '5.5rem', // 88px
        mobileHeight: '6rem', // 96px
        progressHeight: '0.25rem', // 4px
        progressHoverHeight: '0.5rem' // 8px
    },
    avatar: {
        size: {
            xs: '1.5rem', // 24px
            sm: '2rem', // 32px
            DEFAULT: '2.5rem', // 40px
            lg: '3rem', // 48px
            xl: '4rem', // 64px
            '2xl': '5rem', // 80px
            '3xl': '6rem', // 96px
            '4xl': '8rem', // 128px
            '5xl': '12rem' // 192px
        }
    }
};
/** Generate CSS custom property name */
export function cssVar(name) {
    return `--${name}`;
}
/** Generate all color CSS variables */
export function generateColorCSSVariables() {
    const vars = {};
    // Primary colors
    Object.entries(colors.primary).forEach(([key, value]) => {
        vars[cssVar(`color-primary-${key}`)] = value;
    });
    // Neutral colors
    Object.entries(colors.neutral).forEach(([key, value]) => {
        vars[cssVar(`color-neutral-${key}`)] = value;
    });
    // Surface colors
    Object.entries(colors.surface).forEach(([key, value]) => {
        vars[cssVar(`color-surface-${key}`)] = value;
    });
    // White
    vars[cssVar('color-white')] = colors.white;
    // Semantic colors
    Object.entries(colors.semantic).forEach(([category, shades]) => {
        Object.entries(shades).forEach(([shade, value]) => {
            vars[cssVar(`color-${category}-${shade}`)] = value;
        });
    });
    // Overlay colors
    Object.entries(colors.overlay).forEach(([key, value]) => {
        vars[cssVar(`color-overlay-${key}`)] = value;
    });
    return vars;
}
/** Generate spacing CSS variables */
export function generateSpacingCSSVariables() {
    const vars = {};
    Object.entries(spacing).forEach(([key, value]) => {
        vars[cssVar(`space-${key}`)] = value;
    });
    return vars;
}
/** Generate typography CSS variables */
export function generateTypographyCSSVariables() {
    const vars = {};
    // Font families
    Object.entries(typography.fontFamily).forEach(([key, value]) => {
        vars[cssVar(`font-family-${key}`)] = value;
    });
    // Font sizes
    Object.entries(typography.fontSize).forEach(([key, value]) => {
        vars[cssVar(`font-size-${key}`)] = value;
    });
    // Font weights
    Object.entries(typography.fontWeight).forEach(([key, value]) => {
        vars[cssVar(`font-weight-${key}`)] = String(value);
    });
    // Line heights
    Object.entries(typography.lineHeight).forEach(([key, value]) => {
        vars[cssVar(`line-height-${key}`)] = String(value);
    });
    // Letter spacing
    Object.entries(typography.letterSpacing).forEach(([key, value]) => {
        vars[cssVar(`letter-spacing-${key}`)] = value;
    });
    return vars;
}
/** Generate all design token CSS variables */
export function generateAllCSSVariables() {
    return {
        ...generateColorCSSVariables(),
        ...generateSpacingCSSVariables(),
        ...generateTypographyCSSVariables(),
        // Border radius
        ...Object.fromEntries(Object.entries(borderRadius).map(([key, value]) => [cssVar(`radius-${key}`), value])),
        // Border width
        ...Object.fromEntries(Object.entries(borderWidth).map(([key, value]) => [cssVar(`border-width-${key}`), value])),
        // Shadows
        ...Object.fromEntries(Object.entries(shadows).map(([key, value]) => [cssVar(`shadow-${key}`), value])),
        // Transitions
        ...Object.fromEntries(Object.entries(transitions.duration).map(([key, value]) => [cssVar(`duration-${key}`), value])),
        ...Object.fromEntries(Object.entries(transitions.easing).map(([key, value]) => [cssVar(`ease-${key}`), value])),
        // Z-index
        ...Object.fromEntries(Object.entries(zIndex).map(([key, value]) => [cssVar(`z-${key}`), String(value)])),
        // Breakpoints (for reference, not used directly in CSS)
        ...Object.fromEntries(Object.entries(breakpoints).map(([key, value]) => [cssVar(`breakpoint-${key}`), value])),
        // Container
        ...Object.fromEntries(Object.entries(container).map(([key, value]) => [cssVar(`container-${key}`), value])),
        // Components
        ...Object.fromEntries(Object.entries(components.button.height).map(([key, value]) => [cssVar(`btn-height-${key}`), value])),
        ...Object.fromEntries(Object.entries(components.button.padding).map(([key, value]) => [cssVar(`btn-padding-${key}`), value])),
        ...Object.fromEntries(Object.entries(components.button.fontSize).map(([key, value]) => [cssVar(`btn-font-size-${key}`), value])),
        [cssVar('btn-font-weight')]: String(components.button.fontWeight),
        [cssVar('btn-border-width')]: components.button.borderWidth,
        [cssVar('btn-border-radius')]: components.button.borderRadius,
        [cssVar('input-height')]: components.input.height,
        [cssVar('input-padding')]: components.input.padding,
        [cssVar('input-font-size')]: components.input.fontSize,
        [cssVar('input-border-width')]: components.input.borderWidth,
        [cssVar('input-border-radius')]: components.input.borderRadius,
        [cssVar('input-placeholder-color')]: components.input.placeholderColor,
        [cssVar('card-border-width')]: components.card.borderWidth,
        [cssVar('card-border-radius')]: components.card.borderRadius,
        [cssVar('card-padding')]: components.card.padding,
        [cssVar('card-shadow')]: components.card.shadow,
        [cssVar('sidebar-width-expanded')]: components.sidebar.width.expanded,
        [cssVar('sidebar-width-collapsed')]: components.sidebar.width.collapsed,
        [cssVar('sidebar-width-mobile')]: components.sidebar.mobileWidth,
        [cssVar('player-height')]: components.player.height,
        [cssVar('player-height-mobile')]: components.player.mobileHeight,
        [cssVar('player-progress-height')]: components.player.progressHeight,
        [cssVar('player-progress-hover-height')]: components.player.progressHoverHeight
    };
}
//# sourceMappingURL=index.js.map