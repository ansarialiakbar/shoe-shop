/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        polar: {
          studio: '#ECECEE',
          cobalt: '#0047D1',
          cobaltDeep: '#0032A0',
          charcoal: '#121212',
          orange: '#FF6A00',
          ink: '#0A0A0A',
          frost: 'rgba(255, 255, 255, 0.92)',
        },
      },
      fontFamily: {
        display: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        monument: '-0.03em',
        label: '0.14em',
      },
      lineHeight: {
        monument: '0.92',
      },
    },
  },
  plugins: [],
};
