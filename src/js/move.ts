"use strict";
/* Seite an der alten Adresse (GitHub Pages): zeigt den Weg zur neuen und gibt den Spielstand mit.
   Wer noch nichts gespielt hat, kommt sofort dorthin. */
import { UI } from "./language.ts";
import { ADDRESS, addressWith } from "./address.ts";
import { Draw } from "./graphics.ts";
import { handOver, pack, toCode } from "./transfer.ts";
import type { GameState, Records } from "./types.ts";

const MOVED = "parzelle17.moved", T = UI.move;
const element = <E extends HTMLElement>(id: string) => document.getElementById(id) as E;
function read(key: string): unknown { try { return JSON.parse(String(localStorage.getItem(key))); } catch (e) { return null; } }
/* Stände aus früheren Fassungen lehnt das Spiel ab, sie bleiben hier */
const readWeek = (key: string) => { const s = read(key) as GameState | null; return s?.v === 2 ? s : null; };

function show() {
  const records = read("parzelle17.records.v2") as Records | null, week = readWeek("parzelle17.week.v2"), season = readWeek("parzelle17.season.v2");
  if (!week && !season && !records?.started && !records?.season?.started) return location.replace(ADDRESS);
  const file = pack({ mode: localStorage.getItem("parzelle17.mode"), week, season, records: records || { weeks: [] } as unknown as Records });

  document.title = `Parzelle 17: ${T.title}`;
  for (const key of ["title", "text", "app", "save"] as const) element(key).textContent = T[key];
  Draw.portrait(element<HTMLCanvasElement>("portrait").getContext("2d")!, "mild");
  const go = element<HTMLAnchorElement>("go"), again = element<HTMLAnchorElement>("again");
  go.textContent = T.plain; element("address").textContent = new URL(ADDRESS).host;
  element("save").onclick = () => { handOver(file, matchMedia("(pointer:coarse)").matches); };
  document.body.hidden = false;

  toCode(file).then(code => {
    // Beim zweiten Mal nicht mehr von selbst mitgeben: Am neuen Ort geht es inzwischen weiter
    const link = localStorage.getItem(MOVED) ? again : go;
    link.textContent = link === go ? T.go : T.again; link.href = addressWith(code); link.hidden = false;
    link.onclick = () => localStorage.setItem(MOVED, "1");
    if (link === again) element("text").textContent = T.movedText;
  }).catch(() => { element("text").textContent = T.failed; });
}
show();
