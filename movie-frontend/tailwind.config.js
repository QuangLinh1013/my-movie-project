/** @type {import('tailwindcss').Config} */

import plugin from 'tailwindcss/plugin'
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    
    plugin(function({ addUtilities }) {
      addUtilities({
        '.scrollbar-hide': {
          /* Ẩn cho Firefox */
          'scrollbar-width': 'none',
          
          /* Ẩn cho IE và Edge */
          '-ms-overflow-style': 'none',

          /* Ẩn cho Chrome, Safari và Opera */
          '&::-webkit-scrollbar': {
            display: 'none',
          }
        }
      })
    })
    
  ],
  darkMode: ["class"]
  
  
  
}

