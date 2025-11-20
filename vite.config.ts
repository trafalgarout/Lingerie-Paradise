import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Base should be '/' for root domain deployments (like Vercel)
  // Only use a subpath if deploying to GitHub Pages project sites
  base: '/', 
});