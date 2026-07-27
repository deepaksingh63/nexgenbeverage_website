/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0B2E69',
          green: '#59B328',
          dark: '#111827',
          light: '#F8FAFC',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 60px rgba(15, 23, 42, 0.12)',
        panel: '0 24px 64px rgba(11, 46, 105, 0.14)',
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 10% 20%, rgba(89,179,40,0.18), transparent 35%), radial-gradient(circle at 80% 10%, rgba(14,165,233,0.16), transparent 30%), linear-gradient(135deg, rgba(11,46,105,0.98), rgba(9,17,34,0.96))',
      },
    },
  },
  plugins: [],
}
