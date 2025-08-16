/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'rgb(var(--primary-color) / 0.05)',
          100: 'rgb(var(--primary-color) / 0.1)',
          200: 'rgb(var(--primary-color) / 0.2)',
          300: 'rgb(var(--primary-color) / 0.3)',
          400: 'rgb(var(--primary-color) / 0.4)',
          500: 'rgb(var(--primary-color) / 1)',
          600: 'rgb(var(--primary-color) / 0.8)',
          700: 'rgb(var(--primary-color) / 0.7)',
          800: 'rgb(var(--primary-color) / 0.6)',
          900: 'rgb(var(--primary-color) / 0.5)',
        },
        secondary: {
          50: 'rgb(var(--secondary-color) / 0.05)',
          100: 'rgb(var(--secondary-color) / 0.1)',
          200: 'rgb(var(--secondary-color) / 0.2)',
          300: 'rgb(var(--secondary-color) / 0.3)',
          400: 'rgb(var(--secondary-color) / 0.4)',
          500: 'rgb(var(--secondary-color) / 1)',
          600: 'rgb(var(--secondary-color) / 0.8)',
          700: 'rgb(var(--secondary-color) / 0.7)',
          800: 'rgb(var(--secondary-color) / 0.6)',
          900: 'rgb(var(--secondary-color) / 0.5)',
        },
        accent: {
          50: 'rgb(var(--accent-color) / 0.05)',
          100: 'rgb(var(--accent-color) / 0.1)',
          200: 'rgb(var(--accent-color) / 0.2)',
          300: 'rgb(var(--accent-color) / 0.3)',
          400: 'rgb(var(--accent-color) / 0.4)',
          500: 'rgb(var(--accent-color) / 1)',
          600: 'rgb(var(--accent-color) / 0.8)',
          700: 'rgb(var(--accent-color) / 0.7)',
          800: 'rgb(var(--accent-color) / 0.6)',
          900: 'rgb(var(--accent-color) / 0.5)',
        },
      },
      screens: {
        'xs': '320px',
        '3xl': '1920px',
      },
    },
  },
  plugins: [],
};
