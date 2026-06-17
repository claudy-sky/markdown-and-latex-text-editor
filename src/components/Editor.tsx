import { EditorContent, type Editor as TiptapEditor } from '@tiptap/react';

/** Renders the editor surface inside the Google-Docs-style A4 page canvas. */
export function Editor({ editor }: { editor: TiptapEditor | null }) {
  return (
    <div className="workspace">
      <div className="page" onClick={() => editor?.chain().focus().run()}>
        <EditorContent editor={editor} className="page-content" />
      </div>
    </div>
  );
}
