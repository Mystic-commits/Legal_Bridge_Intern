/**
 * Page Geometry Constants
 * 
 * A4 paper dimensions using W3C CSS standard (96 DPI).
 * 1 CSS inch = 96 CSS pixels (ensures WYSIWYG print behavior)
 */

export const CSS_DPI = 96;

// A4 paper: 8.27" x 11.69" (ISO 216)
export const A4_WIDTH_PX = 794;   // 8.27 * 96 = 793.92
export const A4_HEIGHT_PX = 1122; // 11.69 * 96 = 1122.24

// 1-inch margins
export const PAGE_MARGIN_PX = 96; // 1 CSS inch = 96px

// Content area (page minus margins)
export const CONTENT_WIDTH_PX = A4_WIDTH_PX - (PAGE_MARGIN_PX * 2);   // 602px
export const CONTENT_HEIGHT_PX = A4_HEIGHT_PX - (PAGE_MARGIN_PX * 2); // 930px

// Visual spacing between pages
export const PAGE_GAP_PX = 24;
