/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}', './src/data/*.json'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--c-bg)',
        fg: 'var(--c-fg)',
        accent: 'var(--c-accent)',
        deco1: 'var(--c-deco1)',
        deco2: 'var(--c-deco2)',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
