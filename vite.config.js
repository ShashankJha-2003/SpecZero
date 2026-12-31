/* global process */
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function normalizeBasePath(rawBase) {
  if (!rawBase || rawBase === '/') return '/';
  const trimmed = rawBase.trim();
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

/**
 * Keeps dist/404.html base-segment depth aligned with the active Vite `base`
 * path and writes `.nojekyll` so GitHub Pages serves static assets verbatim.
 */
function githubPagesSpaPlugin(basePath) {
  const baseSegments = basePath.split('/').filter(Boolean).length;
  let outDir = 'dist';

  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const resolvedOutDir = path.resolve(__dirname, outDir);
      const fallbackPath = path.join(resolvedOutDir, '404.html');
      if (fs.existsSync(fallbackPath)) {
        const html = fs.readFileSync(fallbackPath, 'utf8');
        const synced = html.replace(
          /var pathSegmentsToKeep = [^;]+;/,
          `var pathSegmentsToKeep = ${baseSegments};`
        );
        fs.writeFileSync(fallbackPath, synced, 'utf8');
      }
      fs.writeFileSync(path.join(resolvedOutDir, '.nojekyll'), '', 'utf8');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = normalizeBasePath(process.env.VITE_BASE_PATH || env.VITE_BASE_PATH || '/');

  return {
    base,
    plugins: [react(), tailwindcss(), githubPagesSpaPlugin(base)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (
              id.includes('/react-dom/') ||
              id.includes('\\react-dom\\') ||
              id.includes('/react/') ||
              id.includes('\\react\\') ||
              id.includes('/scheduler/') ||
              id.includes('\\scheduler\\')
            ) {
              return 'react-core';
            }
            if (id.includes('react-router')) return 'router-vendor';
            if (id.includes('lucide-react') || id.includes('react-hot-toast')) return 'ui-vendor';
            if (id.includes('axios')) return 'http-vendor';
            if (id.includes('GLTFLoader')) return 'three-gltf';
            if (id.includes('/three/') || id.includes('\\three\\')) return 'three-vendor';
            return undefined;
          },
        },
      },
    },
    server: {
      port: 5173,
      strictPort: false,
    },
  };
});
