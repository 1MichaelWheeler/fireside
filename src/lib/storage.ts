import type { LessonLength, SavedLesson, Tone } from "../types";

export const API_KEY_STORAGE = "fireside.xaiApiKey";
const HISTORY_KEY = "fireside.history";
const PREFS_KEY = "fireside.prefs";
const HISTORY_LIMIT = 40;

export type Prefs = {
  ages: number[];
  length: LessonLength;
  tone: Tone;
};

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function browserStorage(): StorageLike | null {
  try {
    if (typeof localStorage === "undefined") return null;
    const probe = "__fireside_probe";
    localStorage.setItem(probe, "1");
    localStorage.removeItem(probe);
    return localStorage;
  } catch {
    return null;
  }
}

export function readApiKey(storage: StorageLike | null = browserStorage()): string {
  return storage?.getItem(API_KEY_STORAGE)?.trim() ?? "";
}

export function writeApiKey(key: string, storage: StorageLike | null = browserStorage()): void {
  if (!storage) return;
  const trimmed = key.trim();
  if (!trimmed) storage.removeItem(API_KEY_STORAGE);
  else storage.setItem(API_KEY_STORAGE, trimmed);
}

export function readHistory(storage: StorageLike | null = browserStorage()): SavedLesson[] {
  if (!storage) return [];
  const raw = storage.getItem(HISTORY_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSavedLesson).slice(0, HISTORY_LIMIT);
  } catch {
    return [];
  }
}

export function writeHistory(items: SavedLesson[], storage: StorageLike | null = browserStorage()): SavedLesson[] {
  const next = items.slice(0, HISTORY_LIMIT);
  storage?.setItem(HISTORY_KEY, JSON.stringify(next));
  return next;
}

export function rememberLesson(item: SavedLesson, storage: StorageLike | null = browserStorage()): SavedLesson[] {
  const existing = readHistory(storage).filter((saved) => saved.id !== item.id);
  return writeHistory([item, ...existing], storage);
}

export function forgetLesson(id: string, storage: StorageLike | null = browserStorage()): SavedLesson[] {
  return writeHistory(
    readHistory(storage).filter((item) => item.id !== id),
    storage,
  );
}

export function readPrefs(storage: StorageLike | null = browserStorage()): Prefs {
  const fallback: Prefs = { ages: [], length: 30, tone: "deeper" };
  if (!storage) return fallback;
  const raw = storage.getItem(PREFS_KEY);
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as Partial<Prefs>;
    const ages = Array.isArray(parsed.ages)
      ? parsed.ages.filter((age) => typeof age === "number" && age > 0 && age < 120).slice(0, 12)
      : [];
    const length = parsed.length === 15 || parsed.length === 30 || parsed.length === 45 ? parsed.length : 30;
    const tone = parsed.tone === "simple" || parsed.tone === "deeper" ? parsed.tone : "deeper";
    return { ages, length, tone };
  } catch {
    return fallback;
  }
}

export function writePrefs(prefs: Prefs, storage: StorageLike | null = browserStorage()): void {
  storage?.setItem(PREFS_KEY, JSON.stringify(prefs));
}

function isSavedLesson(value: unknown): value is SavedLesson {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<SavedLesson>;
  return Boolean(record.id && record.lesson && record.meta && (record.source === "grok" || record.source === "sample"));
}
