/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0f',
          900: '#11111a',
          800: '#1a1a26',
          700: '#252533',
          600: '#33334a',
        },
        accent: {
          DEFAULT: '#7c5cff',
          hover: '#6b4def',
          soft: '#a78bfa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
