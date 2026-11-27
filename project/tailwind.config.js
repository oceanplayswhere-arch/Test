/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F7F5F2',
        primary: '#1C2B35',
        accent: '#C07A2A',
        card: '#EAE6E1',
        border: '#D4CFC9',
        'muted-foreground': '#6E6A64',
        'accent-dark': '#9E6320',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
