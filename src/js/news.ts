/* „Was ist neu?“: die Versionen aus dem Changelog als HTML für den Dialog, seitenweise und nach Tagen gruppiert. */
import { LANGUAGE, UI } from "./language.ts";
import { entryHtml, versions, type Kind, type Version } from "./changelog.ts";

const PER_PAGE = 10;
const ICONS: Record<Kind, string> = {
  added: "M8 2v12M2 8h12",
  changed: "M2 6h11M9.5 2.5 13 6M14 10H3M6.5 13.5 3 10",
  fixed: "M2 8.5l4 4L14 3.5",
};
const icon = (kind: Kind) => `<span class="kind ${kind}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${ICONS[kind]}"/></svg></span>`;

export const newsPages = () => Math.ceil(versions(LANGUAGE).length / PER_PAGE);

function dayName(date: Date) { // Tag in der Zeitzone des Spielers, nicht der in UTC
  const day = new Date(); if (date.toDateString() === day.toDateString()) return UI.news.today;
  day.setDate(day.getDate() - 1);
  return date.toDateString() === day.toDateString() ? UI.news.yesterday : date.toLocaleDateString(UI.transfer.locale, { dateStyle: "long" });
}

function versionHtml({ version, time, title, groups }: Version, open: boolean, isNew: boolean) {
  const T = UI.news, clock = new Date(time).toLocaleTimeString(UI.transfer.locale, { hour: "2-digit", minute: "2-digit" });
  return `<details class="${isNew ? "unread" : ""}"${open ? " open" : ""}><summary><div><h4>${entryHtml(title)}</h4>
    <p>${isNew ? `<b>${T.isNew}</b>` : ""}<time datetime="${time}">${T.time(clock)}</time><span>${T.version(version)}</span>${groups.map(g => `<span role="img" aria-label="${g.title}">${icon(g.kind)}</span>`).join("")}</p></div></summary>
    <div>${groups.map(g => `<h5 class="${g.kind}">${icon(g.kind)}${g.title}</h5><ul>${g.entries.map(e => `<li>${entryHtml(e)}</li>`).join("")}</ul>`).join("")}</div></details>`;
}

/* fresh: Nummern der Versionen, die als neu markiert werden. Nur die neueste Version ist anfangs offen */
export function newsHtml(page: number, fresh: Set<string>) {
  const days: { name: string; list: string }[] = [], start = page * PER_PAGE;
  versions(LANGUAGE).slice(start, start + PER_PAGE).forEach((v, i) => {
    const name = dayName(new Date(v.time)); if (days.at(-1)?.name !== name) days.push({ name, list: "" });
    days.at(-1)!.list += versionHtml(v, start + i === 0, fresh.has(v.version));
  });
  return days.map(({ name, list }) => `<section><h3>${name}</h3>${list}</section>`).join("");
}
