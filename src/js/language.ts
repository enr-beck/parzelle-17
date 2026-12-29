/* Sprache des Spiels. Deutsch ist die Grundlage, Englisch legt sich darüber: Fehlt eine Übersetzung, erscheint der deutsche Text.
   Beim ersten Aufruf entscheidet die bevorzugte Sprache des Browsers, danach gilt die Wahl auf dem Startbildschirm. */
import { TEXTS as TEXTS_DE } from "./texts/texts.ts";
import { TEXT_POOL as TEXT_POOL_DE } from "./texts/conversations.ts";
import { SEASON_TEXTS as SEASON_TEXTS_DE } from "./texts/season-texts.ts";
import { SECOND_YEAR as SECOND_YEAR_DE } from "./texts/second-year.ts";
import { UI as UI_DE } from "./texts/ui.ts";
import { TEXTS_EN } from "./texts/en/texts.ts";
import { TEXT_POOL_EN } from "./texts/en/conversations.ts";
import { SEASON_TEXTS_EN } from "./texts/en/season-texts.ts";
import { SECOND_YEAR_EN } from "./texts/en/second-year.ts";
import { UI_EN } from "./texts/en/ui.ts";
import type { Language, Translation } from "./types.ts";

const KEY = "parzelle17.language", LANGUAGES: readonly unknown[] = ["de", "en"] satisfies Language[];
const isLanguage = (x: unknown): x is Language => LANGUAGES.includes(x);

function detect(): Language {
  let saved: string | null = null, played = false;
  try { saved = localStorage.getItem(KEY); played = Object.keys(localStorage).some(k => k.startsWith("parzelle17.")); } catch (e) { /* ohne Speicher spielbar */ }
  if (isLanguage(saved)) return saved;
  // Wer schon gespielt hat, als es nur Deutsch gab, behält Deutsch. Alle anderen Browsersprachen bekommen Englisch.
  const language = played ? "de" : (navigator.languages || [navigator.language]).map(l => l.slice(0, 2).toLowerCase()).find(isLanguage) || "en";
  remember(language); return language;
}
function remember(language: Language) { try { localStorage.setItem(KEY, language); } catch (e) { /* ohne Speicher spielbar */ } }

/* Texte und Funktionen ersetzen, alles andere (Bilder, Bedingungen, Punkte) bleibt aus der deutschen Fassung. Dass beide gleich aufgebaut sind, prüft Translation */
type Branch = Record<string | number, unknown>;
const overlay = (de: unknown, en: unknown): unknown => en === undefined ? de
  : Array.isArray(de) ? de.map((x: unknown, i) => overlay(x, (en as Branch)[i]))
  : de && typeof de === "object" ? Object.fromEntries(Object.entries(de).map(([k, x]) => [k, overlay(x, (en as Branch)[k])])) : en;

export const LANGUAGE = detect();
const localize = <T>(de: T, en: Translation<T>): T => LANGUAGE === "en" ? overlay(de, en) as T : de;
export const TEXTS = localize(TEXTS_DE, TEXTS_EN), TEXT_POOL = localize(TEXT_POOL_DE, TEXT_POOL_EN);
export const SEASON_TEXTS = localize(SEASON_TEXTS_DE, SEASON_TEXTS_EN), UI = localize(UI_DE, UI_EN), SECOND_YEAR = localize(SECOND_YEAR_DE, SECOND_YEAR_EN);

/* Der Spielstand enthält keine Texte und wird beim Verlassen der Seite gespeichert */
export const otherLanguage = LANGUAGE === "en" ? "de" : "en";
export function switchLanguage() { remember(otherLanguage); location.reload(); }

/* Feste Texte aus index.html */
document.documentElement.lang = LANGUAGE;
document.querySelectorAll<HTMLElement>("[data-text]").forEach(e => { e.textContent = UI.page[e.dataset.text as keyof typeof UI.page]; });
document.querySelectorAll<HTMLAnchorElement>("[data-legal]").forEach(e => { const page = e.dataset.legal as keyof typeof UI.legal; e.textContent = UI.legal[page]; e.href = `https://www.softcapgames.com/${LANGUAGE}/${page}/`; e.target = "_blank"; e.rel = "noopener"; }); // eigener Tab: Sonst wird aus der installierten App die Website
document.querySelectorAll<HTMLElement>("[data-label]").forEach(e => e.setAttribute("aria-label", UI.page[e.dataset.label as keyof typeof UI.page]));
