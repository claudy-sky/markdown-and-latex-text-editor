import { Node, mergeAttributes, nodeInputRule } from '@tiptap/core';
import katex from 'katex';

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    math: {
      /** Insert an inline math node with the given LaTeX. */
      insertInlineMath: (latex: string) => ReturnType;
      /** Insert a block (display) math node with the given LaTeX. */
      insertBlockMath: (latex: string) => ReturnType;
    };
  }
}

function renderKatex(el: HTMLElement, latex: string, displayMode: boolean) {
  try {
    katex.render(latex, el, { displayMode, throwOnError: false });
  } catch {
    el.textContent = latex;
  }
  if (!latex.trim()) el.textContent = displayMode ? '$$ … $$' : '$ … $';
}

/**
 * Builds an atomic KaTeX node. The LaTeX source is held in the `latex`
 * attribute; a NodeView renders it with KaTeX. Double-clicking the node
 * prompts for new LaTeX (lightweight editing for the MVP).
 */
function createMathNode(name: string, displayMode: boolean) {
  return Node.create({
    name,
    group: displayMode ? 'block' : 'inline',
    inline: !displayMode,
    atom: true,
    selectable: true,

    addAttributes() {
      return {
        latex: {
          default: '',
          parseHTML: (el) => el.getAttribute('data-latex') ?? '',
          renderHTML: (attrs) => ({ 'data-latex': attrs.latex }),
        },
      };
    },

    parseHTML() {
      return [{ tag: `span[data-math="${name}"]` }];
    },

    renderHTML({ HTMLAttributes }) {
      return ['span', mergeAttributes(HTMLAttributes, { 'data-math': name })];
    },

    addNodeView() {
      return ({ node, editor, getPos }) => {
        const dom = document.createElement('span');
        dom.className = displayMode ? 'math-block' : 'math-inline';
        dom.setAttribute('data-math', name);
        renderKatex(dom, node.attrs.latex, displayMode);

        dom.addEventListener('dblclick', () => {
          const next = window.prompt('LaTeX:', node.attrs.latex);
          if (next === null) return;
          if (typeof getPos === 'function') {
            editor
              .chain()
              .focus()
              .command(({ tr }) => {
                tr.setNodeMarkup(getPos(), undefined, { latex: next });
                return true;
              })
              .run();
          }
        });

        return {
          dom,
          update: (updated) => {
            if (updated.type.name !== name) return false;
            renderKatex(dom, updated.attrs.latex, displayMode);
            return true;
          },
        };
      };
    },

    addCommands() {
      return {
        [displayMode ? 'insertBlockMath' : 'insertInlineMath']:
          (latex: string) =>
          ({ chain }: { chain: () => import('@tiptap/core').ChainedCommands }) =>
            chain()
              .insertContent({ type: name, attrs: { latex } })
              .run(),
      } as never;
    },

    addInputRules() {
      // Inline: `$x^2$` ; Block: `$$x^2$$`
      const pattern = displayMode
        ? /\$\$([^$]+)\$\$$/
        : /(?:^|[^$])\$([^$\n]+)\$$/;
      return [
        nodeInputRule({
          find: pattern,
          type: this.type,
          getAttributes: (match) => ({ latex: (match[1] ?? '').trim() }),
        }),
      ];
    },
  });
}

export const InlineMath = createMathNode('inlineMath', false);
export const BlockMath = createMathNode('blockMath', true);
