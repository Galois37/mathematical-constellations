import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  server: { host: '0.0.0.0', allowedHosts: true },
  build: { target: 'es2022', sourcemap: true, chunkSizeWarningLimit: 1100,
    rollupOptions: { output: { manualChunks(id) {
      if (id.includes('/node_modules/katex/')) return 'mathematics';
      if (/\/node_modules\/three\/build\/three\.(webgpu|tsl)\.js$/.test(id)) return 'three-webgpu';
      if (id.includes('/node_modules/three/')) return 'three';
      if (/node_modules\/(3d-force-graph|three-forcegraph|three-render-objects|d3-force-3d)\//.test(id)) return 'universe';
    } } }
  }
});
