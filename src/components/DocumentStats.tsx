/**
 * DocumentStats Component
 * Display real-time document statistics
 */

import { useMemo } from 'react';
import { countWords, countCharacters, estimateReadingTime, formatReadingTime, formatNumber } from '../utils/documentStats';

interface DocumentStatsProps {
    content: string;
    pageCount: number;
}

export function DocumentStats({ content, pageCount }: DocumentStatsProps) {
    const stats = useMemo(() => {
        const words = countWords(content);
        const characters = countCharacters(content);
        const readingTime = estimateReadingTime(words);

        return {
            words,
            characters,
            readingTime: formatReadingTime(readingTime),
        };
    }, [content]);

    return (
        <div className="flex items-center gap-3 flex-wrap">
            {/* Pages */}
            <div className="stat-badge">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                </svg>
                <span className="stat-value">{pageCount}</span>
                <span className="stat-label">{pageCount === 1 ? 'Page' : 'Pages'}</span>
            </div>

            {/* Words */}
            <div className="stat-badge">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M4 7V4h16v3" />
                    <path d="M9 20h6" />
                    <path d="M12 4v16" />
                </svg>
                <span className="stat-value">{formatNumber(stats.words)}</span>
                <span className="stat-label">Words</span>
            </div>

            {/* Characters */}
            <div className="stat-badge">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <polyline points="4 7 4 4 20 4 20 7" />
                    <line x1="9" y1="20" x2="15" y2="20" />
                    <line x1="12" y1="4" x2="12" y2="20" />
                </svg>
                <span className="stat-value">{formatNumber(stats.characters)}</span>
                <span className="stat-label">Chars</span>
            </div>

            {/* Reading Time */}
            <div className="stat-badge">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                </svg>
                <span className="stat-value">{stats.readingTime}</span>
            </div>
        </div>
    );
}
