import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0A0A0A',
        surface: {
          DEFAULT: '#141414',
          raised: '#1C1C1C',
        },
        fg: {
          primary: '#FAFAFA',
          secondary: '#B8B8B8',
          muted: '#8F8F8F',
        },
        accent: {
          DEFAULT: '#D51A36',
          hover: '#B8142D',
          // lighter red for small text, passes AA on the canvas
          bright: '#F0435C',
          soft: 'rgba(213, 26, 54, 0.06)',
        },
        line: {
          DEFAULT: 'rgba(250, 250, 250, 0.14)',
          strong: 'rgba(250, 250, 250, 0.22)',
          hover: 'rgba(250, 250, 250, 0.36)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Inter Fallback', ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        logo: ['1.375rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
        eyebrow: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.2em' }],
        'btn-sm': ['0.8125rem', { lineHeight: '1.25rem' }],
        'em-lg': '1.3em',
      },
      lineHeight: {
        display: '0.98',
      },
      borderRadius: {
        sm: '4px',
        hub: '12px',
      },
      maxWidth: {
        content: '1280px',
        copy: '48ch',
      },
      spacing: {
        header: '4rem',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(213, 26, 54, 0.35), 0 0 48px 4px rgba(213, 26, 54, 0.28)',
        fab: '0 8px 24px -6px rgba(213, 26, 54, 0.55)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
