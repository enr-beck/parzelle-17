/* scripts/build.js bindet die Changelogs als Text ein */
declare module "*.md" {
  const text: string;
  export default text;
}

/* Zugang für Tests und die Browserkonsole, siehe Ende von game.ts */
interface Window { parzelle17: unknown }
