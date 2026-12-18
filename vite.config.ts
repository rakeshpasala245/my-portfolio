import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Listen on all local IPv4 addresses (localhost & LAN)
    port: 5173,
    open: true, // Automatically open browser on launch
  },
  preview: {
    host: true,
    port: 4173,
    open: true,
  },
});
