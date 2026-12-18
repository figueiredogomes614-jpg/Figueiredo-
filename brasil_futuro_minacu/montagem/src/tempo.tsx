/* Linha do tempo: narração contínua (sem vinhetas de capítulo) */
import React, {createContext} from "react";
import {Seq} from "./lib";

export const LARGURA = 1920;
export const ALTURA = 1080;
export const W = LARGURA, H = ALTURA;

export const DUR_AUDIO = 763.76;
export const T = (t: number) => t;
export const TOTAL = 766.7;

export const CenaCtx = createContext<{a: number; b: number}>({a: 0, b: 0});
export const Sc: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => (
  <CenaCtx.Provider value={{a, b}}><Seq a={T(a)} b={T(b)}>{children}</Seq></CenaCtx.Provider>
);
export const rr = (a: number) => (t: number) => T(t) - T(a);
