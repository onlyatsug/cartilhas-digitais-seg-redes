/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Tokens semânticos responsivos a Light, Dark, Alto Contraste Escuro e Claro */
        page: 'var(--bg-page)',
        surface: 'var(--bg-surface)',
        subtle: 'var(--bg-subtle)',
        'ink-primary': 'var(--text-primary)',
        'ink-secondary': 'var(--text-secondary)',
        'ink-heading': 'var(--text-heading)',
        'ink-accent': 'var(--text-accent)',
        'border-token': 'var(--border-subtle)',
        'cta-bg': 'var(--cta-primary-bg)',
        'cta-hover': 'var(--cta-primary-hover)',
        'cta-text': 'var(--cta-primary-text)',

        /* Paleta institucional BRACIS 2026 preservada */
        fog: '#F0F2F2',
        cloud: '#FFFFFF',
        ink: '#1C1D3A',
        navy: {
          DEFAULT: '#313267',
          header: '#0A4273',
          deep: '#24254D',
        },
        slate: {
          copy: '#464763',
        },
        gold: {
          DEFAULT: '#E2C576',
          border: '#B8922E',
          ink: '#7C4D05',
          soft: '#FEF6E0',
        },
        leaf: {
          DEFAULT: '#1E7A38',
          hover: '#165E2B',
          bright: '#32A64F',
          ink: '#18632D',
          soft: '#E7F6EC',
        },
        cyan: {
          bar: '#51BFD6',
          ink: '#0E5A6F',
          soft: '#E6F6FA',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['"Noto Sans Variable"', '"Noto Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        strip: 'var(--shadow-strip)',
        header: 'var(--shadow-header)',
      },
    },
  },
  plugins: [],
};
