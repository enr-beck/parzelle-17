"use strict";
/* Was softcapgames.com über das Spiel sagt, in beiden Sprachen und im Ton des Spiels. Zahlen kommen aus balance.ts, damit sie stimmen.
   Nichts verraten, was Spieler erst im Spiel entdecken sollen. */
module.exports = ({ BALANCE }) => {
  const days = BALANCE.DAYS, weeks = BALANCE.SEASON.WEEKS, rules = Object.keys(BALANCE.EXTRA_RULES).length, hedge = BALANCE.RULE_HEDGE_MAX, atOnce = BALANCE.SEASON.AMENDMENTS_MAX;
  return {
    de: {
      text: `Sie übernehmen eine verwilderte Parzelle in der Kolonie „Abendfrieden e. V.“. In ${days} Tagen kommt Frau Kowalke zur Begehung, und sie misst die Hecke nach.`,
      facts: ["Gemütliches Gartenspiel", "Allein", "Eine Woche oder eine ganze Saison"],
      alt: "Schrebergarten mit Laube, Gemüsebeet, Hecke mit Messlatte und Frau Kowalke am Zaun.",
      features: [
        { title: "Gärtnern nach Vorschrift", text: `Hacken, säen, gießen, ernten. Die Hecke darf höchstens ${hedge} Zentimeter hoch sein, und in der Mittagsruhe wird nicht gearbeitet.` },
        { title: "Es gilt der Nachtrag", text: `${rules} Zusatzregeln verlangen zum Beispiel ein spiegelbildliches Beet. In der Saison gelten bis zu ${atOnce} davon zugleich.` },
        { title: "Frau Kowalke", text: "Die Vorsitzende steht am Zaun und kommentiert. Wer mit ihr redet, erfährt mehr. Mit der Zeit taut sie auf. Ein wenig." },
        { title: "Anträge und Einsprüche", text: "Eine Ausnahme lässt sich gegen Gebühr beantragen. Frau Kowalke genehmigt, lehnt ab oder genehmigt etwas anderes." },
        { title: "Eine Woche oder eine Saison", text: `Eine Woche ist in einer Pause geschafft. Die Saison dauert ${weeks} Wochen, erzählt eine Geschichte und endet auf verschiedene Weise.` },
        { title: "Ganz ohne Konto", text: "Der Spielstand bleibt in Ihrem Browser und lässt sich auf ein anderes Gerät mitnehmen. Als App läuft das Spiel auch ohne Netz." },
      ],
      screens: { garden: "Der Garten auf dem Handy", talk: "Ein Gespräch am Zaun", ruling: "Der Bescheid nach der Begehung" },
      gallery: { title: "Alles hat seine Ordnung", text: "Kleine Mini-Games lockern die Arbeit auf. Jedes davon lässt sich überspringen, ohne Nachteile." },
      pictures: { start: "Einzelwoche oder Saison", talk: "Frau Kowalke hat eine Anmerkung", hedge: "Hecke schneiden nach Augenmaß", form: "Ein Antrag auf Ausnahme" },
    },
    en: {
      text: `One takes over an overgrown plot in the “Abendfrieden e. V.” allotments. Frau Kowalke inspects it in ${days} days, and she shall measure the hedge.`,
      facts: ["Cosy garden game", "Single-player", "One week or a whole season"],
      alt: "Allotment with a shed, a vegetable bed, a hedge with a measuring pole and Frau Kowalke at the fence.",
      features: [
        { title: "Gardening by the rules", text: `Hoe, sow, water, harvest. The hedge may be no taller than ${hedge} centimetres, and one does not work during the Midday Quiet.` },
        { title: "The amendment applies", text: `${rules} additional rules demand, for example, a perfectly symmetrical bed. In the season, up to ${atOnce} of them apply at once.` },
        { title: "Frau Kowalke", text: "The Chair stands at the fence and remarks upon things. Whoever talks to her learns more. In time, she thaws. A little." },
        { title: "Applications and appeals", text: "One may apply for an exemption, for a fee. Frau Kowalke approves it, rejects it, or approves something else." },
        { title: "One week or one season", text: `A week fits into a break. The season lasts ${weeks} weeks, tells a story and may end in several ways.` },
        { title: "No account required", text: "Progress stays in the browser and can be taken to another device. As an app, the game also runs offline." },
      ],
      screens: { garden: "The garden on a phone", talk: "A conversation at the fence", ruling: "The ruling after the inspection" },
      gallery: { title: "Everything in its proper order", text: "Small mini-games lighten the work. Each of them may be skipped, without any disadvantage." },
      pictures: { start: "A single week or a season", talk: "Frau Kowalke has a remark", hedge: "Trimming the hedge by eye", form: "An application for an exemption" },
    },
  };
};
