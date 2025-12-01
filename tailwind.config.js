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
          950: '#0a0d10', // Deep black-blue background
          900: '#0f1216', // Panel bg
          800: '#1a1d24', // Card bg
        },
        starlight: {
          100: '#eef2ff', // Text primary
          300: '#cbd5e1', // Text secondary
          500: '#64748b', // Text muted
        },
        neon: {
          cyan: '#3edbf0', // Compute
          yellow: '#ffe066', // Robotics
          magenta: '#ff69f9', // Duality
          green: '#21ff8b', // Biology
          purple: '#bb55ff', // Reality
          white: '#f0f0f0', // Transcendence
        },
        // Legacy support (can remove later if unused)
        nebula: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
        gold: {
          400: '#facc15',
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
