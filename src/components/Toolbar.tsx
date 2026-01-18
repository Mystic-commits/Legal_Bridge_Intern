import { useState } from 'react';
import type { Editor } from '@tiptap/react';
import { KeyboardShortcuts } from './KeyboardShortcuts';

interface ToolbarProps {
  editor: Editor | null;
}

interface ToolbarButtonProps {
  onClick: () => void;
  isActive?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  title: string;
  variant?: 'primary' | 'ghost';
}

function ToolbarButton({ onClick, isActive, disabled, children, title, variant = 'ghost' }: ToolbarButtonProps) {
  if (variant === 'primary') {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        title={title}
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-all shadow-md hover:shadow-blue-900/20 active:scale-95 disabled:opacity-50"
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`
        w-9 h-9 rounded-lg text-sm transition-all duration-200
        flex items-center justify-center
        ${isActive
          ? 'bg-blue-100 text-blue-700 shadow-inner'
          : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
        }
        ${disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer active:scale-90'}
      `}
    >
      {children}
    </button>
  );
}

function ToolbarDivider() {
  return <div className="w-px h-6 bg-slate-200/60 mx-1 self-center" />;
}

const TEXT_COLORS = [
  { name: 'Black', value: '#000000' },
  { name: 'Dark Gray', value: '#4b5563' },
  { name: 'Red', value: '#dc2626' },
  { name: 'Orange', value: '#ea580c' },
  { name: 'Blue', value: '#1e3a8a' },
  { name: 'Green', value: '#16a34a' },
];



const FONT_FAMILIES = [
  { name: 'Standard Serif', value: 'Times New Roman' },
  { name: 'Modern Sans', value: 'Inter' },
  { name: 'Classic Arial', value: 'Arial' },
  { name: 'Academic Georgia', value: 'Georgia' },
];

export function Toolbar({ editor }: ToolbarProps) {
  const [showTextColorPicker, setShowTextColorPicker] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);

  if (!editor) return null;

  return (
    <>
      <div className="glass-strong p-1.5 rounded-2xl shadow-xl flex items-center gap-1 max-w-fit border border-white/40">
        {/* History & Help */}
        <div className="flex items-center gap-0.5 px-1">
          <ToolbarButton
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            title="Undo (Ctrl+Z)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7v6h6"></path><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path></svg>
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            title="Redo (Ctrl+Y)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 7v6h-6"></path><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l2.7 3.7"></path></svg>
          </ToolbarButton>
          <ToolbarButton
            onClick={() => setIsShortcutsOpen(true)}
            title="Keyboard Shortcuts (?)"
          >
            <span className="font-bold text-xs opacity-60">?</span>
          </ToolbarButton>
        </div>

        <ToolbarDivider />

        {/* Font & Style */}
        <div className="flex items-center gap-1 px-1">
          <select
            value={editor.getAttributes('textStyle').fontFamily || 'Inter'}
            onChange={(e) => editor.chain().focus().setFontFamily(e.target.value).run()}
            className="h-8 px-2 text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all w-32"
          >
            {FONT_FAMILIES.map((font) => (
              <option key={font.value} value={font.value}>{font.name}</option>
            ))}
          </select>

          <select
            value={editor.isActive('heading', { level: 1 }) ? 'h1' :
              editor.isActive('heading', { level: 2 }) ? 'h2' :
                editor.isActive('heading', { level: 3 }) ? 'h3' : 'p'}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'h1') editor.chain().focus().toggleHeading({ level: 1 }).run();
              else if (val === 'h2') editor.chain().focus().toggleHeading({ level: 2 }).run();
              else if (val === 'h3') editor.chain().focus().toggleHeading({ level: 3 }).run();
              else editor.chain().focus().setParagraph().run();
            }}
            className="h-8 px-2 text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all w-28"
          >
            <option value="p">Normal Text</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
          </select>
        </div>

        <ToolbarDivider />

        {/* Basic Formatting */}
        <div className="flex items-center gap-0.5 px-1">
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            isActive={editor.isActive('bold')}
            title="Bold"
          >
            <span className="font-black">B</span>
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            isActive={editor.isActive('italic')}
            title="Italic"
          >
            <span className="italic font-serif font-bold">I</span>
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            isActive={editor.isActive('underline')}
            title="Underline"
          >
            <span className="underline font-bold">U</span>
          </ToolbarButton>

          <div className="relative">
            <ToolbarButton
              onClick={() => setShowTextColorPicker(!showTextColorPicker)}
              isActive={showTextColorPicker}
              title="Text Color"
            >
              <div className="flex flex-col items-center">
                <span className="font-bold text-xs leading-none">A</span>
                <div
                  className="w-3.5 h-1 rounded-full mt-0.5"
                  style={{ backgroundColor: editor.getAttributes('textStyle').color || '#000000' }}
                />
              </div>
            </ToolbarButton>
            {showTextColorPicker && (
              <div className="absolute top-full mt-2 left-0 glass-strong p-2 rounded-xl border border-slate-200 shadow-2xl z-50 grid grid-cols-3 gap-1">
                {TEXT_COLORS.map(c => (
                  <button
                    key={c.value}
                    onClick={() => { editor.chain().focus().setColor(c.value).run(); setShowTextColorPicker(false); }}
                    className="w-6 h-6 rounded-md border border-slate-200 hover:scale-110 transition-transform"
                    style={{ backgroundColor: c.value }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <ToolbarDivider />

        {/* Alignment & Lists */}
        <div className="flex items-center gap-0.5 px-1">
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
            isActive={editor.isActive({ textAlign: 'left' })}
            title="Align Left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="17" y1="10" x2="3" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="17" y1="18" x2="3" y2="18"></line></svg>
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
            isActive={editor.isActive({ textAlign: 'center' })}
            title="Align Center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="21" y1="10" x2="3" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="21" y1="18" x2="3" y2="18"></line></svg>
          </ToolbarButton>
          <ToolbarDivider />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            isActive={editor.isActive('bulletList')}
            title="Bullet List"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
          </ToolbarButton>
        </div>

        <ToolbarDivider />

        {/* Insert & Export */}
        <div className="flex items-center gap-2 px-2">
          <ToolbarButton
            onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
            title="Insert Table"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg>
          </ToolbarButton>

          <ToolbarButton
            variant="primary"
            onClick={() => window.print()}
            title="Export as PDF"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>EXPORT</span>
          </ToolbarButton>
        </div>
      </div>

      <KeyboardShortcuts
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </>
  );
}
