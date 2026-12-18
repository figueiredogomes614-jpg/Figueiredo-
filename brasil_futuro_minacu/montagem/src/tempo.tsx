/* Linha do tempo: narração contínua (sem vinhetas de capítulo) */
import React, {createContext} from "react";
import {Seq} from "./lib";
import MAPA from "./mapa_tempo.json";

export const LARGURA = 1920;
export const ALTURA = 1080;
export const W = LARGURA, H = ALTURA;

/** Os tempos do código são os da narração antiga (v1); T() leva para a narração nova pelos pares [antigo, novo] alinhados palavra a palavra. */
const M = MAPA as [number, number][];
export const T = (t: number) => {
  if (t <= M[0][0]) return t + (M[0][1] - M[0][0]);
  for (let i = 1; i < M.length; i++) {
    if (t <= M[i][0]) { const [a0, b0] = M[i - 1], [a1, b1] = M[i]; return b0 + ((t - a0) * (b1 - b0)) / (a1 - a0); }
  }
  const [a, b] = M[M.length - 1];
  return t + (b - a);
};
export const DUR_AUDIO = 769.48;
export const TOTAL = Math.round((DUR_AUDIO + 2.94) * 30) / 30;

export const CenaCtx = createContext<{a: number; b: number}>({a: 0, b: 0});
export const Sc: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => (
  <CenaCtx.Provider value={{a, b}}><Seq a={T(a)} b={T(b)}>{children}</Seq></CenaCtx.Provider>
);
export const rr = (a: number) => (t: number) => T(t) - T(a);
