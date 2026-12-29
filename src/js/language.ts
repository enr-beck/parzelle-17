/* Sprache des Spiels. Deutsch ist die Grundlage, Englisch legt sich darüber: Fehlt eine Übersetzung, erscheint der deutsche Text.
   Beim ersten Aufruf entscheidet die bevorzugte Sprache des Browsers, danach gilt die Wahl auf dem Startbildschirm. */
import { TEXTS as TEXTS_DE } from "./texts/texts.js";
import { TEXT_POOL as TEXT_POOL_DE } from "./texts/conversations.js";
import { SEASON_TEXTS as SEASON_TEXTS_DE } from "./texts/season-texts.js";
import { SECOND_YEAR as SECOND_YEAR_DE } from "./texts/second-year.js";
import { UI as UI_DE } from "./texts/ui.js";
import { TEXTS_EN } from "./texts/en/texts.js";
import { TEXT_POOL_EN } from "./texts/en/conversations.js";
import { SEASON_TEXTS_EN } from "./texts/en/season-texts.js";
import { SECOND_YEAR_EN } from "./texts/en/second-year.js";
import { UI_EN } from "./texts/en/ui.js";

const KEY = "parzelle17.language", LANGUAGES = ["de", "en"];

function detect() {
  let saved = null, played = false;
  try { saved = localStorage.getItem(KEY); played = Object.keys(localStorage).some(k => k.startsWith("parzelle17.")); } catch (e) { /* ohne Speicher spielbar */ }
  if (LANGUAGES.includes(saved)) return saved;
  // Wer schon gespielt hat, als es nur Deutsch gab, behält Deutsch. Alle anderen Browsersprachen bekommen Englisch.
  const language = played ? "de" : (navigator.languages || [navigator.language]).map(l => l.slice(0, 2).toLowerCase()).find(l => LANGUAGES.includes(l)) || "en";
  remember(language); return language;
}
function remember(language) { try { localStorage.setItem(KEY, language); } catch (e) { /* ohne Speicher spielbar */ } }

/* Texte und Funktionen ersetzen, alles andere (Bilder, Bedingungen, Punkte) bleibt aus der deutschen Fassung */
const overlay = (de, en) => en === undefined ? de
  : Array.isArray(de) ? de.map((x, i) => overlay(x, en[i]))
  : de && typeof de === "object" ? Object.fromEntries(Object.entries(de).map(([k, x]) => [k, overlay(x, en[k])])) : en;

export const LANGUAGE = detect();
const localize = (de, en) => LANGUAGE === "en" ? overlay(de, en) : de;
export const TEXTS = localize(TEXTS_DE, TEXTS_EN), TEXT_POOL = localize(TEXT_POOL_DE, TEXT_POOL_EN);
export const SEASON_TEXTS = localize(SEASON_TEXTS_DE, SEASON_TEXTS_EN), UI = localize(UI_DE, UI_EN), SECOND_YEAR = localize(SECOND_YEAR_DE, SECOND_YEAR_EN);

/* Der Spielstand enthält keine Texte und wird beim Verlassen der Seite gespeichert */
export const otherLanguage = LANGUAGE === "en" ? "de" : "en";
export function switchLanguage() { remember(otherLanguage); location.reload(); }

/* Feste Texte aus index.html */
document.documentElement.lang = LANGUAGE;
document.querySelectorAll("[data-text]").forEach(e => { e.textContent = UI.page[e.dataset.text]; });
document.querySelectorAll("[data-label]").forEach(e => e.setAttribute("aria-label", UI.page[e.dataset.label]));
