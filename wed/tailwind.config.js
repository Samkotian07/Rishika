/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FBF7EC',
          soft: '#F6F4E9',
        },
        sage: {
          DEFAULT: '#A9BC9F',
          light: '#DCE5D4',
          mid: '#C4D0B8',
          dark: '#71856A',
        },
        crimson: {
          DEFAULT: '#6E1029',
          light: '#87354B',
          dark: '#4E0C1E',
        },
        petal: {
          DEFAULT: '#F48FB1',
          soft: '#F8BBD0',
          mist: '#FCE4EC',
        },
        gold: {
          DEFAULT: '#C5A059',
          rose: '#75623F',
          soft: '#E8D5B5',
        },
        haldi: {
          DEFAULT: '#E1AD01',
          deep: '#D4A017',
          soft: '#FFF8DC',
        },
        ink: {
          DEFAULT: '#3D382F',
          muted: '#625C51',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        sage: '0 20px 50px -15px rgba(110, 16, 41, 0.12)',
        'sage-lg': '0 28px 64px -18px rgba(110, 16, 41, 0.17)',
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
