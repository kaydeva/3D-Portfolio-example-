import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Kanit', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 120px rgba(255, 122, 47, 0.15)',
      },
      backgroundImage: {
        'noise-texture': "radial-gradient(circle at top left, rgba(255,255,255,0.08) 0%, transparent 20%), radial-gradient(circle at bottom right, rgba(255,255,255,0.05) 0%, transparent 15%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
