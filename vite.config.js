import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { securityHeaders } from './security-headers.js';

// base './' = relative paths, so the build works from any folder or preview link.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: 'es2020', assetsDir: 'static', assetsInlineLimit: 0, sourcemap: false },
  // `npm run preview` sends the same headers as production, so the CSP is tested locally.
  preview: { headers: securityHeaders },
});
