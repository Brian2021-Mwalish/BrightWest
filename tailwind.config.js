/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f5f9',
          100: '#dce8f1',
          600: '#1f4e79',
          700: '#173d61',
          800: '#112f4a',
          900: '#0d2438',
        },
        teal: {
          50: '#eefaf5',
          100: '#d7f2e8',
          400: '#2fb98c',
          500: '#1f9e74',
          600: '#177f5e',
          700: '#126449',
        },
      },
      fontFamily: {
        sans: ['"Public Sans"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
