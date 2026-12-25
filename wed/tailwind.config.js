/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          DEFAULT: '#FFF5F7',
          deep: '#FFE4EC',
          mid: '#FDE8EE',
        },
        crimson: {
          DEFAULT: '#8E1B3A',
          light: '#9E2A4B',
          dark: '#611026',
        },
        petal: {
          DEFAULT: '#F48FB1',
          soft: '#F8BBD0',
          mist: '#FCE4EC',
        },
        gold: {
          DEFAULT: '#C5A059',
          rose: '#B76E79',
          soft: '#E8D5B5',
        },
        haldi: {
          DEFAULT: '#E1AD01',
          deep: '#D4A017',
          soft: '#FFF8DC',
        },
        ink: {
          DEFAULT: '#3A1520',
          muted: '#6E3B49',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        rosy: '0 20px 50px -15px rgba(142, 27, 58, 0.14)',
        'rosy-lg': '0 28px 64px -18px rgba(142, 27, 58, 0.2)',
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
