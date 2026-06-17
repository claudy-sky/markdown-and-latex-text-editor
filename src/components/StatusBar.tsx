import type { Editor } from '@tiptap/react';

export function StatusBar({ editor, savedAt }: { editor: Editor | null; savedAt: number }) {
  const text = editor?.getText() ?? '';
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div className="statusbar">
      <span>{words} 단어</span>
      <span>{chars} 글자</span>
      <span className="status-saved">저장됨 · {new Date(savedAt).toLocaleTimeString()}</span>
    </div>
  );
}
