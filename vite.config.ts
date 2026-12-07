import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'serve-caixapratica-subpages',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
              return next();
            }
            const urlPath = req.url.split('?')[0];
            const isTrackedRoute =
              urlPath === '/en' ||
              urlPath === '/es' ||
              urlPath.startsWith('/en/') ||
              urlPath.startsWith('/es/') ||
              urlPath.startsWith('/caixa-pratica') ||
              urlPath.startsWith('/solucoes');
            if (!isTrackedRoute) {
              return next();
            }
            if (path.extname(urlPath) && !urlPath.endsWith('.html')) {
              return next();
            }
            const cleanRel = urlPath.replace(/^\/+/, '').replace(/\/+$/, '');
            const candidate = cleanRel.endsWith('.html')
              ? path.resolve(__dirname, 'public', cleanRel)
              : path.resolve(__dirname, 'public', cleanRel, 'index.html');

            if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.setHeader('Cache-Control', 'no-cache');
              fs.createReadStream(candidate).pipe(res);
              return;
            }

            const mpaCandidate = cleanRel.endsWith('.html')
              ? path.resolve(__dirname, cleanRel)
              : path.resolve(__dirname, cleanRel, 'index.html');

            if (fs.existsSync(mpaCandidate) && fs.statSync(mpaCandidate).isFile()) {
              if (!urlPath.endsWith('.html')) {
                const qsIndex = req.url.indexOf('?');
                const qs = qsIndex !== -1 ? req.url.slice(qsIndex) : '';
                req.url = `/${cleanRel}/index.html${qs}`;
              }
              return next();
            }
            return next();
          });
        },
        configurePreviewServer(server) {
          server.middlewares.use((req, res, next) => {
            if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
              return next();
            }
            const urlPath = req.url.split('?')[0];
            const isTrackedRoute =
              urlPath === '/en' ||
              urlPath === '/es' ||
              urlPath.startsWith('/en/') ||
              urlPath.startsWith('/es/') ||
              urlPath.startsWith('/caixa-pratica') ||
              urlPath.startsWith('/solucoes');
            if (!isTrackedRoute) {
              return next();
            }
            if (path.extname(urlPath) && !urlPath.endsWith('.html')) {
              return next();
            }
            const cleanRel = urlPath.replace(/^\/+/, '').replace(/\/+$/, '');
            const candidate = cleanRel.endsWith('.html')
              ? path.resolve(__dirname, 'dist', cleanRel)
              : path.resolve(__dirname, 'dist', cleanRel, 'index.html');

            if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              fs.createReadStream(candidate).pipe(res);
              return;
            }
            return next();
          });
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          enMain: path.resolve(__dirname, 'en/index.html'),
          esMain: path.resolve(__dirname, 'es/index.html'),
          calculaComissao: path.resolve(
            __dirname,
            'caixa-pratica/calcula-comissao/index.html',
          ),
          enCalculaComissao: path.resolve(
            __dirname,
            'en/caixa-pratica/calcula-comissao/index.html',
          ),
          esCalculaComissao: path.resolve(
            __dirname,
            'es/caixa-pratica/calcula-comissao/index.html',
          ),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
