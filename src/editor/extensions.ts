import StarterKit from '@tiptap/starter-kit';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import FontFamily from '@tiptap/extension-font-family';
import Underline from '@tiptap/extension-underline';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';
import { Markdown } from 'tiptap-markdown';

import { FontSize } from './FontSize';
import { PageBreak } from './PageBreak';
import { InlineMath, BlockMath } from './math';

/** The full extension set powering the editor. */
export const extensions = [
  StarterKit.configure({
    // We render horizontal rules ourselves where needed; keep the default.
    heading: { levels: [1, 2, 3, 4, 5, 6] },
  }),
  TextStyle,
  Color,
  FontFamily,
  FontSize,
  Underline,
  Highlight.configure({ multicolor: true }),
  Link.configure({ openOnClick: false, autolink: true }),
  Image.configure({ inline: false, allowBase64: true }),
  TextAlign.configure({ types: ['heading', 'paragraph'] }),
  Placeholder.configure({ placeholder: '여기에 입력하세요…  (마크다운 단축키와 $수식$ 지원)' }),
  Table.configure({ resizable: true }),
  TableRow,
  TableHeader,
  TableCell,
  InlineMath,
  BlockMath,
  PageBreak,
  Markdown.configure({ html: false, transformPastedText: true }),
];
