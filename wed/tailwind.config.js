/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          DEFAULT: '#f6cdd6',
          deep: '#e9a9b9',
          glow: '#fff1e6',
          soft: '#fbe5ea',
        },
        cream: {
          DEFAULT: '#fff1e6',
          soft: '#fff8f3',
        },
        crimson: {
          DEFAULT: '#6E1029',
          light: '#8E1B3A',
          dark: '#4E0C1E',
        },
        petal: {
          DEFAULT: '#F48FB1',
          soft: '#F8BBD0',
          mist: '#FCE4EC',
        },
        gold: {
          DEFAULT: '#C5A059',
          rose: '#9E5365',
          soft: '#E8D5B5',
        },
        haldi: {
          DEFAULT: '#E1AD01',
          deep: '#D4A017',
          soft: '#FFF8DC',
        },
        ink: {
          DEFAULT: '#431420',
          muted: '#713847',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        rosy: '0 20px 50px -15px rgba(110, 16, 41, 0.14)',
        'rosy-lg': '0 28px 64px -18px rgba(110, 16, 41, 0.22)',
        haldi: '0 18px 46px -14px rgba(212, 160, 23, 0.22)',
      },
      keyframes: {
        'gentle-float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'scroll-pulse': {
          '0%, 100%': { transform: 'translateY(0px)', opacity: '0.65' },
          '50%': { transform: 'translateY(6px)', opacity: '1' },
        },
      },
      animation: {
        'gentle-float': 'gentle-float 6s ease-in-out infinite',
        'scroll-pulse': 'scroll-pulse 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
