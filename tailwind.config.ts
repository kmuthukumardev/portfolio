import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#101419',
        surface: '#171E26',
        card: '#222A34',
        elevated: '#293440',
        lime: {
          DEFAULT: '#C7F36B',
          soft: 'rgba(199, 243, 107, 0.12)',
          border: 'rgba(199, 243, 107, 0.35)',
        },
        ink: {
          primary: '#F3F1E9',
          secondary: '#A0A8AE',
        },
        hairline: 'rgba(255, 255, 255, 0.09)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 16px 40px -24px rgba(0, 0, 0, 0.75)',
        glow: '0 0 36px -12px rgba(199, 243, 107, 0.25)',
      },
      borderRadius: {
        bento: '1.25rem',
      },
    },
  },
  plugins: [],
};

export default config;
