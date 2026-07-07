/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        '2xl': '0 24px 80px rgba(15, 23, 42, 0.14)',
      },
    },
  },
  plugins: [],
}
