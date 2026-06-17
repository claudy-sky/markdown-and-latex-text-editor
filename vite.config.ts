import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ('./') makes the built asset URLs relative to index.html, so the
// site works whether it is served at the GitHub Pages project path
// (https://<user>.github.io/markdown-and-latex-text-editor/), at a domain root,
// or opened locally — avoiding blank-screen issues from a hard-coded base.
export default defineConfig({
  base: './',
  plugins: [react()],
});
