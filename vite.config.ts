import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import type { ViteReactSSGOptions } from 'vite-react-ssg';

const CHARSET = '<meta charset="UTF-8">';

const ssgOptions: Partial<ViteReactSSGOptions> = {
  dirStyle: 'nested',
  formatting: 'none',
  // helmet tags land at the top of head, charset must stay in the first 1024 bytes
  onPageRendered: (_route, html) =>
    html.replace(/\s*<meta charset="UTF-8">/i, '').replace('<head>', `<head>${CHARSET}`),
};

function cleanUrlPreview(): Plugin {
  return {
    name: 'clean-url-preview',
    configurePreviewServer(server) {
      const outDir = server.config.build.outDir;
      server.middlewares.use((req, _res, next) => {
        const [pathname = '/', query = ''] = (req.url ?? '/').split('?');
        if (pathname !== '/' && !pathname.includes('.') && !pathname.endsWith('/')) {
          if (existsSync(join(server.config.root, outDir, pathname, 'index.html'))) {
            req.url = `${pathname}/index.html${query ? `?${query}` : ''}`;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), cleanUrlPreview()],
  ssgOptions,
});
