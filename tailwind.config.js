/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#123244',
          blue: '#1E4962',
          steel: '#2D6382',
          mist: '#BAC6D1',
          ice: '#EBF2F7',
          frost: '#F4F8FB',
          ink: '#1B1B1B',
          slate: '#595959',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['Roboto', 'Arial', 'sans-serif'],
        serif: ['Roboto', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(18, 50, 68, 0.06), 0 1px 4px rgba(18, 50, 68, 0.04)',
        elevated: '0 12px 32px -6px rgba(18, 50, 68, 0.14)',
        device: '0 32px 80px -16px rgba(12, 34, 48, 0.38), 0 0 0 1px rgba(18, 50, 68, 0.12)',
      },
    },
  },
  plugins: [],
};
