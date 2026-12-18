/* utilidades: número que conta, linha do tempo, mostrar até/desde, véu */
import React from "react";
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from "remotion";
import {MONT, f, useDims, BrilhoQuadro} from "./lib";
import {COR} from "./geo";
const prog = (fr: number, at: number, dur: number, ease = Easing.inOut(Easing.cubic)) => interpolate(fr, [f(at), f(at + dur)], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});
/* ---------- número grande que conta (dinheiro, quantidades) ---------- */
export const Numero: React.FC<{de?: number; ate: number; at: number; dur?: number; prefixo?: string; sufixo?: string; sub?: string; dec?: number; y?: number; size?: number; w?: number; caixa?: boolean}> = ({de = 0, ate, at, dur = 1.4, prefixo = "", sufixo = "", sub, dec = 0, y, size = 200, w, caixa}) => {
  const fr = useCurrentFrame();
  const {H} = useDims();
  if (fr < f(at)) return null;
  const p = prog(fr, at, dur, Easing.out(Easing.cubic));
  const v = de + (ate - de) * p;
  const txt = v.toLocaleString("pt-BR", {minimumFractionDigits: dec, maximumFractionDigits: dec});
  return (
    <div style={{position: "absolute", top: y ?? H * 0.45, left: 0, ...(w ? {width: w} : {right: 0}), textAlign: "center", transform: "translateY(-50%)"}}>
      <div style={caixa ? {display: "inline-block", padding: "34px 60px 38px", border: `5px solid ${COR.ouro}`, borderRadius: 18, background: "linear-gradient(135deg, #1f7351 0%, #0d4a33 45%, #072a1e 100%)", boxShadow: "0 0 40px rgba(246,200,71,.22), 0 24px 70px rgba(0,0,0,.5)", maxWidth: (w ?? 1920) - 120, position: "relative", overflow: "hidden", transform: `scale(${0.9 + 0.1 * prog(fr, at, 0.4)})`} : {}}>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: size, color: COR.ouro, lineHeight: 1, textShadow: "0 10px 50px rgba(0,0,0,.7)", letterSpacing: -4, whiteSpace: "nowrap"}}>{prefixo}{txt}{sufixo}</div>
      {caixa && <BrilhoQuadro at={at} />}
      {sub && <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 48, color: "white", letterSpacing: 6, marginTop: 18, ...(caixa ? {fontSize: 36, letterSpacing: 3} : {}), textTransform: "uppercase", opacity: prog(fr, at + 0.3, 0.4)}}>{sub}</div>}
      </div>
    </div>
  );
};

/* ---------- linha do tempo simples ---------- */
export const Tempo: React.FC<{itens: {ano: string; t: string; at: number}[]}> = ({itens}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const y = H * 0.52, x0 = W * 0.15, x1 = W * 0.85;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: "absolute"}}>
        <line x1={x0} y1={y} x2={x0 + (x1 - x0) * prog(fr, itens[0].at - 0.3, 1)} y2={y} stroke="rgba(255,255,255,.5)" strokeWidth={6} />
      </svg>
      {itens.map((it, k) => {
        const x = x0 + ((x1 - x0) * k) / Math.max(1, itens.length - 1);
        const v = prog(fr, it.at, 0.5, Easing.out(Easing.cubic));
        return <div key={k} style={{position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * v})`, opacity: v, textAlign: "center"}}>
          <div style={{width: 34, height: 34, borderRadius: 17, background: COR.ouro, margin: "0 auto", border: "6px solid white"}} />
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 78, color: "white", marginTop: 20}}>{it.ano}</div>
          <div style={{fontFamily: MONT, fontWeight: 700, fontSize: 30, color: COR.ouro, width: 420, marginTop: 6, textTransform: "uppercase", letterSpacing: 2}}>{it.t}</div>
        </div>;
      })}
    </AbsoluteFill>
  );
};
export const Ja: React.FC<{ate: number; children: React.ReactNode}> = ({ate, children}) => {
  const fr = useCurrentFrame();
  return fr < f(ate) ? <>{children}</> : null;
};
export const De: React.FC<{de: number; children: React.ReactNode}> = ({de, children}) => {
  const fr = useCurrentFrame();
  return fr >= f(de) ? <>{children}</> : null;
};
export const Veu: React.FC<{o?: number}> = ({o = 0.55}) => <div style={{position: "absolute", inset: 0, background: `rgba(5,10,16,${o})`}} />;
