// The books the atlas and its cards are drawn from (data/books.json), and how they are cited.
import { esc } from './html';
import booksJson from '../data/books.json';

export interface Book {
  author: string;
  /** The author's surname, as cited. */
  short: string;
  title: string;
  shortTitle: string;
  publisher: string;
  year: number;
  lastChapter: number;
  /** Chapters cited by name rather than number (an Introduction, an Epilogue). */
  chapterNames: Record<string, string>;
}

/** Chapters of one book to read alongside an era, e.g. { book: "townsend", chapters: "chs. 4–5" }. */
export interface Reading {
  book: string;
  chapters: string;
}

export const BOOKS = booksJson as Record<string, Book>;
/** The book a card comes from when it does not say. */
export const DEFAULT_BOOK = 'gillingham';

export function chapterName(bookId: string | undefined, chapter: number | undefined): string {
  if (chapter === undefined) return '';
  return BOOKS[bookId ?? DEFAULT_BOOK]?.chapterNames[String(chapter)] ?? `ch. ${chapter}`;
}

/** "Townsend, <cite>Fifth Sun</cite>, ch. 4": where a card's fact comes from. */
export function cardSource(bookId: string | undefined, chapter: number | undefined): string {
  const book = BOOKS[bookId ?? DEFAULT_BOOK];
  if (!book) return '';
  const ch = chapterName(bookId, chapter);
  return `${esc(book.short)}, <cite>${esc(book.shortTitle)}</cite>${ch ? `, ${esc(ch)}` : ''}`;
}

/** An era's readings in full ("Gillingham, <cite>Mexico: A 500-Year History</cite>, ch. 1; …") or briefly ("Gillingham ch. 1 · Townsend chs. 4–5"). */
export function readingHtml(readings: Reading[] | undefined, form: 'full' | 'brief'): string {
  return (readings ?? []).filter((r) => BOOKS[r.book]).map((r) => {
    const book = BOOKS[r.book];
    return form === 'full' ? `${esc(book.short)}, <cite>${esc(book.title)}</cite>, ${esc(r.chapters)}` : `${esc(book.short)}: ${esc(r.chapters)}`;
  }).join(form === 'full' ? '; ' : ' · ');
}
