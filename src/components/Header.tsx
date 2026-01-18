/**
 * Header Component
 * Professional header with LegalBridge branding
 */

export function Header() {
  return (
    <header className="no-print bg-white border-b border-gray-200 shadow-sm animate-slide-in">
      <div className="w-full px-6 py-4">
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            LegalBridge Document Editor
          </h1>
          <p className="text-xs text-gray-500 font-medium mt-1">
            Professional Legal Document Drafting with Real-Time Pagination
          </p>
        </div>
      </div>
    </header>
  );
}
