import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// バックエンド(Express, port 3001)へのAPIリクエストをプロキシする
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
