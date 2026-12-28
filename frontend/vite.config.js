import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Production build is served from ai-lab.in/personal_finance/ (see .github/workflows/deploy-ai-lab.yml).
// Dev server keeps serving from / so `npm run dev` is unchanged.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/personal_finance/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
  preview: {
    port: 4173,
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
}));
