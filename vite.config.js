import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    watch: {
      ignored: ['**/*.rar', '**/*.zip', '**/*.mca', '**/maps/**', '**/*.glb'],
    },
  },
  build: {
    target: 'es2020',
    sourcemap: false,
  },
});
