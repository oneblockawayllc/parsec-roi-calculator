import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#722F37',
          dark: '#5a252c',
          light: '#8a3a44',
        },
        gold: {
          DEFAULT: '#B8860B',
          light: '#D4A84B',
        },
        cream: {
          DEFAULT: '#FAF8F5',
          dark: '#F5F0E8',
        },
        charcoal: '#2D2D2D',
        'warm-gray': {
          DEFAULT: '#6B6B6B',
          light: '#9A9A9A',
        },
        positive: {
          DEFAULT: '#2D5A3D',
          bg: '#E8F5EC',
        },
        'border-light': '#E8E4DE',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(45, 45, 45, 0.04), 0 4px 12px rgba(45, 45, 45, 0.06)',
        'card-hover': '0 2px 6px rgba(45, 45, 45, 0.06), 0 8px 20px rgba(45, 45, 45, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
