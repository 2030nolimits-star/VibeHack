/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mirror: {
          green: '#1D9E75',
          'green-dark': '#0F6E56',
          'green-deeper': '#0B5240',
          bg: '#0A0A0A',
          card: '#141414',
          'card-2': '#1C1C1C',
          border: '#2A2A2A',
        },
      },
      animation: {
        'slide-up': 'slideUp 0.35s cubic-bezier(0.34, 1.2, 0.64, 1) forwards',
        'fade-in': 'fadeIn 0.25s ease-out forwards',
        'bounce-in': 'bounceIn 0.45s cubic-bezier(0.34, 1.4, 0.64, 1) forwards',
        'pop': 'pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.6)' },
          '60%': { transform: 'scale(1.08)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.18)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
