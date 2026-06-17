import { useRef } from 'react';
import type { Doc } from '../types';

interface Props {
  docs: Doc[];
  activeId: string;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
  onImportMarkdown: (file: File) => void;
  onExportMarkdown: () => void;
}

export function Sidebar({
  docs,
  activeId,
  onSelect,
  onAdd,
  onDelete,
  onRename,
  onImportMarkdown,
  onExportMarkdown,
}: Props) {
  const importInput = useRef<HTMLInputElement>(null);

  return (
    <aside className="sidebar">
      <div className="sidebar-head">
        <span className="brand">📝 문서</span>
        <button className="sb-new" title="새 문서" onClick={onAdd}>
          ＋
        </button>
      </div>

      <ul className="doc-list">
        {docs.map((d) => (
          <li
            key={d.id}
            className={`doc-item${d.id === activeId ? ' is-active' : ''}`}
            onClick={() => onSelect(d.id)}
          >
            <span
              className="doc-title"
              onDoubleClick={() => {
                const t = window.prompt('문서 이름:', d.title);
                if (t !== null) onRename(d.id, t);
              }}
            >
              {d.title}
            </span>
            <button
              className="doc-del"
              title="삭제"
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm(`"${d.title}"을(를) 삭제할까요?`)) onDelete(d.id);
              }}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="sidebar-foot">
        <button onClick={() => importInput.current?.click()}>마크다운 가져오기</button>
        <button onClick={onExportMarkdown}>마크다운 내보내기</button>
        <input
          ref={importInput}
          type="file"
          accept=".md,.markdown,text/markdown"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onImportMarkdown(f);
            e.target.value = '';
          }}
        />
      </div>
    </aside>
  );
}
