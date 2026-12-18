import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type {IncomingMessage, ServerResponse} from 'node:http';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function handleLocalReferenceImage(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
) {
  const requestUrl = new URL(req.url || '/', 'http://localhost');
  if (requestUrl.pathname !== '/_next/image') return next();
  const source = requestUrl.searchParams.get('url') || '';
  if (
    !/^\/(?:gallery\/[a-z0-9-]+\.(?:jpg|png)|hero-[a-z]+\.(?:jpg|png)|assets\/aistudio\/[a-zA-Z0-9_.-]+\.(?:jpg|png))$/.test(
      source,
    )
  ) {
    res.statusCode = 404;
    return res.end('Image not found');
  }
  const localPath = path.join(process.cwd(), 'public', source.slice(1));
  if (!fs.existsSync(localPath)) {
    res.statusCode = 404;
    return res.end('Image not found');
  }
  res.statusCode = 200;
  res.setHeader(
    'Content-Type',
    source.endsWith('.png') ? 'image/png' : 'image/jpeg',
  );
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  fs.createReadStream(localPath).pipe(res);
}

function localReferenceImages(): Plugin {
  return {
    name: 'local-reference-image-route',
    configureServer(server) {
      server.middlewares.use(handleLocalReferenceImage);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleLocalReferenceImage);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      localReferenceImages(),
      react(),
      tailwindcss(),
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
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
