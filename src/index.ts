import type { Cantoo } from "./types";
export type {
  Cantoo,
  Text2Speech,
  CantooWebData,
  SetConfigParams,
  AccessibilityOptions,
  PluginOptionsData,
  VocalDictationData,
  VocalReadingData,
  Speech2Text,
  Voice,
  UsageEvent,
} from "./types";

/** Scripts that expose Cantoo.ready are applied only after the cache is listening. */
function whenUsable(cantoo: Cantoo): Promise<Cantoo> {
  const ready = cantoo.ready;
  if (typeof ready !== "function") return Promise.resolve(cantoo);
  return Promise.resolve(ready()).then(() => cantoo);
}

export function loadCantoo(src: string): Promise<Cantoo> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") return reject(new Error("No window"));
    const finish = (cantoo: Cantoo) => {
      whenUsable(cantoo).then(resolve, reject);
    };
    if (window.Cantoo) return finish(window.Cantoo);

    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => {
      console.log("Cantoo script loaded");
      if (window.Cantoo) finish(window.Cantoo);
      else reject(new Error("Cantoo not found on window"));
    };
    s.onerror = () => reject(new Error("Failed to load Cantoo script"));
    document.head.appendChild(s);
  });
}
