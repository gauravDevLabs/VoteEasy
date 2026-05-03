/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Neumorphism base palette
        neu: {
          bg: '#1a1a2e',       // Main background
          surface: '#1e1e34',  // Raised surfaces
          deep: '#151525',     // Inset / pressed
          darker: '#111122',   // Deeper shadows
          light: '#252545',    // Light shadow reference
          border: '#2a2a4a',   // Subtle borders
        },
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        accent: {
          cyan: '#22d3ee',
          teal: '#2dd4bf',
          rose: '#fb7185',
          amber: '#fbbf24',
          violet: '#a78bfa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        // Neumorphism shadows
        'neu-raised': '6px 6px 14px #111122, -6px -6px 14px #252545',
        'neu-raised-sm': '3px 3px 8px #111122, -3px -3px 8px #252545',
        'neu-raised-lg': '10px 10px 20px #111122, -10px -10px 20px #252545',
        'neu-inset': 'inset 4px 4px 10px #111122, inset -4px -4px 10px #252545',
        'neu-inset-sm': 'inset 2px 2px 6px #111122, inset -2px -2px 6px #252545',
        'neu-flat': '4px 4px 10px #111122, -4px -4px 10px #252545',
        // Glow shadows for accents
        'glow-primary': '0 0 20px rgba(99, 102, 241, 0.3), 0 0 60px rgba(99, 102, 241, 0.1)',
        'glow-cyan': '0 0 20px rgba(34, 211, 238, 0.3), 0 0 60px rgba(34, 211, 238, 0.1)',
        'glow-teal': '0 0 20px rgba(45, 212, 191, 0.3)',
        'glow-rose': '0 0 20px rgba(251, 113, 133, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'neuGlow 3s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        neuGlow: {
          '0%': { boxShadow: '6px 6px 14px #111122, -6px -6px 14px #252545, 0 0 10px rgba(99, 102, 241, 0.1)' },
          '100%': { boxShadow: '6px 6px 14px #111122, -6px -6px 14px #252545, 0 0 30px rgba(99, 102, 241, 0.25)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
