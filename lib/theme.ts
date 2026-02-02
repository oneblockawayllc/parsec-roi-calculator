// lib/theme.ts - Luxury design tokens

export const colors = {
  // Primary
  burgundy: {
    DEFAULT: '#722F37',
    dark: '#5a252c',
    light: '#8a3a44',
  },
  // Accent
  gold: {
    DEFAULT: '#B8860B',
    light: '#D4A84B',
  },
  // Backgrounds
  cream: {
    DEFAULT: '#FAF8F5',
    dark: '#F5F0E8',
  },
  // Neutrals
  charcoal: '#2D2D2D',
  warmGray: {
    DEFAULT: '#6B6B6B',
    light: '#9A9A9A',
  },
  // Semantic
  positive: {
    DEFAULT: '#2D5A3D',
    bg: '#E8F5EC',
  },
  // Borders
  border: {
    light: '#E8E4DE',
  },
} as const;

export const shadows = {
  card: '0 1px 3px rgba(45, 45, 45, 0.04), 0 4px 12px rgba(45, 45, 45, 0.06)',
  cardHover: '0 2px 6px rgba(45, 45, 45, 0.06), 0 8px 20px rgba(45, 45, 45, 0.08)',
} as const;

export const transitions = {
  fast: '150ms ease',
  normal: '250ms ease',
  slow: '400ms ease-out',
} as const;
