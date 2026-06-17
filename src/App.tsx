import { useEffect, useRef } from 'react';
import { useEditor } from '@tiptap/react';
import { extensions } from './editor/extensions';
import { useDocuments } from './storage/useDocuments';
import { Sidebar } from './components/Sidebar';
import { Toolbar } from './components/Toolbar';
import { Editor } from './components/Editor';
import { StatusBar } from './components/StatusBar';

function download(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const docs = useDocuments();
  const activeIdRef = useRef(docs.activeId);
  activeIdRef.current = docs.activeId;
  const loadedId = useRef<string | null>(null);

  const editor = useEditor({
    extensions,
    content: docs.activeDoc.content,
    onUpdate: ({ editor }) => {
      docs.updateContent(activeIdRef.current, editor.getJSON());
    },
  });

  // Load content into the editor only when the active document changes.
  useEffect(() => {
    if (!editor) return;
    if (loadedId.current !== docs.activeId) {
      loadedId.current = docs.activeId;
      editor.commands.setContent(docs.activeDoc.content, false);
    }
  }, [editor, docs.activeId, docs.activeDoc]);

  const handleExportMarkdown = () => {
    if (!editor) return;
    const md = editor.storage.markdown?.getMarkdown?.() ?? '';
    download(`${docs.activeDoc.title || 'document'}.md`, md);
  };

  const handleImportMarkdown = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const md = String(reader.result);
      const title = file.name.replace(/\.(md|markdown)$/i, '');
      // Create + select an empty doc, then parse the markdown into the editor.
      docs.importDoc(title, { type: 'doc', content: [{ type: 'paragraph' }] });
      setTimeout(() => editor?.commands.setContent(md, true), 0);
    };
    reader.readAsText(file);
  };

  return (
    <div className="app">
      <Sidebar
        docs={docs.docs}
        activeId={docs.activeId}
        onSelect={docs.selectDoc}
        onAdd={docs.addDoc}
        onDelete={docs.deleteDoc}
        onRename={docs.renameDoc}
        onImportMarkdown={handleImportMarkdown}
        onExportMarkdown={handleExportMarkdown}
      />
      <main className="main">
        <Toolbar editor={editor} onPrint={() => window.print()} />
        <Editor editor={editor} />
        <StatusBar editor={editor} savedAt={docs.activeDoc.updatedAt} />
      </main>
    </div>
  );
}
