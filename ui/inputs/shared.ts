// Helpers the input components share: an item's cell, its title key, a safe link.
import type { AskFieldView } from '../types.js';

/** A checklist value longer than this gets a line of its own. */
export const LONG = 40;

/** A checklist / links item's cell: `key` of an object, or the item itself. */
export const cell = (item: unknown, key?: string): string => {
  const v = key && item && typeof item === 'object' ? (item as Record<string, unknown>)[key] : item;
  return v === undefined || v === null ? '' : typeof v === 'string' ? v : typeof v === 'number' || typeof v === 'boolean' ? String(v) : JSON.stringify(v);
};

export const safeLink = (u: string) => (/^https?:\/\//i.test(u) ? u : undefined);

/** The key an item is named by: titleKey, the first column, or `title` / `name`. */
export const titleKeyOf = (f: Pick<AskFieldView, 'titleKey' | 'columns'>, item: unknown) =>
  f.titleKey ?? f.columns?.[0]?.key ?? (item && typeof item === 'object' ? ['title', 'name', 'label'].find((k) => k in (item as object)) : undefined);
