import { useEffect } from 'react';

interface KeyboardShortcutsProps {
    isOpen: boolean;
    onClose: () => void;
}

export function KeyboardShortcuts({ isOpen, onClose }: KeyboardShortcutsProps) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
            <div
                className="glass-strong w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="px-6 py-4 border-b border-slate-200/50 flex items-center justify-between bg-slate-50/50">
                    <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                        Keyboard Shortcuts
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-slate-200 rounded-full transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                <div className="p-6 grid grid-cols-2 gap-6">
                    <ShortcutGroup title="Formatting">
                        <ShortcutItem keys={['Ctrl', 'B']} label="Bold" />
                        <ShortcutItem keys={['Ctrl', 'I']} label="Italic" />
                        <ShortcutItem keys={['Ctrl', 'U']} label="Underline" />
                        <ShortcutItem keys={['Ctrl', 'Shift', 'X']} label="Strikethrough" />
                    </ShortcutGroup>

                    <ShortcutGroup title="Lists & Tables">
                        <ShortcutItem keys={['Ctrl', 'Shift', '7']} label="Ordered List" />
                        <ShortcutItem keys={['Ctrl', 'Shift', '8']} label="Bullet List" />
                        <ShortcutItem keys={['Tab']} label="Indent Table / List" />
                        <ShortcutItem keys={['Shift', 'Tab']} label="Outdent" />
                    </ShortcutGroup>

                    <ShortcutGroup title="Hierarchy">
                        <ShortcutItem keys={['Ctrl', 'Alt', '1']} label="Heading 1" />
                        <ShortcutItem keys={['Ctrl', 'Alt', '2']} label="Heading 2" />
                        <ShortcutItem keys={['Ctrl', 'Alt', '3']} label="Heading 3" />
                        <ShortcutItem keys={['Ctrl', 'Alt', '0']} label="Normal Text" />
                    </ShortcutGroup>

                    <ShortcutGroup title="System">
                        <ShortcutItem keys={['Ctrl', 'Z']} label="Undo" />
                        <ShortcutItem keys={['Ctrl', 'Y']} label="Redo" />
                        <ShortcutItem keys={['Ctrl', 'P']} label="Print / Export" />
                        <ShortcutItem keys={['/']} label="Search" />
                    </ShortcutGroup>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/50 text-center text-xs text-slate-500">
                    Pro Tip: Use <code className="bg-slate-200 px-1 rounded">Tab</code> to navigate between table cells quickly.
                </div>
            </div>
        </div>
    );
}

function ShortcutGroup({ title, children }: { title: string, children: React.ReactNode }) {
    return (
        <div className="space-y-3">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{title}</h3>
            <div className="space-y-2">{children}</div>
        </div>
    );
}

function ShortcutItem({ keys, label }: { keys: string[], label: string }) {
    return (
        <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">{label}</span>
            <div className="flex gap-1">
                {keys.map((key, i) => (
                    <kbd key={i} className="min-w-[20px] px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[10px] font-bold text-slate-700 shadow-sm">
                        {key}
                    </kbd>
                ))}
            </div>
        </div>
    );
}
