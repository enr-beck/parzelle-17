/* Typen zu splash.js. Das Intro selbst ist eine Kopie aus soft-cap-brand und bleibt JavaScript */
export {};

declare global {
  interface SoftCapSplash { readonly active: boolean; readonly done: Promise<void> }
  var softCapSplash: SoftCapSplash;
}
