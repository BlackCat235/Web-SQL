/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neo: {
          yellow: '#FFE600',
          lime: '#A3E635',
          green: '#22C55E',
          cyan: '#00F0FF',
          pink: '#FF3366',
          purple: '#8B5CF6',
          blue: '#2563EB',
          orange: '#FF6B00',
          bg: '#F8F8F5',
          darkbg: '#121214',
          surface: '#FFFFFF',
          darksurface: '#1E1E22',
          border: '#000000',
        }
      },
      boxShadow: {
        'neo-sm': '2px 2px 0px 0px #000000',
        'neo': '4px 4px 0px 0px #000000',
        'neo-md': '5px 5px 0px 0px #000000',
        'neo-lg': '7px 7px 0px 0px #000000',
        'neo-xl': '10px 10px 0px 0px #000000',
        'neo-yellow': '4px 4px 0px 0px #FFE600',
        'neo-cyan': '4px 4px 0px 0px #00F0FF',
        'neo-pink': '4px 4px 0px 0px #FF3366',
        'neo-white': '4px 4px 0px 0px #FFFFFF',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      }
    },
  },
  plugins: [],
}
