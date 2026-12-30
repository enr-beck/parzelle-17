/* Zentrale Typen: Kennungen, Werte, Spielstand, Aktenordner und Texte. Hier steht nichts, was im fertigen Spiel landet.
   Kennungen folgen aus balance.ts. Wer dort eine Sorte, Regel oder Dekoration ergänzt oder löscht, bekommt vom Typcheck gesagt, wo noch etwas fehlt. */
import type { BALANCE } from "./balance.ts";
import type { SEASON_TEXTS } from "./texts/season-texts.ts";
import type { SECOND_YEAR } from "./texts/second-year.ts";

/* ---------- Kennungen ---------- */
type Balance = typeof BALANCE;
type FirstYear = Balance["SEASON"];
type SecondYear = Balance["YEARS"][2];

export type Year = 1 | 2;
export type BaseCropId = keyof Balance["CROPS"];
export type CropId = BaseCropId | keyof FirstYear["CROPS"];
export type DecorId = keyof FirstYear["DECOR"];
export type UnlockId = CropId | DecorId;
export type RuleId = keyof Balance["EXTRA_RULES"];
export type DraftId = keyof SecondYear["DRAFTS"]["KINDS"];
export type EasingId = keyof Balance["APPLICATIONS"]["EASING"]; // Nachträge und die drei Grundregeln
export type NoticeEffectId = keyof Balance["NOTICE_EFFECTS"];
export type FindId = keyof Balance["FINDS"]["KINDS"];
export type NeighborId = keyof SecondYear["PATH"]["NEIGHBORS"];
export type PaceId = keyof Balance["PACES"];
export type WeightId = keyof Balance["MINIGAMES"]["SCALE"]["WEIGHTS"];
export type FindChoice = "keep" | "return" | "report";
export type DutyChoice = "note" | "cough" | "help";
export type ToolId = "hoe" | "can" | "seed" | "shears" | "decor";
export type SoundMode = "on" | "effects" | "off";
export type SoundKind = "hoe" | "can" | "seed" | "shears" | "harvest" | "money" | "anger" | "talk" | "reject" | "stamp" | "night";
export type Mode = "week" | "season";
export type Language = "de" | "en";
export type BookId = "novel" | "sequel" | "bylaws" | "catalog";

export type Outcome = "exemplary" | "pumpkinGodparent" | "tolerated" | "standoff" | "warning";
export type FirstEnding = "friendship" | "deputy" | "neighborly" | "standoff" | "probation";
export type SecondEnding = "impeached" | "ironOrder" | "doubleChair" | "handover" | "unchanged";
export type Ending = FirstEnding | SecondEnding;
export type PumpkinState = "unknown" | "discovered" | "friend" | "leverage";
export type PumpkinFate = "building" | "moving" | "soup"; // was nach dem ersten Jahr aus Günther wurde
export type MondayKind = "appealed" | "good" | "tolerated" | "warning";

/* Gesicht von Frau Kowalke und alle Bilder, die ein Dialog zeigen kann */
export type Mood = "mild" | "stern" | "outraged" | "caught" | "private";
export type DialogImage = Mood | "pumpkin" | NeighborId;

/* ---------- Werte aus balance.ts ---------- */
export type Range = [from: number, to: number];
/* Alle Angaben, die ein Nachtrag haben kann. Welche es sind, hängt von der Regel ab */
export interface RuleValues { atLeast?: number; day?: number; min?: number; max?: number; to?: number; from?: number; allowed?: number; pieces?: number }
export interface NoticeEffectValues { days: Range; hedgeGrowth?: number; hedgeExtra?: number; priceFactor?: number; from?: number; portions?: number; quietFrom?: number }
export interface CropValues { days: number; seed: number; sale: number; gift: number; water?: number; yields?: number; regrowth?: number; goodSoil?: boolean; pieces?: number }
export interface DecorValues { price: number; max: number }
export interface DraftValues { pleases: NeighborId; hits: NeighborId; designFactor?: number; compost?: number; energy?: number; hedge?: number; saleFactor?: number; seed?: number }
export interface DutyValues { relationship: number; trust: number; energy?: number }

/* Werte des laufenden Pachtjahrs: SEASON, überschrieben mit dem, was unter YEARS steht. DRAFTS, PATH und COUNTER gibt es erst ab dem zweiten */
export type YearSettings = SecondYear;
export type FirstYearEndings = FirstYear["ENDINGS"];
export type SecondYearEndings = SecondYear["ENDINGS"];
export type SeasonSettings = Omit<FirstYear, "ENDINGS" | "UNLOCKS"> & { ENDINGS: FirstYearEndings | SecondYearEndings; UNLOCKS: readonly (readonly [UnlockId, UnlockId])[] } & Partial<Pick<SecondYear, "DRAFTS" | "PATH" | "COUNTER" | "SPARE_UNLOCK">>;

/* Sorten und Dekoration samt Namen in der gewählten Sprache */
export interface Crop extends CropValues { name: string; singular: string; plural: string; info?: string }
export type Decor = { [K in DecorId]: FirstYear["DECOR"][K] & { name: string; info: string } };

/* ---------- Spielstand ---------- */
export interface Field {
  soil: "wild" | "thorns" | "tilled";
  crop?: CropId; growth?: number; harvests?: number; sownDay?: number; // growth steht spätestens seit der ersten Aussaat darin
  wet?: boolean; moisture?: number; fertilized?: boolean; goodSoil?: boolean; harvested?: boolean;
  old?: boolean; decor?: DecorId; // nur in der Saison
}
export type FindsOfWeek = { hoed: number; at: number[]; open?: FindId };
/* Mini-Games dieser Woche: hedge, root, scale und composure = wie oft, day und rootDay = zuletzt an diesem Tag, dandelions = abgerissen auf Feld i an Tag day */
export interface GamesOfWeek { hedge?: number; day?: number; root?: number; rootDay?: number; dandelions?: [i: number, day: number][]; scale?: number; composure?: number }
/* Positionen in TEXT_POOL */
export interface WeekTexts { talks: { first: number[]; middle: number[]; last: number[] }; notices: { middle: number[]; last: number[] } }
export type NoticeEffects = Record<number, [id: NoticeEffectId, version: number]>; // je Tag
export interface Counters { red: number; watering: number; greeting: number; afterHours: number }
export interface Application { requested: EasingId; granted: EasingId | null }
export type AppealChoice = [source: string, correct: boolean];
export interface Appeal { choices: AppealChoice[]; cited?: number; upheld?: boolean }

export interface GameState {
  v: 2;
  phase: "playing" | "ended" | "transition" | "paused" | "finale" | "finished" | "lost";
  day: number; clock: number; energy: number; money: number; fields: Field[];
  stock: Record<CropId, number>; // Sorten der Saison stehen erst darin, wenn sie verfügbar sind
  hedge: number; disturbances: number; relationship: number; talked: boolean; gifts: number; compost: boolean; portions: number;
  pumpkin: PumpkinState; tool: ToolId; selectedCrop: CropId; decorKind?: DecorId;
  x: number; y: number; walking?: boolean; facing?: 1 | -1;
  steps: Partial<Record<"hoe" | "seed" | "can" | "talk" | "sleep", boolean>>;
  extraRules: RuleId[]; noticeEffects: NoticeEffects; sources: string[]; counters: Counters; stats: { harvest: number; gifts: number; income: number };
  finds: FindsOfWeek; texts?: WeekTexts; // texts wird gleich nach newState() gezogen
  outcome?: Outcome; wording?: number; filed?: boolean; application?: Application | null; appeal?: Appeal;
  games?: GamesOfWeek; read?: boolean; fenceView?: number;
  season?: Season; monday?: [kind: MondayKind | "newYear", version: number];
  place?: "garden" | "path"; visited?: boolean; reacted?: NeighborId[]; benefits?: NeighborId[]; loophole?: boolean; freeSeeds?: number; // zweites Pachtjahr
}

/* Eine abgeschlossene Woche im Aktenordner und in der Chronik der Saison */
export interface FiledWeek { outcome: Outcome; rules: [id: RuleId, kept: boolean][]; violations: number; harvest: number; money: number; appealed?: boolean }
export interface FiledSeasonWeek extends FiledWeek { number: number; week: number; relationship: number }
export interface WeekTransition { grown: number; overgrown: number; protectedCount: number; carriedOver: number; subsidy: boolean; expired: RuleId | null | undefined; dutyMissed: boolean }

export interface Season {
  number: number; week: number; warnings: number; unlocked: UnlockId[]; chosen: number; scenes: Record<number, string>; fund: number; pumpkinFund: number; leverageUsed: boolean;
  lawn: Record<number, DecorId>; decorStorage: Partial<Record<DecorId, number>>; shown: DecorId[]; satToday: boolean; used: string[]; mondays: string[]; amendments: RuleId[]; chronicle: FiledSeasonWeek[];
  books?: Partial<Record<BookId, number>>; ending?: Ending | "lost"; capAnnounced?: number; designed?: number; transition?: WeekTransition;
  year?: 2; past?: PastYear; // fehlen im ersten Jahr
}
export interface PastYear { ending: FirstEnding; pumpkin: PumpkinFate; table: boolean }
export interface YearSummary extends PastYear { decor: DecorId[] }
/* Saison im zweiten Pachtjahr */
export interface SecondSeason extends Season {
  year: 2; past: PastYear; issued: [id: RuleId, week: number][]; trust: Record<NeighborId, number>; talks: Record<NeighborId, number[]>; findings: Record<NeighborId, number[]>;
  noted: Partial<Record<NeighborId, number>>; notes: number; gossip: Partial<Record<GossipId, number>>;
  drafts?: DraftId[]; pathSeen?: boolean; dutyWeek?: number; counter?: { trap: boolean; choice?: DutyChoice };
}
export type GossipId = NeighborId | DutyChoice;

/* ---------- Aktenordner ---------- */
export interface Records {
  started: number; seen: Partial<Record<RuleId, number>>; texts: Record<string, number>; finds: Partial<Record<FindId, { times: number; choice: FindChoice }>>; weeks: FiledWeek[];
  season: { started: number; weeks: FiledSeasonWeek[]; endings?: (Ending | "lost")[]; last?: YearSummary };
  books?: Partial<Record<BookId, number>>;
}

/* ---------- Texte ---------- */
/* Übersetzung zu einem deutschen Text: gleicher Aufbau, aber nur, was sich übersetzen lässt. Bilder, Bedingungen, Punkte und Kennungen
   stehen nur in der deutschen Fassung. Fehlt ein Schlüssel oder ist einer zu viel, scheitert der Typcheck. */
type Untranslated<K, V> = K extends "image" | "when" | "remember" | "mood" | "style" | "fixedTalks" ? true : [V] extends [number | readonly number[] | PumpkinState | undefined] ? true : false;
export type Translation<T> = T extends string ? string
  : T extends (...values: infer V) => unknown ? (...values: V) => string
  : T extends readonly (infer E)[] ? Translation<E>[]
  : { [K in keyof T as Untranslated<K, T[K]> extends true ? never : K]: Translation<T[K]> };
export interface Answer { t: string; a: string; p: number }
export interface Talk { says: string; answers: Answer[]; when?: string }
export interface TextPool {
  talks: { first: Talk[]; middle: Talk[]; last: Talk[] };
  notices: { middle: string[]; last: string[] };
  noticeEffects: Record<NoticeEffectId, string[]>;
}
/* when: Stichworte aus situation() in game.ts, mit ! verneint */
export interface Page { text: string; title?: string; image?: DialogImage; when?: string }
export interface SceneAnswer extends Answer { remember: string; pumpkin?: PumpkinState; when?: string }
export interface Scene { title: string; pages: Page[]; answers: SceneAnswer[]; after: Page[] }
export interface EndingText { title: string; stamp: string; style: string; mood: Mood; pages: Page[]; text: string; quotes?: string[]; farewell?: { text: string; when?: string }[] }
/* Nachbar am Hauptweg. hit und pleased: was er zu einem Nachtrag sagt, der ihn trifft oder freut */
export interface Neighbor {
  name: string; title: string; greetings: string[]; busy: string; talks: Talk[]; benefit: { offer: string; yes: string; done: string; none: string };
  hit: Partial<Record<DraftId, string>>; pleased: Partial<Record<DraftId, string>>; findings: (Record<DutyChoice, string> & { found: string })[]; statements: Page[];
}
/* Texte des laufenden Pachtjahrs: im zweiten Jahr die des ersten, überschrieben mit SECOND_YEAR.season */
type FirstTexts = typeof SEASON_TEXTS;
type SecondTexts = (typeof SECOND_YEAR)["season"];
export type SecondFinale = SecondTexts["finale"];
export interface SeasonTexts extends Omit<FirstTexts, "weekChange" | "outlook" | "verdicts" | "unlock" | "gift" | "monday" | "fixedTalks" | "amendmentsAgain" | "scenes" | "finale" | "endings" | "memories"> {
  weekChange: Record<number, string>; outlook: Record<number, string>; verdicts: Record<Outcome, string[]>;
  unlock: { title: string; text: string } & Partial<Record<UnlockId, string>>; monday: Partial<Record<MondayKind | "newYear", Talk[]>>;
  gift: Partial<Record<CropId, string[]>>; fixedTalks: Record<number, number[]>;
  amendmentsAgain: { loophole: Partial<Record<RuleId, string[]>> } & Partial<Record<RuleId, string[]>>;
  scenes: Record<number, Scene>; finale: FirstTexts["finale"]; endings: Partial<Record<Ending, EndingText>>; memories: Record<string, string>;
}
