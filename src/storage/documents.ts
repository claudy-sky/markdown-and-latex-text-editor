import type { JSONContent } from '@tiptap/react';
import type { Doc } from '../types';

const STORAGE_KEY = 'mle.documents.v1';
const ACTIVE_KEY = 'mle.activeDoc.v1';

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

/** Content shown the first time the app is opened. */
const WELCOME_CONTENT: JSONContent = {
  type: 'doc',
  content: [
    { type: 'heading', attrs: { level: 1 }, content: [{ type: 'text', text: '환영합니다 👋' }] },
    {
      type: 'paragraph',
      content: [
        { type: 'text', text: 'Google Docs처럼 편집하면서 ' },
        { type: 'text', marks: [{ type: 'bold' }], text: '마크다운 단축키' },
        { type: 'text', text: '를 쓸 수 있어요. 줄 앞에 ' },
        { type: 'text', marks: [{ type: 'code' }], text: '# ' },
        { type: 'text', text: '를 입력하면 제목이 됩니다.' },
      ],
    },
    {
      type: 'paragraph',
      content: [
        { type: 'text', text: '인라인 수식: ' },
        { type: 'inlineMath', attrs: { latex: 'E = mc^2' } },
        { type: 'text', text: ' 처럼 렌더링됩니다.' },
      ],
    },
    { type: 'blockMath', attrs: { latex: '\\int_0^\\infty e^{-x^2}\\,dx = \\frac{\\sqrt{\\pi}}{2}' } },
    {
      type: 'bulletList',
      content: [
        { type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: '이미지, 표, 폰트 크기 조절을 지원합니다.' }] }] },
        { type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'A4 페이지 + PDF 내보내기(인쇄)를 지원합니다.' }] }] },
      ],
    },
  ],
};

export function loadDocs(): Doc[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Doc[];
  } catch {
    /* ignore corrupt storage */
  }
  const seed: Doc = { id: uid(), title: '환영 문서', content: WELCOME_CONTENT, updatedAt: Date.now() };
  saveDocs([seed]);
  return [seed];
}

export function saveDocs(docs: Doc[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
}

export function createDoc(title = '제목 없는 문서'): Doc {
  return {
    id: uid(),
    title,
    content: { type: 'doc', content: [{ type: 'paragraph' }] },
    updatedAt: Date.now(),
  };
}

export function getActiveId(): string | null {
  return localStorage.getItem(ACTIVE_KEY);
}

export function setActiveId(id: string): void {
  localStorage.setItem(ACTIVE_KEY, id);
}
