// Headless smoke test: mount <App/> in jsdom and report any thrown error.
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
  url: 'http://localhost/markdown-and-latex-text-editor/',
  pretendToBeVisual: true,
});

const g = globalThis as unknown as Record<string, unknown>;
g.window = dom.window;
g.document = dom.window.document;
g.HTMLElement = dom.window.HTMLElement;
g.localStorage = dom.window.localStorage;
g.Node = dom.window.Node;
g.getComputedStyle = dom.window.getComputedStyle;
g.DOMParser = dom.window.DOMParser;
g.requestAnimationFrame = (cb: FrameRequestCallback) => setTimeout(() => cb(0), 0);
g.cancelAnimationFrame = (id: number) => clearTimeout(id);
dom.window.matchMedia = () =>
  ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }) as never;

async function main() {
  const React = (await import('react')).default;
  const { createRoot } = await import('react-dom/client');
  const App = (await import('../src/App')).default;

  const root = createRoot(document.getElementById('root')!);
  root.render(React.createElement(App));

  await new Promise((r) => setTimeout(r, 800));

  const html = document.getElementById('root')!.innerHTML;
  if (!html || html.length < 50) {
    throw new Error('Render produced (near) empty #root — blank screen reproduced.');
  }
  console.log('OK: #root rendered', html.length, 'chars');
  console.log('Has ProseMirror:', html.includes('ProseMirror'));
  console.log('Has toolbar:', html.includes('toolbar'));
}

main().catch((err) => {
  console.error('SMOKE TEST FAILED:\n', err);
  process.exit(1);
});
