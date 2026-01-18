/**
 * PageNumber Component
 * Display page numbers at the bottom of each page
 */

interface PageNumberProps {
    pageNumber: number;
    totalPages: number;
}

export function PageNumber({ pageNumber }: PageNumberProps) {
    return (
        <div className="no-print absolute bottom-4 right-8 text-[11px] font-medium text-slate-400 select-none">
            {pageNumber}
        </div>
    );
}
