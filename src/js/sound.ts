/* Geräuschkulisse: Vögel, Wind, Grillen und Vereinschor, dazu Gießkanne und Heckenschere.
   Alles entsteht im Browser, es gibt keine Tondateien. Die einfachen Töne der übrigen Werkzeuge stehen in game.ts. */

export interface Levels { wind: number; birds: number; crickets: number; choir: number }
export interface Ambience { update(levels: Levels, volume: number, ahead?: number): void }
type Bus = keyof Levels;
type Voice = "blackbird" | "titmouse" | "cricket" | "choir";

const hz = (note: number) => 440 * 2 ** ((note - 69) / 12), between = (a: number, b: number) => a + Math.random() * (b - a), pick = <T>(a: T[]) => a[Math.random() * a.length | 0]!;

/* Was gerade zu hören ist, je 0 bis 1. In der Mittagsruhe schweigt alles bis auf einen Hauch Wind, bei der Chorprobe singt nur der Chor. */
export function soundscape({ clock, quiet, choir }: { clock: number; quiet: boolean; choir: boolean }): Levels {
  const evening = Math.max(0, Math.min(1, (clock / 60 - 17.5) / 1.5)); // ab 17:30 Uhr werden die Vögel weniger und die Grillen lauter
  return { wind: quiet ? .2 : 1 - evening * .4, birds: quiet ? 0 : 1 - evening * .75, crickets: quiet ? 0 : evening, choir: choir ? 1 : 0 };
}

let noise: AudioBuffer | undefined; // zwei Sekunden Rauschen, daraus werden Wind, Wasser und Blätter
function noiseSource(ac: AudioContext, loop = false) {
  if (noise?.sampleRate !== ac.sampleRate) {
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = ac.createBufferSource(); s.buffer = noise; s.loop = loop; return s;
}
function filter(ac: AudioContext, type: BiquadFilterType, frequency: number, Q = 1) { const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = frequency; f.Q.value = Q; return f; }
function gain(ac: AudioContext, value: number) { const g = ac.createGain(); g.gain.value = value; return g; }

interface Burst { at?: number; length: number; type?: BiquadFilterType; from: number; to?: number; Q?: number; volume: number; attack?: number }
interface Whistle { at: number; length: number; from: number; to?: number; volume: number }
/* Rauschen, das kurz an- und wieder abschwillt */
function burst(ac: AudioContext, out: AudioNode, { at = 0, length, type = "bandpass", from, to = from, Q = 1, volume, attack = .005 }: Burst) {
  const t = ac.currentTime + at, s = noiseSource(ac), f = filter(ac, type, from, Q), g = gain(ac, 0);
  f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + length);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(volume, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + length);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + length);
}
/* Reiner Ton, der von einer Tonhöhe zur nächsten gleitet */
function whistle(ac: AudioContext, out: AudioNode, { at, length, from, to = from, volume }: Whistle) {
  const o = ac.createOscillator(), g = gain(ac, 0); o.frequency.setValueAtTime(from, at); o.frequency.exponentialRampToValueAtTime(to, at + length);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(volume, at + length * .25); g.gain.setValueAtTime(volume, at + length * .6); g.gain.linearRampToValueAtTime(0, at + length);
  o.connect(g).connect(out); o.start(at); o.stop(at + length);
}

export function playCan(ac: AudioContext, out: AudioNode = ac.destination) { // Wasser rauscht, dann tropft es nach
  burst(ac, out, { length: .6, from: 1500, to: 2600, Q: .8, volume: .16, attack: .08 });
  for (let i = 0; i < 7; i++) { const at = ac.currentTime + between(.1, .75), f = between(700, 1300); whistle(ac, out, { at, length: .05, from: f, to: f * 1.5, volume: .035 }); }
}
export function playShears(ac: AudioContext, out: AudioNode = ac.destination) { // zweimal schnipp, dazwischen fallen Blätter
  [0, .17].forEach(at => {
    burst(ac, out, { at, length: .06, type: "highpass", from: 3000, volume: .16 }); burst(ac, out, { at: at + .05, length: .05, type: "highpass", from: 5000, volume: .2 });
    [3150, 4730].forEach(f => whistle(ac, out, { at: ac.currentTime + at + .05, length: .07, from: f, volume: .02 }));
  });
  burst(ac, out, { at: .2, length: .35, from: 3500, to: 1800, Q: .7, volume: .05, attack: .08 });
}

/* Amsel: ruhige, flötende Strophen, am Ende ein kurzes Zwitschern. Jede Zahl ist ein Ton (MIDI), Paare gleiten */
const BLACKBIRD: (number | [from: number, to: number])[][] = [[[93, 95], 98, [97, 93], 90], [90, [93, 97], 97, [95, 91]], [[98, 95], [95, 98], 93, 93], [95, 91, [91, 96], [98, 94], 90]];
function blackbird(ac: AudioContext, out: AudioNode, at: number) {
  let t = at + .05; const shift = between(-.6, .6);
  pick(BLACKBIRD).forEach(n => { const [a, b] = [n].flat() as [number, number?], length = between(.13, .27); whistle(ac, out, { at: t, length, from: hz(a + shift), to: hz((b ?? a) + shift), volume: .05 }); t += length + between(.02, .07); });
  for (let i = 0; i < 5; i++) { const f = between(4200, 6200); whistle(ac, out, { at: t, length: .045, from: f, to: f * between(.75, 1.25), volume: .012 }); t += .055; }
}
function titmouse(ac: AudioContext, out: AudioNode, at: number) { // Kohlmeise, weiter weg: „zi-dä, zi-dä, zi-dä“
  let t = at + .05; for (let i = 0; i < 3 + Math.random() * 2; i++) { whistle(ac, out, { at: t, length: .11, from: 5100, volume: .013 }); whistle(ac, out, { at: t + .14, length: .15, from: 3900, volume: .015 }); t += .36; }
}
function cricket(ac: AudioContext, out: AudioNode, start: number) { for (let i = 0; i < 3; i++) whistle(ac, out, { at: start + .02 + i * .038, length: .028, from: between(4250, 4350), volume: .02 }); }

/* Eine Strophe für vier Stimmen, eigens für diesen Verein: je Akkord Bass, Tenor, Alt, Sopran (MIDI) und die Schläge */
const BEAT = .72, SONG: [notes: number[], beats: number][] = [[[53, 60, 65, 69], 1], [[53, 60, 65, 72], 1], [[46, 58, 65, 70], 1], [[53, 57, 65, 69], 1], [[48, 58, 64, 67], 1], [[53, 57, 65, 69], 1], [[48, 55, 64, 67], 2], [[41, 57, 60, 65], 3]];
const SINGERS = [{ late: 0, cents: 0 }, { late: .09, cents: -28 }, { late: .02, cents: 7 }, { late: 0, cents: 12 }]; // Der Tenor kommt etwas zu spät und etwas zu tief
export const SONG_LENGTH = SONG.reduce((a, x) => a + x[1], 0) * BEAT;
function sing(ac: AudioContext, out: AudioNode, start: number) {
  let t = start + .1;
  SONG.forEach(([notes, beats]) => {
    notes.forEach((note, i) => {
      const { late, cents } = SINGERS[i]!, at = t + late, end = t + beats * BEAT, g = gain(ac, 0), vibrato = ac.createOscillator(), depth = gain(ac, 9);
      vibrato.frequency.value = 4.8 + i * .3; vibrato.connect(depth); vibrato.start(at); vibrato.stop(end + .2);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05, at + .1); g.gain.setValueAtTime(.05, end - .12); g.gain.linearRampToValueAtTime(0, end + .1); g.connect(out);
      [-6, 6].forEach(d => { const o = ac.createOscillator(); o.type = "sawtooth"; o.frequency.value = hz(note); o.detune.value = cents + d; depth.connect(o.detune); o.connect(g); o.start(at); o.stop(end + .2); });
    });
    t += beats * BEAT;
  });
}
function choirRoom(ac: AudioContext, out: AudioNode) { // Formanten eines „Ah“, dahinter die Wand des Vereinsheims
  const input = gain(ac, 1), wall = filter(ac, "lowpass", 2200); ([[650, 5, 1], [1080, 7, .5], [2500, 8, .18]] as const).forEach(([f, q, v]) => input.connect(filter(ac, "bandpass", f, q)).connect(gain(ac, v * 1.4)).connect(wall));
  input.connect(filter(ac, "lowpass", 380)).connect(gain(ac, .35)).connect(wall); wall.connect(out);
  const delay = ac.createDelay(1), feedback = gain(ac, .35); delay.delayTime.value = .11; wall.connect(delay); delay.connect(feedback).connect(delay); feedback.connect(out); return input;
}

/* Die Kulisse. update(levels, volume) darf bei jedem Bild aufgerufen werden; volume 0 blendet alles aus.
   ahead: so viele Sekunden im Voraus einplanen, wenn der nächste Aufruf auf sich warten lässt. */
export function createAmbience(ac: AudioContext, out: AudioNode = ac.destination): Ambience {
  const master = gain(ac, 0), loudness = gain(ac, 2.6), bus = {} as Record<Bus, GainNode>, next: Partial<Record<Voice, number>> = {}; let last = -1; master.connect(loudness).connect(out);
  const pan = (x: number) => { const p = ac.createStereoPanner(); p.pan.value = x; return p; };
  (Object.entries({ wind: 0, birds: 0, crickets: .3, choir: .45 }) as [Bus, number][]).forEach(([name, x]) => { bus[name] = gain(ac, 0); bus[name].connect(pan(x)).connect(master); });
  const left = pan(-.5), right = pan(.6), room = choirRoom(ac, bus.choir); left.connect(bus.birds); right.connect(bus.birds);

  // Wind: tiefes Rauschen, das langsam auf- und abschwillt
  const s = noiseSource(ac, true), swell = gain(ac, .05), slow = ac.createOscillator(), depth = gain(ac, .025);
  s.playbackRate.value = .6; slow.frequency.value = .11; slow.connect(depth).connect(swell.gain); s.connect(filter(ac, "lowpass", 420, .3)).connect(swell).connect(bus.wind); s.start(); slow.start();

  const VOICES: Record<Voice, [group: Bus, play: (at: number) => void, pause: () => number]> = { // Bus, Geräusch, Pause bis zum nächsten Mal in Sekunden
    blackbird: ["birds", at => blackbird(ac, left, at), () => between(4, 8)], titmouse: ["birds", at => titmouse(ac, right, at), () => between(6, 13)],
    cricket: ["crickets", at => cricket(ac, bus.crickets, at), () => between(.3, .55)], choir: ["choir", at => sing(ac, room, at), () => SONG_LENGTH + 1],
  };
  return {
    update(levels, volume, ahead = 0) {
      const t = ac.currentTime; if (t < last + .1) return; last = t; // zehnmal je Sekunde genügt
      master.gain.setTargetAtTime(volume, t, .25);
      (Object.keys(bus) as Bus[]).forEach(name => bus[name].gain.setTargetAtTime(levels[name], t, .35));
      if (volume) (Object.entries(VOICES) as [Voice, typeof VOICES[Voice]][]).forEach(([name, [group, play, pause]]) => {
        if (levels[group] < .05) { next[name] = 0; return; }
        next[name] ||= t + (name === "blackbird" || name === "choir" ? .4 : between(.3, 3)); // Amsel und Chor setzen gleich ein, die übrigen nach und nach
        while (next[name]! <= t + ahead) { const at = Math.max(next[name]!, t); play(at); next[name] = at + pause(); }
      });
    },
  };
}
