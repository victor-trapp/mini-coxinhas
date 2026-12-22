/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif']
      },
      boxShadow: {
        card: '0 12px 40px -16px rgba(217, 119, 6, 0.3)',
        panel: '0 20px 60px -20px rgba(217, 119, 6, 0.2)'
      }
    }
  },
  plugins: []
};
