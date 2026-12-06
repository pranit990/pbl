/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          emerald: '#10B981',
          forest: '#065F46',
          cyan: '#22D3EE',
          sky: '#BAE6FD',
          yellow: '#FDE047',
          orange: '#FB923C',
        },
        semantic: {
          dry: '#3B82F6',
          wet: '#10B981',
          rdf: '#6366F1',
          mixed: '#F43F5E',
        },
      },
      boxShadow: {
        pop: '4px 4px 0px #000000',
        'pop-sm': '2px 2px 0px #000000',
        'pop-lg': '6px 6px 0px #000000',
      },
    },
  },
  plugins: [],
};
