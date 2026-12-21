import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// 페이지마다 index.html이 있는 멀티 페이지 사이트입니다.
// 폴더 주소(/Organic-chemical/ 등)는 예전 GitHub Pages 때와 같게 유지합니다.
const pages = {
  main: 'index.html',
  physical: 'Physics-chemical/index.html',
  analytical: 'Analysis-chemical/index.html',
  organic: 'Organic-chemical/index.html',
  inorganic: 'Inorganic-chemical/index.html',
  bio: 'Bio-chemical/index.html',
  kScience: 'K-science/index.html',
  kChem: 'K-science/chemical/index.html',
};

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        Object.entries(pages).map(([name, file]) => [name, resolve(import.meta.dirname, file)]),
      ),
    },
  },
});
