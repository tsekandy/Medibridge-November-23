/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    screens: {
      'xs': '475px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        brand: {
          50: '#fffef0',
          100: '#fffbdb',
          200: '#fff7b8',
          300: '#fff394',
          400: '#ffed70',
          500: '#ffd700',
          600: '#e6c200',
          700: '#ccac00',
          800: '#b39600',
          900: '#998000',
        },
        primary: {
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#cccccc',
          300: '#999999',
          400: '#666666',
          500: '#333333',
          600: '#1a1a1a',
          700: '#0d0d0d',
          800: '#050505',
          900: '#000000',
        },
        secondary: {
          50: '#fffef0',
          100: '#fffbdb',
          200: '#fff7b8',
          300: '#fff394',
          400: '#ffed70',
          500: '#ffd700',
          600: '#e6c200',
          700: '#ccac00',
          800: '#b39600',
          900: '#998000',
        },
        accent: {
          yellow: '#ffd700',
          gold: '#ffed70',
          black: '#000000',
          darkGray: '#1a1a1a'
        },
        ugx: {
          gold: '#ffd700',
          red: '#e11d48',
          blue: '#1e40af'
        },
        bg: {
          light: '#ffffff',
          dark: '#0c354a'
        },
        cardBg: {
          light: '#ffffff',
          dark: '#092a3a'
        }
      },
      fontFamily: {
        'sans': ['Work Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};