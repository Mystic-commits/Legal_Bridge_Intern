import { useRef, useCallback, useState, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import Highlight from '@tiptap/extension-highlight';
import { TextStyle } from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import FontFamily from '@tiptap/extension-font-family';
import Placeholder from '@tiptap/extension-placeholder';
import { useEditorHeight } from '../hooks';
import { calculatePageCount, PAGINATION_DEBOUNCE_MS } from '../utils';
import { CONTENT_HEIGHT_PX, A4_HEIGHT_PX, A4_WIDTH_PX, PAGE_MARGIN_PX } from '../constants';
import { Toolbar, ExportPreviewPanel, Ruler, DocumentStats, PageNumber } from './';
import './Editor.css';

const INITIAL_CONTENT = `
<h1 style="text-align: center">COVER LETTER FOR IMMIGRATION PETITION</h1>
<p style="text-align: center"><em>Form I-140, Immigrant Petition for Alien Worker</em></p>
<p style="text-align: center"><strong>National Interest Waiver (NIW)</strong></p>

<p><strong>DATE:</strong> January 18, 2026</p>

<p><strong>TO:</strong><br>
USCIS<br>
Attn: I-140<br>
2501 S. State Hwy. 121 Business<br>
Suite 400<br>
Lewisville, TX 75067</p>

<p><strong>RE:</strong> I-140 Immigrant Petition for Alien Worker<br>
<strong>Petitioner/Beneficiary:</strong> [YOUR NAME HERE]<br>
<strong>Classification:</strong> Employment-Based Second Preference (EB-2) – National Interest Waiver</p>

<p>Dear Immigration Officer,</p>

<p>I am submitting this letter in support of my I-140 Immigrant Petition for Alien Worker under the Employment-Based Second Preference (EB-2) category, seeking a National Interest Waiver (NIW) pursuant to the Matter of Dhanasar, 26 I&N Dec. 884 (AAO 2016) framework.</p>

<h3>I. STATEMENT OF ELIGIBILITY</h3>
<p>As demonstrated in the accompanying evidence, I satisfy the three-pronged Dhanasar test for a national interest waiver:</p>
<ol>
  <li><strong>First Prong:</strong> My proposed endeavor has both substantial merit and national importance.</li>
  <li><strong>Second Prong:</strong> I am well-positioned to advance the proposed endeavor.</li>
  <li><strong>Third Prong:</strong> On balance, it would be beneficial to the United States to waive the requirements of a job offer and thus of a labor certification.</li>
</ol>

<h3>II. BACKGROUND AND QUALIFICATIONS</h3>
<p>I hold a [Level of Education] in [Field of Study] from [University Name]. My research and professional work focus on [Specific Area of Expertise], which is a field of critical importance to the United States' interests in [Economic/Educational/Health/National Security] sectors.</p>

<table>
  <thead>
    <tr>
      <th>Evidence Category</th>
      <th>Exhibit Number</th>
      <th>Description of Document</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Academic Credentials</td>
      <td>Exhibit A</td>
      <td>Copy of Ph.D. Diploma and Transcripts</td>
    </tr>
    <tr>
      <td>Scholarly Impact</td>
      <td>Exhibit B</td>
      <td>Google Scholar Citation Report (totaling [Number] citations)</td>
    </tr>
    <tr>
      <td>Peer Review</td>
      <td>Exhibit C</td>
      <td>Letters confirming peer review for [Journal Names]</td>
    </tr>
  </tbody>
</table>

<p>Thank you for your time and careful consideration of this petition.</p>

<p>Sincerely,</p>
<br>
<p>[YOUR NAME]</p>
`;

export function Editor() {
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Table.configure({ resizable: true }),
      TableRow,
      TableCell,
      TableHeader,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
        alignments: ['left', 'center', 'right', 'justify'],
      }),
      Underline,
      Subscript,
      Superscript,
      Highlight.configure({ multicolor: true }),
      TextStyle,
      Color,
      FontFamily,
      Placeholder.configure({
        placeholder: 'Start drafting your legal document...',
      }),
    ],
    content: INITIAL_CONTENT,
    editorProps: {
      attributes: {
        class: 'prose focus:outline-none max-w-none',
      },
    },
  });

  const [pageCount, setPageCount] = useState(1);
  const [editorContent, setEditorContent] = useState('');

  // Measure content height
  useEditorHeight({ containerRef: contentRef, editor });

  useEffect(() => {
    if (!editor) return;

    const updateContent = () => setEditorContent(editor.getHTML());

    const updatePageCount = () => {
      if (!contentRef.current) return;
      const height = contentRef.current.scrollHeight;
      setPageCount(calculatePageCount(height));
    };

    // Debounce updates
    let timeoutId: ReturnType<typeof setTimeout>;
    const handleUpdate = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        updateContent();
        updatePageCount();
      }, PAGINATION_DEBOUNCE_MS);
    };

    editor.on('update', handleUpdate);
    updateContent();
    setTimeout(updatePageCount, 100);

    return () => {
      editor.off('update', handleUpdate);
      clearTimeout(timeoutId);
    };
  }, [editor]);

  const handlePageClick = useCallback((pageIndex: number) => {
    if (!canvasRef.current) return;
    canvasRef.current.scrollTo({
      top: pageIndex * CONTENT_HEIGHT_PX,
      behavior: 'smooth'
    });
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Upper Control Bar */}
      <div className="flex items-center justify-between px-6 py-2 bg-white border-b border-gray-200 z-30 no-print">
        <DocumentStats content={editorContent} pageCount={pageCount} />
      </div>

      {/* Formatting Toolbar */}
      <div className="sticky top-0 z-20 bg-transparent no-print flex justify-center py-2">
        <Toolbar editor={editor} />
      </div>

      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Scrollable Canvas Area */}
        <div
          ref={canvasRef}
          className="flex-1 overflow-y-auto py-12 flex justify-center cursor-default bg-[#f0f2f5]"
          onClick={() => editor?.commands.focus()}
        >
          <div className="flex relative items-start gap-8">
            {/* Left Ruler */}
            <div className="shrink-0 hidden lg:block sticky top-0 no-print">
              <Ruler pageCount={pageCount} />
            </div>

            {/* The "Paper" */}
            <div
              className="relative bg-white shadow-paper transition-shadow duration-300"
              style={{
                width: `${A4_WIDTH_PX}px`,
                minHeight: `${pageCount * A4_HEIGHT_PX}px`,
                padding: `${PAGE_MARGIN_PX}px`,
                zIndex: 1,
              }}
            >
              {/* Visual Page Separators and Numbers */}
              {Array.from({ length: pageCount }).map((_, i) => (
                <div key={i} className="pointer-events-none">
                  {/* Page Gap Overlay (only between pages) */}
                  {i > 0 && (
                    <div
                      className="absolute left-0 right-0 h-4 bg-[#f0f2f5] border-y border-gray-300/50 no-print"
                      style={{
                        top: `${i * A4_HEIGHT_PX - 8}px`,
                        zIndex: 10,
                        boxShadow: 'inset 0 2px 4px -2px rgba(0,0,0,0.1), inset 0 -2px 4px -2px rgba(0,0,0,0.1)'
                      }}
                    />
                  )}
                  {/* Page Number */}
                  <div
                    style={{
                      top: `${i * A4_HEIGHT_PX}px`,
                      height: `${A4_HEIGHT_PX}px`,
                      width: '100%'
                    }}
                    className="absolute left-0"
                  >
                    <PageNumber pageNumber={i + 1} totalPages={pageCount} />
                  </div>
                </div>
              ))}

              {/* Inner Content Wrapper */}
              <div ref={contentRef} className="print-content relative z-5">
                <EditorContent editor={editor} />
              </div>
            </div>
          </div>
        </div>

        {/* Export Preview Panel */}
        <div className="no-print">
          <ExportPreviewPanel
            pageCount={pageCount}
            content={editorContent}
            onPageClick={handlePageClick}
          />
        </div>
      </div>
    </div>
  );
}