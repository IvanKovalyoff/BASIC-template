import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Import meta config — safe because meta.ts has NO image/asset imports.
// This lets us auto-inject <title>, <meta name="description">, OG tags, etc.
// into index.html at build time without duplication.
import { siteMeta } from './src/data/meta';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),

    // ── Automatic HTML meta injection ────────────────────────────────────────
    // Replaces <%- var %> and <% if (var) { %> … <% } %> in index.html only.
    // Uses Vite's native transformIndexHtml — does NOT intercept static files
    // in public/ (vite-plugin-html caused /privacy.html to show the React app).
    {
      name: 'html-meta-inject',
      transformIndexHtml: {
        order: 'pre',  // run before Vite's parse5 HTML parser
        handler(html) {
          const data: Record<string, string> = {
            lang:        siteMeta.lang,
            title:       siteMeta.title,
            description: siteMeta.description,
            themeColor:  siteMeta.themeColor,
            ogImage:     siteMeta.ogImage,
            siteUrl:     siteMeta.siteUrl,
          };
          return html
            .replace(/<% if \((\w+)\) \{ %>([\s\S]*?)<% \} %>/g, (_, k, content) =>
              data[k] ? content : ''
            )
            .replace(/<%- (\w+) %>/g, (_, k) => data[k] ?? '');
        },
      },
    },
  ],

  resolve: {
    alias: {
      // Use @/ as a shorthand for src/ in all imports:
      // import Foo from '@/components/Foo' instead of '../../components/Foo'
      '@': path.resolve(__dirname, 'src'),
    },
  },

  build: {
    outDir:    'dist',
    sourcemap: false,
    minify:    'esbuild',
    rollupOptions: {
      output: {
        // Split vendor chunks for better caching
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },

  server: {
    port: 3000,
    open: true,
  },
});
