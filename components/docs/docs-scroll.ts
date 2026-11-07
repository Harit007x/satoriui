/**
 * Id of the docs content column. From lg up it is the page's scroll area
 * (the shell itself never scrolls), so anything that follows the reader's
 * scroll on a docs page should watch this element rather than the window.
 * Kept in a plain module so server components can import the string.
 */
export const DOCS_SCROLL_ID = "docs-content";
