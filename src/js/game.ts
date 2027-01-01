/* Spiellogik, Bedienung, Dialoge */
import { BALANCE } from "./balance.ts";
import { LANGUAGE, TEXTS, TEXT_POOL, SEASON_TEXTS as FIRST_YEAR_TEXTS, SECOND_YEAR, UI, otherLanguage, switchLanguage } from "./language.ts";
import { MAP, Draw, type Ctx, type Particle, type Point, type PumpkinLook } from "./graphics.ts";
import { PATH, DrawPath } from "./path.ts";
import { createAmbience, soundscape, playCan, playShears, type Ambience } from "./sound.ts";
import { drawCertificate, toFile, canShare, share, type Certificate, type CertificateRow } from "./certificate.ts";
import { arrived } from "./address.ts";
import { pack, unpack, fromCode, handOver, download, type TransferContent, type TransferFile } from "./transfer.ts";
import { unread, markRead } from "./changelog.ts";
import { newsPages, newsHtml } from "./news.ts";
import { composureGame, createStage, hedgeGame, rootGame, scaleGame, stampGame, gradeOf, type GameModel, type Stage } from "./minigames.ts";
import type {
  AppealChoice, BaseCropId, BookId, Crop, CropId, Decor, DecorId, DialogImage, DraftId, DraftValues, DutyChoice, EasingId, Ending, EndingText, Field, FiledSeasonWeek, FiledWeek, FirstEnding, FirstYearEndings, FindChoice, FindId, FindsOfWeek, GameState, GossipId,
  DutyValues, Mode, MondayKind, Neighbor, NeighborId, NoticeEffectId, NoticeEffects, NoticeEffectValues, Outcome, PaceId, Page, PastYear, PumpkinFate, Range, Records, RuleId, RuleValues, SceneAnswer, SeasonSettings, SeasonTexts,
  Season, SecondEnding, SecondFinale, SecondSeason, SecondYearEndings, SoundKind, SoundMode, Talk, ToolId, UnlockId, WeekTexts, Year, YearSettings, YearSummary, WeightId,
} from "./types.ts";

/* ---------- Typen ---------- */
/* disabled: gesperrt, h: Zusatz, stay: Dialog bleibt offen */
interface Option { t: string; h?: string; disabled?: boolean; stay?: boolean; f?: (() => unknown) | null }
interface DialogContent { title: string; text: string; image?: DialogImage; options: Option[] }
interface PageTurn { title?: string; options?: Option[]; end?: () => void }
interface Card { id: Mode; title: string; text: string; image: (c: Ctx) => void; status?: string | false; choices: [first: Option, second?: Option] }
/* Was vor den Füßen oder unter dem Zeiger liegt */
type PlotTarget = { type: "field"; i: number } | { type: "lawn"; i: number };
type Target = PlotTarget | { type: "neighbor"; i: number; id: NeighborId } | { type: "hedge"; x?: number } | { type: "fence"; y?: number }
  | { type: "hut" } | { type: "compost" } | { type: "gate" } | { type: "gap" } | { type: "kowalke" } | { type: "home" } | { type: "pathBench" };
/* Was E dort täte. f fehlt nur, wenn ok false ist */
interface Action { ok: boolean; t: string; free?: boolean; single?: boolean; loud?: boolean; warn?: string; f?: () => void }
interface Destination { x: number; y: number; z: Target | null; stuck: number; via?: { x: number; y: number } }
/* Werte für die Erklärung eines Aushangs mit Wirkung. Jede Wirkung nennt nur einen Teil davon */
interface EffectText { growth: number; usual: number; percent: number; portions: number; from: string; to: string }
/* Stand einer Regel: n für den Kommentar, loophole = Schlupfloch benutzt */
interface RuleResult { ok: boolean; n: number; t: string; loophole?: boolean }
type Rules = typeof BALANCE.EXTRA_RULES;
type Citations = Record<string, string[] | undefined>; // je Quelle: richtig und falsch wiedergegeben
interface Evaluation { v: boolean[]; n: number; count: number; outcome: Outcome }
interface Content { mode: unknown; week: GameState | null; season: GameState | null; records: Records | null } // aus einer Datei
type Grade = "neat" | "fair" | "sloppy";
interface FormResult { right: number; all: number; stamp: Grade; grade: Grade }
interface FormField { label: string; options: string[]; right: string | null }
type TextKind = "talks" | "notices";
type TextPart = "first" | "middle" | "last";
type Placed = [kind: DecorId, x: number, y: number];
type FundId = "table" | "pumpkin";
type Scored<T> = [value: T, order: number]; // zum Sortieren: kleinste Zahl zuerst
interface ToolButton extends HTMLButtonElement { price?: number }
interface OptionList extends HTMLElement { readonly children: HTMLCollectionOf<HTMLButtonElement>; readonly lastChild: HTMLButtonElement }
/* Elemente aus index.html, die mehr können als ein HTMLElement */
interface Elements { map: HTMLCanvasElement; portrait: HTMLCanvasElement; "save-file": HTMLInputElement; "dialog-options": OptionList }

(() => {
const CONFIG = BALANCE, M = MAP, WEEK_KEY = "parzelle17.week.v2", SEASON_KEY = "parzelle17.season.v2", FIELD_COUNT = M.COLS * M.ROWS;
const $ = <K extends string>(id: K) => document.getElementById(id) as K extends keyof Elements ? Elements[K] : HTMLElement;
/* Object.keys und Object.entries, die die Kennungen als Typ behalten */
const keysOf = <K extends string>(o: Partial<Record<K, unknown>>) => Object.keys(o) as K[], entriesOf = <K extends string, V>(o: Partial<Record<K, V>>) => Object.entries(o) as [K, V][];
const BASE_CROPS = keysOf<BaseCropId>(CONFIG.CROPS);
const CROP = { ...CONFIG.CROPS, ...CONFIG.SEASON.CROPS } as Record<CropId, Crop>, DECOR = CONFIG.SEASON.DECOR as Decor; let crops: CropId[] = BASE_CROPS; // crops = die gerade verfügbaren
/* Pachtjahre: SEASON und SEASON_TEXTS gelten für das Jahr des geladenen Standes (state.season.year, fehlt im ersten). updateCrops() stellt sie um.
   Jedes Jahr nennt nur, was vom ersten abweicht. Bei TEXT_GROUPS gilt das auch für die Einträge darin. */
const TEXT_GROUPS = ["verdicts", "monday", "donation", "finale"] as const, yearOf = (s: GameState | null): Year => s?.season?.year || 1;
const YEAR_TEXTS: Record<Year, SeasonTexts> = { 1: FIRST_YEAR_TEXTS, 2: { ...FIRST_YEAR_TEXTS, ...SECOND_YEAR.season, ...Object.fromEntries(TEXT_GROUPS.map(k => [k, { ...FIRST_YEAR_TEXTS[k], ...SECOND_YEAR.season[k] }])) } as unknown as SeasonTexts }; // die Einträge der TEXT_GROUPS sind hier schon ergänzt
const yearSettings: Partial<Record<Year, YearSettings>> = CONFIG.YEARS;
let SEASON: SeasonSettings = CONFIG.SEASON, SEASON_TEXTS: SeasonTexts = FIRST_YEAR_TEXTS;
const REQUIRED_FIELDS = Math.ceil(FIELD_COUNT * CONFIG.RULE_PLANTED_SHARE - 1e-9);
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x)), pick = <T>(a: readonly T[]): T => a[Math.random() * a.length | 0]!;
const { meters, money } = UI;
const fill = (t: string, o: Record<string, unknown>) => t.replace(/\{(\w+)\}/g, (_, k: string) => String(o[k]));
const clockTime = (m: number) => `${m / 60 | 0}:${String(m % 60 | 0).padStart(2, "0")}`;
Object.entries(UI.items).forEach(([id, names]) => Object.assign(CROP[id as CropId] || DECOR[id as DecorId], names)); // Namen in der gewählten Sprache
const isCrop = (x: UnlockId): x is CropId => !!CROP[x as CropId], isDecor = (x: UnlockId): x is DecorId => !!DECOR[x as DecorId], item = (x: UnlockId) => isCrop(x) ? CROP[x] : DECOR[x];
const quantity = (s: CropId, n: number) => `${n} ${n === 1 ? CROP[s].singular : CROP[s].plural}`;
const TOOLS = entriesOf<ToolId, string>(UI.tools); // Dekoration nur in der Saison

/* ---------- Spielstand ---------- */
let state: GameState, active = false, locked = false;
const newCounters = () => ({ red: 0, watering: 0, greeting: 0, afterHours: 0 }); // zählen je Woche, für die Nachträge
function newState(): GameState {
  const fields = Array.from({ length: FIELD_COUNT }, (): Field => ({ soil: "wild" }));
  const order = fields.map((_, i) => i); for (let i = FIELD_COUNT - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[order[i], order[j]] = [order[j]!, order[i]!]; }
  order.slice(0, CONFIG.THORN_FIELDS).forEach(i => fields[i]!.soil = "thorns");
  return { v: 2, finds: drawFinds(), phase: "playing", day: 1, clock: CONFIG.DAY_START, energy: CONFIG.ENERGY_PER_DAY, money: CONFIG.START_MONEY, fields,
    stock: Object.fromEntries(BASE_CROPS.map(s => [s, 0])) as GameState["stock"], hedge: CONFIG.HEDGE_START, disturbances: 0, relationship: CONFIG.RELATIONSHIP_START,
    talked: false, gifts: 0, compost: false, portions: 0, pumpkin: "unknown", // unknown, discovered, friend, leverage
    tool: "hoe", selectedCrop: "radish", x: 220, y: 330, steps: {}, extraRules: [], noticeEffects: {}, sources: [], counters: newCounters(), stats: { harvest: 0, gifts: 0, income: 0 } };
}
function save(always?: unknown) { if (state && (active || always === true)) try { localStorage.setItem(state.season ? SEASON_KEY : WEEK_KEY, JSON.stringify(state)); } catch (e) { /* ohne Speicher spielbar */ } }
/* Prüft, ob ein gelesener Stand zu dieser Fassung gehört. Was älteren Ständen noch fehlt, ergänzt load() */
function isSaved(x: unknown, key: string): x is GameState { const s = x as GameState | null; return !(!s || s.v !== 2 || s.fields.length !== FIELD_COUNT || (key === SEASON_KEY) !== !!s.season); }
function load(key = WEEK_KEY, text?: string): GameState | null { // text: Stand aus einer Datei statt aus dem Speicher
  try { const s: unknown = JSON.parse(String(text ?? localStorage.getItem(key))); if (!isSaved(s, key)) return null; s.extraRules = (s.extraRules || []).filter(id => EXTRA_RULES[id] && CONFIG.EXTRA_RULES[id]); s.counters = { ...newCounters(), ...s.counters }; s.texts = s.texts || FIRST_TEXTS();
    s.finds = s.finds || { hoed: 0, at: [] }; if (!isFind(s.finds.open)) delete s.finds.open;
    const granted = s.application?.granted; if (granted && (!CONFIG.APPLICATIONS.EASING[granted] || (EXTRA_RULES[granted as RuleId] && !s.extraRules.includes(granted as RuleId)))) s.application!.granted = null; // Regel gibt es nicht mehr
    s.noticeEffects = Object.fromEntries(Object.entries(s.noticeEffects || {}).filter(([, [id]]) => CONFIG.NOTICE_EFFECTS[id]));
    s.sources = s.sources || pastNotices(s); if (s.place === "path") { s.place = "garden"; s.x = M.GATE.x; s.y = M.GATE.y; } // auf dem Hauptweg geschlossen: Es geht am Gartentor weiter
    return s; } catch (e) { return null; }
}
/* Es liegt ein Stand da, der sich nicht laden lässt: beschädigt, aus einer anderen Fassung oder noch unter dem alten Schlüssel „…v1“ */
const OLD_KEYS: Record<string, string> = { [WEEK_KEY]: "parzelle17.v1", [SEASON_KEY]: "parzelle17.saison.v1" };
function isIncompatible(key: string) { try { return !load(key) && [key, OLD_KEYS[key]].some(k => localStorage.getItem(k!) !== null); } catch (e) { return false; } }
const isPlanted = (f: Field) => (f.crop || f.harvested) && !f.old; // old gibt es nur in der Saison: stammt aus einer früheren Woche
const plantedCount = () => state.fields.filter(isPlanted).length;
/* Aushang mit Wirkung: state.noticeEffects merkt sich je Tag [Kennung, Position des Textes]. Liefert die Werte aus balance.ts, wenn er heute gilt */
const noticeEffect = (id: NoticeEffectId): NoticeEffectValues | null => state.noticeEffects[state.day]?.[0] === id ? CONFIG.NOTICE_EFFECTS[id] : null;
const quietFrom = () => noticeEffect("heat")?.quietFrom ?? CONFIG.QUIET_FROM;
const isQuiet = () => state.clock >= quietFrom() && state.clock < CONFIG.QUIET_TO;
const choirSings = () => isQuiet() && state.clock >= (noticeEffect("choir")?.from ?? Infinity);
const isNoiseForbidden = () => isQuiet() && !choirSings();
const usualHedgeGrowth = () => state.season ? SEASON.HEDGE_GROWTH : CONFIG.HEDGE_GROWTH;
const hedgeGrowth = () => noticeEffect("heat")?.hedgeGrowth ?? usualHedgeGrowth() + (noticeEffect("rain")?.hedgeExtra ?? 0);
const draftBenefit = (id: RuleId, s = state): DraftValues | null | undefined => s.season && s.extraRules.includes(id) ? yearSettings[yearOf(s)]?.DRAFTS.KINDS[id as DraftId] : null; // Gegenleistung eines selbst erlassenen Nachtrags, solange er gilt
const salePrice = (s: CropId) => Math.ceil(CROP[s].sale * (noticeEffect("openDay")?.priceFactor ?? 1) * (draftBenefit("gifts")?.saleFactor ?? 1));
const seedPrice = (s: CropId) => state.freeSeeds ? 0 : Math.max(1, CROP[s].seed - (draftBenefit("cash")?.seed ?? 0));
const dayEnd = () => state.day >= CONFIG.DAYS ? CONFIG.INSPECTION_AT : CONFIG.DAY_END + (isPlaced("lantern") ? DECOR.lantern.minutes : 0);
const hasPractice = () => state.season!?.week >= SEASON.PRACTICE.fromWeek; // gleicht in der Saison den dritten Nachtrag aus
const maxEnergy = () => CONFIG.ENERGY_PER_DAY + (hasPractice() ? SEASON.PRACTICE.energy : 0) + (draftBenefit("afterHours")?.energy ?? 0) + (isPlaced("birdBath") ? DECOR.birdBath.energy : 0);
const compostPortions = () => CONFIG.COMPOST_PORTIONS + (hasPractice() ? SEASON.PRACTICE.compost : 0) + (draftBenefit("greeting")?.compost ?? 0) + (noticeEffect("compost")?.portions ?? 0);
const isRipe = (f: Field) => !!f.crop && f.growth! >= CROP[f.crop].days;
const changeRelationship = (d: number) => {
  if (!state.season) { state.relationship = clamp(state.relationship + d, 0, 100); return; }
  const limit = relationshipCap(), raised = state.relationship + (d > 0 ? Math.ceil(d * SEASON.RELATIONSHIP_FACTOR) : d);
  if (raised > limit && state.season.capAnnounced !== state.season.week) { state.season.capAnnounced = state.season.week; toast(fill(SEASON_TEXTS.limit, { week: state.season.week })); }
  state.relationship = clamp(raised, 0, limit);
};
const hasLeverage = (s: GameState) => s.pumpkin === "leverage" && !s.season?.leverageUsed; // in der Saison wirkt der Kürbis nur einmal
const relationshipWord = (b: number) => UI.relationship[[15, 35, CONFIG.RELATIONSHIP_LENIENT, 85].filter(x => b >= x).length]!;

/* ---------- Zusatzregeln ---------- */
/* Jede liefert ok, Anzeige t, n für den Kommentar, optional loophole (Schlupfloch benutzt). e = Lockerung durch einen genehmigten Antrag, sonst 0 */
const RED_CROPS: CropId[] = ["radish", "tomato"];
const bedCount = (s: GameState, a: CropId) => s.fields.filter(f => f.crop === a).length;
const unevenPairs = (s: GameState) => s.fields.filter((f, i) => i % M.COLS < M.COLS / 2 && f.crop !== s.fields[i + M.COLS - 1 - 2 * (i % M.COLS)]!.crop).length; // Feldpaare, die links und rechts nicht dieselbe Sorte tragen
const EXTRA_RULES: { [K in RuleId]: (s: GameState, w: Rules[K], e: number) => RuleResult } = {
  even: (s, w, e) => { const n = bedCount(s, "tomato"); return { ok: n >= w.atLeast && (!!e || n % 2 === 0), n, t: (e ? UI.rules.eased : UI.rules).even(n, w.atLeast) }; },
  red: (s, w, e) => { const n = s.counters.red; return { ok: n <= e, n, t: e ? UI.rules.eased.red(n, w.day, e) : UI.rules.red(n, w.day) }; },
  variety: (s, w, e) => { const n = BASE_CROPS.filter(a => bedCount(s, a)).length, min = BASE_CROPS.length - e; return { ok: n >= min, n, t: UI.rules[s.season ? "varietySeason" : "variety"](n, min) }; },
  edge: (s, w, e) => { const n = s.fields.filter((f, i) => i % M.COLS === M.COLS - 1 && isPlanted(f)).length; return { ok: n >= M.ROWS - e, n, t: UI.rules.edge(n, M.ROWS - e) }; },
  neighbors: (s, w, e) => {
    let n = 0; const pair = (a: CropId | undefined, b: CropId | undefined) => (a === "lettuce" && b === "radish") || (a === "radish" && b === "lettuce");
    s.fields.forEach((f, i) => { if (i % M.COLS < M.COLS - 1 && pair(f.crop, s.fields[i + 1]!.crop)) n++; if (i + M.COLS < FIELD_COUNT && pair(f.crop, s.fields[i + M.COLS]!.crop)) n++; });
    return { ok: n <= e, n, loophole: !bedCount(s, "lettuce") || !bedCount(s, "radish"), t: e ? UI.rules.eased.neighbors(n, e) : UI.rules.neighbors(n) };
  },
  privacy: (s, w, e) => ({ ok: s.hedge >= w.min - e, n: s.hedge, t: UI.rules.privacy(w.min - e) }),
  cash: (s, w, e) => ({ ok: s.money <= w.max + e, n: s.money, loophole: crops.reduce((a, x) => a + s.stock[x] * CROP[x].sale, 0) >= 12, t: UI.rules.cash(s.money, w.max + e) }),
  watering: (s, w, e) => { const n = s.counters.watering; return { ok: n <= w.allowed + e, n, t: UI.rules.watering(n, w.to / 60, w.allowed + e) }; },
  gifts: (s, w, e) => { const n = s.stats.gifts; return { ok: n <= e, n, loophole: s.pumpkin === "friend" || s.pumpkin === "leverage", t: e ? UI.rules.eased.gifts(n, e) : UI.rules.gifts(n) }; },
  showBasket: (s, w, e) => { const n = crops.reduce((a, x) => a + s.stock[x], 0); return { ok: n >= w.pieces - e, n, t: UI.rules.showBasket(n, w.pieces - e) }; },
  symmetry: (s, w, e) => { const n = unevenPairs(s); return { ok: n <= e, n, loophole: !s.fields.some(f => f.crop), t: e ? UI.rules.eased.symmetry(n, e) : UI.rules.symmetry(n) }; },
  greeting: (s, w, e) => { const n = s.counters.greeting, min = s.day - e; return { ok: n >= min, n: s.day - n, t: UI.rules.greeting(n, min) }; }, // rot, bis das heutige Gespräch geführt ist
  afterHours: (s, w, e) => { const n = s.counters.afterHours; return { ok: n <= w.allowed + e, n, t: UI.rules.afterHours(n, w.from / 60, w.allowed + e) }; },
};
const extraRuleIds = keysOf<RuleId>(EXTRA_RULES).filter(id => CONFIG.EXTRA_RULES[id]);
const check = <K extends RuleId>(id: K, s = state): RuleResult => EXTRA_RULES[id](s, CONFIG.EXTRA_RULES[id], easing(id, s));
/* Genehmigter Antrag der Woche: so weit lockert er die Regel id. hedge, squares und quiet sind die drei Grundregeln */
const easing = (id: EasingId, s = state): number => s.application?.granted === id && CONFIG.APPLICATIONS.EASING[id] || 0;
const hedgeLimit = (s = state) => CONFIG.RULE_HEDGE_MAX + (draftBenefit("privacy", s)?.hedge ?? 0), hedgeMax = (s = state) => hedgeLimit(s) + easing("hedge", s), requiredFields = (s = state) => REQUIRED_FIELDS - easing("squares", s), disturbancesMax = (s = state) => CONFIG.RULE_DISTURBANCES_MAX + easing("quiet", s);
const ruleValues = (id: RuleId) => { const w: RuleValues = CONFIG.EXTRA_RULES[id]; return { ...w, min: w.min && meters(w.min), to: w.to && UI.hour(clockTime(w.to)), from: w.from && UI.hour(clockTime(w.from)) }; }; // für die Texte
const applies = (id: RuleId) => state.extraRules.includes(id);
const isAfterHours = () => applies("afterHours") && state.clock >= CONFIG.EXTRA_RULES.afterHours.from;
const amendmentHtml = (s: GameState) => s.extraRules.length ? `<div class="amendment"><b>${TEXTS.amendments}</b><ul>${s.extraRules.map(id => `<li>${fill(TEXTS.extraRules[id].rule, ruleValues(id))}${s.season && s.extraRules.length > 1 && id === s.extraRules[s.extraRules.length - 1] ? ` <b>(${SEASON_TEXTS.newAmendment})</b>` : ""}${draftBenefit(id, s) ? `<br><span class="good">${UI.drafts.benefit} ${benefitText(id as DraftId)}</span>` : ""}</li>`).join("")}</ul></div>` : "";

function benefitText(id: DraftId) { // Gegenleistung in Worten
  const w: DraftValues = SEASON.DRAFTS!.KINDS[id]; return fill(SECOND_YEAR.drafts[id], { n: { symmetry: w.designFactor, greeting: w.compost, afterHours: w.energy, privacy: w.hedge, gifts: Math.round((w.saleFactor! - 1) * 100), cash: w.seed }[id] });
}

/* ---------- Aktenordner (überdauert Neustarts) ---------- */
const RECORDS_KEY = "parzelle17.records.v2", emptyRecords = (): Records => ({ started: 0, seen: {}, texts: {}, finds: {}, weeks: [], season: { started: 0, weeks: [] } });
let recordsWithoutTexts = false; // Ordner aus der Zeit, als es nur eine Textwoche gab
const isRecords = (x: unknown): x is Records => !!x && Array.isArray((x as Records).weeks);
let records = emptyRecords(); try { const a: unknown = JSON.parse(String(localStorage.getItem(RECORDS_KEY))); if (isRecords(a)) { recordsWithoutTexts = !a.texts; records = { ...emptyRecords(), ...a }; } } catch (e) { /* ohne Speicher spielbar */ }
const saveRecords = () => { try { localStorage.setItem(RECORDS_KEY, JSON.stringify(records)); } catch (e) { /* ohne Speicher spielbar */ } };
function shuffledExtraRules() { // zufällig, aber bisher selten erlassene Regeln zuerst. Gezählt wird erst, was angenommen ist
  return extraRuleIds.map((id): Scored<RuleId> => [id, (records.seen[id] || 0) + Math.random() * .9]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
}
/* Texte der Woche: Positionen in TEXT_POOL. Schlüssel in records.texts z. B. "talks.middle.3" */
const FIRST_TEXTS = () => ({ talks: { first: [0], middle: [0, 1, 2, 3, 4], last: [0] }, notices: { middle: [0, 1, 2, 3, 4], last: [0] } });
const rememberTexts = (t: WeekTexts) => Object.entries(t).forEach(([kind, o]) => Object.entries(o as Record<TextPart, number[]>).forEach(([part, l]) => l.forEach(i => { const k = `${kind}.${part}.${i}`; records.texts[k] = (records.texts[k] || 0) + 1; })));
/* Gespräche und Aushänge mit gleicher Gestalt. Aushänge haben kein first */
const pool = (kind: TextKind): Partial<Record<TextPart, unknown[]>> => TEXT_POOL[kind];
function drawTexts(veryFirst: boolean): WeekTexts {
  const draw = (kind: TextKind, part: TextPart, n: number) => pool(kind)[part]!.map((_, i): Scored<number> => [i, (records.texts[`${kind}.${part}.${i}`] || 0) + Math.random() * .9]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]);
  const middleCount = Math.max(1, CONFIG.DAYS - 2), t = { talks: { first: veryFirst ? [0] : draw("talks", "first", TEXT_POOL.talks.first.length).filter(i => i).slice(0, 1), middle: draw("talks", "middle", middleCount), last: draw("talks", "last", 1) }, notices: { middle: draw("notices", "middle", middleCount), last: draw("notices", "last", 1) } };
  rememberTexts(t); return t;
}
function drawNoticeEffects(): NoticeEffects { // seltenste Wirkungen und Fassungen zuerst, jede an einem eigenen Tag
  const E = CONFIG.NOTICE_EFFECTS, [min, max] = CONFIG.NOTICE_EFFECTS_PER_WEEK, effects: NoticeEffects = {}, key = (id: NoticeEffectId, i: number) => `noticeEffects.${id}.${i}`;
  const rarest = <T>(list: T[], times: (x: T) => number) => list.map((x): Scored<T> => [x, times(x) + Math.random() * .9]).sort((a, b) => a[1] - b[1]).map(x => x[0]), positions = (id: NoticeEffectId) => TEXT_POOL.noticeEffects[id].map((_, i) => i), times = (id: NoticeEffectId, i: number) => records.texts[key(id, i)] || 0;
  rarest(keysOf<NoticeEffectId>(E), id => positions(id).reduce((a, i) => a + times(id, i), 0)).slice(0, min + (Math.random() * (max - min + 1) | 0)).forEach(id => {
    const [from, to] = E[id].days, days = Array.from({ length: to - from + 1 }, (_, i) => from + i).filter(d => d < CONFIG.DAYS && !effects[d]); if (!days.length) return;
    const i = rarest(positions(id), i => times(id, i))[0]!; effects[pick(days)] = [id, i]; records.texts[key(id, i)] = times(id, i) + 1;
  });
  return effects;
}
function effectHtml() { // was der heutige Aushang bewirkt, in klaren Worten
  const id = state.noticeEffects[state.day]?.[0], T = UI.noticeEffects; if (!id) return "";
  const w: NoticeEffectValues = CONFIG.NOTICE_EFFECTS[id], hour = (m: number) => UI.hour(clockTime(m));
  return `<p><b>${T.label}</b> ${(T[id] as (w: EffectText) => string)({ growth: hedgeGrowth(), usual: usualHedgeGrowth(), percent: Math.round((w.priceFactor! - 1) * 100), portions: w.portions!, from: hour(w.from ?? w.quietFrom ?? 0), to: hour(CONFIG.QUIET_TO) })}</p>`;
}
/* Schlüssel des heutigen Textes, z. B. "notices.middle.3". Aushänge mit Wirkung und Gespräche der Saison am Montag haben keinen */
function textKey(kind: TextKind, s = state, day = s.day) {
  if (kind === "notices" ? s.noticeEffects[day] : s.monday && day === 1) return null;
  const part = day >= CONFIG.DAYS ? "last" : day === 1 && pool(kind).first ? "first" : "middle", l = (s.texts![kind] as Record<TextPart, number[]>)[part], i = l[Math.max(0, day - 2) % l.length]!;
  return `${kind}.${part}.${pool(kind)[part]![i] ? i : 0}`;
}
const pastNotices = (s: GameState) => Array.from({ length: Math.max(0, s.day - 1) }, (_, i) => textKey("notices", s, i + 2)).filter(k => k !== null); // für Stände von vor dem Einspruch
function rememberSource(kind: TextKind) { const k = textKey(kind); if (k && !state.sources.includes(k)) state.sources.push(k); } // gelesen oder gehört: darauf darf sich ein Einspruch berufen
/* Text zu einem Schlüssel wie "notices.middle.3" */
const textAt = (path: string, texts: object) => path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], texts);
function dayText(kind: "talks"): Talk;
function dayText(kind: "notices"): string;
function dayText(kind: TextKind): Talk | string {
  const effect = kind === "notices" && state.noticeEffects[state.day]; if (effect) { const l = TEXT_POOL.noticeEffects[effect[0]]; return l[effect[1]] ?? l[0]!; }
  if (kind === "talks" && state.monday && state.day === 1) return SEASON_TEXTS.monday[state.monday[0]]![state.monday[1]]!; // Saison ab Woche 2
  return textAt(textKey(kind)!, TEXT_POOL) as Talk | string;
}
/* Fassungen eines Textes, z. B. "gift.radish": Position der seltensten. Ein einzelner Satz gilt als Liste mit einem Eintrag. */
const versions = (path: string, texts: object = TEXTS) => ([] as string[]).concat(textAt(path, texts) as string | string[]);
const rarestVersion = (path: string, list: unknown[]) => list.map((_, i): Scored<number> => [i, (records.texts[`${path}.${i}`] || 0) + Math.random() * .9]).sort((a, b) => a[1] - b[1])[0]![0];
function say(path: string, texts?: object) { // sofort gesagt und damit gehört
  const list = versions(path, texts), i = rarestVersion(path, list), k = `${path}.${i}`;
  records.texts[k] = (records.texts[k] || 0) + 1; saveRecords(); return list[i]!;
}
const lastCalls: string[] = []; // Zurufe fallen oft: zufällig, aber keiner der letzten vier
function pickCall(list: string[]) {
  const fresh = list.filter(t => !lastCalls.includes(t)), t = pick(fresh.length ? fresh : list); lastCalls.push(t); if (lastCalls.length > 4) lastCalls.shift(); return t;
}
/* Kommentar der Begehung, z. B. comment("hedge.good"): seltenster zuerst. Erst beim Abheften gilt er als gehört. */
const heard = new Set<string>();
function comment(path: string, group = "inspection") {
  const key = `${group}.${path}`, list = versions(key), i = rarestVersion(key, list);
  heard.add(`${key}.${i}`); return list[i]!;
}
const rememberHeard = () => { heard.forEach(k => records.texts[k] = (records.texts[k] || 0) + 1); heard.clear(); };
function fileWeek() {
  if (state.filed) return; rememberHeard(); const r = evaluateGarden(); state.filed = true;
  records.weeks.push({ outcome: state.outcome!, rules: state.extraRules.map((id, i) => [id, !r.v[3 + i]]), violations: r.count, harvest: state.stats.harvest, money: state.money });
  records.started = Math.max(records.started, records.weeks.length); saveRecords(); save(true);
}
function recordFolder(back?: () => void) {
  const w = records.weeks, sw = records.season.weeks, all = [...w, ...sw], T = UI.records, E = TEXTS.outcomes, z = TEXTS.extraRules, outcomes = keysOf<Outcome>(E);
  const times = (e: Outcome) => all.filter(x => x.outcome === e).length, kept = (id: RuleId) => all.filter(x => x.rules.some(q => q[0] === id && q[1])).length;
  const badge = (full: 0 | 1, t: string, k: string) => `<div class="${full ? "" : "empty"}">${t}<small>${k}</small></div>`;
  const verdicts = outcomes.map(e => times(e) ? badge(1, E[e].title, T.times(times(e))) : badge(0, T.notYet, T.stamp(E[e].stamp))).join("");
  const rules = extraRuleIds.map(id => kept(id) ? badge(1, z[id].name, T.kept(kept(id))) : records.seen[id] ? badge(0, z[id].name, T.neverKept) : badge(0, T.notIssued, T.unknown)).join("");
  const endings = [...keysOf(FIRST_YEAR_TEXTS.endings), "lost" as const], secondEndings = keysOf(SECOND_YEAR.season.endings), reached = (e: Ending | "lost") => (records.season.endings || []).filter(x => x === e).length;
  const row = (x: FiledWeek, title: string) => `<li><b>${title}: ${E[x.outcome].title}</b><br>${x.rules.map(([id, ok]) => `${z[id]?.name || id} <span class="${ok ? "good" : "bad"}">${ok ? T.ruleKept : T.ruleBroken}</span>`).concat(UI.harvests(x.harvest), money(x.money)).join(", ")}</li>`;
  const weeks = w.map((x, i) => row(x, T.week(i + 1))).slice(-6).reverse().join(""), seasonWeeks = sw.map(x => row(x, T.seasonWeek(x.number, x.week))).slice(-CONFIG.SEASON.WEEKS).reverse().join("");
  const shred = () => dialog({ title: T.shredTitle, text: `<p>${T.shredText}</p>`, options: [{ t: T.shredNo, f: () => recordFolder(back) }, { t: T.shredYes, f: () => { records = emptyRecords(); state.season ? records.season.started = state.season.number = 1 : records.started = state.phase === "ended" ? 0 : 1; saveRecords(); recordFolder(back); } }] });
  dialog({ title: T.title, text: `<p>${T.summary(records.started, w.length)}${all.length ? "" : T.empty}</p>
    <h3>${T.verdicts(outcomes.filter(times).length, outcomes.length)}</h3><div class="badges">${verdicts}</div>
    <h3>${T.amendments(extraRuleIds.filter(kept).length, extraRuleIds.length)}</h3><div class="badges">${rules}</div>
    <h3>${T.finds(findIds.filter(id => records.finds[id]).length, findIds.length)}</h3><div class="badges">${findIds.map(id => records.finds[id] ? badge(1, TEXTS.finds[id].name, T.findChoice[records.finds[id].choice]) : badge(0, T.notFound, T.underground)).join("")}</div>
    ${weeks && `<h3>${T.lastWeeks}</h3><ul class="weeks">${weeks}</ul>`}
    ${records.season.started ? `<h3>${T.season}</h3><p>${T.seasonSummary(records.season.started, sw.length)}</p><ul class="weeks">${seasonWeeks}</ul>
    <h3>${T.endings(endings.filter(reached).length, endings.length)}</h3><div class="badges">${endings.map(e => reached(e) ? badge(1, e === "lost" ? FIRST_YEAR_TEXTS.lost.title : FIRST_YEAR_TEXTS.endings[e].title, T.reached(reached(e))) : badge(0, T.notReached, T.sealed)).join("")}</div>` : ""}
    ${isSecondYearOpen() ? `<h3>${T.secondEndings(secondEndings.filter(reached).length, secondEndings.length)}</h3><div class="badges">${secondEndings.map(e => reached(e) ? badge(1, SECOND_YEAR.season.endings[e].title, T.reached(reached(e))) : badge(0, T.notReached, T.sealed)).join("")}</div>` : ""}`,
    options: [{ t: T.close, f: back }, ...(all.length ? [{ t: T.shred, h: T.shredHint, f: shred }] : [])] });
}

/* ---------- Ton ---------- */
const SOUND_MODES: SoundMode[] = ["on", "effects", "off"], isSoundMode = (x: unknown): x is SoundMode => SOUND_MODES.includes(x as SoundMode); // alles, ohne Geräuschkulisse, stumm
let ac: AudioContext | undefined, ambience: Ambience | undefined, sound: SoundMode = "on"; try { const s = localStorage.getItem("parzelle17.sound"); if (isSoundMode(s)) sound = s; } catch (e) { /* ohne Speicher spielbar */ }
const BACKGROUND_KEY = "parzelle17.backgroundMusic"; let backgroundMusic = false; try { backgroundMusic = localStorage.getItem(BACKGROUND_KEY) === "on"; } catch (e) { /* ohne Speicher spielbar */ }
/* Im Hintergrund: anderer Tab, minimiert oder gesperrt (hidden), aber auch sichtbar hinter einem anderen Fenster (unfocused) */
let unfocused = !document.hasFocus(); const isAway = () => document.hidden || unfocused, isMuted = () => sound === "off" || (isAway() && !(backgroundMusic && sound === "on"));
/* Ton anhalten oder weiterlaufen lassen. Angehalten steht auch die Zeit der Kulisse still, sie geht also an derselben Stelle weiter.
   resume() auch bei laufendem Ton: Ein suspend() kurz zuvor wirkt verzögert und ist am Zustand noch nicht zu sehen */
function updateAudio() {
  if (isMuted()) { ac?.suspend().catch(() => { }); return; }
  if (!ac && document.hidden) return; // in einem noch nie gezeigten Tab nicht von selbst anfangen
  try { ac = ac || new AudioContext(); ac.resume().catch(() => { }); } catch (e) { /* Ton ist Zugabe */ }
}
/* Browser erlauben Ton oft erst nach einer Eingabe: Jede zählt, egal wo. Auch die, mit der man das Intro überspringt. Von dessen Tasten kommt nur das Loslassen an */
["click", "pointerup", "keydown", "keyup"].forEach(e => addEventListener(e, () => { unfocused = false; updateAudio(); }, true));
addEventListener("blur", () => { unfocused = true; updateAudio(); }); addEventListener("focus", () => { unfocused = false; updateAudio(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) unfocused = !document.hasFocus(); updateAudio(); });
updateAudio(); softCapSplash.done.then(updateAudio);
const ambienceVolume = () => sound !== "on" || softCapSplash.active ? 0 : CONFIG.AMBIENCE.volume * (open || locked ? CONFIG.AMBIENCE.dialogShare : 1);
const soundLevels = () => soundscape({ clock: state.clock, quiet: !startShown && isQuiet(), choir: !startShown && choirSings() }); // auf dem Startbildschirm gilt keine Mittagsruhe
function ambienceTick(ahead?: number) {
  if (ac?.state !== "running") return;
  try { ambience = ambience || createAmbience(ac); ambience.update(soundLevels(), ambienceVolume(), ahead); } catch (e) { /* Ton ist Zugabe */ }
}
setInterval(() => { if (document.hidden) ambienceTick(1.5); }, 500); // verdeckt zeichnet der Browser keine Bilder mehr und lässt Zeitgeber nur etwa jede Sekunde zu
function setSound(mode: SoundMode) { sound = mode; soundButton(); try { localStorage.setItem("parzelle17.sound", mode); } catch (e) { /* ohne Speicher spielbar */ } updateAudio(); playSound("money"); }
const nextSound = () => setSound(SOUND_MODES[(SOUND_MODES.indexOf(sound) + 1) % SOUND_MODES.length]!);
function setBackgroundMusic(on: boolean) { backgroundMusic = on; try { localStorage.setItem(BACKGROUND_KEY, on ? "on" : "off"); } catch (e) { /* ohne Speicher spielbar */ } updateAudio(); }
function playSound(kind: SoundKind) {
  if (isMuted()) return; // sonst käme der Ton erst bei der Rückkehr
  try {
    updateAudio(); if (!ac) return;
    const p = (f: number, g: number, d: number, type: OscillatorType = "sine", v = .08, w = 0) => { const o = ac!.createOscillator(), l = ac!.createGain(), t = ac!.currentTime + w; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(g, t + d); l.gain.setValueAtTime(v, t); l.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(l).connect(ac!.destination); o.start(t); o.stop(t + d); };
    ({ hoe: () => p(150, 55, .13, "triangle", .3), can: () => playCan(ac!), seed: () => [0, .06, .12].forEach(w => p(420, 300, .05, "triangle", .1, w)),
      shears: () => playShears(ac!), harvest: () => [523, 659, 784].forEach((f, i) => p(f, f, .14, "triangle", .1, i * .06)), money: () => [988, 1319].forEach((f, i) => p(f, f, .16, "sine", .08, i * .07)),
      anger: () => [0, .14].forEach(w => p(310, 190, .13, "sawtooth", .07, w)), talk: () => [0, .08, .15].forEach(w => p(260 + Math.random() * 90, 230, .06, "triangle", .08, w)), reject: () => p(170, 130, .1, "triangle", .1),
      stamp: () => p(110, 40, .2, "triangle", .4), night: () => [392, 330, 262].forEach((f, i) => p(f, f, .35, "sine", .08, i * .2)) })[kind]();
  } catch (e) { /* Ton ist Zugabe */ }
}

/* ---------- Gang der Uhr ---------- */
/* Gilt wie der Ton für das Gerät, nicht für den Spielstand: jederzeit änderbar, in Woche und Saison gleich */
const PACE_KEY = "parzelle17.pace"; let pace: PaceId = "usual"; const isPace = (x: string | null): x is PaceId => Object.hasOwn(CONFIG.PACES, String(x)); try { const p = localStorage.getItem(PACE_KEY); if (isPace(p)) pace = p; } catch (e) { /* ohne Speicher spielbar */ }
const minutesPerSecond = (p = pace) => CONFIG.MINUTES_PER_SECOND * CONFIG.PACES[p];
const paceOption = (back: () => void): Option => ({ t: UI.pace.button(UI.pace.names[pace]), f: () => choosePace(back) });
function choosePace(back: () => void) {
  const T = UI.pace, dayMinutes = (p: PaceId) => Math.round((CONFIG.DAY_END - CONFIG.DAY_START) / minutesPerSecond(p) / 6) / 10; // echte Minuten, auf eine Stelle
  const choice = (p: PaceId): Option => ({ t: T.options[p], h: T.hint(dayMinutes(p), p === pace), f: () => { pace = p; try { localStorage.setItem(PACE_KEY, p); } catch (e) { /* ohne Speicher spielbar */ } back(); } });
  dialog({ title: T.title, text: T.text, options: [...keysOf(CONFIG.PACES).map(choice), { t: UI.back, f: back }] });
}

/* ---------- Einstellungen ---------- */
/* Vom Startbildschirm und aus der Vereinsordnung. Was hier umschaltet, lässt den Dialog offen und den Fokus auf dem Knopf */
const settingsOption = (back: () => void): Option => ({ t: UI.settings.button, f: () => settings(back) });
function settings(back: () => void) {
  const T = UI.settings, toggle = (i: number, f: () => void) => ({ stay: true, f: () => { f(); settings(back); ($("dialog-options").children[i] as HTMLElement).focus({ preventScroll: true }); } });
  dialog({ title: T.title, text: T.text, options: [paceOption(() => settings(back)),
    { t: UI.sound[sound], h: T.soundHint[sound], ...toggle(1, nextSound) },
    { t: T.background(backgroundMusic), h: T.backgroundHint[backgroundMusic ? "on" : "off"], ...toggle(2, () => setBackgroundMusic(!backgroundMusic)) },
    { t: UI.back, f: back }] });
}

/* ---------- Zahl der Nachträge in der Einzelwoche ---------- */
/* Gilt für das Gerät und wird für die nächste Woche vorgeschlagen. Die laufende Woche behält ihre Nachträge */
type AmendmentCount = keyof typeof BALANCE.EXTRA_RULES_PER_WEEK;
const AMENDMENTS_KEY = "parzelle17.amendments"; let amendmentCount: AmendmentCount = "usual"; const isAmendmentCount = (x: string | null): x is AmendmentCount => Object.hasOwn(CONFIG.EXTRA_RULES_PER_WEEK, String(x)); try { const n = localStorage.getItem(AMENDMENTS_KEY); if (isAmendmentCount(n)) amendmentCount = n; } catch (e) { /* ohne Speicher spielbar */ }
function chooseAmendments(back: () => void) {
  const T = UI.amendments, choice = (id: AmendmentCount): Option => ({ t: T.options[id], h: T.hint(CONFIG.EXTRA_RULES_PER_WEEK[id], id === amendmentCount), f: () => { amendmentCount = id; try { localStorage.setItem(AMENDMENTS_KEY, id); } catch (e) { /* ohne Speicher spielbar */ } back(); } });
  dialog({ title: T.title, text: T.text, options: [...keysOf(CONFIG.EXTRA_RULES_PER_WEEK).map(choice), { t: UI.back, f: back }] });
}

/* ---------- Touch statt Tastatur ---------- */
const TOUCH = matchMedia("(hover: none) and (pointer: coarse)");
const withoutKeys = (t: string) => TOUCH.matches ? t.replace(/ \(((Taste|key) \d|\d(, (dann|then) E)?|E)\)/g, "") : t; // Tastenhinweise in Klammern weglassen
const COMPACT = matchMedia("(max-width: 560px), (max-height: 500px)"); // wie in style.css
const controls = () => TOUCH.matches ? TEXTS.controlsTouch : TEXTS.controls;

/* ---------- Meldungen und Dialoge ---------- */
function toast(t: string, warn?: boolean) { const d = document.createElement("div"); d.textContent = withoutKeys(t); if (warn) d.className = "warn"; $("toasts").append(d); while ($("toasts").children.length > 2) $("toasts").firstChild!.remove(); setTimeout(() => d.remove(), 3400); }
const INPUT_DELAY = 180; // ms, die ein neuer Dialog keine Tasten annimmt
let open: Option[] | null = null, openSince = 0, game: Stage | null = null; // game: Mini-Game im offenen Dialog
const portraitCtx = $("portrait").getContext("2d")!;
/* options: [{t: Text, h: Zusatz, disabled: gesperrt, f: Funktion, stay: Dialog bleibt offen}] */
function dialog({ title, text, image, options }: DialogContent) {
  game = null;   open = options; openSince = performance.now(); keys.clear(); target = null; interactHeld = false; cooldown = 0;
  const b = $("sheet"), c = $("portrait"), wide = image === "pumpkin", r = 2;
  b.className = wide ? "wide" : image ? "" : "plain";
  $("dialog-image").style.background = DrawPath.backdrop[image as NeighborId] || "";
  if (image) { c.width = (wide ? 560 : 200) * r; c.height = 260 * r; portraitCtx.setTransform(r, 0, 0, r, 0, 0); wide ? Draw.pumpkinImage(portraitCtx) : DrawPath.has(image) ? DrawPath.portrait(portraitCtx, image) : Draw.portrait(portraitCtx, image); }
  $("dialog-title").textContent = title; $("dialog-text").innerHTML = withoutKeys(text); $("dialog-options").textContent = "";
  options.forEach((o, i) => {
    const k = document.createElement("button"); k.type = "button"; k.disabled = !!o.disabled;
    const z = document.createElement("kbd"); z.textContent = String(i + 1); const s = document.createElement("span"); s.textContent = o.t; k.append(z, s);
    if (o.h) { const h = document.createElement("small"); h.textContent = o.h; k.append(h); }
    k.onclick = () => choose(i); $("dialog-options").append(k);
  });
  $("start").inert = true; $("dialog").hidden = false; $("dialog").scrollTop = 0;
  const firstButton = [...$("dialog-options").children].find(k => !k.disabled); if (firstButton) firstButton.focus({ preventScroll: true });
}
function choose(i: number) {
  if (!open || !open[i] || open[i].disabled) return;
  if (open[i].stay) return open[i].f!();
  const f = open[i].f; open = null; game = null; $("dialog").hidden = true; $("map").focus({ preventScroll: true });
  if (f) f(); render(); save();
}
/* Auf dem Handy öffnet schon das Loslassen auf der Karte einen Dialog. Der Klick, den der Browser gleich danach meldet, träfe dessen Knöpfe.
   Er zählt nicht, wenn der Finger vor dem Öffnen aufgesetzt wurde. Klicks ohne Zeiger (Tastatur, Vorleseprogramm) gehen immer durch */
let pressedAt = 0, releasedAt = 0; addEventListener("pointerdown", () => { pressedAt = releasedAt = performance.now(); }, true); addEventListener("pointerup", () => { releasedAt = performance.now(); }, true);
$("dialog").addEventListener("click", e => { if (e.detail && pressedAt <= openSince && performance.now() - releasedAt < 600) { e.preventDefault(); e.stopPropagation(); } }, true);
const speech = (t: string) => `<p class="speech">${UI.quote(t)}</p>`;

/* ---------- Dialoge im Spiel ---------- */
function ruleStatus() {
  return [
    { ok: state.hedge <= hedgeMax(), t: UI.rules.hedge(state.hedge, hedgeMax()) },
    { ok: plantedCount() >= requiredFields(), t: UI.rules[state.season ? "fieldsSeason" : "fields"](plantedCount(), requiredFields()) },
    { ok: state.disturbances <= disturbancesMax(), t: UI.rules.quiet(state.disturbances, disturbancesMax()) },
    ...state.extraRules.map(id => check(id)),
  ];
}
function bylaws() {
  if (open || locked || !active) return; const T = UI.bylaws;
  dialog({ title: T.title, text: `<div class="checks" style="margin-top:0">${ruleStatus().map(r => `<span>${r.t}</span><span class="${r.ok ? "good" : "bad"}">${r.ok ? T.good : T.bad}</span>`).join("")}</div>
    <div style="margin-top:14px">${amendmentHtml(state)}</div>${exemptionHtml()}${effectHtml()}
    ${state.season ? `<p style="margin-top:14px">${T[SEASON.PATH ? "warningsOffice" : "warnings"](state.season.warnings, SEASON.WARNINGS_MAX)}</p>` : ""}${pathHtml()}
    <p style="margin-top:14px">${T.leniency}${state.season ? T.leniencySeason : ""}</p>
    <p>${T.compost(compostPortions())}</p>${controls()}${TEXTS.growing}${decorKinds().length ? `<p>${T.decor}</p><ul class="situation">${(crops as UnlockId[]).concat(decorKinds()).filter(x => !CONFIG.CROPS[x as BaseCropId]).map(x => `<li><b>${item(x).name}:</b> ${item(x).info}.</li>`).join("")}</ul>` : ""}`,
    options: [{ t: T.resume }, state.season ? newSeasonOption() : newWeekOption(), { t: UI.guide.button, f: () => guide(bylaws) }, startOption(), settingsOption(bylaws)] });
}
function guide(back: () => void) { // Spielanleitung, vom Startbildschirm und aus der Vereinsordnung
  const T = TEXTS.guide, hour = (m: number) => UI.hour(clockTime(m)), values = { days: CONFIG.DAYS, inspection: hour(CONFIG.INSPECTION_AT), minutes: CONFIG.MINUTES_PER_ACTION, hedge: meters(CONFIG.RULE_HEDGE_MAX), growth: CONFIG.HEDGE_GROWTH, growthSeason: CONFIG.SEASON.HEDGE_GROWTH, cut: CONFIG.HEDGE_CUT,
    required: REQUIRED_FIELDS, fields: FIELD_COUNT, from: hour(CONFIG.QUIET_FROM), to: hour(CONFIG.QUIET_TO), weeks: CONFIG.SEASON.WEEKS, warnings: CONFIG.SEASON.WARNINGS_MAX };
  const section = (k: "growing" | "rules" | "kowalke" | "season") => `<h3>${T[`${k}Title`]}</h3>${fill(T[k], values)}`;
  dialog({ title: UI.guide.title, text: `${fill(T.goal, values)}${(["growing", "rules", "kowalke", "season"] as const).map(section).join("")}<h3>${T.controlsTitle}</h3>${controls()}`, options: [{ t: UI.guide.close, f: back }] });
  $("dialog-text").querySelectorAll<HTMLElement>("[data-tool]").forEach(e => e.replaceWith(icon(c => { if (e.dataset.tool === "basket") { c.scale(.55, .55); return Draw.plant(c, "tomato", 1, 31, 55); } c.translate(14, 19); Draw.tool(c, e.dataset.tool as ToolId); })));
}
/* „Was ist neu?“ vom Startbildschirm aus. fresh = Versionen, die beim Öffnen ungelesen waren, sie bleiben beim Blättern markiert */
function news(page = 0, fresh = new Set(unread().map(v => v.version)), pressed?: number) {
  const T = UI.news, pages = newsPages(), turn = (by: number) => () => news(page + by, fresh, by); markRead();
  const close = { t: T.close, f: () => { showStart(); if (!TOUCH.matches) $("news").focus({ preventScroll: true }); } };
  dialog({ title: T.button, text: newsHtml(page, fresh), options: pages > 1 ? [{ t: T.newer, disabled: page === 0, f: turn(-1) }, { t: T.older, disabled: page === pages - 1, f: turn(1) }, close] : [close] });
  $("sheet").classList.add("news"); const [newer, older] = $("dialog-options").children;
  if (pages > 1) { const p = document.createElement("p"); p.id = "news-page"; p.textContent = T.page(page + 1, pages); newer!.after(p); }
  // Beim Blättern bleibt der gedrückte Knopf ausgewählt, solange er noch etwas bewirkt. preventScroll: Die neue Seite beginnt oben
  (pressed ? (pressed < 0 ? [newer, older] : [older, newer]).find(k => !k!.disabled)! : $("dialog-options").lastChild).focus({ preventScroll: true });
}
function tutorial() { dialog({ title: UI.tutorial.title, text: controls() + TEXTS.growing + `<p>${UI.tutorial.text}</p>`, options: [{ t: UI.tutorial.go, f: () => { active = true; } }] }); }
function newWeek() {
  hideStart(); const recordsBefore = JSON.stringify(records); active = false; state = newState(); updateCrops(); records.started++; state.texts = drawTexts(records.started === 1); state.noticeEffects = drawNoticeEffects();
  const again = records.weeks.length > 0, order = shuffledExtraRules(); NPC.y = 300; shout.call = null; // einmal gezogen: Umwählen würfelt nicht neu
  const handover = () => { state.extraRules = order.slice(0, CONFIG.EXTRA_RULES_PER_WEEK[amendmentCount]); render(); dialog({ title: UI.handover.title, text: (again ? fill(TEXTS.startAgain, { number: records.started }) : TEXTS.start) + amendmentHtml(state), image: "stern", options: [
    { t: UI.handover.accept, f: () => { state.extraRules.forEach(id => records.seen[id] = (records.seen[id] || 0) + 1); rememberMode("week"); saveRecords(); active = true; save(); if (!again) { active = false; tutorial(); } } }, // erst jetzt wird eine frühere Woche überschrieben
    { t: UI.amendments.button(UI.amendments.names[amendmentCount]), h: UI.amendments.buttonHint, f: () => chooseAmendments(handover) },
    { t: UI.start.back, f: () => { records = JSON.parse(recordsBefore) as Records; showStart(); } }] }); };
  handover();
}

function hut() {
  const basket = crops.filter(s => state.stock[s]), value = basket.reduce((a, s) => a + state.stock[s] * salePrice(s), 0), lastDay = state.day >= CONFIG.DAYS;
  const o: Option[] = [], T = UI.hut;
  o.push({ t: T.sell, h: basket.length ? T.sellHint(value) : T.sellEmpty, disabled: !basket.length, f: sell });
  if (basket.length) {
    o.push({ t: T.gift, h: hasLeverage(state) ? T.giftRefused : state.gifts >= CONFIG.GIFTS_PER_DAY ? T.giftEnough : isQuiet() ? T.giftResting : "", disabled: state.gifts >= CONFIG.GIFTS_PER_DAY || isQuiet() || hasLeverage(state), f: () => giveGift(hut) });
  }
  o.push({ t: T.coffee, h: T.coffeeHint, f: () => { state.clock = Math.min(state.clock + CONFIG.COFFEE_MINUTES, dayEnd()); toast(T.coffeeDone(clockTime(state.clock))); } });
  if (state.season && state.season.week >= SEASON.DECOR_FROM_WEEK) o.push({ t: T.donate, h: donationHint(), disabled: !state.money, f: donationBox });
  o.push(lastDay ? { t: T.wait, h: T.waitHint, f: inspection } : { t: T.sleep, h: applies("greeting") && !state.talked ? T.sleepNoGreeting : state.visited && !state.talked ? T.sleepUnnoticed : state.energy ? T.sleepEnergy(state.energy) : T.sleepHint, f: sleep });
  o.push({ t: UI.application.apply, h: state.application ? UI.application.used : isQuiet() ? T.giftResting : UI.application.fee(applicationFee()), disabled: !!state.application || isQuiet() || state.money < applicationFee(), f: applicationForm }); // hinter dem Schlafen, damit dessen Zifferntaste gleich bleibt
  o.push({ t: T.leave });
  dialog({ title: T.title, text: `<p>${basket.length ? T.basket(basket.map(s => quantity(s, state.stock[s])).join(", ")) : T.empty}</p>`, options: o });
}
function sell() {
  const v = crops.filter(s => state.stock[s]); if (!v.length) return hut();
  const sale = (l: CropId[]) => { const e = l.reduce((a, s) => a + state.stock[s] * salePrice(s), 0); l.forEach(s => state.stock[s] = 0); state.money += e; state.stats.income += e; playSound("money"); toast(UI.sale.done(e)); hut(); };
  dialog({ title: UI.sale.title, text: `<p>${UI.sale.text}</p>`, options: [
    ...(v.length > 1 ? [{ t: UI.sale.all, h: money(v.reduce((a, s) => a + state.stock[s] * salePrice(s), 0)), f: () => sale(v) }] : []),
    ...v.map(s => ({ t: UI.sale.some(quantity(s, state.stock[s])), h: money(state.stock[s] * salePrice(s)), f: () => sale([s]) })), { t: UI.back, f: hut }] });
}
function giveGift(back: () => void) {
  if (state.gifts >= CONFIG.GIFTS_PER_DAY) return dialog({ title: UI.kowalke.name, image: "stern", text: speech(say("giftLimit")), options: [{ t: UI.gift.understood }] });
  dialog({ title: UI.gift.title, image: "stern", text: `<p>${UI.gift.text}</p>` + (applies("gifts") && state.stats.gifts >= easing("gifts") ? `<p class="bad">${UI.gift.forbidden}</p>` : ""), options: [
    ...crops.filter(s => state.stock[s]).map(s => ({ t: UI.gift.give(quantity(s, 1)), h: UI.gift.left(state.stock[s]), f: () => {
      state.stock[s]--; state.gifts++; state.stats.gifts++; changeRelationship(CROP[s].gift); playSound("harvest"); showHearts();
      dialog({ title: UI.kowalke.name, image: "mild", text: speech(say(`gift.${s}`, (TEXTS.gift as Partial<Record<CropId, unknown>>)[s] ? TEXTS : SEASON_TEXTS)), options: [{ t: UI.gift.welcome, f: back === hut ? hut : null }] });
    } })), { t: UI.gift.nothing, f: back }] });
}
function talk() {
  if (isQuiet()) return dialog({ title: UI.kowalke.resting, text: `<p>${UI.kowalke.restingText}</p>`, options: [{ t: UI.kowalke.tiptoe }] });
  playSound("talk"); rememberSource("talks");
  const g = dayText("talks"), basket = crops.some(s => state.stock[s]), o: Option[] = [];
  state.steps.talk = true;
  if (!state.talked) g.answers.forEach(a => o.push({ t: a.t, f: () => { state.talked = true; state.counters.greeting++; changeRelationship(a.p + (a.p > 0 && isPlaced("hedgehogHouse") ? DECOR.hedgehogHouse.talk : 0)); if (a.p > 0) showHearts(); playSound("talk"); dialog({ title: UI.kowalke.name, image: a.p > 4 ? "mild" : a.p < 0 ? "outraged" : "stern", text: speech(a.a) + `<p>${a.p > 4 ? UI.kowalke.pleased : a.p < 0 ? UI.kowalke.cross : UI.kowalke.neutral}</p>`, options: [{ t: UI.next, f: basket || state.pumpkin === "discovered" ? talk : null }] }); } }));
  if (basket && !hasLeverage(state)) o.push({ t: UI.kowalke.handOver, h: state.gifts >= CONFIG.GIFTS_PER_DAY ? UI.kowalke.enough : "", disabled: state.gifts >= CONFIG.GIFTS_PER_DAY, f: () => giveGift(talk) });
  if (state.pumpkin === "discovered") o.push({ t: UI.pumpkin.raise, f: pumpkinTalk });
  o.push({ t: state.talked ? UI.kowalke.goodDay : UI.kowalke.later });
  dialog({ title: UI.kowalke.title, image: hasLeverage(state) ? "caught" : state.relationship >= CONFIG.RELATIONSHIP_LENIENT ? "mild" : "stern", text: speech(state.talked ? TEXTS.alreadyTalked[state.day % TEXTS.alreadyTalked.length]! : g.says), options: o });
}
function pumpkinTalk() {
  dialog({ title: UI.kowalke.pale, image: "caught", text: speech(say("pumpkinQuestion")), options: [
    { t: UI.pumpkin.friend, h: UI.pumpkin.friendHint, f: () => { state.pumpkin = "friend"; changeRelationship(CONFIG.PUMPKIN_FRIENDSHIP); showHearts(); playSound("harvest"); dialog({ title: UI.kowalke.name, image: "mild", text: speech(say("pumpkinFriend")), options: [{ t: UI.pumpkin.friendDone }] }); } },
    { t: UI.pumpkin.leverage, h: UI.pumpkin.leverageHint, f: () => { state.pumpkin = "leverage"; changeRelationship(CONFIG.PUMPKIN_LEVERAGE); playSound("anger"); dialog({ title: UI.kowalke.name, image: "caught", text: speech(say("pumpkinLeverage")) + `<p>${state.season ? UI.pumpkin.leverageSeason : UI.pumpkin.leverageText}</p>`, options: [{ t: UI.pumpkin.leverageDone }] }); } },
    { t: UI.pumpkin.nothing }] });
}
function gap() {
  if (isReadingTime()) return readingHour();
  if (isWeighingDue()) return weighPumpkin();
  if (pumpkinLook().kind === "straw") return toast(SECOND_YEAR.gapAway);
  if (state.pumpkin === "friend") return toast(fill(state.day !== CONFIG.READING.day ? TEXTS.reading.otherDay : state.read ? TEXTS.reading.done : state.clock < CONFIG.READING.from ? TEXTS.reading.early : TEXTS.reading.late, readingValues()));
  if (state.pumpkin !== "unknown") return toast(say("gapKnown"));
  if (!isQuiet()) return dialog({ title: UI.pumpkin.gapTitle, image: "caught", text: say("gapAwake"), options: [{ t: UI.pumpkin.gapNothing }] });
  state.pumpkin = "discovered"; playSound("harvest");
  dialog({ title: UI.pumpkin.foundTitle, image: "pumpkin", text: say("gapQuiet"), options: [{ t: UI.pumpkin.foundDone }] });
}
/* Günther vorlesen: dienstags an der losen Latte. Die Lesezeichen (Buch -> gelesene Kapitel) liegen in der Saison im Spielstand,
   bei Einzelwochen im Aktenordner, damit die Geschichte in der nächsten Woche weitergeht. */
const isReadingTime = () => state.pumpkin === "friend" && !state.read && state.day === CONFIG.READING.day && state.clock >= CONFIG.READING.from && state.clock < CONFIG.READING.to;
const readingValues = () => ({ from: UI.hour(clockTime(CONFIG.READING.from)), day: CONFIG.READING.day });
const bookmarks = () => { const o = state.season || records; return o.books = o.books || {}; };
const books = (): Partial<Record<BookId, { name: string; chapters: string[] }>> => { const { novel, ...others } = TEXTS.reading.books; return SEASON_TEXTS === FIRST_YEAR_TEXTS ? { novel, ...others } : { sequel: SECOND_YEAR.book, ...others }; }; // im zweiten Pachtjahr liegt der Fortsetzungsband auf dem Eimer
function readingHour() {
  const T = UI.reading, B = books(), read = bookmarks();
  const hint = (id: BookId) => { const n = read[id] || 0, all = B[id]!.chapters.length; return n && n % all === 0 ? T.again : T.chapter(n % all + 1, all); };
  dialog({ title: T.title, image: "pumpkin", text: TEXTS.reading.intro, options: [...keysOf(B).map(id => ({ t: B[id]!.name, h: hint(id), f: () => readChapter(id) })), { t: T.nothing }] });
}
function readChapter(id: BookId) {
  const T = UI.reading, R = CONFIG.READING, book = books()[id]!, read = bookmarks(), all = book.chapters.length, i = (read[id] || 0) % all, before = state.energy;
  read[id] = (read[id] || 0) + 1; state.read = true; saveRecords(); playSound("talk");
  state.clock = Math.min(state.clock + R.minutes, dayEnd()); state.energy = Math.min(Math.max(before, maxEnergy()), before + R.energy);
  dialog({ title: T.heading(book.name, i + 1), image: "pumpkin", text: `${book.chapters[i]}<p>${T.cake(state.energy - before)}</p>`, options: [{ t: i === all - 1 ? T.close : T.bookmark }] });
}
function compost() {
  if (state.compost) return toast(UI.compost.resting);
  state.compost = true; state.portions += compostPortions(); playSound("seed"); toast(UI.compost.done(compostPortions()));
}

/* ---------- Fundsachen ---------- */
/* state.finds: hoed = fertig gehackte Felder dieser Woche, at = bei welchen davon etwas auftaucht, open = Fund, über den noch nicht entschieden ist.
   Das Register liegt im Aktenordner: records.finds = Kennung -> { times, choice }, choice = letzte Entscheidung (keep, return, report) */
const FINDS = CONFIG.FINDS, findIds = keysOf<FindId>(FINDS.KINDS), isFind = (id: string | undefined): id is FindId => findIds.includes(id as FindId);
function drawFinds(): FindsOfWeek { return { hoed: 0, at: FINDS.AFTER_FIELDS.map(([from, to]) => from + (Math.random() * (to - from + 1) | 0)) }; }
function searchSoil(x: number, y: number) { // nach jedem fertig gehackten Feld. In der Mittagsruhe bleibt der Fund liegen, sie könnte sonst nicht antworten
  const q = state.finds; q.hoed++; if (!q.at.length || q.hoed < q.at[0]! || isQuiet()) return;
  q.at.shift(); q.open = findIds.map((id): Scored<FindId> => [id, (records.finds[id]?.times || 0) + Math.random() * .9]).sort((a, b) => a[1] - b[1])[0]?.[0]; if (!q.open) return;
  playSound("harvest"); for (let k = 0; k < 9; k++) spawnParticle(x, y, "#ffe27a", 110, "star"); findDialog();
}
function findDialog() {
  const id = state.finds.open!, F = TEXTS.finds[id], T = UI.finds;
  dialog({ title: T.title(F.name), text: `<div class="find"></div>${F.found}`, options: [
    { t: T.keep, h: T.keepHint(FINDS.KEEP_ENERGY), f: () => decideFind("keep") }, { t: F.to, f: () => decideFind("return") }, { t: T.report, h: T.reportHint(FINDS.REPORT_MINUTES), f: () => decideFind("report") }] });
  const b = document.createElement("canvas"); b.width = b.height = 240; const c = b.getContext("2d")!; c.scale(3, 3); Draw.find(c, id, 40, 40); $("dialog-text").querySelector(".find")!.append(b);
}
function decideFind(choice: FindChoice) {
  const id = state.finds.open!, F = TEXTS.finds[id], T = UI.finds, K = UI.kowalke, fits = FINDS.KINDS[id] === choice, points = fits ? FINDS.FITTING : choice === "keep" ? FINDS.WRONGLY_KEPT : 0;
  delete state.finds.open; records.finds[id] = { times: (records.finds[id]?.times || 0) + 1, choice }; saveRecords(); changeRelationship(points); if (points > 0) showHearts();
  if (choice === "keep") state.energy = Math.min(Math.max(state.energy, maxEnergy()), state.energy + FINDS.KEEP_ENERGY);
  if (choice === "report") state.clock = Math.min(state.clock + FINDS.REPORT_MINUTES, dayEnd());
  playSound(choice === "report" ? "stamp" : points < 0 ? "anger" : "talk");
  dialog({ title: F.name, image: points > 0 ? "mild" : points < 0 ? "outraged" : "stern", text: `${F[choice]}<p>${points > 0 ? K.pleased : points < 0 ? K.cross : K.neutral}</p><p><b>${T.register}</b> ${T.registered(findIds.filter(x => records.finds[x]).length, findIds.length)}</p>`, options: [{ t: T.done }] });
}

/* ---------- Anträge ---------- */
/* state.application gibt es erst nach dem Antrag der Woche: requested = beantragt, granted = bewilligte Ausnahme oder null */
const applicationFee = () => { const A = CONFIG.APPLICATIONS; return A.FEE + (state.season ? (state.season.week - 1) * A.FEE_PER_WEEK : 0) + (state.day >= CONFIG.DAYS ? A.URGENT_FEE : 0); };
const applicationKinds = (): EasingId[] => (["hedge", "squares", "quiet", ...state.extraRules] as const).filter(id => CONFIG.APPLICATIONS.EASING[id]);
const applicationChance = ([low, high]: Range) => low + (high - low) * state.relationship / 100;
const applicationName = (id: EasingId) => fill(TEXTS.applications.kinds[id].name, { n: CONFIG.APPLICATIONS.EASING[id] });
function exemptionEffect(id: EasingId) { // was die Ausnahme erlaubt, mit dem neuen Grenzwert
  const e = CONFIG.APPLICATIONS.EASING[id], w: RuleValues = CONFIG.EXTRA_RULES[id as RuleId]; // fehlt bei den drei Grundregeln, dort braucht es keiner der Einträge
  const n = ({ hedge: () => meters(hedgeLimit() + e), squares: () => REQUIRED_FIELDS - e, quiet: () => CONFIG.RULE_DISTURBANCES_MAX + e, even: () => w.atLeast!, variety: () => BASE_CROPS.length - e, edge: () => M.ROWS - e,
    privacy: () => meters(w.min! - e), cash: () => money(w.max! + e), watering: () => w.allowed! + e, afterHours: () => w.allowed! + e, showBasket: () => w.pieces! - e } as Partial<Record<EasingId, () => string | number>>)[id]?.() ?? e;
  return fill(TEXTS.applications.kinds[id].effect, { n });
}
const exemptionHtml = () => state.application?.granted ? `<p><b>${UI.application.exemption}</b> ${exemptionEffect(state.application.granted)}.</p>` : "";
function applicationForm() {
  const A = CONFIG.APPLICATIONS, T = UI.application, chance = applicationChance(A.GRANTED);
  dialog({ title: T.title, text: fill(TEXTS.applications.form, { fee: money(applicationFee()) }) + (state.day >= CONFIG.DAYS ? `<p>${TEXTS.applications.urgent}</p>` : "") + (state.loophole ? `<p>${UI.path.loophole}</p>` : "") + `<p>${T.odds(T.chances[chance < .5 ? 0 : chance < .65 ? 1 : 2]!)}</p>`,
    options: [...applicationKinds().map(id => ({ t: applicationName(id), h: exemptionEffect(id), f: () => fillForm(id) })), { t: UI.back, f: hut }] });
}
function apply(requested: EasingId, form: FormResult | null = null) { // form = ausgefülltes Formular { right, all, stamp, grade }, null = übersprungen
  const A = CONFIG.APPLICATIONS, T = UI.application, luck = Math.random(), chance = applicationChance(A.GRANTED), others = applicationKinds().filter(id => id !== requested);
  const bonus = form ? CONFIG.MINIGAMES.FORM.BONUS[form.grade] : 0; // geht erst zulasten der Ablehnung, macht das Ergebnis also nie schlechter
  const decision = luck < chance + bonus ? "granted" : !state.loophole && luck < chance + applicationChance(A.REJECTED) ? "rejected" : "changed", granted = { granted: requested, rejected: null, changed: pick(others) }[decision];
  state.money -= applicationFee(); state.application = { requested, granted }; playSound("stamp"); // choose() speichert gleich danach
  const quote = decision === "granted" ? TEXTS.applications.kinds[requested].granted : comment(decision, "applications"); rememberHeard(); saveRecords();
  dialog({ title: T.decision, image: ({ granted: "mild", rejected: "outraged", changed: "stern" } as const)[decision], text: `<div class="stamp ${{ granted: "", rejected: "warning", changed: "tolerated" }[decision]}">${T.stamps[decision]}</div>${speech(quote)}
    <p><b>${T.requested}</b> ${applicationName(requested)}</p>${granted ? `<p><b>${T.granted}</b> <span class="good">${applicationName(granted)}</span></p>` : ""}${exemptionHtml()}${form ? formResult(form) : ""}`, options: [{ t: T.done[decision], f: hut }] });
}

/* ---------- Mini-Games ---------- */
/* steered: Richtungstasten steuern das Spiel statt der Auswahl. done(Abweichung) öffnet immer einen neuen Dialog */
function playGame({ title, text, label, model, options, steered, done }: Omit<DialogContent, "image"> & { label: string; model: GameModel; steered?: boolean; done: (deviation: number) => void }) {
  dialog({ title, text, options });
  game = createStage(model, { label, onResult: done, onEnd: () => { open!.forEach(o => o.disabled = true); [...$("dialog-options").children].forEach(k => k.disabled = true); if (!steered) playSound("stamp"); } });
  game.steered = steered; $("dialog-text").append(game.canvas); if (steered) game.canvas.focus({ preventScroll: true });
}
const gameText = (T: { how: string; keys: string }) => `<p>${T.how}</p>${TOUCH.matches ? "" : `<p class="game-keys">${T.keys}</p>`}`;
/* Ergebnis mit dem fertigen Bild des Spiels über dem Text */
function gameResult(content: DialogContent) {
  const picture = game!.canvas; dialog(content); $("dialog-text").prepend(picture); picture.tabIndex = -1; render(); save();
}
/* Hecke: state.games fehlt bis zum ersten Mini-Game der Woche. Der Schnitt selbst ist da schon erledigt */
const isHedgeGameDue = () => (state.games?.hedge || 0) < CONFIG.MINIGAMES.HEDGE.PER_WEEK && state.games?.day !== state.day && !isQuiet();
function trimByEye() {
  const T = UI.games.hedge, H = CONFIG.MINIGAMES.HEDGE; state.games = { ...state.games, hedge: (state.games?.hedge || 0) + 1, day: state.day }; save();
  playGame({ title: T.title, text: gameText(T), label: T.label, model: hedgeGame(), steered: true, options: [{ t: UI.games.skip, h: T.skipHint }], done: deviation => {
    const grade = gradeOf(deviation, H, ["neat", "fair", "crooked"]), points = H.POINTS[grade]; changeRelationship(points); if (points > 0) showHearts(); playSound(points > 0 ? "harvest" : "talk");
    gameResult({ title: T.result, image: points > 0 ? "mild" : "stern", text: speech(fill(say(`minigames.hedge.${grade}`), { n: Math.max(1, Math.round(deviation)) })) + `<p>${points > 0 ? UI.kowalke.pleased : T.noHarm}</p>`, options: [{ t: UI.next }] });
  } });
}
/* Löwenzahn: Das Feld ist da schon gehackt und bleibt es. Reißt er ab, steht er ab dem nächsten Tag nur zur Zierde am Feldrand */
const isRootDue = () => { const after = CONFIG.MINIGAMES.ROOT.AFTER_FIELDS[state.games?.root || 0]; return after !== undefined && state.finds.hoed >= after && state.games?.rootDay !== state.day && !isQuiet(); };
const dandelions = () => (state.games?.dandelions || []).filter(([, day]) => day < state.day);
function pullRoot(i: number) {
  const T = UI.games.root, R = CONFIG.MINIGAMES.ROOT; state.games = { ...state.games, root: (state.games?.root || 0) + 1, rootDay: state.day }; save();
  playGame({ title: T.title, text: gameText(T), label: T.label, model: rootGame(), steered: true, options: [{ t: UI.games.skip, h: T.skipHint }], done: deviation => {
    const grade = gradeOf(deviation, R, ["neat", "fair", "torn"]), { portions, energy } = R.BONUS[grade], before = state.energy; state.portions += portions; state.energy = Math.min(Math.max(before, maxEnergy()), before + energy);
    if (grade === "torn") (state.games!.dandelions ||= []).push([i, state.day]); playSound(grade === "torn" ? "hoe" : "harvest");
    gameResult({ title: T.results[grade], text: `<p>${say(`minigames.root.${grade}`)}</p><p>${grade === "torn" ? T.noHarm : T.bonus(portions, state.energy - before)}</p>`, options: [{ t: T.done }] });
  } });
}
/* Günther wiegen: ab FROM_DAY an der losen Latte, solange er dahinter wohnt und noch nicht klein nachwächst */
const isWeighingDue = () => { const S = CONFIG.MINIGAMES.SCALE, { kind } = pumpkinLook(); return state.pumpkin === "friend" && (!kind || kind === "building") && state.day >= S.FROM_DAY && (state.games?.scale || 0) < S.PER_WEEK && !isQuiet(); };
function weighPumpkin() {
  const T = UI.games.scale, S = CONFIG.MINIGAMES.SCALE, model = scaleGame<WeightId>(S.WEIGHTS, S.MOVES); state.games = { ...state.games, scale: (state.games?.scale || 0) + 1 }; save();
  playGame({ title: T.title, text: `<p>${T.how}</p>`, label: T.label, model, options: [{ t: T.read, stay: true, f: () => game!.press() }, { t: UI.games.skip, h: T.skipHint }], done: deviation => {
    const grade = gradeOf(deviation, S, ["neat", "fair", "off"]), points = S.POINTS[grade], list = model.placed.map(id => T.weights[id]).join(", "); changeRelationship(points); if (points > 0) showHearts(); playSound(points > 0 ? "harvest" : "talk");
    gameResult({ title: T.result, image: points > 0 ? "mild" : "stern", text: `${speech(say(`minigames.scale.${grade}`))}<p><b>${T.entry}</b> ${list || T.nothing}</p><p>${points > 0 ? UI.kowalke.pleased : T.noHarm}</p>`, options: [{ t: UI.next }] });
  } });
  const box = document.createElement("div"), left = document.createElement("p"), count = () => { left.textContent = T.moves(model.moves); }; box.className = "weights"; box.setAttribute("role", "group"); box.setAttribute("aria-label", T.group); left.setAttribute("aria-live", "polite"); count();
  const weights = keysOf<WeightId>(S.WEIGHTS).map(id => { const b = document.createElement("button"); b.type = "button"; b.textContent = T.weights[id]; b.setAttribute("aria-pressed", "false"); b.onclick = () => { model.toggle(id); b.setAttribute("aria-pressed", String(model.placed.includes(id))); count(); playSound("seed"); if (!model.moves) { weights.forEach(x => x.disabled = true); $("dialog-options").querySelector("button")!.focus({ preventScroll: true }); } }; return b; });
  const side = document.createElement("div"), table = document.createElement("div"); table.className = "beside"; box.append(...weights); side.append(left, box); table.append(game!.canvas, side); $("dialog-text").append(table); // quer auf dem Handy stehen Waage und Gewichte nebeneinander
  weights[0]!.focus({ preventScroll: true });
}
/* Haltung bewahren: vor der ersten Regel der Begehung. Was herumliegt, ist nur Zierde und nie ein Verstoß. after() setzt die Begehung fort */
const isComposureDue = () => (state.games?.composure || 0) < CONFIG.MINIGAMES.COMPOSURE.PER_WEEK;
function keepComposure(after: () => void) {
  const T = UI.games.composure, H = CONFIG.MINIGAMES.COMPOSURE, note = document.createElement("p"); state.games = { ...state.games, composure: (state.games?.composure || 0) + 1 }; save();
  const model = composureGame(() => { note.textContent = UI.quote(say("minigames.composure.caught")); playSound("anger"); });
  playGame({ title: T.title, text: gameText(T), label: T.label, model, steered: true, options: [{ t: UI.games.skip, h: T.skipHint, f: after }], done: left => {
    const grade = gradeOf(left, H, ["neat", "fair", "messy"]), points = H.POINTS[grade]; changeRelationship(points); if (points > 0) showHearts(); playSound(points > 0 ? "harvest" : "talk");
    gameResult({ title: T.results[grade], image: points > 0 ? "mild" : "stern", text: `${speech(say(`minigames.composure.${grade}`))}<p>${points > 0 ? UI.kowalke.pleased : T.noHarm}</p>`, options: [{ t: T.done, f: after }] });
  } });
  note.className = "game-note"; note.setAttribute("aria-live", "polite"); note.textContent = T.start;
  const row = document.createElement("div"); row.className = "beside"; row.append(game!.canvas, note); $("dialog-text").append(row); // quer auf dem Handy steht die Bemerkung neben dem Garten
  game!.canvas.focus({ preventScroll: true });
}
/* Formular: Felder ankreuzen, dann stempeln. Erst danach gilt der Antrag als gestellt */
const shuffled = <T>(l: T[]) => l.map((x): [number, T] => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
function formFields(requested: EasingId): FormField[] { // [{ label, options, right }], right = richtige Antwort, null = Feld bleibt leer
  const F = UI.games.form.fields, hour = (d: number) => clockTime(CONFIG.QUIET_TO + d * 60), names = [requested, ...shuffled(applicationKinds().filter(id => id !== requested)).slice(0, 2)].map(applicationName);
  const days = shuffled(Array.from({ length: CONFIG.DAYS }, (_, i) => i + 1).filter(d => d !== state.day)).slice(0, 2).concat(state.day).sort((a, b) => a - b);
  const others: FormField[] = [
    { label: F.parcel, options: ["16", "17", "71"], right: "17" }, { label: F.day, options: days.map(String), right: String(state.day) }, { label: F.quietEnd, options: [-1, 0, 1].map(hour), right: hour(0) },
    { label: F.chair[0]!, options: shuffled(F.chair.slice(1)), right: F.chair[1]! }, { label: F.reason[0]!, options: F.reason.slice(1), right: null }];
  return shuffled([{ label: F.purpose, options: shuffled(names), right: names[0]! }, ...shuffled(others).slice(0, CONFIG.MINIGAMES.FORM.QUESTIONS - 1)]);
}
function fillForm(requested: EasingId) {
  if (!CONFIG.MINIGAMES.FORM.QUESTIONS) return apply(requested);
  const T = UI.games.form, fields = formFields(requested), answers = fields.map((): string | null => null), skip = { t: T.skip, h: T.skipHint, f: () => apply(requested) };
  dialog({ title: T.title, text: `<p>${T.how}</p><div class="form"></div>`, options: [{ t: T.toStamp, f: () => stampForm(requested, { right: fields.filter((q, i) => answers[i] === q.right).length, all: fields.length }, skip) }, skip] });
  fields.forEach((q, i) => {
    const group = document.createElement("div"), name = document.createElement("b"), buttons = q.options.map(o => { const b = document.createElement("button"); b.type = "button"; b.textContent = o; b.setAttribute("aria-pressed", "false"); return b; });
    group.setAttribute("role", "group"); name.id = `form-field-${i}`; name.textContent = `${i + 1}. ${q.label}`; group.setAttribute("aria-labelledby", name.id); group.append(name, ...buttons); $("dialog-text").querySelector(".form")!.append(group);
    buttons.forEach((b, k) => b.onclick = () => { answers[i] = answers[i] === q.options[k] ? null : q.options[k]!; buttons.forEach((x, j) => x.setAttribute("aria-pressed", String(answers[i] === q.options[j]))); playSound("seed"); }); // noch einmal antippen macht das Feld wieder frei
  });
  $("dialog-text").querySelector<HTMLElement>(".form button")!.focus({ preventScroll: true });
}
function stampForm(requested: EasingId, form: Pick<FormResult, "right" | "all">, skip: Option) {
  const T = UI.games.stamp, F = CONFIG.MINIGAMES.FORM;
  playGame({ title: T.title, text: gameText(T), label: T.label, model: stampGame(), options: [{ t: T.press, stay: true, f: () => game!.press() }, skip], done: deviation => {
    const wrong = form.all - form.right, stamp = gradeOf(deviation, F, ["neat", "fair", "sloppy"]);
    apply(requested, { ...form, stamp, grade: stamp === "sloppy" || wrong > 1 ? "sloppy" : wrong || stamp === "fair" ? "fair" : "neat" }); render(); save();
  } });
}
const formResult = ({ right, all, stamp, grade }: FormResult) => `<p><b>${UI.games.form.result}</b> ${UI.games.form.right(right, all)}, ${UI.games.stamp.grades[stamp]}. ${say(`minigames.form.${grade}`)}</p>`;

/* ---------- Nacht und Morgen ---------- */
function growOvernight() {
  let grown = 0, thirsty = 0;
  state.fields.forEach(f => {
    if (f.crop && !isRipe(f)) { if (f.wet) { f.growth!++; grown++; } else thirsty++; }
    if (f.wet && f.moisture) f.moisture--; else f.wet = false; // moisture: genügsame Sorten bleiben länger feucht
  });
  waterFromBarrel();
  return { grown, thirsty };
}
function waterFromBarrel() { // Regentonne: die vier Felder direkt daneben sind morgens schon gegossen
  const barrel = placedDecor().find(d => d[0] === "rainBarrel"); if (!barrel) return;
  state.fields.forEach((f, i) => { const [x, y] = fieldCenter(i); if (f.soil === "tilled" && !f.decor && Math.abs(x - barrel[1]) + Math.abs(y - barrel[2]) < M.TILE * 1.3) f.wet = true; });
}
function sleep() {
  if (sceneDue()) return scene(sleep);
  locked = true; target = null; keys.clear(); playSound("night"); $("night").classList.add("on");
  const { grown, thirsty } = growOvernight(), unnoticed = state.visited && !state.talked; if (unnoticed) changeRelationship(SEASON.PATH!.UNNOTICED); state.visited = false;
  state.day++; state.clock = CONFIG.DAY_START; state.energy = maxEnergy(); state.hedge += hedgeGrowth(); if (noticeEffect("rain")) state.fields.forEach(f => { if (f.soil === "tilled" && !f.decor) f.wet = true; }); state.talked = false; state.gifts = 0; state.compost = false; state.x = M.HUT.tx; state.y = M.HUT.ty + 8; state.steps.sleep = true; NPC.resting = false; shout.call = null; if (state.season) state.season.satToday = false;
  save();
  setTimeout(() => {
    $("night").classList.remove("on"); locked = false; render();
    const ripe = state.fields.filter(isRipe).length, T = UI.morning, z = [T.hedge(state.hedge)];
    if (grown) z.unshift(T.grown(grown));
    if (thirsty) z.push(T.thirsty(thirsty));
    if (ripe) z.push(T.ripe(ripe));
    if (state.pumpkin === "friend" && state.day === CONFIG.READING.day) z.push(fill(TEXTS.reading.morning, readingValues()));
    if (isWeighingDue() && state.day === CONFIG.MINIGAMES.SCALE.FROM_DAY) z.push(TEXTS.minigames.scale.morning);
    if (state.games?.dandelions?.some(([, day]) => day === state.day - 1)) z.push(say("minigames.root.back"));
    if (unnoticed) z.push(SECOND_YEAR.unnoticed);
    rememberSource("notices"); save();
    dialog({ title: T.title(state.day, CONFIG.DAYS), text: dayText("notices") + effectHtml() + `<p>${z.join(" ")}</p>`, options: [{ t: T.noted }] });
  }, 750);
}

/* ---------- Begehung ---------- */
function evaluateGarden(s = state): Evaluation {
  const n = s.fields.filter(isPlanted).length;
  const v = [s.hedge > hedgeMax(s), n < requiredFields(s), s.disturbances > disturbancesMax(s), ...s.extraRules.map(id => !check(id, s).ok)], count = v.filter(Boolean).length;
  const nice = s.relationship >= CONFIG.RELATIONSHIP_LENIENT, leverage = hasLeverage(s), covered = (nice ? 1 : 0) + (leverage ? 1 : 0);
  const outcome = !count ? (s.pumpkin === "friend" ? "pumpkinGodparent" : "exemplary") : s.season && nice && count === 1 ? "tolerated" : count <= covered ? (leverage ? "standoff" : "tolerated") : "warning";
  return { v, n, count, outcome };
}
const exemptions = () => { const r = evaluateGarden(), strict = evaluateGarden({ ...state, application: null }); return strict.v.map((x, i) => x && !r.v[i]); }; // wo erst die Ausnahme den Verstoß verhindert
const ruleResult = (r: Evaluation, i: number, tolerated: boolean) => r.v[i] ? tolerated ? state.appeal?.upheld ? UI.appeal.waived : UI.verdict.overlooked : UI.verdict.breach : exemptions()[i] ? UI.verdict.exempt : UI.verdict.met;
function pattern(): keyof typeof TEXTS.inspection.impression { // wie der Garten angelegt ist, Schlüssel in TEXTS.inspection.impression
  const a = state.fields.map(f => f.crop), n = a.filter(Boolean).length, kinds = [...new Set(a.filter(x => x !== undefined))];
  if (n < 6) return "empty";
  const rows = Array.from({ length: M.ROWS }, (_, z) => a.slice(z * M.COLS, z * M.COLS + M.COLS));
  const columns = Array.from({ length: M.COLS }, (_, x) => rows.map(z => z[x]));
  const isUniform = (l: (CropId | undefined)[][]) => { const b = l.filter(r => r.some(Boolean)); return b.length > 1 && b.every(r => r.filter(Boolean).length >= 4 && new Set(r.filter(Boolean)).size === 1); };
  if (kinds.length > 1 && (isUniform(rows) || isUniform(columns))) return "rows";
  if (n >= 8 && !unevenPairs(state)) return "mirrored";
  if (kinds.length === 1) return "mono";
  return kinds.length === 3 && BASE_CROPS.every(s => kinds.includes(s)) ? "colorful" : "normal"; // „bunt“ nennt die drei Grundsorten beim Namen
}
function impression() {
  const k = pattern(); return fill(comment("impression." + k), { crop: CROP[state.fields.find(f => f.crop)?.crop!]?.plural });
}
function inspection() {
  state.clock = Math.max(state.clock, CONFIG.INSPECTION_AT); target = null; NPC.resting = false; save(); heard.clear();
  const r = evaluateGarden(), h = { h: meters(state.hedge), slack: hedgeLimit() - state.hedge }, f = { n: r.n, required: requiredFields() }, exempt = exemptions(), today = state.fields.filter(q => q.sownDay === CONFIG.DAYS && q.crop).length;
  const texts = [
    fill(comment("hedge." + (r.v[0] ? "bad" : state.hedge <= 95 ? "bare" : state.hedge >= hedgeLimit() - 6 ? "close" : "good")), h),
    fill(comment("bed." + (r.v[1] ? "bad" : today > r.n / 2 ? "fresh" : r.n >= REQUIRED_FIELDS * 1.5 ? "many" : "good")), f),
    fill(comment("quiet." + (r.v[2] ? "bad" : state.disturbances ? "once" : "good")), { n: state.disturbances }),
    ...state.extraRules.map(id => { const p = check(id), z = TEXTS.extraRules[id], again = state.season ? state.season.chronicle.filter(x => x.rules.some(q => q[0] === id && q[1])).length : 0; // in der Saison gilt ein Nachtrag bis zu drei Wochen
      return fill(!p.ok ? comment(`${id}.bad`, "extraRules") : p.loophole && "loophole" in z ? SEASON_TEXTS.amendmentsAgain.loophole[id]?.[again - 1] || comment(`${id}.loophole`, "extraRules") : SEASON_TEXTS.amendmentsAgain[id]?.[again - 1] || comment(`${id}.good`, "extraRules"), { ...ruleValues(id), ...(id === "showBasket" && { pieces: CONFIG.EXTRA_RULES[id].pieces - easing(id) }), n: p.n, h: meters(state.hedge) }); })].map((t, i) => exempt[i] ? comment("exempt", "applications") : t);
  const T = UI.inspection, names = [...T.names, ...state.extraRules.map(id => T.amendment(TEXTS.extraRules[id].name))];
  const step = (i: number): void => {
    if (i < names.length) { playSound(r.v[i] ? "anger" : "stamp"); return dialog({ title: names[i]!, image: r.v[i] ? "outraged" : "mild", text: `<div class="stamp ${r.v[i] ? "warning" : ""}">${r.v[i] ? T.breach : T.met}</div>` + speech(texts[i]!), options: [{ t: UI.next, f: () => step(i + 1) }] }); }
    if (i === names.length) return dialog({ title: T.impression, image: "stern", text: speech(impression()) + designVerdict(), options: [{ t: UI.next, f: () => step(i + 1) }] });
    if (evaluateGarden().outcome === "warning" && state.pumpkin === "discovered") return dialog({ title: T.hearing, image: "stern", text: speech(comment("pumpkinQuestion")), options: [
      { t: T.pumpkin, f: () => { state.pumpkin = "leverage"; dialog({ title: T.hearing, image: "caught", text: speech(comment("pumpkinLate")), options: [{ t: T.toVerdict, f: conclude }] }); } },
      { t: T.stand, f: () => dialog({ title: T.hearing, image: "stern", text: speech(comment("silence")), options: [{ t: T.toVerdict, f: conclude }] }) }] });
    conclude();
  };
  const isFinale = state.season!?.week >= SEASON.WEEKS;
  dialog({ title: isFinale ? SEASON_TEXTS.finale.title : T.title, image: "stern", text: speech(isFinale ? SEASON_TEXTS.finale.opening : comment("opening")), options: [{ t: T.begin, f: () => isComposureDue() ? keepComposure(() => step(0)) : step(0) }] });
}
function conclude() { state.outcome = evaluateGarden().outcome; state.phase = "ended"; if (!state.season) chooseWording(); state.season ? fileSeasonWeek() : fileWeek(); verdict(); playSound("stamp"); }
function chooseWording() { // Fassung des Bescheids der Einzelwoche. Sie steht im Spielstand, damit sie beim nächsten Blick dieselbe ist
  const path = `outcomes.${state.outcome}.text`; state.wording = rarestVersion(path, versions(path)); heard.add(`${path}.${state.wording}`);
}
function verdict() {
  if (state.season) return seasonVerdict();
  active = false; const e = outcomeTexts(), r = evaluateGarden(), names = [...UI.rules.names, ...state.extraRules.map(id => TEXTS.extraRules[id].name)], tolerated = state.outcome === "tolerated" || state.outcome === "standoff";
  dialog({ title: e.title, image: e.mood, text: `<div class="stamp ${state.outcome}">${e.stamp}</div><p>${e.text}</p>
    <div class="checks">${names.map((n, i) => `<span>${n}</span><span class="${r.v[i] ? "bad" : "good"}">${ruleResult(r, i, tolerated)}</span>`).join("")}
    <span>${UI.verdict.harvests}</span><span>${state.stats.harvest}</span><span>${UI.verdict.cash}</span><span>${money(state.money)}</span><span>${UI.verdict.relationship}</span><span>${relationshipWord(state.relationship)}</span></div>`,
    options: [{ t: UI.start.weekNew, h: CONFIG.EXTRA_RULES_PER_WEEK[amendmentCount] ? UI.verdict.newAmendments : "", f: newWeek }, ...appealOption(verdict), { t: UI.records.open, f: () => recordFolder(verdict) }, certificateOption(() => weekCertificate(e.title, UI.certificate.week), verdict), startOption()] });
}

/* ---------- Einspruch gegen eine Abmahnung ---------- */
/* state.sources: Aushänge und Gespräche dieser Woche. state.appeal: { choices: [[Schlüssel, richtig wiedergegeben]], cited: gewählte Position, upheld }.
   Die Auswahl wird einmal gezogen und gespeichert, sonst verriete ein zweiter Blick die Lösung. */
const citations = (key: string): string[] | undefined => (TEXTS.appeal.citations as Citations)[key] || (SECOND_YEAR.citations as Citations)[key], citation = ([key, correct]: AppealChoice) => citations(key)![correct ? 0 : 1]!;
const outcomeTexts = () => { const e = TEXTS.outcomes[state.outcome!]; return { ...e, text: e.text[state.wording!] ?? e.text[0]!, ...(state.appeal?.upheld && TEXTS.appeal.verdict) }; };
function appealChoices(): AppealChoice[] {
  const known = (key: string) => !!citations(key), saved = state.appeal?.choices; if (saved?.every(([key]) => known(key))) return saved;
  const shuffle = <T>(l: T[]) => l.map((x): [number, T] => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  return shuffle(shuffle(state.sources.filter(known)).slice(0, CONFIG.APPEAL.choices).map((key, i): AppealChoice => [key, i === 0]));
}
function appealOption(back: () => void): Option[] {
  const T = UI.appeal, used = state.appeal?.upheld === false, spent = !!state.season && state.season.chronicle.filter(x => x.appealed).length >= CONFIG.APPEAL.upheldPerSeason;
  if (state.outcome !== "warning" || appealChoices().length < 2) return []; // wer nichts gelesen hat, kann sich auf nichts berufen
  return [{ t: T.open, h: used ? T.used : spent ? T.spent : T.hint, disabled: used || spent, f: () => appealForm(back) }];
}
function appealForm(back: () => void) {
  const T = UI.appeal, choices = appealChoices(); state.appeal = { choices }; save(true);
  dialog({ title: T.title, image: "stern", text: TEXTS.appeal.form, options: [...choices.map((x, i) => ({ t: citation(x), f: () => decideAppeal(i, back) })), { t: T.back, f: back }] });
}
function decideAppeal(i: number, back: () => void) {
  const { choices } = state.appeal!, upheld = choices[i]![1], decision = upheld ? "upheld" : "dismissed", T = UI.appeal; Object.assign(state.appeal!, { cited: i, upheld });
  if (upheld) withdrawWarning(); const quote = comment(decision, "appeal"); rememberHeard(); saveRecords(); save(true); playSound("stamp");
  dialog({ title: T.decision, image: upheld ? "caught" : "mild", text: `<div class="stamp ${upheld ? "" : "warning"}">${T.stamps[decision]}</div>${speech(quote)}<p><b>${T.cited}</b> ${citation(choices[i]!)}</p>${upheld ? "" : `<p><b>${T.correct}</b> ${citation(choices.find(x => x[1])!)}</p>`}`,
    options: [{ t: T.done[decision], f: back }] });
}
function withdrawWarning() { // Die Woche ist schon abgeheftet: Stand, Saisonchronik und Aktenordner nachtragen
  const q = state.season, filed = (q ? records.season.weeks : records.weeks).at(-1), change = { outcome: "tolerated", appealed: true };
  if (filed?.outcome === "warning" && (q ? (filed as FiledSeasonWeek).number === q.number && (filed as FiledSeasonWeek).week === q.week : filed.harvest === state.stats.harvest && filed.money === state.money)) Object.assign(filed, change); // fehlt, wenn der Ordner vernichtet wurde
  if (q) { q.warnings--; Object.assign(q.chronicle.at(-1)!, change); }
  state.outcome = "tolerated";
}

/* ---------- Bescheid als Bild ---------- */
const certificateOption = (content: () => Certificate, back: () => void): Option => ({ t: UI.certificate.open, f: () => certificate(content(), back) });
const quoteFor = (list: string[]) => list[(state.stats.harvest + state.hedge + state.money) % list.length]!; // derselbe Bescheid zeigt immer dasselbe Zitat
function weekCertificate(title: string, place: string): Certificate {
  const o = state.outcome!, e = outcomeTexts(), r = evaluateGarden(), T = UI.verdict, tolerated = o === "tolerated" || o === "standoff";
  const rules = [...UI.rules.names, ...state.extraRules.map(id => TEXTS.extraRules[id].name)].map((name, i): CertificateRow => ({ name, value: (i ? "" : UI.certificate.meters(state.hedge) + ", ") + ruleResult(r, i, tolerated), tone: r.v[i] ? "bad" : "good" }));
  return { title, place, stamp: e.stamp, style: o, mood: e.mood, quote: quoteFor(state.appeal?.upheld ? TEXTS.appeal.certificate : TEXTS.certificate.outcomes[o]), rows: [...rules, { name: state.season ? T.harvestsWeek : T.harvests, value: state.stats.harvest }, { name: T.relationship, value: relationshipWord(state.relationship) }] };
}
function endingCertificate(): Certificate {
  const q = state.season!, e = SEASON_TEXTS.endings[q.ending as Ending]!, c = q.chronicle, T = UI.verdict, C = UI.certificate;
  return { title: e.title, place: C.season(q.number), stamp: e.stamp, style: e.style, mood: e.mood, quote: quoteFor(e.quotes || TEXTS.certificate.endings[q.ending as FirstEnding]), rows: [
    { name: UI.rules.names[0]!, value: C.meters(state.hedge) }, { name: T.harvests, value: c.reduce((a, x) => a + x.harvest, 0) }, { name: UI.review.spotless, value: T.warningsOf(c.filter(x => !x.violations).length, c.length) },
    { name: T.warnings, value: q.warnings }, { name: UI.review.donated, value: money(q.fund + (q.pumpkinFund || 0)) }] };
}
function certificate(content: Certificate, back: () => void) { // Das Bild steht schon vor dem Klick auf „Teilen“ bereit: Browser erlauben das Teilen nur unmittelbar danach
  const T = UI.certificate, url = drawCertificate(content).toDataURL("image/png"), file = toFile(url, T.file);
  const show = () => {
    dialog({ title: T.title, text: `<img class="certificate" width="1080" height="1350">`, options: [
      ...(canShare(file) ? [{ t: T.share, f: () => { share(file, T.message(content.title)); show(); } }] : []), { t: T.save, f: () => { download(file); show(); } }, { t: T.back, f: back }] });
    Object.assign($("dialog-text").querySelector("img")!, { src: url, alt: T.alt(content.title, content.stamp, content.quote) });
  };
  show();
}

/* ---------- Saison: Stand und Moduswechsel ---------- */
/* state.season gibt es nur in der Saison. phase dort: playing, ended (Bescheid), transition (Wochenwechsel), finale (Rückblick), finished, lost.
   paused steht nur noch in Ständen aus der Zeit, als die Saison nach Woche 3 ruhte: Sie gehen mit der nächsten Woche weiter. */
const rememberMode = (m: Mode) => { try { localStorage.setItem("parzelle17.mode", m); } catch (e) { /* ohne Speicher spielbar */ } };
const rememberedMode = () => { try { return localStorage.getItem("parzelle17.mode"); } catch (e) { return null; /* ohne Speicher spielbar */ } };
const relationshipCap = () => SEASON.RELATIONSHIP_CAPS[state.season!.week - 1]!;
function updateCrops() { const year = yearOf(state); SEASON = year > 1 ? { ...CONFIG.SEASON, ...yearSettings[year] } : CONFIG.SEASON; SEASON_TEXTS = YEAR_TEXTS[year]; crops = (BASE_CROPS as CropId[]).concat(state.season ? state.season.unlocked.filter(isCrop) : []); crops.forEach(s => state.stock[s] = state.stock[s] || 0); }
/* Das zweite Pachtjahr steht offen, sobald das erste mit irgendeinem Ausgang außer der Neuvergabe zu Ende ging */
const firstYearEnding = () => (records.season.endings || []).filter((e): e is FirstEnding => !!FIRST_YEAR_TEXTS.endings[e as FirstEnding]).pop(), isSecondYearOpen = () => !!firstYearEnding();
function newSeason() {
  if (!isSecondYearOpen()) return firstYear();
  const T = UI.years; dialog({ title: T.title, text: T.text, options: [{ t: T.second, h: T.secondHint, f: secondYear }, { t: T.first, h: T.firstHint, f: firstYear }, { t: UI.start.back, f: showStart }] });
}
function firstYear() {
  hideStart();
  const newcomer = !records.weeks.length && !records.season.weeks.length; active = false;
  state = { ...newState(), season: { number: records.season.started + 1, week: 1, warnings: 0, unlocked: [], chosen: 0, scenes: {}, fund: 0, pumpkinFund: 0, leverageUsed: false,
    lawn: {}, decorStorage: {}, shown: [], satToday: false, used: [], mondays: [], amendments: [], chronicle: [] }, texts: FIRST_TEXTS() };
  updateCrops(); NPC.y = 300; shout.call = null; render();
  dialog({ title: UI.handover.titleSeason, image: "stern", text: SEASON_TEXTS.start, options: [
    { t: UI.handover.acceptSeason, h: UI.handover.acceptSeasonHint, f: () => { // erst jetzt wird eine frühere Saison überschrieben
      rememberMode("season"); records.season.started++; state.texts = drawSeasonTexts(); state.noticeEffects = drawNoticeEffects(); saveRecords(); active = true; save(); if (newcomer) { active = false; tutorial(); } } },
    { t: UI.start.back, f: showStart }] });
}
/* Was das zweite Pachtjahr vom ersten wissen muss. Liegt als records.season.last im Aktenordner */
function yearSummary(s: GameState): YearSummary {
  const q = s.season!, F = CONFIG.SEASON, saved = (q.pumpkinFund || 0) >= F.PUMPKIN_FUND;
  const owned = [...s.fields.map(f => f.decor), ...Object.values(q.lawn || {}), ...entriesOf<DecorId, number>(q.decorStorage || {}).filter(([, n]) => n).map(([d]) => d)];
  return { ending: q.ending as FirstEnding, pumpkin: !saved ? "soup" : q.scenes[5] === "moving" ? "moving" : "building", table: q.fund >= F.TABLE_FUND, decor: keysOf<DecorId>(DECOR).filter(d => d !== "pot" && owned.includes(d)) };
}
function secondYear() { // erst fehlende Angaben, dann das Erinnerungsstück, dann die Ernennung
  const T = SECOND_YEAR.missing, saved = load(SEASON_KEY), ending = firstYearEnding();
  const last = records.season.last || (saved?.phase === "finished" && yearOf(saved) === 1 && saved.season!.ending ? yearSummary(saved) : null); if (last) return chooseMemento(last);
  // Ordner aus der Zeit, als er nur den Ausgang kannte: Frau Kowalke fragt nach
  const askTable = (pumpkin: PumpkinFate) => dialog({ title: T.title, image: "stern", text: T.table, options: ([["saved", true], ["sanded", false]] as const).map(([k, table]) => ({ t: T[k], f: () => chooseMemento({ ending: ending!, pumpkin, table, decor: [] }) })) });
  dialog({ title: T.title, image: "caught", text: T.pumpkin, options: (["building", "moving", "soup"] as const).map(k => ({ t: T[k], f: () => askTable(k) })) });
}
function chooseMemento(past: YearSummary) {
  const T = SECOND_YEAR.memento, kinds = past.decor.filter(d => DECOR[d]); if (!kinds.length) return beginSecondYear(past);
  dialog({ title: T.title, image: "mild", text: T.text, options: [...kinds.map(d => ({ t: DECOR[d].name, h: DECOR[d].info, f: () => beginSecondYear(past, d) })), { t: T.none, f: () => beginSecondYear(past) }] });
}
function beginSecondYear({ ending, pumpkin, table }: PastYear, memento?: DecorId) {
  hideStart(); active = false; const truce = ending === "standoff", ids = keysOf<NeighborId>(CONFIG.YEARS[2].PATH.NEIGHBORS), each = <T>(f: () => T) => Object.fromEntries(ids.map(id => [id, f()])) as Record<NeighborId, T>;
  state = { ...newState(), relationship: CONFIG.YEARS[2].RELATIONSHIP_START, pumpkin: truce ? "leverage" : "friend", monday: ["newYear", 0], season: { number: records.season.started + 1, year: 2, past: { ending, pumpkin, table }, week: 1, warnings: 0,
    unlocked: memento ? [memento] : [], chosen: 0, scenes: {}, fund: 0, pumpkinFund: 0, leverageUsed: truce, lawn: {}, decorStorage: memento ? { [memento]: 1 } : {}, shown: [], satToday: false, used: [], mondays: [], amendments: [], chronicle: [],
    issued: [], trust: each(() => 0), talks: each((): number[] => []), findings: each((): number[] => []), noted: {}, notes: 0, gossip: {} } as SecondSeason, reacted: [], benefits: [], texts: FIRST_TEXTS() };
  updateCrops(); NPC.y = 300; shout.call = null; render();
  dialog({ title: UI.handover.titleSecond, image: "stern", text: SECOND_YEAR.openings[ending] + SECOND_YEAR.handover, options: [
    { t: UI.handover.acceptSecond, h: UI.handover.acceptSeasonHint, f: () => { // erst jetzt wird die vorige Saison überschrieben
      rememberMode("season"); records.season.started++; state.texts = drawSeasonTexts(); state.noticeEffects = drawNoticeEffects(); saveRecords(); active = true; save(); } },
    { t: UI.start.back, f: showStart }] });
}
function openWeek(s: GameState) {
  hideStart(); state = s; active = false; rememberMode("week"); updateCrops(); NPC.y = 300; shout.call = null; render();
  if (state.phase === "ended") return verdict();
  resumeGame();
}
function openSeason(s: GameState) {
  hideStart(); state = s; active = false; rememberMode("season"); updateCrops(); NPC.y = 300; shout.call = null; if (state.phase === "ended") fileSeasonWeek(); render();
  if (state.phase === "ended") return seasonVerdict();
  if (state.phase === "transition") return weekChange();
  if (state.phase === "lost") return seasonLost();
  if (state.phase === "finale") return seasonFinale();
  if (state.phase === "finished") return seasonEnding();
  if (state.phase === "paused") { nextWeek(); return weekChange(); }
  resumeGame();
}
function resumeGame() { active = true; render(); toast(UI.start.welcome); if (state.finds.open) findDialog(); }
const restartOption = (t: string, text: string, back: (() => void) | undefined, f: () => void): Option => ({ t, f: () => dialog({ title: UI.restart.title, text: `<p>${text} ${UI.restart.keepsRecords}</p>`, options: [{ t: UI.restart.no, f: back }, { t: UI.restart.yes, f }] }) });
const newWeekOption = (back?: () => void) => restartOption(UI.restart.week, UI.restart.weekText, back, newWeek);
const newSeasonOption = (back?: () => void) => restartOption(UI.restart.season, UI.restart.seasonText, back, newSeason);

/* ---------- Startbildschirm ---------- */
/* Liegt über dem eigenen Garten. Woche und Saison haben getrennte Spielstände, jede Karte zeigt ihren. */
let startShown = false;
const startOption = () => ({ t: UI.start.screen, h: UI.start.screenHint, f: showStart });
const weekStatus = (s: GameState) => s.phase === "ended" ? UI.start.last(TEXTS.outcomes[s.outcome!].title) : UI.start.status(s.day, CONFIG.DAYS, clockTime(s.clock));
function seasonStatus(s: GameState) {
  const w = s.season!.week, year = yearOf(s); if (s.phase === "finished") return UI.start.last(YEAR_TEXTS[year].endings[s.season!.ending as Ending]!.title);
  const t = { playing: UI.start.seasonStatus(w, s.day, CONFIG.DAYS, clockTime(s.clock)), ended: UI.start.ended(w), transition: UI.start.transition(w), paused: UI.start.waiting(w + 1), finale: UI.start.finale, lost: UI.start.seasonLost }[s.phase]; return year > 1 ? UI.years.status(t) : t;
}
function weekCard(): Card {
  const s = load(), k = { id: "week" as const, title: UI.start.week, text: UI.start.weekText(CONFIG.DAYS), image: (c: Ctx) => (["radish", "lettuce", "tomato"] as const).forEach((a, i) => Draw.plant(c, a, 1, 34 + i * 52, 72)) };
  if (!s) return { ...k, status: isIncompatible(WEEK_KEY) && TEXTS.incompatibleSave, choices: [{ t: UI.start.weekBegin, f: newWeek }] };
  if (s.phase === "ended") return { ...k, status: weekStatus(s), choices: [{ t: UI.start.weekNew, f: newWeek }, { t: UI.start.lastVerdict, f: () => openWeek(s) }] };
  return { ...k, status: weekStatus(s), choices: [{ t: UI.start.resume, f: () => openWeek(s) }, newWeekOption(showStart)] };
}
function seasonCard(): Card {
  const s = load(SEASON_KEY), k = { id: "season" as const, title: UI.start.season, text: UI.start.seasonText(CONFIG.SEASON.WEEKS), image: (c: Ctx) => { Draw.decor(c, "bench", 58, 70); Draw.decor(c, "pot", 116, 70); } };
  if (!s || s.phase === "lost") return { ...k, status: s ? seasonStatus(s) : isIncompatible(SEASON_KEY) && TEXTS.incompatibleSave, choices: [{ t: UI.start.seasonBegin, f: newSeason }] };
  if (s.phase === "finished") return { ...k, status: seasonStatus(s), choices: [{ t: UI.start.seasonNew, f: newSeason }, { t: UI.start.lastSeason, f: () => openSeason(s) }] };
  return { ...k, status: seasonStatus(s), choices: [{ t: UI.start.seasonResume, f: () => openSeason(s) }, newSeasonOption(showStart)] };
}
function showStart() {
  if (active) save(); active = false; const mode = rememberedMode();
  const season = load(SEASON_KEY); state = mode === "season" && season || load() || season || newState(); updateCrops(); NPC.y = 300; shout.call = null; target = null; keys.clear(); $("toasts").textContent = ""; render();
  const cards = [weekCard(), seasonCard()], recordsButton = { t: UI.records.button, f: () => recordFolder(showStart) }, languageButton = { t: UI.otherLanguage, f: switchLanguage }, guideButton = { t: UI.guide.button, f: () => guide(showStart) }, transferButton = { t: UI.transfer.button, f: transfer }, settingsButton = settingsOption(showStart), newsButton = { t: UI.news.button, f: () => news() }, count = unread().length;
  open = [...cards.map(k => k.choices[0]), ...cards.map(k => k.choices[1]).filter(o => o !== undefined), recordsButton, languageButton, guideButton, transferButton, settingsButton, newsButton]; openSince = performance.now(); // Tasten 1 und 2 wählen den Modus
  const makeButton = (o: Option, className: string) => { const b = document.createElement("button"); b.type = "button"; b.className = className; b.textContent = o.t; b.onclick = () => choose(open!.indexOf(o)); return b; };
  $("start-choices").replaceChildren(...cards.map(k => {
    const d = document.createElement("article"), c = document.createElement("canvas"), h = document.createElement("h3"), p = document.createElement("p"), n = document.createElement("p"); d.id = "start-" + k.id;
    c.width = 340; c.height = 170; c.setAttribute("aria-hidden", "true"); const x = c.getContext("2d")!; x.scale(2, 2); k.image(x); h.textContent = k.title; p.textContent = k.text; n.className = "status"; n.textContent = k.status || "";
    d.append(c, h, p, ...(k.status ? [n] : []), makeButton(k.choices[0], "primary"), ...(k.choices[1] ? [makeButton(k.choices[1], "secondary")] : [])); return d;
  }));
  const toggle = makeButton(languageButton, ""); toggle.id = "language"; toggle.lang = otherLanguage;
  const whatsNew = makeButton(newsButton, ""); whatsNew.id = "news"; if (count) { const n = document.createElement("b"); n.textContent = String(count); whatsNew.append(" ", n); whatsNew.setAttribute("aria-label", `${UI.news.button} ${UI.news.unread(count)}`); }
  $("start-footer").replaceChildren(makeButton(guideButton, ""), whatsNew, makeButton(recordsButton, ""), makeButton(settingsButton, ""), makeButton(transferButton, ""), toggle, $("app"), $("legal")); // „Installieren“ und „Update laden“ gehören auch hierher
  $("dialog").hidden = true; $("start").hidden = false; $("start").scrollTop = 0; $("start").inert = false; startShown = true; document.body.classList.add("start"); resize();
  if (!TOUCH.matches) $("start-" + (mode === "season" ? "season" : "week")).querySelector<HTMLElement>(".primary")!.focus({ preventScroll: true });
}
function hideStart() {
  if (!startShown) return; startShown = false; $("start").hidden = true; document.body.classList.remove("start"); document.querySelector(".buttons")!.prepend($("app")); resize();
}

/* ---------- Spielstand mitnehmen ---------- */
/* Vom Startbildschirm aus: Beide Spielstände und der Aktenordner gehen als Datei auf ein anderes Gerät (transfer.ts) */
function transfer() {
  const T = UI.transfer, content = { mode: rememberedMode(), week: load(), season: load(SEASON_KEY), records }, empty = !content.week && !content.season && !records.started && !records.season.started;
  const options = [
    { t: T.export, h: empty ? T.exportEmpty : T.exportHint, disabled: empty, f: () => {
      const shown = transfer(); handOver(pack(content), TOUCH.matches).then(way => { if (way && open === shown) dialog({ title: T.exportedTitle, text: T[way] + T.exported, options: [{ t: T.done, f: showStart }] }); }); } },
    { t: T.import, h: T.importHint, f: () => { transfer(); $("save-file").value = ""; $("save-file").click(); } },
    { t: UI.back, f: showStart }];
  dialog({ title: T.title, text: T.text, options }); return options;
}
$("save-file").onchange = async () => { const file = $("save-file").files![0], d = file && await unpack(file); if (file && startShown) receive(d as TransferFile | null); };
const transferFailed = (text: string, back: () => void = transfer) => dialog({ title: UI.transfer.failedTitle, text, options: [{ t: UI.back, f: back }] });
function readRecords(a: unknown): Records | null { return isRecords(a) ? { ...emptyRecords(), ...a } : null; }
const fitsRecords = (r: Records) => [...r.weeks, ...r.season.weeks].every(x => TEXTS.outcomes[x.outcome] && Array.isArray(x.rules));
const contentList = (c: Pick<TransferContent, "week" | "season"> & { records: Records | null }) => `<ul class="situation">${[[UI.start.week, c.week && weekStatus(c.week)], [UI.start.season, c.season && seasonStatus(c.season)], [UI.records.button, c.records && UI.transfer.verdicts(c.records.weeks.length + c.records.season.weeks.length)]]
  .map(([name, t]) => `<li><b>${name}:</b> ${t || UI.transfer.missing}</li>`).join("")}</ul>`;
function receive(d: TransferFile | null, link = false) { // link: kommt von der alten Adresse mit, sonst aus einer Datei; erst prüfen und zeigen, was ersetzt wird, dann übernehmen
  const T = UI.transfer, back = link ? showStart : transfer; if (!d) return transferFailed(link ? T.unknownLink : T.unknownFile, back);
  const part = (key: string, x: unknown) => x ? load(key, JSON.stringify(x)) : null, here = { week: load(), season: load(SEASON_KEY), records };
  let file: Content, inFile; try {
    file = { mode: d.mode, week: part(WEEK_KEY, d.week), season: part(SEASON_KEY, d.season), records: readRecords(d.records) };
    if ((d.week && !file.week) || (d.season && !file.season) || !file.records || !fitsRecords(file.records)) return transferFailed(T.otherVersion, back);
    inFile = contentList(file);
  } catch (e) { return transferFailed(T.otherVersion, back); }
  const saved = new Date(d.saved as string), empty = !here.week && !here.season && !records.weeks.length && !records.season.weeks.length;
  if (link && empty) return takeOver(file as Content & { records: Records }); // hier geht nichts verloren
  const no = { t: T.no, f: back }, yes = { t: T.yes, f: () => takeOver(file as Content & { records: Records }) };
  dialog({ title: T.receiveTitle, text: `<h3>${link ? T.inLink : T.inFile(isNaN(+saved) ? "" : saved.toLocaleString(T.locale, { dateStyle: "medium", timeStyle: "short" }))}</h3>${inFile}${empty ? "" : `<h3>${T.here}</h3>${contentList(here)}<p>${T.replace}</p>`}`, options: empty ? [yes, no] : [no, yes] });
}
function takeOver(file: Content & { records: Records }) { // was die Datei nicht enthält, bleibt auf diesem Gerät, wie es ist
  const T = UI.transfer, entries = ([[WEEK_KEY, file.week], [SEASON_KEY, file.season], [RECORDS_KEY, file.records]] as const).filter(([, x]) => x), recordsBefore = records; let before: (readonly [key: string, saved: string | null])[] = [];
  try {
    before = entries.map(([key]) => [key, localStorage.getItem(key)] as const);
    entries.forEach(([key, x]) => localStorage.setItem(key, JSON.stringify(x))); records = file.records; if (file.mode === "week" || file.mode === "season") rememberMode(file.mode);
    showStart(); // zeichnet den neuen Garten: Scheitert das, kommt der alte Stand zurück
  } catch (e) {
    records = recordsBefore; try { before.forEach(([key, x]) => x === null ? localStorage.removeItem(key) : localStorage.setItem(key, x)); } catch (e) { /* ohne Speicher spielbar */ }
    showStart(); return transferFailed(T.failed);
  }
  dialog({ title: T.receivedTitle, text: T.received, options: [{ t: T.toGarden, f: showStart }] });
}

/* ---------- Saison: Nachträge und Texte der Woche ---------- */
function drawAmendment(): RuleId | null | undefined { // einer kommt dazu, bei mehr als AMENDMENTS_MAX läuft der älteste aus
  const q = state.season!, l = extraRuleIds.filter(id => !state.extraRules.includes(id)).map((id): Scored<RuleId> => [id, (q.amendments.includes(id) ? 1000 : 0) + (records.seen[id] || 0) + Math.random() * .9]).sort((a, b) => a[1] - b[1]);
  if (l.length) { const id = l[0]![0]; state.extraRules.push(id); q.amendments.push(id); records.seen[id] = (records.seen[id] || 0) + 1; }
  return state.extraRules.length > SEASON.AMENDMENTS_MAX ? state.extraRules.shift() : null;
}
function drawSeasonTexts(): WeekTexts { // wie drawTexts, aber ohne Wiederholung innerhalb der Saison und mit festen Plätzen für die Geschichte
  const q = state.season!, fixedTalks = Object.values(FIRST_YEAR_TEXTS.fixedTalks).flat(), fixedNow = !q.year && YEAR_TEXTS[1].fixedTalks[q.week] || [], // gehören zur Geschichte des ersten Jahres
    middleCount = Math.max(1, CONFIG.DAYS - 2);
  const draw = (kind: TextKind, part: TextPart, n: number, without: number[] = []) => pool(kind)[part]!.map((_, i) => i).filter(i => !without.includes(i))
    .map((i): Scored<number> => { const k = `${kind}.${part}.${i}`; return [i, (q.used.includes(k) ? 1000 : 0) + (records.texts[k] || 0) + Math.random() * .9]; }).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]);
  const t = { talks: { first: [0], middle: fixedNow.concat(draw("talks", "middle", middleCount - fixedNow.length, fixedTalks)), last: draw("talks", "last", 1) }, notices: { middle: draw("notices", "middle", middleCount), last: draw("notices", "last", 1) } };
  Object.entries(t).forEach(([kind, o]) => Object.entries(o).forEach(([part, l]: [string, number[]]) => l.forEach(i => q.used.push(`${kind}.${part}.${i}`))));
  rememberTexts(t); return t;
}
function drawMonday(): [kind: MondayKind, version: number] { // Gespräch am ersten Tag, passend zum letzten Bescheid
  const q = state.season!, { outcome: e, appealed } = q.chronicle[q.chronicle.length - 1]!, kind = appealed ? "appealed" : e === "warning" ? e : e === "tolerated" || e === "standoff" ? "tolerated" : "good";
  const i = Math.max(0, SEASON_TEXTS.monday[kind]!.findIndex((_, i) => !q.mondays.includes(kind + i))); q.mondays.push(kind + i); return [kind, i];
}

/* ---------- Saison: Bescheid, Freischaltung, Wochenwechsel ---------- */
function fileSeasonWeek() {
  if (state.filed) return; const q = state.season!, r = evaluateGarden(); rememberHeard(); state.filed = true;
  if (state.outcome === "standoff") q.leverageUsed = true;
  if (state.outcome === "tolerated" || (state.outcome === "standoff" && r.count > 1)) state.relationship = Math.max(0, state.relationship - SEASON.LENIENCY_COST);
  if (state.outcome === "warning") q.warnings++;
  const week: FiledSeasonWeek = { number: q.number, week: q.week, outcome: state.outcome!, rules: state.extraRules.map((id, i) => [id, !r.v[3 + i]]), violations: r.count, harvest: state.stats.harvest, money: state.money, relationship: state.relationship };
  q.chronicle.push(week); records.season.weeks.push(week); records.season.started = Math.max(records.season.started, q.number); saveRecords(); save(true);
}
function seasonVerdict() {
  active = false; const q = state.season!, T = SEASON_TEXTS, e = outcomeTexts(), r = evaluateGarden(), isWarning = state.outcome === "warning", list = T.verdicts[state.outcome!], tolerated = state.outcome === "tolerated" || state.outcome === "standoff";
  const number = isWarning ? q.warnings - 1 : q.chronicle.filter(x => x.outcome === state.outcome).length - 1, names = [...UI.rules.names, ...state.extraRules.map(id => TEXTS.extraRules[id].name)], gone = q.warnings >= SEASON.WARNINGS_MAX;
  dialog({ title: UI.verdict.title(q.week, isWarning ? T.warningTitles[number] || e.title : e.title), image: e.mood, text: `<div class="stamp ${state.outcome}">${e.stamp}</div><p>${state.appeal?.upheld ? e.text : list[number % list.length] + (state.outcome === "tolerated" ? " " + T.leniency : "")}</p>
    <div class="checks">${names.map((n, i) => `<span>${n}</span><span class="${r.v[i] ? "bad" : "good"}">${ruleResult(r, i, tolerated)}</span>`).join("")}
    <span>${UI.verdict.harvestsWeek}</span><span>${state.stats.harvest}</span><span>${UI.verdict.cashWeek}</span><span>${money(state.money)}</span><span>${UI.verdict.relationship}</span><span>${relationshipWord(state.relationship)}</span><span>${UI.verdict.warnings}</span><span>${UI.verdict.warningsOf(q.warnings, SEASON.WARNINGS_MAX)}</span></div>
    ${!gone && T.outlook[q.week] ? `<p class="outlook">${T.outlook[q.week]}</p>` : ""}`,
    options: [{ t: gone ? UI.verdict[SEASON.PATH ? "handInBoard" : "handInKey"] : q.week >= SEASON.WEEKS ? UI.verdict.review : isWarning ? UI.verdict.hangUp : UI.verdict.choose, f: afterVerdict }, ...appealOption(seasonVerdict), { t: UI.records.open, f: () => recordFolder(seasonVerdict) }, certificateOption(() => weekCertificate(isWarning ? T.warningTitles[number] || e.title : e.title, UI.certificate.seasonWeek(q.number, q.week)), seasonVerdict)] });
}
function afterVerdict() {
  const q = state.season!, spare = () => [SEASON.SPARE_UNLOCK, ...SEASON.UNLOCKS.slice(0, q.week - 1).flat()].find(x => x && !q.unlocked.includes(x)), options = SEASON.UNLOCKS[q.week - 1]?.map(x => q.unlocked.includes(x) ? spare() : x);
  if (q.warnings >= SEASON.WARNINGS_MAX && SEASON.PATH) { recordEnding("impeached"); state.phase = "finished"; save(true); return turnPages(SEASON_TEXTS.endings.impeached!.pages, { title: SEASON_TEXTS.finale.title, end: seasonEnding }); } // im zweiten Jahr ist nur das Amt weg
  if (q.warnings >= SEASON.WARNINGS_MAX) { state.phase = "lost"; recordEnding("lost"); save(true); return seasonLost(); }
  if (q.week >= SEASON.WEEKS) { state.phase = "finale"; save(true); return seasonFinale(); }
  if (state.outcome !== "warning" && options && q.chosen !== q.week) return unlock(options as UnlockId[]); // es bleibt immer etwas übrig
  nextWeek(); weekChange();
}
const describe = (x: UnlockId) => isCrop(x) ? UI.unlock.crop(CROP[x], CROP[x].info!) : UI.unlock.decor(DECOR[x], DECOR[x].info);
function unlock(options: UnlockId[]) {
  const T = SEASON_TEXTS.unlock, name = (x: UnlockId) => item(x).name;
  dialog({ title: T.title, text: T.text + `<div class="choices">${options.map((x, i) => `<div><span class="image-slot" data-i="${i}"></span><b>${name(x)}</b><p>${T[x]}</p><p class="details">${describe(x)}</p></div>`).join("")}</div>`,
    options: options.map(x => ({ t: UI.unlock.request(name(x)), h: isCrop(x) ? UI.unlock.newCrop : UI.unlock.newDecor, f: () => { state.season!.unlocked.push(x); state.season!.chosen = state.season!.week; updateCrops(); playSound("stamp"); afterVerdict(); } })) });
  options.forEach((x, i) => { const b = document.createElement("canvas"); b.width = 240; b.height = 200; const c = b.getContext("2d")!; c.scale(2.4, 2.4); isCrop(x) ? Draw.plant(c, x, 1, 50, 72) : Draw.decor(c, x, 50, 70); document.querySelector(`.image-slot[data-i="${i}"]`)!.append(b); });
}
function nextWeek() {
  const q = state.season as Season & Partial<SecondSeason>; if (q.scenes[3] === "reconciled" && state.pumpkin === "leverage") state.pumpkin = "friend"; // Stände von vor Woche 4 merkten sich die Versöhnung nur in der Szene
  q.week++; const { grown } = growOvernight(), gnome = placedDecor().find(d => d[0] === "gnome");
  let overgrown = 0, protectedCount = 0;
  state.fields.forEach((f, i) => {
    f.harvested = false; delete f.sownDay; f.old = !!f.crop;
    if (f.soil !== "tilled" || f.crop || f.decor) return; const [x, y] = fieldCenter(i);
    if (gnome && Math.abs(x - gnome[1]) < 85 && Math.abs(y - gnome[2]) < 85) protectedCount++; else if (Math.random() < SEASON.WEEDS) { f.soil = "wild"; f.fertilized = f.goodSoil = f.wet = false; overgrown++; }
  });
  state.hedge = Math.max(state.hedge + SEASON.HEDGE_GROWTH, SEASON.MONDAY_HEDGE_MIN); state.relationship = Math.max(0, state.relationship + SEASON.RELATIONSHIP_WEEK_CHANGE);
  const subsidy = state.money < SEASON.MONDAY_MONEY_MIN; if (subsidy) state.money = SEASON.MONDAY_MONEY_MIN;
  Object.assign(state, { finds: drawFinds(), phase: "transition", day: 1, clock: CONFIG.DAY_START, energy: maxEnergy(), disturbances: 0, talked: false, gifts: 0, compost: false, counters: newCounters(), stats: { harvest: 0, gifts: 0, income: 0 }, filed: false, x: M.HUT.tx, y: M.HUT.ty + 8 });
  delete state.outcome; delete state.games; delete state.application; delete state.appeal; state.sources = []; delete state.read; q.satToday = false; if (SEASON.PATH) Object.assign(state, { visited: false, reacted: [], benefits: [], loophole: false }); NPC.y = 300; NPC.resting = false; shout.call = null; warnedDay = 0;
  const expired = SEASON.DRAFTS ? drawDrafts() : drawAmendment(), dutyMissed = q.week > SEASON.PATH?.DUTY.from! && q.dutyWeek !== q.week - 1; state.energy = maxEnergy(); state.texts = drawSeasonTexts(); state.noticeEffects = drawNoticeEffects(); state.monday = drawMonday();
  q.transition = { grown, overgrown, protectedCount, carriedOver: state.fields.filter(f => f.old).length, subsidy, expired, dutyMissed }; saveRecords(); save(true);
}
function weekChange() {
  active = false; render(); const q = state.season as Season & Partial<SecondSeason>, u = q.transition!, T = SEASON_TEXTS.transition, z: string[] = []; if (q.drafts) return draftDialog();
  if ((SECOND_YEAR.arrivals as Record<number, string>)[q.week] && SEASON.PATH) z.push((SECOND_YEAR.arrivals as Record<number, string>)[q.week]!);
  if (q.week === SEASON.PATH?.DUTY.from) z.push(SECOND_YEAR.dutyNew);
  if (u.dutyMissed) z.push(SECOND_YEAR.dutyMissed);
  if (u.expired) z.push(fill(SEASON_TEXTS.expired, { name: TEXTS.extraRules[u.expired].name }));
  if (q.week === SEASON.DECOR_FROM_WEEK) z.push(T.decor, T.donationBox);
  if (q.week === SEASON.PRACTICE.fromWeek) z.push(fill(T.practice, { energy: maxEnergy(), compost: compostPortions() }));
  if (u.carriedOver) z.push(fill(T.carriedOver, { n: u.carriedOver }));
  if (u.overgrown > 1) z.push(fill(T.weeds, { n: u.overgrown }));
  if (u.protectedCount) z.push(T.gnome);
  if (u.subsidy) z.push(fill(T.subsidy, { n: SEASON.MONDAY_MONEY_MIN }));
  const newest = q.chosen === q.week - 1 && q.unlocked[q.unlocked.length - 1];
  dialog({ title: UI.week.title(q.week, SEASON.WEEKS), image: "stern", text: `${SEASON.DRAFTS ? "" : `<p>${SEASON_TEXTS.weekChange[q.week] || ""}</p>`}${amendmentHtml(state)}${newest ? `<p><b>${UI.week.granted(item(newest).name)}</b> ${describe(newest)}</p>` : ""}<ul class="situation">${z.map(t => `<li>${t}</li>`).join("")}</ul>`,
    options: [{ t: UI.week.begin(q.week), f: () => { state.phase = "playing"; active = true; } }] });
}
const lookBack = () => `<div class="checks">${state.season!.chronicle.map(x => `<span>${UI.verdict.title(x.week, TEXTS.outcomes[x.outcome].title)}</span><span>${UI.harvests(x.harvest)}, ${money(x.money)}</span>`).join("")}</div>`;
function seasonLost() {
  active = false; render(); dialog({ title: SEASON_TEXTS.lost.title, image: "stern", text: SEASON_TEXTS.lost.text + lookBack(), options: [{ t: UI.week.newSeason, f: newSeason }, { t: UI.records.open, f: () => recordFolder(seasonLost) }, startOption()] });
}

/* ---------- Saison: Große Begehung, Rückblick und Ausgänge ---------- */
const recordEnding = (e: Ending | "lost") => { if (!state.season!.ending) { state.season!.ending = e; if (yearOf(state) === 1 && e !== "lost") records.season.last = yearSummary(state); records.season.endings = [...(records.season.endings || []), e]; saveRecords(); } };
const isTableSaved = () => state.season!.fund >= SEASON.TABLE_FUND, isPumpkinSaved = () => (state.season!.pumpkinFund || 0) >= SEASON.PUMPKIN_FUND;
function kindness() { // freundliche Antworten in den Szenen, dazu Tisch und Günther
  return Object.entries(state.season!.scenes).filter(([week, x]) => SEASON_TEXTS.scenes[+week]?.answers.find(a => a.remember === x)?.p! > 0).length + +isTableSaved() + +isPumpkinSaved();
}
function ending(): Ending {
  if (yearOf(state) === 2) return secondYearEnding(); const q = state.season!, E = SEASON.ENDINGS as FirstYearEndings, r = state.relationship, spotless = q.chronicle.filter(x => !x.violations).length;
  if (r >= E.friendship.relationship && kindness() >= E.friendship.kindness) return "friendship";
  if (q.warnings >= E.probation.warnings) return "probation";
  if (state.pumpkin === "leverage") return "standoff";
  if (!q.warnings && spotless >= E.deputy.spotless) return "deputy";
  return r < E.probation.relationship ? "probation" : "neighborly";
}
function secondYearEnding(): SecondEnding {
  const q = state.season as SecondSeason, E = SEASON.ENDINGS as SecondYearEndings, r = state.relationship, spotless = q.chronicle.filter(x => !x.violations).length, friends = Object.values(q.trust).filter(n => n >= E.handover.trust).length;
  if (q.warnings >= E.impeached.warnings || r < E.impeached.relationship) return "impeached";
  if (q.notes >= E.ironOrder.notes) return "ironOrder";
  if (r >= E.doubleChair.relationship && kindness() >= E.doubleChair.kindness) return "doubleChair";
  return !q.warnings && spotless >= E.handover.spotless && friends >= E.handover.neighbors ? "handover" : "unchanged";
}
/* Seiten nacheinander zeigen; options ersetzt auf der letzten Seite das „Weiter“, sonst folgt end */
function turnPages(pages: Page[], { title, options, end }: PageTurn, i = 0): void {
  if (i >= pages.length) return end!();
  dialog({ title: pages[i]!.title || title!, image: pages[i]!.image, text: fill(pages[i]!.text, { target: SEASON.TABLE_FUND, pumpkinTarget: SEASON.PUMPKIN_FUND }), options: i === pages.length - 1 && options || [{ t: UI.next, f: () => turnPages(pages, { title, options, end }, i + 1) }] });
}
function readingMemory() { // Zeile im Rückblick, falls Günther vorgelesen wurde
  const read = bookmarks(), n = Object.values(read).reduce((a, x) => a + x, 0), M = TEXTS.reading.memory; if (!n) return "";
  if ((read.sequel || 0) >= SECOND_YEAR.book.chapters.length) return `<li><b>${UI.reading.tuesdays}:</b> ${UI.quote(SECOND_YEAR.bookMemory)}</li>`;
  return `<li><b>${UI.reading.tuesdays}:</b> ${UI.quote(fill((read.novel || 0) >= TEXTS.reading.books.novel.chapters.length ? M.finished : n > 1 ? M.several : M.once, { n }))}</li>`;
}
function seasonFinale() {
  active = false; render(); const q = state.season!, F = SEASON_TEXTS.finale, R = UI.review, l = situation(), c = q.chronicle, sum = (k: "harvest") => c.reduce((a, x) => a + x[k], 0), decor = placedDecor().length;
  const facts = [[UI.verdict.harvests, sum("harvest")], [R.spotless, UI.verdict.warningsOf(c.filter(x => !x.violations).length, c.length)], [UI.verdict.warnings, q.warnings], [R.decor, decor], [R.donated, money(q.fund + (q.pumpkinFund || 0))]];
  const memories = Object.entries(q.scenes).filter(([, x]) => SEASON_TEXTS.memories[x]).map(([week, x]) => `<li><b>${UI.records.week(+week)}:</b> ${UI.quote(SEASON_TEXTS.memories[x]!)}</li>`).join("") + readingMemory();
  const verdictPages = () => SEASON_TEXTS.endings[ending()]!.pages.map(s => ({ ...s, title: F.title })), finish = { end: () => { recordEnding(ending()); state.phase = "finished"; save(true); playSound("stamp"); seasonEnding(); } };
  const statements: Page[] = SEASON.PATH ? keysOf<NeighborId>(SEASON.PATH!.NEIGHBORS).map(id => ({ title: (F as unknown as SecondFinale).statementsTitle, image: id, text: SECOND_YEAR.neighbors[id].statements.find(s => matches(s.when, l))!.text })) : F.neighbor.filter(s => matches(s.when, l)).map(s => ({ ...s, title: F.neighborTitle }));
  turnPages([
    { title: F.recordTitle, image: "stern", text: F.record + lookBack() + `<div class="checks">${facts.map(([name, n]) => `<span>${name}</span><span>${n}</span>`).join("")}</div>` },
    ...(memories ? [{ title: F.memoriesTitle, image: "mild" as const, text: F.memories + `<ul class="situation">${memories}</ul>` }] : []),
    ...statements, ...(SEASON.PATH ? [] : verdictPages()),
  ], SEASON.PATH ? { end: () => counterInspection(() => turnPages(verdictPages(), finish)) } : finish);
}
function counterInspection(after: () => void) { // zweites Jahr: Jetzt prüfen Sie. q.counter = { trap: Falle erkannt, choice }, nach dem Neuladen wird nicht noch einmal entschieden
  const q = state.season as SecondSeason, F = SEASON_TEXTS.finale as unknown as SecondFinale, title = F.counterTitle; if (q.counter?.choice) return after();
  const choose = (choice: DutyChoice) => { q.counter!.choice = choice; state.relationship = clamp(state.relationship + SEASON.COUNTER![choice], 0, relationshipCap()); if (choice === "note") q.notes++; playSound(({ note: "stamp", cough: "talk", help: "harvest" } as const)[choice]); turnPages([F.replies[choice]], { title, end: after }); };
  const breach = () => turnPages([F.breach], { title, options: (["note", "cough", "help"] as const).map(k => ({ t: F.choices[k], f: () => choose(k) })) });
  const trap = (seen: boolean) => () => { q.counter = { trap: seen }; turnPages([{ image: seen ? "mild" : "stern", text: F.trap[seen ? "seenReply" : "missedReply"] }], { title, end: breach }); };
  turnPages([...F.counter, { image: "caught", text: F.trap.text }], { title, options: [{ t: F.trap.seen, f: trap(true) }, { t: F.trap.missed, f: trap(false) }] });
}
function seasonEnding() {
  active = false; render(); const e: EndingText = SEASON_TEXTS.endings[state.season!.ending as Ending]!, l = situation(), farewell = e.farewell?.find(x => matches(x.when, l));
  dialog({ title: e.title, image: e.mood, text: `<div class="stamp ${e.style}">${e.stamp}</div>${e.text}${farewell ? `<p>${farewell.text}</p>` : ""}<div class="checks"><span>${UI.verdict.relationship}</span><span>${["friendship", "doubleChair"].includes(state.season!.ending!) ? "Ingrid" : relationshipWord(state.relationship)}</span></div>`,
    options: [...(yearOf(state) === 1 ? [{ t: UI.years.take, f: secondYear }] : []), { t: UI.week.newSeason, f: newSeason }, { t: UI.records.open, f: () => recordFolder(seasonEnding) }, certificateOption(endingCertificate, seasonEnding), startOption()] });
}

/* ---------- Saison: Szene der Woche ---------- */
const sceneDue = () => !!state.season && state.day === SEASON.SCENE_DAY && !state.season.scenes[state.season.week] && !!SEASON_TEXTS.scenes[state.season.week];
function situation() { // Stichworte für when-Bedingungen in season-texts.ts
  const q = state.season!; return new Set<string>([state.relationship >= SEASON.SCENE_WARM ? "warm" : "cold", state.pumpkin, ...(q.fund ? ["donated"] : []), ...(isTableSaved() ? [q.year ? "benchSaved" : "tableSaved"] : []), ...(q.year ? secondYearKeywords() : []), ...(isPumpkinSaved() ? ["pumpkinSaved"] : []), ...(q.warnings ? ["warned"] : []), ...Object.values(q.scenes), ...placedDecor().map(d => d[0])]);
}
const matches = (when: string | undefined, l: Set<string>) => !when || when.split(" ").every(w => w[0] === "!" ? !l.has(w.slice(1)) : l.has(w));
function scene(after: () => void) {
  const q = state.season!, Z = SEASON_TEXTS.scenes[q.week]!, l = situation();
  state.clock = Math.max(state.clock, SEASON.SCENE_TIME); shout.call = null;
  const giveAnswer = (a: SceneAnswer) => {
    q.scenes[q.week] = a.remember; if (a.pumpkin) state.pumpkin = a.pumpkin; if (a.remember === "reconciled") q.leverageUsed = true; // Entschuldigung angenommen, Druckmittel zurückgegeben
    changeRelationship(a.p); if (a.p > 0) showHearts(); playSound("talk");
    dialog({ title: Z.title, image: a.p > 4 ? "mild" : "outraged", text: speech(a.a), options: [{ t: UI.next, f: () => turnPages(Z.after.filter(s => matches(s.when, situation())), { title: Z.title, end: after }) }] });
  };
  playSound("talk"); turnPages(Z.pages.filter(s => matches(s.when, l)), { title: Z.title, options: Z.answers.filter(a => matches(a.when, l)).map(a => ({ t: a.t, f: () => giveAnswer(a) })) });
}

function secondYearKeywords() {
  const q = state.season as SecondSeason; return [...(["ending", "pumpkin"] as const).map(k => "past:" + q.past[k]), ...(q.past.table ? ["past:table"] : []), ...state.extraRules.map(id => "rule:" + id), ...keysOf<NeighborId>(q.trust).map(id => `${id}:${trustStage(id)}`),
    ...(q.week >= 4 ? ["week4"] : []), ...(records.finds.gnomeHalf ? ["gnomeFound"] : []), ...(q.counter?.choice ? [q.counter.choice] : [])];
}

/* ---------- Zweites Pachtjahr: Entwürfe ---------- */
/* q.drafts gibt es nur, solange die Entwürfe auf dem Tisch liegen. q.issued = [[Kennung, Woche]], der letzte Eintrag ist der jüngste */
function drawDrafts(): RuleId | null { // liefert den Nachtrag, der ausläuft
  const q = state.season as SecondSeason, D = SEASON.DRAFTS!, expired = state.extraRules.length >= SEASON.AMENDMENTS_MAX ? state.extraRules.shift()! : null, resting = SEASON.AMENDMENTS_MAX + D.PAUSE;
  q.drafts = keysOf<DraftId>(D.KINDS).filter(id => EXTRA_RULES[id] && !state.extraRules.includes(id) && !q.issued.some(([x, week]) => x === id && q.week - week < resting))
    .map((id): Scored<DraftId> => [id, q.issued.filter(([x]) => x === id).length + Math.random() * 1.5]).sort((a, b) => a[1] - b[1]).slice(0, D.CHOICES).map(x => x[0]);
  return expired;
}
function draftDialog() {
  const q = state.season as SecondSeason, T = UI.drafts, K = SEASON.DRAFTS!.KINDS, neighbor = (id: NeighborId) => SECOND_YEAR.neighbors[id].name;
  dialog({ title: T.title(q.week), image: "stern", text: `<p>${SEASON_TEXTS.weekChange[q.week] || ""}</p>${SECOND_YEAR.draftIntro}<ul class="situation drafts">${q.drafts!.map(id => `<li><b>${TEXTS.extraRules[id].name}</b><br>${fill(TEXTS.extraRules[id].rule, ruleValues(id))}<br><span class="good">${T.benefit} ${benefitText(id)}</span><br><small>${T.pleases(neighbor(K[id].pleases))}. ${T.hits(neighbor(K[id].hits))}.</small></li>`).join("")}</ul>`,
    options: q.drafts!.map(id => ({ t: T.enact(TEXTS.extraRules[id].name), f: () => {
      delete q.drafts; state.extraRules.push(id); q.issued.push([id, q.week]); q.amendments.push(id); records.seen[id] = (records.seen[id] || 0) + 1; state.energy = maxEnergy(); saveRecords(); playSound("stamp"); weekChange(); } })) });
}

/* ---------- Zweites Pachtjahr: Hauptweg und Nachbarn ---------- */
/* state.place ist "path", solange man auf dem Hauptweg ist. Dort gelten state.x und state.y für dessen Karte, und die Uhr steht.
   state.visited = heute schon jemanden besucht. Je Woche: state.reacted = wer schon etwas zum neuen Nachtrag gesagt hat, state.benefits = wer schon gefällig war.
   q.trust = Vertrauen, q.talks und q.findings = Positionen des schon Erlebten, q.noted = in welcher Woche notiert, q.dutyWeek = Woche des letzten Dienstgangs */
const onPath = () => state?.place === "path", neighborIds = () => keysOf<NeighborId>(SEASON.PATH!.NEIGHBORS), presentNeighbors = () => neighborIds().filter(id => state.season!.week >= SEASON.PATH!.NEIGHBORS[id].from);
const worldWidth = () => onPath() ? PATH.width(neighborIds()) : M.W;
const trustStage = (id: NeighborId) => SEASON.PATH!.TRUST.filter(n => (state.season as SecondSeason).trust[id] >= n).length;
const changeTrust = (id: NeighborId, n: number) => { const { trust } = state.season as SecondSeason; trust[id] = Math.max(0, trust[id] + n); };
const newestDraft = () => { const [id, week] = (state.season as SecondSeason).issued.at(-1) || []; return week === state.season!.week ? id as DraftId : null; };
const pathHtml = () => !SEASON.PATH || !state.season ? "" : `<p>${UI.path.hours(UI.hour(clockTime(SEASON.PATH!.UNTIL)))}</p><p><b>${UI.path.neighbors}</b> ${presentNeighbors().map(id => `${SECOND_YEAR.neighbors[id].name}, ${UI.path.stage[trustStage(id)]}`).join("; ")}.</p>`;
function gateClosed() { // warum das Tor gerade zu bleibt
  const T = SECOND_YEAR.gate; return state.day >= CONFIG.DAYS ? T.lastDay : isQuiet() ? T.quiet : state.clock >= SEASON.PATH!.UNTIL ? T.late : state.visited ? T.visited : null;
}
function gate() {
  if (!state.season || !SEASON.PATH) return toast(UI.gate.stuck);
  const reason = gateClosed(); if (reason) return toast(reason);
  const q = state.season as SecondSeason; if (!q.pathSeen) toast(SECOND_YEAR.gate.entered); q.pathSeen = true;
  Object.assign(state, { place: "path", x: PATH.GATE.x, y: PATH.GATE.y, facing: 1 }); target = null; shout.call = null; camera.hand = null; camera.x = 0; particles = []; floatingTexts = []; playSound("seed");
}
function leavePath(remark?: GossipId) { // remark: was Frau Kowalke danach kommentiert, Schlüssel in SECOND_YEAR.gossip
  Object.assign(state, { place: "garden", x: M.GATE.x, y: M.GATE.y }); target = null; camera.hand = null; camera.x = cameraTarget(); particles = []; floatingTexts = [];
  if (!remark) return; const q = state.season as SecondSeason, list = SECOND_YEAR.gossip[remark], n = q.gossip[remark] || 0, t = list[n % list.length]; q.gossip[remark] = n + 1;
  if (isQuiet()) toast(UI.decor.note(t!)); else { callOut(t!); shout.callTime = 7; }
}
const passTime = (minutes: number) => { state.visited = true; state.clock = Math.min(state.clock + minutes, dayEnd() - 1); };
function visit(id: NeighborId) {
  const q = state.season as SecondSeason, P = SEASON.PATH!, N: Neighbor = SECOND_YEAR.neighbors[id], T = UI.path, title = N.title; playSound("talk");
  if (!presentNeighbors().includes(id)) return toast(T.absent(N.name));
  if (q.noted[id] === q.week) return dialog({ title, image: id, text: speech(N.busy), options: [{ t: T.busy }] });
  const draft = newestDraft(), D = draft && !state.reacted!.includes(id) && SEASON.DRAFTS!.KINDS[draft], about = D && (D.hits === id ? N.hit[draft!] : D.pleases === id && N.pleased[draft!]); if (about) state.reacted!.push(id);
  const done = q.dutyWeek === q.week, duty = q.week >= P.DUTY.from ? [{ t: T.duty, h: done ? T.dutyDone : T.takes(P.DUTY.minutes), disabled: done, f: () => dutyVisit(id) }] : [];
  dialog({ title, image: id, text: speech(about || N.greetings[(q.week + state.day) % N.greetings.length]!) + `<p>${T.stages[trustStage(id)]}</p>`, options: [{ t: T.private, h: T.takes(P.NEIGHBORS[id].minutes), f: () => privateVisit(id) }, ...duty, { t: T.later }] });
}
function privateVisit(id: NeighborId) {
  const q = state.season as SecondSeason, N: Neighbor = SECOND_YEAR.neighbors[id], title = N.title, l = situation(); passTime(SEASON.PATH!.NEIGHBORS[id].minutes); playSound("talk");
  const open = N.talks.map((_, i) => i).filter(i => !q.talks[id].includes(i) && matches(N.talks[i]!.when, l)), i = open.find(i => N.talks[i]!.when) ?? open[0]; // was nur jetzt passt, kommt zuerst
  if (i === undefined) return dialog({ title, image: id, text: `<p>${UI.path.silent}</p>`, options: [{ t: UI.next, f: () => offerBenefit(id) }] });
  const talk = N.talks[i]!, source = `neighbors.${id}.${i}`; q.talks[id].push(i); if ((SECOND_YEAR.citations as Citations)[source]) state.sources.push(source);
  dialog({ title, image: id, text: speech(talk.says), options: talk.answers.map(a => ({ t: a.t, f: () => { changeTrust(id, a.p); playSound("talk"); dialog({ title, image: id, text: speech(a.a), options: [{ t: UI.next, f: () => offerBenefit(id) }] }); } })) });
}
function offerBenefit(id: NeighborId) { // Gefälligkeit, höchstens einmal je Woche und Nachbar. Wen der neueste Nachtrag trifft, der hat keine Zeit
  const N = SECOND_YEAR.neighbors[id], B = N.benefit, T = UI.path, W = SEASON.PATH!.BENEFITS, draft = newestDraft(), away = () => leavePath(id);
  if (state.benefits!.includes(id) || (draft && SEASON.DRAFTS!.KINDS[draft].hits === id)) return away();
  const say = (t: string, extra = "") => dialog({ title: N.title, image: id, text: speech(t) + extra, options: [{ t: T.goodbye, f: away }] }), take = () => { state.benefits!.push(id); playSound("harvest"); };
  const offer = (run: () => void) => dialog({ title: N.title, image: id, text: speech(B.offer), options: [{ t: B.yes, f: () => { take(); run(); } }, { t: T.trade, f: away }] });
  if (id === "nine") {
    if (crops.reduce((a, s) => a + state.stock[s], 0) < W.vegetables) return say(B.none);
    return offer(() => { for (let n = 0; n < W.vegetables; n++) state.stock[crops.filter(s => state.stock[s]).sort((a, b) => CROP[a].sale - CROP[b].sale)[0]!]--; state.freeSeeds = (state.freeSeeds || 0) + W.freeSeeds; say(B.done, `<p>${T.freeSeeds(state.freeSeeds)}</p>`); }); // die günstigsten Stücke
  }
  if (id === "four") { if (state.application) return say(B.none); take(); state.loophole = true; return say(B.done); }
  if (id === "twelve") { if (state.hedge <= W.hedge) return say(B.none); return offer(() => { state.hedge = W.hedge; changeRelationship(W.hedgeRelationship); say(B.done); }); }
  away();
}
function dutyVisit(id: NeighborId) {
  const q = state.season as SecondSeason, N = SECOND_YEAR.neighbors[id], T = UI.path, K: Record<DutyChoice, DutyValues> = SEASON.PATH!.DUTY_CHOICES; passTime(SEASON.PATH!.DUTY.minutes); q.dutyWeek = q.week;
  const i = N.findings.findIndex((_, i) => !q.findings[id].includes(i)), F = N.findings[Math.max(0, i)]!; if (i >= 0) q.findings[id].push(i);
  const decide = (k: DutyChoice) => () => {
    changeRelationship(K[k].relationship); changeTrust(id, K[k].trust); state.energy -= K[k].energy || 0; if (k === "note") { q.notes++; q.noted[id] = q.week; } playSound(({ note: "stamp", cough: "talk", help: "harvest" } as const)[k]);
    dialog({ title: T.found(N.name), image: id, text: `<p>${F[k]}</p>`, options: [{ t: T.goodbye, f: () => leavePath(k) }] });
  };
  dialog({ title: T.found(N.name), image: id, text: `<p>${F.found}</p>`, options: [{ t: T.note, h: T.noteHint, f: decide("note") }, { t: T.cough, h: T.coughHint, f: decide("cough") }, { t: T.help, h: T.helpHint(K.help.energy!), disabled: state.energy < K.help.energy!, f: decide("help") }] });
}
function pathTarget(x: number, y: number, near = 95): Target | null { // was auf dem Hauptweg an dieser Stelle liegt
  if (Math.abs(x - PATH.GATE.x) < 50 && y < 432) return { type: "home" };
  if (isTableSaved() && Math.abs(x - PATH.BENCH.x) < 40 && y < 440 && y > 340) return { type: "pathBench" };
  const i = neighborIds().findIndex((_, i) => Math.abs(x - PATH.center(i)) < near); return i >= 0 && y < 440 ? { type: "neighbor", i, id: neighborIds()[i]! } : null;
}
function pumpkinLook(): PumpkinLook { // was nach dem ersten Jahr aus Günther wurde
  const q = state.season; if (!q?.past) return {};
  return ({ building: { kind: "building" }, moving: { kind: state.day === CONFIG.READING.day ? "trolley" : "straw" }, soup: { kind: "small", size: 7 + q.week * 3 } } satisfies Record<PumpkinFate, PumpkinLook> as Record<PumpkinFate, PumpkinLook>)[q.past.pumpkin] || {};
}

/* ---------- Saison: Spendendose und Dekoration ---------- */
/* Zwei Sammelziele: der Tisch und, ab der Szene in Woche 5, Günther. Ist eines voll, landet die Spende gleich beim anderen */
interface Fund { key: "fund" | "pumpkinFund"; target: number; thanks: number; goalThanks: "goalThanks" | "pumpkinGoalThanks" }
const FUNDS: Record<FundId, Fund> = { // im zweiten Pachtjahr gibt es nur table: Dann ist es die Bank am Hauptweg
  table: { key: "fund", target: CONFIG.SEASON.TABLE_FUND, thanks: CONFIG.SEASON.TABLE_FUND_THANKS, goalThanks: "goalThanks" },
  pumpkin: { key: "pumpkinFund", target: CONFIG.SEASON.PUMPKIN_FUND, thanks: CONFIG.SEASON.PUMPKIN_FUND_THANKS, goalThanks: "pumpkinGoalThanks" },
};
function donationHint() {
  const q = state.season!; if (q.year) return UI.donation.bench(q.fund, SEASON.TABLE_FUND); if (!q.scenes[2]) return UI.hut.donateHint;
  return [UI.donation.table(q.fund, SEASON.TABLE_FUND), ...(q.scenes[5] ? [UI.donation.pumpkin(q.pumpkinFund || 0, SEASON.PUMPKIN_FUND)] : [])].join(", ");
}
function donationBox() {
  const q = state.season!, T = SEASON_TEXTS.donation; if (q.year || !q.scenes[5]) return donate("table");
  if (isTableSaved() || isPumpkinSaved()) return donate(isPumpkinSaved() ? "table" : "pumpkin");
  dialog({ title: UI.donation.titleBoth, text: T.choose, options: [...entriesOf<FundId, Fund>(FUNDS).map(([box, B]) => ({ t: T[`${box}Box`], h: UI.donation.progress(q[B.key] || 0, B.target), f: () => donate(box) })), { t: UI.back, f: hut }] });
}
function donate(box: FundId) {
  const q = state.season!, T = SEASON_TEXTS.donation, B = FUNDS[box], total = () => q[B.key] || 0, donation = (n: number) => () => {
    const before = total(); state.money -= n; q[B.key] = before + n; playSound("money"); toast(fill(T.thanks, { n }));
    if (before < B.target && total() >= B.target) { changeRelationship(B.thanks); showHearts(); toast(T[B.goalThanks]); } state.money ? donate(box) : hut();
  };
  const max = (CONFIG.EXTRA_RULES.cash?.max ?? Infinity) + easing("cash"), rest = state.money - max, amounts = SEASON.DONATIONS.filter(n => n <= state.money); if (rest > 0 && !amounts.includes(rest)) amounts.push(rest); if (!amounts.length) amounts.push(state.money);
  const text = box === "pumpkin" ? total() >= B.target ? T.pumpkinReached : T.pumpkin : total() >= B.target ? T.reached : q.year || q.scenes[2] ? T.table : T.before;
  dialog({ title: UI.donation.title, text: fill(text, { target: B.target }) + `<p>${UI.donation.balance(total(), state.money)}</p>`,
    options: [...amounts.map(n => ({ t: UI.donation.give(n), h: n === rest ? UI.donation.leaves(max) : "", f: donation(n) })), { t: UI.back, f: hut }] });
}
const decorKinds = (): DecorId[] => state.season && state.season.week >= SEASON.DECOR_FROM_WEEK ? ["pot", ...state.season.unlocked.filter(isDecor)] : [];
/* Alles Aufgestellte als [Art, x, y] */
const placedDecor = (): Placed[] => !state.season ? [] : state.fields.map((f, i): Placed | undefined => f.decor && [f.decor, ...fieldCenter(i)]).concat(Object.entries(state.season.lawn).map(([i, d]): Placed => [d, ...M.LAWN[+i]!])).filter(d => d !== undefined);
const isPlaced = (kind: DecorId) => placedDecor().some(d => d[0] === kind);
const decorStatus = (d: DecorId) => { const present = state.season!.decorStorage[d] || 0, n = placedDecor().filter(x => x[0] === d).length; return present ? UI.decor.stored(present) : n >= DECOR[d].max ? UI.decor.placed : UI.decor.price(DECOR[d].price, n); };
function decorAction(z: PlotTarget): Action {
  const q = state.season!, f = z.type === "field" ? state.fields[z.i]! : null, present = f ? f.decor : q.lawn[z.i], [x, y] = f ? fieldCenter(z.i) : M.LAWN[z.i]!;
  const v = (t: string, run: () => void): Action => ({ ok: true, free: true, single: true, t, f: run }), reject = (t: string): Action => ({ ok: false, t });
  if (state.tool !== "decor") { // betrachten oder benutzen
    if (present !== "bench" || q.satToday) return v(UI.decor.look(DECOR[present!].name), () => toast(SEASON_TEXTS.decor[present!].look));
    return v(UI.decor.sit(DECOR.bench.energy), () => { q.satToday = true; state.clock = Math.min(state.clock + CONFIG.COFFEE_MINUTES, dayEnd()); state.energy = Math.min(Math.max(state.energy, maxEnergy()), state.energy + DECOR.bench.energy); toast(SEASON_TEXTS.benchBreak); });
  }
  if (present) return v(UI.decor.pack(DECOR[present!].name), () => { if (f) delete f.decor; else delete q.lawn[z.i]; q.decorStorage[present] = (q.decorStorage[present] || 0) + 1; playSound("seed"); });
  if (f?.crop) return reject(UI.decor.occupied);
  if (f && f.soil !== "tilled") return reject(UI.action.weedFirst);
  const d = decorKinds().includes(state.decorKind!) ? state.decorKind! : "pot", D = DECOR[d], stock = q.decorStorage[d] || 0;
  if (!stock && placedDecor().filter(s => s[0] === d).length >= D.max) return reject(D.max > 1 ? UI.decor.tooMany(D.max) : UI.decor.onlyOne(D.name));
  if (!stock && state.money < D.price) return reject(UI.decor.tooExpensive(D.name, D.price, state.money));
  return v(UI.decor.place(D.name, stock ? 0 : D.price), () => {
    if (stock) q.decorStorage[d]!--; else { state.money -= D.price; floatText("-" + money(D.price), x, y - 16); }
    if (f) f.decor = d; else q.lawn[z.i] = d; if (d === "rainBarrel") waterFromBarrel(); playSound("seed");
    if (!q.shown.includes(d)) { q.shown.push(d); const t = SEASON_TEXTS.decor[d].shout; if (isQuiet()) toast(UI.decor.note(t)); else { callOut(t); shout.callTime = 7; } }
  });
}
function designVerdict() { // Gestaltung bringt bei der Begehung Wohlwollen, je Woche einmal
  if (!state.season) return ""; const q = state.season, T = SEASON_TEXTS.design, present = placedDecor(), kinds = new Set(present.map(d => d[0])).size, pot = present.filter(d => d[0] === "pot");
  const row = pot.some(([, x, y]) => ([[60, 0], [0, 60]] as const).some(([a, b]) => [1, 2].every(k => pot.some(t => t[1] === x + a * k && t[2] === y + b * k)))), orderly = ["rows", "mirrored"].includes(pattern());
  const points = Math.min(kinds, SEASON.DESIGN_KINDS_MAX) + (isPlaced("roseArch") ? DECOR.roseArch.design - 1 : 0) + +row + +orderly;
  if (q.designed !== q.week) { q.designed = q.week; const before = state.relationship; state.relationship = Math.max(before, Math.min(relationshipCap(), before + points * SEASON.DESIGN_POINT * (draftBenefit("symmetry")?.designFactor ?? 1))); if (state.relationship > before) showHearts(); }
  if (!points && q.week < SEASON.DECOR_FROM_WEEK) return "";
  return (kinds || q.week >= SEASON.DECOR_FROM_WEEK ? speech(`${row ? T.row + " " : ""}${!kinds ? T.none : row ? "" : kinds > 1 ? T.many : T.some}`.trim()) : "") + (points ? `<p>${UI.decor.points(points)}</p>` : "");
}

/* ---------- Werkzeuge und Ziele ---------- */
const fieldCenter = (i: number): Point => [M.GX + (i % M.COLS + .5) * M.TILE, M.GY + ((i / M.COLS | 0) + .5) * M.TILE];
function fieldAt(x: number, y: number) { const a = Math.floor((x - M.GX) / M.TILE), b = Math.floor((y - M.GY) / M.TILE); return a >= 0 && b >= 0 && a < M.COLS && b < M.ROWS ? b * M.COLS + a : -1; }
function lawnAt(x: number, y: number) { // Rasenplatz, sofern dort etwas steht oder Dekoration in der Hand ist
  if (!state.season) return -1; const i = M.LAWN.findIndex(([a, b]) => Math.abs(x - a) < 27 && Math.abs(y - b) < 25);
  return i >= 0 && (state.season.lawn[i] || state.tool === "decor") ? i : -1;
}
function targetHere(): Target | null { // was liegt vor den Füßen?
  if (onPath()) return pathTarget(state.x, state.y);
  const i = fieldAt(state.x, state.y); if (i >= 0) return { type: "field", i };
  const r = lawnAt(state.x, state.y); if (r >= 0) return { type: "lawn", i: r };
  if (state.x > 752) { if (Math.abs(state.y - M.GAP_Y) < 38) return { type: "gap" }; if (Math.abs(NPC.y - state.y) < 80) return { type: "kowalke" }; return { type: "fence" }; }
  if (Math.hypot(state.x - M.HUT.tx, state.y - M.HUT.ty) < 62) return { type: "hut" };
  if (state.x < M.COMPOST.x + M.COMPOST.w + 38 && state.y > M.COMPOST.y - 22 && state.y < M.COMPOST.y + M.COMPOST.h + 44) return { type: "compost" };
  if (Math.abs(state.x - M.GATE.x) < 38 && state.y > 548) return { type: "gate" };
  if (state.y < M.GY) return { type: "hedge" };
  return null;
}
/* Beschreibt, was E hier täte. ok=false: geht nicht; free=true: kostet keine Energie */
function actionAt(z: Target | null): Action | null {
  if (!z) return null; const w = state.tool, T = UI.action;
  if (z.type === "hut") return { ok: true, free: true, t: T.hut, f: hut };
  if (z.type === "compost") return { ok: !state.compost, free: true, t: state.compost ? T.compostUsed : T.compost, f: compost };
  if (z.type === "gate") return { ok: true, free: true, t: state.season && SEASON.PATH && !gateClosed() ? UI.gate.open : UI.gate.shut, f: gate };
  if (z.type === "home") return { ok: true, free: true, t: UI.gate.home, f: () => leavePath() };
  if (z.type === "neighbor") return { ok: true, free: true, t: UI.path.talk(SECOND_YEAR.neighbors[z.id].name), f: () => visit(z.id) };
  if (z.type === "pathBench") return { ok: true, free: true, t: UI.path.bench, f: () => toast(UI.path.benchLook) };
  if (z.type === "kowalke") return { ok: true, free: true, t: isQuiet() ? UI.kowalke.resting : T.talk, f: talk };
  if (z.type === "gap") return { ok: true, free: true, t: isReadingTime() ? T.readAloud : isWeighingDue() ? T.weigh : T.gap, f: gap };
  if (z.type === "fence") return { ok: true, free: true, t: T.fence, f: () => toast(TEXTS.fence[state.fenceView = ((state.fenceView ?? -1) + 1) % TEXTS.fence.length]!) };
  if (z.type === "hedge") { if (w !== "shears") return { ok: false, t: T.needShears }; if (state.hedge - CONFIG.HEDGE_CUT < CONFIG.HEDGE_MINIMUM) return { ok: false, t: TEXTS.hedgeMin[state.day % TEXTS.hedgeMin.length]! }; return { ok: true, loud: true, t: T.trim(CONFIG.HEDGE_CUT), f: () => { state.hedge -= CONFIG.HEDGE_CUT; for (let k = 0; k < 16; k++) spawnParticle(state.x + Math.random() * 60 - 30, 70 + Math.random() * 30, pick(["#6b9f43", "#88bd56", "#4d7d32"]), 90, "leaf"); } }; }
  if (z.type === "lawn") return decorAction(z);
  const f = state.fields[z.i]!, [mx, my] = fieldCenter(z.i), a = f.crop && CROP[f.crop];
  if (f.decor || (w === "decor" && !isRipe(f))) return decorAction(z);
  if (isRipe(f)) return { ok: true, free: true, warn: applies("red") && state.counters.red >= easing("red") && state.day === CONFIG.EXTRA_RULES.red.day && RED_CROPS.includes(f.crop!) ? T.noRed : "", t: T.harvest(a!), f: () => { const s = f.crop!; if (applies("red") && state.day === CONFIG.EXTRA_RULES.red.day && RED_CROPS.includes(s)) { state.counters.red++; toast(state.counters.red <= easing("red") ? T.exempt : T.redPicked, true); } const pieces = a!.pieces || 1; state.stock[s] += pieces; state.stats.harvest++; f.wet = false; f.moisture = 0; f.harvested = true;
    f.harvests = (f.harvests || 0) + 1; if (f.harvests < (a!.yields || 1)) f.growth = a!.days - a!.regrowth!; else { delete f.crop; f.growth = 0; f.harvests = 0; f.fertilized = f.goodSoil = !!a!.goodSoil; } playSound("harvest"); floatText(`+${quantity(s, pieces)}`, mx, my - 20); for (let k = 0; k < 9; k++) spawnParticle(mx, my, pick(["#ffe27a", "#79b843", "#fff6dd"]), 110, k % 3 ? "star" : "leaf"); } };
  if (w === "shears") return { ok: false, t: T.onlyHedge };
  if (f.soil === "wild" || f.soil === "thorns") return w !== "hoe" ? { ok: false, t: UI.action.weedFirst } : { ok: true, loud: true, t: f.soil === "thorns" ? T.brambles : T.hoe, f: () => { f.soil = f.soil === "thorns" ? "wild" : "tilled"; state.steps.hoe = true; if (f.soil === "tilled") searchSoil(mx, my); for (let k = 0; k < 10; k++) spawnParticle(mx, my + 10, k % 2 ? "#8b5a2e" : "#6f9440", 90, k % 2 ? "" : "leaf"); } };
  if (f.crop && w === "hoe" && (state.season || applies("symmetry"))) return { ok: true, free: true, single: true, t: T.dig(a!, growthStatus(f, a!)), f: () => dialog({ title: T.digTitle, text: `<p>${T.digText(a!)}</p>`, options: [{ t: T.digNo }, { t: T.digYes, f: () => { delete f.crop; f.growth = 0; f.wet = false; f.moisture = 0; f.harvests = 0; f.fertilized = false; playSound("hoe"); } }] }) };
  if (!f.crop) {
    if (w === "hoe") return { ok: false, t: T.hoed };
    if (w === "can") return { ok: false, t: T.sowFirst };
    const s = { ...CROP[state.selectedCrop], seed: seedPrice(state.selectedCrop) }; if (state.money < s.seed) return { ok: false, t: T.tooExpensive(s, s.seed, state.money) };
    return { ok: true, t: `${T.sow(s)}${f.goodSoil ? T.goodSoil : state.portions ? T.withCompost : ""})`, f: () => { state.money -= s.seed; if (state.freeSeeds) state.freeSeeds--; f.crop = state.selectedCrop; f.growth = 0; f.sownDay = state.day; if (state.season) { f.old = false; f.harvested = false; f.harvests = 0; } if (f.goodSoil || state.portions) { if (!f.goodSoil) state.portions--; f.goodSoil = false; f.growth = Math.min(CONFIG.COMPOST_HEAD_START, s.days - 1); f.fertilized = true; } state.steps.seed = true; floatText("-" + money(s.seed), mx, my - 16); } };
  }
  if (w === "can") return f.wet ? { ok: false, t: a!.water ? T.stillWet(a!) : T.watered(a!) } : { ok: true, warn: applies("watering") && state.clock >= CONFIG.EXTRA_RULES.watering.to ? T.lateWater : "", t: T.water(a!), f: () => { f.wet = true; f.moisture = (a!.water || 1) - 1; if (applies("watering") && state.clock >= CONFIG.EXTRA_RULES.watering.to) { state.counters.watering++; toast(state.counters.watering <= CONFIG.EXTRA_RULES.watering.allowed ? T.lateOnce : check("watering").ok ? T.exempt : T.lateAgain, true); } state.steps.can = true; for (let k = 0; k < 12; k++) spawnParticle(mx + Math.random() * 30 - 15, my - 16, "#4f9bd6", 40, "drop"); } };
  return { ok: false, t: T.status(a!, growthStatus(f, a!)) };
}
const growthStatus = (f: Field, a: Crop) => UI.action.growth(a.days - f.growth!, f.wet);
let cooldown = 0, swing = 0, wobble = { i: -1, l: 0 }; // wobble: Pflanze federt kurz nach, wenn man an ihr arbeitet
function interact(z: Target | null) {
  const v = actionAt(z); if (!v || cooldown > 0) return; cooldown = .26; if (v.ok && z!.type === "field") wobble = { i: z.i, l: 1 };
  if (!v.ok) { playSound("reject"); toast(v.t); return; }
  if (v.free) { v.f!(); render(); save(); return; }
  if (state.energy < 1) { playSound("reject"); toast(UI.action.noEnergy); return; }
  const noise = v.loud && isNoiseForbidden(), late = isAfterHours(), hoed = state.finds.hoed; state.energy--; swing = 1; playSound(state.tool as Exclude<ToolId, "decor">); v.f!(); state.clock += CONFIG.MINUTES_PER_ACTION;
  if (noise) { state.disturbances++; changeRelationship(-CONFIG.NOISE_PENALTY); NPC.anger = 2.6; playSound("anger"); callOut(TEXTS.noise[(state.disturbances - 1) % TEXTS.noise.length]!, true); toast(state.disturbances <= CONFIG.RULE_DISTURBANCES_MAX ? UI.action.noiseOnce : state.disturbances <= disturbancesMax() ? UI.action.exempt : UI.action.noiseAgain(state.disturbances), true); }
  if (late) { const n = ++state.counters.afterHours; toast(n <= CONFIG.EXTRA_RULES.afterHours.allowed ? UI.action.afterHoursOnce : check("afterHours").ok ? UI.action.exempt : UI.action.afterHoursAgain, true); }
  if (state.energy === 0) toast(UI.action.energyGone);
  render(); save(); if (z!.type === "hedge" && !noise && !late && isHedgeGameDue()) trimByEye();
  if (z!.type === "field" && state.finds.hoed > hoed && !open && !noise && !late && isRootDue()) pullRoot(z!.i);
}
function selectTool(w: ToolId) { if (w === "decor") { const l = decorKinds(); if (!l.length) return; if (state.tool === "decor" || !l.includes(state.decorKind!)) state.decorKind = l[(l.indexOf(state.decorKind!) + 1) % l.length]; }
  if (w === "seed" && state.tool === "seed") state.selectedCrop = crops[(crops.indexOf(state.selectedCrop) + 1) % crops.length]!; state.tool = w; render(); }

/* ---------- Bedienung ---------- */
const keys = new Set<string>(); let target: Destination | null = null, interactHeld = false;
const DIRECTION: Record<string, readonly [x: number, y: number]> = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const digit = /^(Digit|Numpad)[1-9]$/.test(e.code) ? +e.code.slice(-1) : 0;
  if (open) {
    const k = [...($("dialog").hidden ? $("start") : $("dialog-content")).querySelectorAll<HTMLButtonElement>("button, summary")].filter(b => !b.disabled && !b.hidden), i = k.indexOf(document.activeElement as HTMLButtonElement);
    if (DIRECTION[e.code] && game?.steered) { e.preventDefault(); keys.add(e.code); }
    else if (DIRECTION[e.code]) { e.preventDefault(); const d = DIRECTION[e.code]![0] + DIRECTION[e.code]![1]; if (k.length === 1) $("dialog").scrollBy(0, d * 80); else k[(i + d + k.length) % k.length]!.focus(); }
    else if (digit || ["KeyE", "Enter", "NumpadEnter", "Space"].includes(e.code)) { e.preventDefault(); if (e.repeat || performance.now() - openSince < INPUT_DELAY) return; digit ? choose(digit - 1) : i >= 0 && k[i]!.click(); }
    else if (e.code === "Tab") { e.preventDefault(); k[(i + (e.shiftKey ? -1 : 1) + k.length) % k.length]!.focus(); }
    return;
  }
  if (!active || locked) return;
  if (["Enter", "Space"].includes(e.code) && document.activeElement?.tagName === "BUTTON") return;
  if (DIRECTION[e.code]) { keys.add(e.code); target = null; e.preventDefault(); }
  else if (["KeyE", "Enter", "Space"].includes(e.code)) { e.preventDefault(); target = null; if (!e.repeat) { interactHeld = true; interact(targetHere()); } }
  else if (digit && digit <= TOOLS.length) selectTool(TOOLS[digit - 1]![0]);
  else if ((e.code === "KeyR" || e.code === "Escape" || e.code === "KeyP") && !e.repeat) bylaws();
  else if (e.code === "KeyF" && !e.repeat) recordFolder();
});
addEventListener("keyup", e => { keys.delete(e.code); if (["KeyE", "Enter", "Space"].includes(e.code)) interactHeld = false; });
addEventListener("blur", () => { keys.clear(); interactHeld = false; });
addEventListener("pagehide", save);
document.addEventListener("visibilitychange", () => { if (document.hidden) save(); }); // Apps werden auf dem Handy oft ohne pagehide beendet

const map = $("map"), ctx = map.getContext("2d")!; let scale = 1, dpr = 1, mouse: Point | null = null;
const point = (e: PointerEvent): Point => { const r = map.getBoundingClientRect(); return [camera.x + (e.clientX - r.left) / r.width * camera.w, (e.clientY - r.top) / r.height * M.H]; };
/* Ausschnitt: Auf schmalen Bildschirmen ist nur ein Teil der Karte zu sehen (w < M.W). Er zeigt Laube, Beet oder Zaun,
   je nachdem, wo die Figur steht oder hinläuft. Wischen und die Knöpfe am Rand verschieben ihn, bis sie wieder läuft. */
const camera: { x: number; w: number; hand: number | null } = { x: 0, w: M.W, hand: null };
const views = (): [name: string, x: number][] => { const end = worldWidth() - camera.w; if (onPath()) return neighborIds().map((id, i) => [SECOND_YEAR.neighbors[id].name, clamp(PATH.center(i) - camera.w / 2, 0, end)]); return [[UI.views.hut, 0], [UI.views.bed, clamp(M.GX + M.COLS * M.TILE / 2 - camera.w / 2, 0, end)], [UI.views.fence, end]]; };
function cameraTarget() {
  if (camera.w >= worldWidth()) return 0; if (startShown) return clamp(150 - camera.w / 2, 0, M.W - camera.w); if (state.walking) camera.hand = null; if (camera.hand !== null) return camera.hand;
  const x = target ? target.x : state.x; if (onPath()) return clamp(x - camera.w / 2, 0, worldWidth() - camera.w); return views()[x < M.GX + 12 ? 0 : x > 752 ? 2 : 1]![1];
}
function nextView(d: number) { // Nachbar des Ausschnitts, falls dort noch nennenswert etwas verborgen ist
  const now = camera.hand ?? cameraTarget(), rest = d < 0 ? now : worldWidth() - camera.w - now; if (rest < 90) return null;
  const b = views(); return d < 0 ? b.filter(q => q[1] < now - 45).pop() : b.find(q => q[1] > now + 45);
}
function cameraTick(dt: number) {
  const goal = cameraTarget(), d = goal - camera.x; camera.x = swipe?.dragging || Math.abs(d) < .5 || REDUCED_MOTION.matches ? goal : camera.x + d * (1 - Math.exp(-dt * 9));
  ([["look-left", -1], ["look-right", 1]] as const).forEach(([id, r]) => { const n = !startShown && camera.w < worldWidth() && nextView(r), k = $(id); if (k.hidden === !!n) k.hidden = !n; if (n) set(id, r < 0 ? "‹ " + n[0] : n[0] + " ›"); });
}
const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)");
([["look-left", -1], ["look-right", 1]] as const).forEach(([id, r]) => $(id).onclick = () => { const n = nextView(r); if (n && active && !open) camera.hand = n[1]; });
function targetAt(x: number, y: number): Target | null {
  if (onPath()) return pathTarget(x, y, 60);
  const i = fieldAt(x, y); if (i >= 0) return { type: "field", i };
  const r = lawnAt(x, y); if (r >= 0) return { type: "lawn", i: r };
  if (x > M.FENCE_X - 24) { if (Math.abs(y - M.GAP_Y) < 55) return { type: "gap" }; if (NPC.resting ? Math.abs(y - M.LOUNGER_Y) < 50 : Math.hypot(x - NPC.x, y - NPC.y + 28) < 48) return { type: "kowalke" }; return { type: "fence", y }; }
  const L = M.HUT, C = M.COMPOST; if (x > L.x - 8 && x < L.x + L.w + 8 && y > L.y - 30 && y < L.y + L.h + 6) return { type: "hut" };
  if (x > C.x - 6 && x < C.x + C.w + 32 && y > C.y - 6 && y < C.y + C.h + 6) return { type: "compost" };
  if (Math.abs(x - M.GATE.x) < 36 && y > 552) return { type: "gate" };
  if (y < M.HEDGE_Y + 6) return { type: "hedge", x }; return null;
}
function standingSpot(z: Target): Point {
  switch (z.type) {
    case "field": { const [a, b] = fieldCenter(z.i); return [a, b + 14]; }
    case "lawn": return M.LAWN[z.i]!;
    case "hut": return [M.HUT.tx, M.HUT.ty + 4];
    case "compost": return state.y < M.COMPOST.y + 14 && state.x < 240 ? [110, M.COMPOST.y - 2] : [M.COMPOST.x + M.COMPOST.w + 26, 466];
    case "hedge": return [clamp(z.x!, 226, 740), 136];
    case "kowalke": return [776, clamp(NPC.y, 130, 470)];
    case "gap": return [776, M.GAP_Y];
    case "gate": return [M.GATE.x, M.GATE.y];
    case "home": return [PATH.GATE.x, PATH.GATE.y];
    case "neighbor": return [PATH.center(z.i), PATH.GATE.y];
    case "pathBench": return [PATH.BENCH.x, PATH.BENCH.y + 14];
    default: return [776, clamp(z.y ?? state.y, 130, 580)];
  }
}
let swipe: { id: number; x: number; from: number; spot: Point; dragging: boolean } | null = null; // Finger auf der Karte: erst beim Loslassen steht fest, ob es Tippen oder Wischen war
map.addEventListener("pointerdown", e => {
  if (!active || open || locked) return; map.focus({ preventScroll: true });
  if (e.pointerType === "mouse" || camera.w >= worldWidth()) return tap(point(e));
  if (!swipe) { swipe = { id: e.pointerId, x: e.clientX, from: camera.x, spot: point(e), dragging: false }; map.setPointerCapture(e.pointerId); }
});
map.addEventListener("pointerup", e => { if (swipe?.id !== e.pointerId) return; const w = swipe; swipe = null; if (!w.dragging && active && !open && !locked) tap(w.spot); });
map.addEventListener("pointercancel", e => { if (swipe?.id === e.pointerId) swipe = null; });
function tap([x, y]: Point) {
  const z = targetAt(x, y); keys.clear();
  if (z?.type === "field" || z?.type === "lawn") { const [a, b] = z.type === "field" ? fieldCenter(z.i) : M.LAWN[z.i]!; if (Math.hypot(state.x - a, state.y - b) < 92) { target = null; state.facing = a < state.x - 4 ? -1 : 1; interact(z); return; } }
  const [a, b] = z ? standingSpot(z) : onPath() ? [clamp(x, 24, worldWidth() - 24), clamp(y, PATH.TOP, PATH.BOTTOM)] : [clamp(x, 22, 784), clamp(y, 124, 588)]; target = { x: a, y: b, z, stuck: 0 };
}
map.addEventListener("pointermove", e => {
  if (swipe?.id === e.pointerId) { const d = e.clientX - swipe.x; if (Math.abs(d) > 12) swipe.dragging = true; if (swipe.dragging) camera.hand = clamp(swipe.from - d / map.getBoundingClientRect().width * camera.w, 0, worldWidth() - camera.w); }
  mouse = e.pointerType === "mouse" ? point(e) : null; });
map.addEventListener("pointerleave", () => mouse = null);
$("bylaws").onclick = bylaws;
$("records").onclick = () => { if (active && !open && !locked) recordFolder(); };
const soundButton = () => $("sound").textContent = UI.sound[sound]; soundButton();
$("sound").onclick = nextSound;

/* ---------- Anzeige ---------- */
function icon(drawIcon: (c: Ctx) => void) { const c = document.createElement("canvas"); c.width = c.height = 102; const x = c.getContext("2d")!; x.scale(3, 3); drawIcon(x); return c; }
const buttons: Record<string, ToolButton> = {}; // Werkzeuge unter ihrer Kennung, dazu crop_… und decor_…
TOOLS.forEach(([id, name], i) => {
  const b = document.createElement("button"); b.type = "button"; b.append(icon(c => { c.translate(14, 19); Draw.tool(c, id); })); const k = document.createElement("kbd"); k.textContent = String(i + 1); b.append(k, name);
  b.onclick = () => { if (active && !open) { if (id !== state.tool) selectTool(id); map.focus({ preventScroll: true }); } }; buttons[id] = b; $("tools").append(b);
  if (id === "seed") keysOf<CropId>(CROP).forEach(s => { const q = document.createElement("button"), a = CROP[s]; q.type = "button"; q.className = "seed"; q.append(a.name); const m = document.createElement("small"); m.textContent = UI.seedInfo(a.days, a.seed, a.sale); const short = document.createElement("small"); short.className = "short"; short.textContent = UI.seedInfoShort(a.days, a.seed, a.sale); q.title = a.info || m.textContent; q.append(m, short); q.onclick = () => { if (active && !open) { state.tool = "seed"; state.selectedCrop = s; render(); map.focus({ preventScroll: true }); } }; buttons["crop_" + s] = q; $("seeds").append(q); });
  if (id === "decor") keysOf<DecorId>(DECOR).forEach(d => { const q = document.createElement("button"); q.type = "button"; q.className = "decor"; q.title = DECOR[d].info; q.append(DECOR[d].name, document.createElement("small")); q.onclick = () => { if (active && !open) { state.tool = "decor"; state.decorKind = d; render(); map.focus({ preventScroll: true }); } }; buttons["decor_" + d] = q; $("seeds").append(q); });
});
function renderSeeds() { // zeigt nur, was es gerade gibt; mit Dekoration in der Hand deren Auswahl
  document.body.classList.toggle("season", !!state.season); const d = state.tool === "decor", kinds = decorKinds(); buttons.decor!.hidden = !kinds.length;
  keysOf<CropId>(CROP).forEach(s => { const q = buttons["crop_" + s]!, a = CROP[s], price = seedPrice(s); q.hidden = d || !crops.includes(s); if (q.price !== price) { q.price = price; q.children[0]!.textContent = UI.seedInfo(a.days, price, a.sale); q.children[1]!.textContent = UI.seedInfoShort(a.days, price, a.sale); if (!a.info) q.title = q.children[0]!.textContent; } });
  keysOf<DecorId>(DECOR).forEach(x => { const q = buttons["decor_" + x]!; q.hidden = !d || !kinds.includes(x); if (!q.hidden) { q.setAttribute("aria-pressed", String(state.decorKind === x)); q.lastChild!.textContent = decorStatus(x); } });
  $("seeds").classList.toggle("many", (d ? kinds : crops).length > 5); // dann zweizeilig
}
const set = (id: string, t: string) => { if ($(id).textContent !== t) $(id).textContent = t; };
function render() {
  set("day", state.season ? UI.weekDay(state.season.week, state.day, CONFIG.DAYS) : UI.day(state.day, CONFIG.DAYS)); renderSeeds(); set("energy", `${state.energy} / ${maxEnergy()}`); $("energy-bar").style.width = Math.min(1, state.energy / maxEnergy()) * 100 + "%";
  set("relationship-word", relationshipWord(state.relationship)); $("relationship-bar").style.width = state.relationship + "%"; $("relationship-mark").style.left = CONFIG.RELATIONSHIP_LENIENT + "%";
  set("money", money(state.money)); const v = crops.filter(s => state.stock[s]); set("harvest", v.length ? UI.basket + v.map(s => quantity(s, state.stock[s])).join(", ") : UI.basketEmpty);
  const rules = ruleStatus(); $("rule-dots").innerHTML = rules.map(r => `<i class="${r.ok ? "ok" : ""}"></i>`).join("");
  $("rules").innerHTML = rules.map(r => `<span class="${r.ok ? "ok" : ""}">${r.t}</span>`).join("") + (state.season?.warnings ? `<span>${UI.warningsShort(state.season.warnings, SEASON.WARNINGS_MAX)}</span>` : "");
  TOOLS.forEach(([id]) => buttons[id]!.setAttribute("aria-pressed", String(state.tool === id))); crops.forEach(s => { buttons["crop_" + s]!.setAttribute("aria-pressed", String(state.tool === "seed" && state.selectedCrop === s)); });
  const T = UI.steps, firstSteps = ["hoe", "seed", "can", "talk", "sleep"] as const;
  const i = firstSteps.findIndex(k => !state.steps[k]);
  const later = state.season!?.week > 1 || yearOf(state) > 1, saleTip = v.length > 0 && !state.stats.income && !later, stepTip = state.day === 1 && i >= 0 && !later, gateTip = yearOf(state) > 1 && !(state.season as SecondSeason).pathSeen && !gateClosed(), decorTip = yearOf(state) === 1 && state.season?.week === SEASON.DECOR_FROM_WEEK && state.day === 1 && !placedDecor().length; // Verkaufstipp bis zum ersten Verkauf
  $("sticky-note").hidden = !active || !(saleTip || stepTip || decorTip || gateTip);
  $("sticky-note").classList.toggle("up", gateTip && !saleTip); // verdeckt sonst das Tor
  if (saleTip) $("sticky-note").innerHTML = T.sale;
  else if (gateTip) $("sticky-note").innerHTML = T.gate;
  else if (decorTip) $("sticky-note").innerHTML = withoutKeys(T.decor);
  else if (stepTip) $("sticky-note").innerHTML = withoutKeys(`<b>${T.label(i + 1, firstSteps.length)}</b> ${T[firstSteps[i]!]}`);
}
const pointedTarget = () => { const z = mouse && targetAt(...mouse); return z?.type === "field" || z?.type === "lawn" ? z : targetHere(); }; // Mauszeiger geht vor
let lastHint = "";
function tick() { // häufig wechselnde Anzeige
  set("clock", clockTime(state.clock) + (isQuiet() && !COMPACT.matches ? " " + (choirSings() ? UI.choirNow : UI.quietNow) : "")); $("clock").classList.toggle("quiet", isNoiseForbidden());
  const last = Math.max(CONFIG.DAY_END, dayEnd()), l = last - CONFIG.DAY_START, p = (m: number) => (m - CONFIG.DAY_START) / l * 100 + "%"; $("clock-hand").style.left = p(Math.min(state.clock, last)); $("quiet").style.left = p(quietFrom()); $("quiet").style.width = ((noticeEffect("choir")?.from ?? CONFIG.QUIET_TO) - quietFrom()) / l * 100 + "%";
  const v = active && !open && !locked ? actionAt(pointedTarget()) : null;
  const warn = v?.warn || (v && !v.free && isAfterHours() && UI.hint.afterHours);
  const h = !v ? (TOUCH.matches ? UI.hint.walkTouch : UI.hint.walk) : !v.ok ? `<span class="alert">${v.t}</span>` : `<kbd>E</kbd> ${v.t}${v.free ? "" : `${UI.hint.energy}${v.loud && isNoiseForbidden() ? ` <span class="alert">${UI.hint.loud}</span>` : ""}`}${warn ? ` <span class="alert">${warn}</span>` : ""}`;
  if (h !== lastHint) { $("hint").innerHTML = withoutKeys(lastHint = h); $("hint").classList.toggle("empty", !v); }
}

/* ---------- Bewegung, Frau Kowalke, Effekte ---------- */
const NPC = { x: 840, y: 300, target: 300, wait: 1, resting: false, anger: 0, walking: false }, shout: { call: { t: string; loud?: boolean } | null; callTime: number; next: number } = { call: null, callTime: 0, next: 14 };
let particles: Particle[] = [], floatingTexts: { t: string; x: number; y: number; l: number; f?: string }[] = [], warnedDay = 0, invited = false;
const spawnParticle = (x: number, y: number, f: string, v: number, kind?: Particle["kind"]) => particles.push({ x, y, f, kind, turn: Math.random() * 6, vx: (Math.random() - .5) * v, vy: -Math.random() * v, l: .6 }); // Arten: siehe Draw.particle
const floatText = (t: string, x: number, y: number) => floatingTexts.push({ t, x, y, l: 1.2 });
const showHearts = () => { for (let i = 0; i < 5; i++) floatingTexts.push({ t: "♥", x: NPC.x - 20 + i * 10, y: NPC.y - 60 - Math.random() * 16, l: 1 + Math.random() * .6, f: "#c8402c" }); };
const callOut = (t: string, loud?: boolean) => { shout.call = { t, loud }; shout.callTime = loud ? 2.6 : 4.2; };
const OBSTACLES: [left: number, top: number, right: number, bottom: number][] = [[M.HUT.x - 8, 0, M.HUT.x + M.HUT.w + 6, M.HUT.y + M.HUT.h + 12], [M.COMPOST.x - 8, M.COMPOST.y + 8, M.COMPOST.x + M.COMPOST.w + 10, M.COMPOST.y + M.COMPOST.h + 8]];
const isFree = (x: number, y: number) => onPath() ? x >= 20 && x <= worldWidth() - 20 && y >= PATH.TOP && y <= PATH.BOTTOM : x >= 20 && x <= 786 && y >= 122 && y <= 590 && !OBSTACLES.some(h => x > h[0] && x < h[2] && y > h[1] && y < h[3]);
function move(dt: number) {
  let dx = 0, dy = 0; keys.forEach(t => { dx += DIRECTION[t]![0]; dy += DIRECTION[t]![1]; });
  const v = 190 * dt;
  if (target) {
    if (target.z?.type === "kowalke") target.y = standingSpot(target.z)[1];
    const p = target.via || target, ex = p.x - state.x, ey = p.y - state.y, d = Math.hypot(ex, ey);
    if (d < Math.max(v, 4)) { if (target.via) { delete target.via; return; } const z = target.z; target = null; state.walking = false; if (z) { cooldown = 0; interact(z); } return; }
    dx = ex; dy = ey;
  }
  const n = Math.hypot(dx, dy); state.walking = n > 0; if (!n) return;
  dx *= v / n; dy *= v / n; if (Math.abs(dx) > .3) state.facing = dx < 0 ? -1 : 1;
  const ax = state.x, ay = state.y; if (isFree(state.x + dx, state.y)) state.x += dx; if (isFree(state.x, state.y + dy)) state.y += dy;
  if (target && Math.hypot(state.x - ax, state.y - ay) < v * .5) { target.stuck += dt; if (target.stuck > 1.6) target = null; else if (target.stuck > .12 && !target.via) target.via = { x: 216, y: state.y }; }
}
function kowalkeTick(dt: number) {
  NPC.anger = Math.max(0, NPC.anger - dt); NPC.resting = isQuiet(); NPC.walking = false;
  if (!NPC.resting) {
    const near = state.x > 735 && Math.abs(state.y - NPC.y) < 130;
    if (!near) { NPC.wait -= dt; if (NPC.wait < 0) { const d = NPC.target - NPC.y; if (Math.abs(d) < 2) { NPC.wait = 2 + Math.random() * 3; NPC.target = Math.random() < .5 ? clamp(state.y, 170, 430) : 170 + Math.random() * 260; } else { NPC.y += Math.sign(d) * Math.min(38 * dt, Math.abs(d)); NPC.walking = true; } } }
  } else { NPC.y = M.LOUNGER_Y; if (shout.call && !shout.call.loud) shout.call = null; }
  shout.callTime -= dt; if (shout.callTime < 0) shout.call = null;
  if (state.clock >= quietFrom() - 40 && state.clock < quietFrom() && warnedDay !== state.day) { warnedDay = state.day; callOut(pickCall(TEXTS.calls.beforeQuiet)); }
  if (!isReadingTime()) invited = false; else if (!invited) { invited = true; callOut(TEXTS.reading.call); shout.callTime = 7; }
  shout.next -= dt; if (shout.next < 0 && !NPC.resting && !shout.call) { shout.next = 18 + Math.random() * 12; const R = TEXTS.calls; callOut(state.hedge > hedgeMax() && Math.random() < .7 ? fill(pickCall(R.hedge), { h: meters(state.hedge) }) : pickCall(state.relationship >= CONFIG.RELATIONSHIP_LENIENT ? R.nice.concat(R.general.slice(1, 3)) : R.general)); }
}
function step(dt: number) {
  cooldown = Math.max(0, cooldown - dt); swing = Math.max(0, swing - dt * 4);
  move(dt); if (interactHeld && !open && cooldown <= 0) { const z = targetHere(), v = actionAt(z); if (z?.type === "field" && v?.ok && !v.single || z?.type === "hedge" && v?.ok) { if (state.energy || v.free) interact(z); } }
  if (open || onPath()) return; // auf dem Hauptweg steht die Uhr, Besuche kosten ihre Zeit auf einmal
  state.clock += dt * minutesPerSecond(); kowalkeTick(dt);
  if (state.clock >= dayEnd()) { if (state.day >= CONFIG.DAYS) inspection(); else { toast(UI.bedtime(clockTime(dayEnd()))); sleep(); } }
}

/* ---------- Bild ---------- */
let background: HTMLCanvasElement, layer: HTMLCanvasElement, layerKey = "", pathLayer: HTMLCanvasElement | null = null;
const BED_WIDTH = M.COLS * M.TILE + 30; // so viel Kartenbreite muss immer sichtbar sein: das ganze Beet
function resize() {
  const r = $("stage").getBoundingClientRect(), whole = Math.min(r.width / M.W, r.height / M.H), s = startShown ? Math.max(r.width / M.W, r.height / M.H) : Math.max(whole, Math.min(r.width / BED_WIDTH, r.height / M.H, .8)); dpr = Math.min(devicePixelRatio || 1, 2); scale = startShown ? Math.min(s * dpr, 2) : s * dpr; // Start: bildfüllend
  camera.w = Math.min(M.W, r.width / s); if (camera.hand !== null) camera.hand = clamp(camera.hand, 0, worldWidth() - camera.w); camera.x = clamp(camera.x, 0, worldWidth() - camera.w);
  map.style.width = camera.w * s + "px"; map.style.height = M.H * s + "px"; map.width = Math.max(1, camera.w * scale | 0); map.height = Math.max(1, M.H * scale | 0);
  background = document.createElement("canvas"); background.width = Math.max(1, M.W * scale | 0); background.height = map.height; const c = background.getContext("2d")!; c.scale(scale, scale); Draw.ground(c);
  layer = document.createElement("canvas"); layer.width = background.width; layer.height = background.height; layerKey = ""; pathLayer = null;
  if (state) draw(lastFrame / 1000); // Die neue Größe leert die Karte. Ohne dieses Bild wäre sie kurz weg, zum Beispiel wenn der Hinweis darunter zweizeilig wird
}
function updateLayer() { // Boden, Felder, Hecke und Nachbargrundstück ändern sich selten und werden nur dann neu gezeichnet. Was ihr Aussehen bestimmt, gehört in key
  const discovered = state.pumpkin !== "unknown", look = pumpkinLook(), key = [state.hedge, hedgeMax(), discovered, look.kind, look.size, ...state.fields.map(f => f.soil + !!f.wet + !!f.fertilized)].join(); if (key === layerKey) return; layerKey = key;
  const c = layer.getContext("2d")!; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, layer.width, layer.height); c.drawImage(background, 0, 0); c.scale(scale, scale);
  state.fields.forEach((f, i) => Draw.field(c, f, i)); Draw.bedShade(c); Draw.hedge(c, state.hedge, hedgeMax()); Draw.neighbor(c, discovered, look);
}
function updatePathLayer() { // Gärten und Weg ändern sich nicht. Neu gezeichnet wird nach resize()
  const ids = neighborIds(); if (pathLayer) return;
  pathLayer = document.createElement("canvas"); pathLayer.width = worldWidth() * scale | 0; pathLayer.height = map.height; const c = pathLayer.getContext("2d")!; c.scale(scale, scale); DrawPath.ground(c, ids);
}
function drawPath(t: number) {
  const c = ctx, left = Math.round(camera.x * scale), hour = state.clock / 60, calm = REDUCED_MOTION.matches ? 0 : t, world = () => c.setTransform(scale, 0, 0, scale, -left, 0);
  updatePathLayer(); world(); Draw.sky(c, hour, calm); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(pathLayer!, -left, 0); world();
  DrawPath.neighbors(c, neighborIds(), presentNeighbors(), isTableSaved(), calm);
  if (target) { c.strokeStyle = "#fff6c4"; c.lineWidth = 2.5; c.beginPath(); c.ellipse(target.x, target.y, 11, 6, 0, 0, 7); c.stroke(); }
  particles.forEach(p => Draw.particle(c, p)); c.save(); c.translate(state.x, state.y); c.scale(1.25, 1.25); Draw.player(c, { x: 0, y: 0, walking: state.walking, facing: state.facing, swing: 0 }, "", t); c.restore();
  const light = Draw.lightColor(Math.round(hour * 10) / 10); c.globalCompositeOperation = "multiply"; c.fillStyle = light; c.fillRect(0, 0, worldWidth(), M.H); c.globalCompositeOperation = "source-over"; if (light !== lastSurround) $("stage").style.backgroundColor = lastSurround = light;
}
function draw(t: number) {
  if (onPath()) return drawPath(t);
  const c = ctx, Z = Draw; const left = Math.round(camera.x * scale), hour = state.clock / 60, calm = REDUCED_MOTION.matches ? 0 : t; // calm: Zeit für alles, was nur der Stimmung dient
  updateLayer(); c.setTransform(scale, 0, 0, scale, -left, 0); Z.sky(c, hour, calm); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(layer, -left, 0); c.setTransform(scale, 0, 0, scale, -left, 0);
  const pointed = !open && active ? pointedTarget() : null;
  if (pointed?.type === "field") { const [a, b] = fieldCenter(pointed.i), v = actionAt(pointed)!; c.strokeStyle = v.ok ? "#fff6c4" : "#ffffff88"; c.lineWidth = 3.5; c.beginPath(); c.roundRect(a - 28, b - 28, 56, 56, 7); c.stroke(); }
  if (state.season && state.tool === "decor" && active && !open) M.LAWN.forEach(([a, b], i) => { if (!state.season!.lawn[i]) Z.lawnSpot(c, a, b, pointed?.type === "lawn" && pointed.i === i); });
  const evening = state.clock > 17.5 * 60, l: [depth: number, draw: () => void][] = [];
  placedDecor().forEach(([d, a, b]) => l.push([b + 16, () => Z.decor(c, d, a, b + 20)]));
  state.fields.forEach((f, i) => { if (f.crop) { const [a, b] = fieldCenter(i); l.push([b + 14, () => { const w = wobble.i === i && !REDUCED_MOTION.matches ? Math.sin(wobble.l * 12) * wobble.l * .14 : 0; c.save(); c.translate(a, b + 18); c.scale(1 - w, 1 + w); c.translate(-a, -b - 18); Z.plant(c, f.crop!, f.growth! / CROP[f.crop!].days, a, b + 18, t); c.restore(); if (state.tool === "can" && !f.wet && !isRipe(f)) Z.drop(c, a + 19, b - 17 + Math.sin(t * 3) * 1.5, 6); if (f.old) Z.pennant(c, a - 21, b + 24); }]); } });
  dandelions().forEach(([i]) => { const [a, b] = fieldCenter(i); l.push([b + 28, () => ([[13, 24, .5], [22, 27, .62], [27, 21, .42]] as const).forEach(([x, y, s]) => Z.dandelion(c, a + x, b + y, s))]); });
  l.push([M.HUT.y + M.HUT.h, () => Z.hut(c, evening, calm)], [M.COMPOST.y + M.COMPOST.h, () => Z.compost(c, state.portions > 0)], [state.y, () => Z.player(c, { x: state.x, y: state.y, walking: state.walking, facing: state.facing, swing }, state.tool, t)], [NPC.y, () => Z.kowalke(c, NPC, t)]);
  l.sort((a, b) => a[0] - b[0]).forEach(e => e[1]()); Z.fence(c); DrawPath.gate(c, M.GATE.x, M.H - 2); Z.cloudShadows(c, calm); Z.butterflies(c, hour, calm);
  if (target && !target.via) { c.strokeStyle = "#fff6c4"; c.lineWidth = 2.5; c.beginPath(); c.ellipse(target.x, target.y, 11, 6, 0, 0, 7); c.stroke(); }
  particles.forEach(p => Z.particle(c, p));
  Z.light(c, hour, calm); const surround = Z.lightColor(Math.round(hour * 10) / 10); if (surround !== lastSurround) $("stage").style.backgroundColor = lastSurround = surround; // Laub neben der Karte färbt sich mit
  floatingTexts.forEach(p => { c.globalAlpha = Math.min(1, p.l * 2); c.font = "700 20px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.lineWidth = 4; c.strokeStyle = "#fff6dd"; c.strokeText(p.t, p.x, p.y); c.fillStyle = p.f || "#38220f"; c.fillText(p.t, p.x, p.y); }); c.globalAlpha = 1;
  if (shout.call) Z.bubble(c, shout.call.t, NPC.resting ? 912 : NPC.x + 4, NPC.resting ? M.LOUNGER_Y - 36 : NPC.y - 62, shout.call.loud, camera.x, camera.x + camera.w);
}
let lastFrame = 0, dustIn = 0, lastSurround = "";
function frame(ms: number) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (ms - lastFrame) / 1000 || 0), t = ms / 1000; lastFrame = ms;
  if (active && !open && !locked) { step(dt); if (state.walking && !REDUCED_MOTION.matches && (dustIn -= dt) < 0) { dustIn = .16; spawnParticle(state.x - (state.facing ?? 1) * 6, state.y, "#e3d3a4", 16, "dust"); } }
  wobble.l = Math.max(0, wobble.l - dt * 2);
  particles = particles.filter(p => { p.x += p.vx * dt; p.y += p.vy * dt; if (p.kind !== "dust") p.vy += (p.kind === "leaf" ? 120 : 260) * dt; return (p.l -= dt) > 0; }); floatingTexts = floatingTexts.filter(p => { p.y -= 28 * dt; return (p.l -= dt) > 0; });
  if (game) { const d = [...keys].map(k => DIRECTION[k]); game.tick(dt, ...([0, 1] as const).map(a => clamp(d.reduce((s, r) => s + r![a], 0), -1, 1)) as [number, number]); }
  cameraTick(dt); draw(t); tick(); ambienceTick();
}

/* ---------- Start ---------- */
const oldState = load(); if (recordsWithoutTexts || (oldState && !records.started)) { rememberTexts(FIRST_TEXTS()); saveRecords(); }
if (records.weeks.length && !Object.keys(records.texts).some(k => k.startsWith("inspection."))) { // Ordner von vor den Kommentar-Fassungen: jeweils die erste ist bekannt
  const markFirst = (o: unknown, path: string) => Array.isArray(o) ? records.texts[path + ".0"] = 1 : Object.entries(o as object).forEach(([k, x]) => markFirst(x, `${path}.${k}`)); markFirst(TEXTS.inspection, "inspection"); saveRecords();
}
// Auf kleinen Bildschirmen klebt der Merkzettel nicht auf der Karte, sondern steht bei den Leisten
const placeNote = () => COMPACT.matches ? $("toolbars").before($("sticky-note")) : $("toasts").before($("sticky-note"));
COMPACT.addEventListener("change", placeNote); placeNote();
const touchClass = () => document.body.classList.toggle("touch", TOUCH.matches); TOUCH.addEventListener("change", touchClass); touchClass();
const foliage = document.createElement("canvas"); foliage.width = foliage.height = 360; Draw.foliage(foliage.getContext("2d")!, 360); $("stage").style.backgroundImage = `url(${foliage.toDataURL()})`; // Laub neben der Karte
document.fonts.addEventListener("loadingdone", resize); // Schilder in der richtigen Schrift nachzeichnen
new ResizeObserver(resize).observe($("stage")); resize();
if (oldState && oldState.phase !== "ended" && !records.started) { records.started = 1; saveRecords(); }
if (oldState?.phase === "ended") { state = oldState; updateCrops(); fileWeek(); } // falls das Spiel vor dem Abheften geschlossen wurde
document.body.classList.remove("loading"); showStart();
if (arrived) Promise.all([fromCode(arrived), softCapSplash.done]).then(([d]) => { if (startShown) receive(d, true); });
setInterval(save, 5000); requestAnimationFrame(frame);

// Für Tests und Ausbalancieren in der Browserkonsole
Object.assign(window, { BALANCE, TEXTS, TEXT_POOL, SEASON_TEXTS: FIRST_YEAR_TEXTS, SECOND_YEAR });
window.parzelle17 = { get state() { return state; }, get dialogOpen() { return !!open; }, get ready() { return !locked && cooldown <= 0 && (!open || performance.now() - openSince >= INPUT_DELAY); }, get game() { return game?.model; }, get startScreen() { return startShown; }, camera, neighbor: NPC, evaluateGarden, render, get records() { return records; },
  get sound() { return { mode: sound, state: ac?.state, levels: soundLevels(), volume: ambienceVolume(), background: backgroundMusic, time: ac?.currentTime }; } };
})();
