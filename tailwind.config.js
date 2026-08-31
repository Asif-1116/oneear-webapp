/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        violet: {
          DEFAULT: '#5B2EFF',
          50: '#F1EDFF',
          100: '#E4DBFF',
          200: '#D1C2FF',
          500: '#5B2EFF',
          600: '#4A22E0',
        },
        teal: {
          DEFAULT: '#00D4B8',
          50: '#E6FBF8',
          100: '#CCF7F0',
          200: '#99EFE1',
          500: '#00D4B8',
          600: '#00B39A',
        },
        ink: {
          DEFAULT: '#1A1A2E',
          800: '#22223A',
          900: '#1A1A2E',
        },
        lavender: {
          DEFAULT: '#EDE9FF',
        },
        slate: {
          DEFAULT: '#55597A',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #5B2EFF 0%, #00D4B8 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(91,46,255,0.12) 0%, rgba(0,212,184,0.12) 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(26, 26, 46, 0.12)',
        'glass-lg': '0 20px 60px -10px rgba(91, 46, 255, 0.25)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'pulse-slow': 'pulseSlow 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
