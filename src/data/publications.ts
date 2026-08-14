/**
 * PUBLICATIONS DATA — verified aggregate statistics only.
 *
 * Source: https://sites.google.com/view/mchowdhury (Career Highlights)
 *
 * Verified counts:
 *   - 225+ peer-reviewed journal publications
 *   - 30+ conference articles
 *   - 3 edited books
 *   - 14 book chapters
 *   - 9 patents
 *
 * Individual publication titles, authors, and venues were NOT
 * extractable from the source site (its publication subpages
 * returned 404 via automated extraction and likely require
 * JavaScript-rendered embedded documents).
 *
 * To populate with verified publications, fetch from:
 *   - Google Scholar profile (linked in profile.ts)
 *   - ORCID public record
 *   - Scopus author profile
 *   - Crossref API
 *
 * Per the strict no-fabrication policy for academic information,
 * the array below is intentionally EMPTY. The UI shows a clean
 * "awaiting verified data" state when no publications are loaded.
 */

export type PublicationType =
  | "journal"
  | "conference"
  | "book"
  | "book-chapter"
  | "patent";

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  venueType: PublicationType;
  year: number;
  researchArea: string;
  doi?: string;
  url?: string;
  abstract?: string;
  featured?: boolean;
}

export const publicationTypeLabels: Record<PublicationType, string> = {
  journal: "Journal Article",
  conference: "Conference Paper",
  book: "Edited Book",
  "book-chapter": "Book Chapter",
  patent: "Patent",
};

export const publicationTypeColors: Record<PublicationType, string> = {
  journal: "teal",
  conference: "cyan",
  book: "gold",
  "book-chapter": "maroon",
  patent: "navy",
};

/**
 * Verified publication statistics — used for impact section.
 */
export const publicationStats = {
  journal: 225,
  journalLabel: "225+",
  conference: 30,
  conferenceLabel: "30+",
  books: 3,
  bookChapters: 14,
  patents: 9,
};

/**
 * Publications array — intentionally empty.
 *
 * Populate from Google Scholar / ORCID / Scopus to enable the
 * full publication explorer. The UI gracefully handles the
 * empty state with a clean placeholder.
 */
export const publications: Publication[] = [];

/**
 * Filterable research areas derived from the research data file.
 */
export const publicationYears: number[] = [];
