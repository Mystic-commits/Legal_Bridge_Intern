/**
 * Document Statistics Utilities
 * Calculate word count, character count, and reading time
 */

/**
 * Count words in HTML content
 */
export function countWords(html: string): number {
    // Strip HTML tags and count words
    const text = html.replace(/<[^>]*>/g, ' ');
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    return words.length;
}

/**
 * Count characters in HTML content (excluding HTML tags)
 */
export function countCharacters(html: string): number {
    const text = html.replace(/<[^>]*>/g, '');
    return text.length;
}

/**
 * Estimate reading time in minutes
 * Average reading speed: 200-250 words per minute
 */
export function estimateReadingTime(wordCount: number): number {
    const wordsPerMinute = 225;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return Math.max(1, minutes); // Minimum 1 minute
}

/**
 * Format reading time for display
 */
export function formatReadingTime(minutes: number): string {
    if (minutes === 1) return '1 min read';
    if (minutes < 60) return `${minutes} min read`;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (remainingMinutes === 0) {
        return hours === 1 ? '1 hour read' : `${hours} hours read`;
    }

    return `${hours}h ${remainingMinutes}m read`;
}

/**
 * Format number with commas
 */
export function formatNumber(num: number): string {
    return num.toLocaleString();
}
