import type { JSONContent } from '@tiptap/react';

/** A single document stored locally. */
export interface Doc {
  id: string;
  title: string;
  /** ProseMirror document JSON (source of truth). */
  content: JSONContent;
  updatedAt: number;
}
