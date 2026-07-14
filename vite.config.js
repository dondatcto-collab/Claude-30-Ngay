import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' để deploy được lên GitHub Pages ở bất kỳ tên repo nào
export default defineConfig({
  plugins: [react()],
  base: './',
})
