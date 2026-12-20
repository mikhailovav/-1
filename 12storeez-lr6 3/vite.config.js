const { defineConfig } = require('vite');
const path = require('path');
module.exports = defineConfig({
  root: path.resolve(__dirname, 'frontend'),
  base: '/',
  build: {
    outDir: path.resolve(__dirname, 'backend/public'),
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'bundle.js', assetFileNames: 'bundle.[ext]' } }
  }
});
