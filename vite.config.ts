import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // The CV buttons only appear once the file has been added.
    __HAS_CV__: existsSync('public/cv.pdf'),
  },
})
