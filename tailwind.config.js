/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 0 1px rgba(96, 165, 250, 0.15), 0 24px 80px rgba(37, 99, 235, 0.18)',
        'glow-strong': '0 0 0 1px rgba(125, 211, 252, 0.18), 0 24px 100px rgba(124, 58, 237, 0.28)',
      },
      backgroundImage: {
        'premium-gradient': 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
        'nav-glass': 'linear-gradient(180deg, rgba(10, 14, 30, 0.85), rgba(10, 14, 30, 0.45))',
      },
      borderRadius: {
        'xl-2': '20px',
      },
      colors: {
        navy: {
          950: '#050816',
          900: '#0b1020',
          850: '#10172d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -16px, 0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.08)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(24px, -18px, 0)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseGlow: 'pulseGlow 5s ease-in-out infinite',
        drift: 'drift 12s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};