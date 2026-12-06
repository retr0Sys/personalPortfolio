import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Strips 'unsafe-inline' from style-src in production builds where CSS is emitted
 * as static external stylesheets, while keeping Vite HMR working in dev mode.
 */
function strictProdCsp(): Plugin {
  return {
    name: 'strict-prod-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace("style-src 'self' 'unsafe-inline';", "style-src 'self';");
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), strictProdCsp()],
  base: './',
});
