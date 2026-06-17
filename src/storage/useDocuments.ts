import { useCallback, useEffect, useRef, useState } from 'react';
import type { JSONContent } from '@tiptap/react';
import type { Doc } from '../types';
import {
  createDoc,
  getActiveId,
  loadDocs,
  saveDocs,
  setActiveId,
} from './documents';

/**
 * Manages the local document collection: the active document, CRUD, and
 * debounced autosave of edited content.
 */
export function useDocuments() {
  const [docs, setDocs] = useState<Doc[]>(() => loadDocs());
  const [activeId, setActive] = useState<string>(() => {
    const stored = getActiveId();
    const list = loadDocs();
    return stored && list.some((d) => d.id === stored) ? stored : list[0].id;
  });

  const saveTimer = useRef<number | undefined>(undefined);

  // Persist the document list whenever it changes.
  useEffect(() => {
    saveDocs(docs);
  }, [docs]);

  useEffect(() => {
    setActiveId(activeId);
  }, [activeId]);

  const activeDoc = docs.find((d) => d.id === activeId) ?? docs[0];

  const selectDoc = useCallback((id: string) => setActive(id), []);

  const addDoc = useCallback(() => {
    const doc = createDoc();
    setDocs((prev) => [doc, ...prev]);
    setActive(doc.id);
  }, []);

  const deleteDoc = useCallback(
    (id: string) => {
      setDocs((prev) => {
        const next = prev.filter((d) => d.id !== id);
        const ensured = next.length ? next : [createDoc('제목 없는 문서')];
        if (id === activeId) setActive(ensured[0].id);
        return ensured;
      });
    },
    [activeId],
  );

  const renameDoc = useCallback((id: string, title: string) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, title: title || '제목 없는 문서', updatedAt: Date.now() } : d)),
    );
  }, []);

  const importDoc = useCallback((title: string, content: JSONContent) => {
    const doc: Doc = { id: createDoc().id, title, content, updatedAt: Date.now() };
    setDocs((prev) => [doc, ...prev]);
    setActive(doc.id);
  }, []);

  /** Debounced content update from the editor. */
  const updateContent = useCallback(
    (id: string, content: JSONContent) => {
      window.clearTimeout(saveTimer.current);
      saveTimer.current = window.setTimeout(() => {
        setDocs((prev) =>
          prev.map((d) => (d.id === id ? { ...d, content, updatedAt: Date.now() } : d)),
        );
      }, 400);
    },
    [],
  );

  return {
    docs,
    activeDoc,
    activeId,
    selectDoc,
    addDoc,
    deleteDoc,
    renameDoc,
    importDoc,
    updateContent,
  };
}
