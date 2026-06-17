import { useRef } from 'react';
import type { Editor } from '@tiptap/react';

const FONT_FAMILIES = [
  { label: '기본', value: '' },
  { label: 'Sans', value: 'Arial, sans-serif' },
  { label: 'Serif', value: 'Georgia, "Times New Roman", serif' },
  { label: 'Mono', value: '"Courier New", monospace' },
];

const FONT_SIZES = ['12px', '14px', '16px', '18px', '20px', '24px', '30px', '36px'];

function Btn({
  onClick,
  active,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={`tb-btn${active ? ' is-active' : ''}`}
      title={title}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function Toolbar({ editor, onPrint }: { editor: Editor | null; onPrint: () => void }) {
  const fileInput = useRef<HTMLInputElement>(null);
  if (!editor) return <div className="toolbar" />;

  const headingValue = (() => {
    for (const level of [1, 2, 3, 4, 5, 6]) {
      if (editor.isActive('heading', { level })) return `h${level}`;
    }
    return 'p';
  })();

  const onPickImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      editor.chain().focus().setImage({ src: String(reader.result) }).run();
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="toolbar">
      {/* Block style */}
      <select
        className="tb-select"
        value={headingValue}
        onChange={(e) => {
          const v = e.target.value;
          if (v === 'p') editor.chain().focus().setParagraph().run();
          else editor.chain().focus().toggleHeading({ level: Number(v[1]) as 1 | 2 | 3 | 4 | 5 | 6 }).run();
        }}
      >
        <option value="p">본문</option>
        <option value="h1">제목 1</option>
        <option value="h2">제목 2</option>
        <option value="h3">제목 3</option>
      </select>

      {/* Font family */}
      <select
        className="tb-select"
        onChange={(e) => {
          const v = e.target.value;
          if (v) editor.chain().focus().setFontFamily(v).run();
          else editor.chain().focus().unsetFontFamily().run();
        }}
      >
        {FONT_FAMILIES.map((f) => (
          <option key={f.label} value={f.value}>
            {f.label}
          </option>
        ))}
      </select>

      {/* Font size */}
      <select
        className="tb-select"
        defaultValue="16px"
        onChange={(e) => editor.chain().focus().setFontSize(e.target.value).run()}
        title="글자 크기"
      >
        {FONT_SIZES.map((s) => (
          <option key={s} value={s}>
            {parseInt(s, 10)}
          </option>
        ))}
      </select>

      <span className="tb-sep" />

      <Btn title="굵게 (Ctrl+B)" active={editor.isActive('bold')} onClick={() => editor.chain().focus().toggleBold().run()}>
        <b>B</b>
      </Btn>
      <Btn title="기울임 (Ctrl+I)" active={editor.isActive('italic')} onClick={() => editor.chain().focus().toggleItalic().run()}>
        <i>I</i>
      </Btn>
      <Btn title="밑줄 (Ctrl+U)" active={editor.isActive('underline')} onClick={() => editor.chain().focus().toggleUnderline().run()}>
        <u>U</u>
      </Btn>
      <Btn title="취소선" active={editor.isActive('strike')} onClick={() => editor.chain().focus().toggleStrike().run()}>
        <s>S</s>
      </Btn>

      <label className="tb-color" title="글자 색">
        A
        <input type="color" onChange={(e) => editor.chain().focus().setColor(e.target.value).run()} />
      </label>
      <label className="tb-color tb-color--hl" title="형광펜">
        ✎
        <input
          type="color"
          onChange={(e) => editor.chain().focus().toggleHighlight({ color: e.target.value }).run()}
        />
      </label>

      <span className="tb-sep" />

      <Btn title="왼쪽 정렬" active={editor.isActive({ textAlign: 'left' })} onClick={() => editor.chain().focus().setTextAlign('left').run()}>
        ⯇
      </Btn>
      <Btn title="가운데 정렬" active={editor.isActive({ textAlign: 'center' })} onClick={() => editor.chain().focus().setTextAlign('center').run()}>
        ☰
      </Btn>
      <Btn title="오른쪽 정렬" active={editor.isActive({ textAlign: 'right' })} onClick={() => editor.chain().focus().setTextAlign('right').run()}>
        ⯈
      </Btn>
      <Btn title="양쪽 정렬" active={editor.isActive({ textAlign: 'justify' })} onClick={() => editor.chain().focus().setTextAlign('justify').run()}>
        ⯀
      </Btn>

      <span className="tb-sep" />

      <Btn title="글머리 기호" active={editor.isActive('bulletList')} onClick={() => editor.chain().focus().toggleBulletList().run()}>
        •
      </Btn>
      <Btn title="번호 목록" active={editor.isActive('orderedList')} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
        1.
      </Btn>
      <Btn title="인용" active={editor.isActive('blockquote')} onClick={() => editor.chain().focus().toggleBlockquote().run()}>
        ❝
      </Btn>
      <Btn title="코드 블록" active={editor.isActive('codeBlock')} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
        {'</>'}
      </Btn>

      <span className="tb-sep" />

      <Btn
        title="링크"
        active={editor.isActive('link')}
        onClick={() => {
          const prev = editor.getAttributes('link').href as string | undefined;
          const url = window.prompt('링크 URL:', prev ?? 'https://');
          if (url === null) return;
          if (url === '') editor.chain().focus().unsetLink().run();
          else editor.chain().focus().setLink({ href: url }).run();
        }}
      >
        🔗
      </Btn>
      <Btn title="이미지" onClick={() => fileInput.current?.click()}>
        🖼
      </Btn>
      <input ref={fileInput} type="file" accept="image/*" hidden onChange={onPickImage} />
      <Btn
        title="표 삽입"
        onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
      >
        ▦
      </Btn>

      <span className="tb-sep" />

      <Btn
        title="인라인 수식"
        onClick={() => {
          const latex = window.prompt('인라인 LaTeX:', 'x^2 + y^2');
          if (latex) editor.chain().focus().insertInlineMath(latex).run();
        }}
      >
        $x$
      </Btn>
      <Btn
        title="블록 수식"
        onClick={() => {
          const latex = window.prompt('블록 LaTeX:', '\\int_a^b f(x)\\,dx');
          if (latex) editor.chain().focus().insertBlockMath(latex).run();
        }}
      >
        $$
      </Btn>
      <Btn title="페이지 나누기" onClick={() => editor.chain().focus().insertPageBreak().run()}>
        ⤓
      </Btn>

      <span className="tb-spacer" />

      <button type="button" className="tb-print" onClick={onPrint} title="인쇄 / PDF로 내보내기">
        🖨 PDF 내보내기
      </button>
    </div>
  );
}
