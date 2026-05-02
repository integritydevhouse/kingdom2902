/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#03040a',
        nex: {
          950: '#050814',
          900: '#0a0f1c',
          800: '#0f1629',
          700: '#151d38',
          600: '#1c2748',
        },
      },
      boxShadow: {
        cyber: '0 0 40px rgba(34, 211, 238, 0.12), 0 0 80px rgba(139, 92, 246, 0.06)',
        'cyber-lg': '0 0 60px rgba(34, 211, 238, 0.2), 0 0 120px rgba(167, 139, 250, 0.1)',
      },
    },
  },
  plugins: [],
};
