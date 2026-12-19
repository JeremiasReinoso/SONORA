/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Primary - Lime Green (SONORA brand)
        primary: {
          50: '#F8FFE3',
          100: '#F0FFC6',
          200: '#E1FF8C',
          300: '#CDFF52',
          400: '#D9FF43',
          500: '#C4E83A',
          600: '#9DBB2E',
          700: '#768D23',
          800: '#56661B',
          900: '#3D4C16',
          950: '#212A0C',
        },
        // Neutral - Grays
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#777777',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        },
        // Surface - Cream
        surface: {
          50: '#FEFDFB',
          100: '#F5F0E8',
          200: '#E8E0D0',
          300: '#DCCCB5',
          400: '#C8B592',
          500: '#B8A078',
          600: '#A08860',
          700: '#85704D',
          800: '#6B5A3E',
          900: '#564833',
          950: '#2E261B',
        },
        success: {
          light: '#86EFAC',
          main: '#22C55E',
          dark: '#166534',
        },
        warning: {
          light: '#FDE047',
          main: '#EAB308',
          dark: '#713F12',
        },
        error: {
          light: '#FCA5A5',
          main: '#EF4444',
          dark: '#991B1B',
        },
        info: {
          light: '#93C5FD',
          main: '#3B82F6',
          dark: '#1E40AF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      borderRadius: {
        none: '0',
        sm: '0.125rem',
        DEFAULT: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        full: '9999px',
      },
      borderWidth: {
        3: '3px',
        4: '4px',
        6: '6px',
        8: '8px',
      },
      boxShadow: {
        // Neo-Brutalism hard shadows
        'brutal-xs': '2px 2px 0 0 #171717',
        'brutal-sm': '3px 3px 0 0 #171717',
        brutal: '4px 4px 0 0 #171717',
        'brutal-md': '6px 6px 0 0 #171717',
        'brutal-lg': '8px 8px 0 0 #171717',
        'brutal-xl': '12px 12px 0 0 #171717',
        'brutal-2xl': '16px 16px 0 0 #171717',
        // Dark mode variants (applied via CSS vars at runtime)
        'brutal-xs-dark': '2px 2px 0 0 #FFFFFF',
        'brutal-sm-dark': '3px 3px 0 0 #FFFFFF',
        'brutal-dark': '4px 4px 0 0 #FFFFFF',
        'brutal-md-dark': '6px 6px 0 0 #FFFFFF',
        'brutal-lg-dark': '8px 8px 0 0 #FFFFFF',
      },
      transitionDuration: {
        instant: '0ms',
        fast: '100ms',
        normal: '200ms',
        slow: '300ms',
        slower: '500ms',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(1rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-down': {
          from: { opacity: '0', transform: 'translateY(-1rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(100%)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'equalize-1': {
          '0%, 100%': { height: '30%' },
          '50%': { height: '100%' },
        },
        'equalize-2': {
          '0%, 100%': { height: '70%' },
          '50%': { height: '25%' },
        },
        'equalize-3': {
          '0%, 100%': { height: '45%' },
          '50%': { height: '90%' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        'scale-in': 'scale-in 0.2s ease-out',
        shimmer: 'shimmer 1.5s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'equalize-1': 'equalize-1 0.9s ease-in-out infinite',
        'equalize-2': 'equalize-2 0.7s ease-in-out infinite',
        'equalize-3': 'equalize-3 1.1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}