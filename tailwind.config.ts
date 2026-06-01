import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C8A45C',
          dark: '#A8893A',
          light: '#D4B87A',
        },
        secondary: {
          DEFAULT: '#1A3C34',
          light: '#2A5C4F',
        },
        accent: {
          DEFAULT: '#D4813D',
          light: '#E8A36D',
        },
        cream: {
          DEFAULT: '#FDF8F0',
          dark: '#F9F6F0',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: '#C8A45C',
        background: '#FDF8F0',
        foreground: '#1C1C1C',
        muted: {
          DEFAULT: '#F3F4F6',
          foreground: '#6B7280',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#1C1C1C',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Noto Naskh Arabic', 'serif'],
        sans: ['Inter', 'Segoe UI', 'sans-serif'],
        accent: ['Cormorant Garamond', 'serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out',
      },
    },
  },
  plugins: [animate],
};

export default config;
