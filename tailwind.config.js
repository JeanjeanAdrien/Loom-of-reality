/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cosmic Palette
        void: {
          950: '#020204', // Deepest black
          900: '#0a0a12', // Background base
          800: '#141428', // Panel bg
        },
        starlight: {
          100: '#eef2ff', // Text primary
          400: '#94a3b8', // Text secondary
        },
        nebula: {
          400: '#a78bfa', // Purple accent
          500: '#8b5cf6',
          600: '#7c3aed',
        },
        gold: {
          400: '#facc15', // Gold accent
          500: '#eab308',
        },
        cosmic: {
          cyan: '#22d3ee',
          magenta: '#e879f9',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Cinzel', 'Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cosmic-glow': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
