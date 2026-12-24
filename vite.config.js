import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Hanya variabel berawalan VITE_ yang boleh masuk ke bundle browser.
// Jangan pernah memasukkan `process.env` lewat `define`: seluruh isi environment build akan ikut terbit.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [{ find: '@', replacement: '/src' }],
  },
});
