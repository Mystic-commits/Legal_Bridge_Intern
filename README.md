# Professional Legal Document Editor with Real-Time Pagination

A high-fidelity, Tiptap-based document editor designed for legal professionals. This application provides a seamless, Google Docs-style pagination experience with real-time content measurement and professional legal branding.

## 🚀 Key Features

- **Real-Time Pagination** - Visual page breaks and numbers update dynamically as you type.
- **Print-Direct Accuracy** - A4 layout with 1-inch margins, ensuring what you see matches the final PDF export.
- **Professional Legal Theme** - A custom-built design system featuring deep blue and gold accents, glassmorphism UI, and smooth animations.
- **Document Intelligence** - Real-time statistics including word count, character count, and estimated reading time.
- **Advanced Formatting** - Support for tables, mixed headings, lists, and standardized legal typography.
- **Productivity Tools** - Integrated keyboard shortcuts modal, visual ruler, and a multipage preview sidebar.

## 🛠️ Technical Implementation

### The Pagination Challenge
Pagination in rich text editors is notoriously difficult because browser layout and DOM models are inherently continuous. This project implements a **DOM-Based Measurement Approach**:

1.  **Single-Editor Architecture**: Unlike multi-editor approaches that break selection and undo stacks, this editor uses a single Tiptap instance.
2.  **Logical Paper Unit**: 1 CSS inch is mapped to 96px (DPI standard), ensuring physical A4 dimensions (794px x 1123px).
3.  **ScrollHeight Measurement**: We measure actual rendered height after browser layout, which is the only 100% accurate source of truth for line-wrapping, font metrics, and formatting.
4.  **Visual Overlays**: Page breaks and numbering are rendered as absolutely-positioned overlays. This prevents "recalculation loops" that occur when inserting nodes into the document model.
5.  **Performance Optimization**: Content measurement is debounced (100ms) to ensure a fluid typing experience without lag.

### Why This Solution?
- **Preserves Native Behavior**: Unified selection, continuous scroll, and a single undo/redo stack.
- **No Document Pollution**: The underlying HTML/JSON remains clean and standard-compliant.
- **Infinite Scalability**: Handles documents of many pages with consistent performance.

## 📦 Getting Started

### Prerequisites
- Node.js (v18.0 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone [your-repo-link]

# Install dependencies
npm install

# Start development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

- `src/components/` - Modern UI components including `Editor`, `Toolbar`, `Header`, and `DocumentStats`.
- `src/hooks/` - `useEditorHeight` for DOM measurement logic.
- `src/utils/` - Pagination and document statistics calculation.
- `src/constants/` - A4 geometry and standard DPI definitions.
- `src/index.css` - Custom design system for the legal theme.

## ⚖️ Assignment Focus
Developed as part of the **LegalBridge Software Assignment**, this project specifically addresses the technical requirements for real-time document pagination and print-accurate visualization for USCIS submission drafting.

### Differentiators Added
- **Legal Context**: Pre-populated with a National Interest Waiver (NIW) cover letter template.
- **Premium UI**: Implemented a professional "Firm Portal" aesthetic using modern web design principles.
- **Keyboard Efficiency**: Custom shortcuts modal to facilitate rapid legal drafting.

## 🚀 Future Improvements
1. **Node-Level Measurement**: Implementing per-block measurement to support "Keep with Next" logic for headings.
2. **Header/Footer Editing**: Specialized zones for dynamic headers and footers across all pages.
3. **Advanced Export**: Direct PDF generation using `html-pdf` on the backend for absolute layout control.

---
Built with ❤️ for LegalBridge.
