import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: "::",
    port: 3000,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: 'index.html', // Vite will look for this in the root
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },
});
