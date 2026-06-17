import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base` must match the GitHub Pages project path:
//   https://<user>.github.io/markdown-and-latex-text-editor/
export default defineConfig({
  base: '/markdown-and-latex-text-editor/',
  plugins: [react()],
});
