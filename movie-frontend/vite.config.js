import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: 
  [react(),
     tailwindcss(),
  ],
  server: {
    headers: {
      // Thêm dòng này để cho phép Popup Google giao tiếp với trang của bạn
      "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
    },
  },
  resolve: {
    alias: {
      // eslint-disable-next-line no-undef
      '@': path.resolve(__dirname, './src'),

    },
  },
})
