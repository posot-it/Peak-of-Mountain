import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// 페이지마다 index.html이 있는 멀티 페이지 사이트입니다.
// 페이지 HTML은 pages/ 폴더에 모아 두고, 그 폴더를 사이트 루트로 씁니다.
// 그래서 주소(/Organic-chemical/ 등)는 예전 GitHub Pages 때와 같게 유지됩니다.
// K-science 폴더는 따로 배포되는 별도 Vite 프로젝트라 여기서 빼고 빌드합니다.
const projectDir = import.meta.dirname;
const pagesDir = resolve(projectDir, 'pages');

const pages = {
  main: 'index.html',
  physical: 'Physics-chemical/index.html',
  analytical: 'Analysis-chemical/index.html',
  organic: 'Organic-chemical/index.html',
  inorganic: 'Inorganic-chemical/index.html',
  bio: 'Bio-chemical/index.html',
};

export default defineConfig({
  root: pagesDir,
  plugins: [react()],
  // HTML의 <script src="/src/..."> 는 pages/ 밖에 있는 프로젝트 루트의 src/ 폴더를 가리킵니다.
  resolve: {
    alias: [{ find: /^\/src\//, replacement: `${resolve(projectDir, 'src')}/` }],
  },
  // PostCSS(Tailwind) 설정은 프로젝트 루트의 postcss.config.js를 씁니다.
  css: { postcss: projectDir },
  build: {
    // Vercel이 찾는 위치(프로젝트 루트의 dist/)에 그대로 만듭니다.
    outDir: resolve(projectDir, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        Object.entries(pages).map(([name, file]) => [name, resolve(pagesDir, file)]),
      ),
    },
  },
});
