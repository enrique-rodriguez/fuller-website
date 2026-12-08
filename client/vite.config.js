import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In local dev (npm run dev) /api is proxied to the Express server.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': process.env.VITE_API_PROXY || 'http://localhost:5000' },
  },
});
