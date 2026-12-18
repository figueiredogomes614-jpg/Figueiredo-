import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing, Img, staticFile} from "remotion";
import {MONT} from "./lib";

export type Canal = {nome: string; sigla: string; avatar: string; siglaCor: string; destaque: string; logo?: string};
export const CANAIS: Record<string, Canal> = {
  radar: {nome: "Radar Militar", sigla: "RM", avatar: "#111", siglaCor: "#c9a227", destaque: "#c9961a", logo: "logos/logo_radar.png"},
  futuro: {nome: "Brasil do Futuro", sigla: "BF", avatar: "#13306b", siglaCor: "#d4af37", destaque: "#1d4fa0", logo: "logos/logo_futuro.png"},
};

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const THUMB = "M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z";
const SINO = "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z";
const SETA = "M4 2 L4 20 L9 15.5 L12.4 22.5 L15.2 21.3 L11.8 14.3 L18 14.3 Z";

/** Botão de inscrição personalizado por canal. Duração ideal: 6 s (180 quadros). Fundo transparente. */
export const BotaoInscrever: React.FC<{canal: keyof typeof CANAIS; fundo?: string; x?: number; y?: number; escala?: number}> = ({canal, fundo, x = 90, y = 800, escala = 1}) => {
  const fr = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const c = CANAIS[canal];
  const s = (f: number) => f * fps;
  const entra = spring({frame: fr, fps, config: {damping: 13, stiffness: 140}});
  const sai = interpolate(fr, [durationInFrames - 14, durationInFrames - 2], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const CL = s(1.3), CI = s(2.5), CS = s(3.6); // cliques: like, inscrever, sino
  const pop = (at: number) => spring({frame: fr - at, fps, config: {damping: 8, stiffness: 220}});
  const liked = fr >= CL, inscrito = fr >= CI, sino = fr >= CS;
  // posições (relativas ao cartão)
  const P = {ini: [900, 260], like: [610, 76], insc: [812, 76], sino: [1000, 76]};
  const cam = (a: number[], b: number[], t0: number, t1: number) => {
    const p = interpolate(fr, [t0, t1], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
    return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
  };
  let cur = cam(P.ini, P.like, s(0.6), CL - 4);
  if (fr >= CL) cur = cam(P.like, P.insc, CL + 6, CI - 4);
  if (fr >= CI) cur = cam(P.insc, P.sino, CI + 6, CS - 4);
  if (fr >= CS) cur = cam(P.sino, [P.sino[0] + 60, P.sino[1] + 160], CS + 10, CS + 30);
  const aperta = [CL, CI, CS].some((t) => fr >= t - 3 && fr < t + 3) ? 0.82 : 1;
  const curOp = interpolate(fr, [s(0.5), s(0.7)], [0, 1], clamp) * interpolate(fr, [CS + 14, CS + 30], [1, 0], clamp);
  const balanca = sino ? Math.sin((fr - CS) * 0.9) * 22 * Math.exp(-(fr - CS) / 14) : 0;
  const plike = liked ? pop(CL) : 0;
  const pinsc = inscrito ? pop(CI) : 0;

  return (
    <AbsoluteFill style={{background: fundo ?? "transparent"}}>
      <div style={{position: "absolute", left: x, top: y, width: 1080, height: 152, transform: `translateY(${(1 - entra) * 60 + sai * 80}px) scale(${escala * (0.9 + 0.1 * entra)})`, transformOrigin: "left center", opacity: entra * (1 - sai)}}>
        <div style={{position: "absolute", inset: 0, background: "white", borderRadius: 26, boxShadow: "0 14px 40px rgba(0,0,0,0.45)"}} />
        {/* avatar */}
        <div style={{position: "absolute", left: 26, top: 26, width: 100, height: 100, borderRadius: 50, background: c.avatar, border: `4px solid ${c.siglaCor}`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden"}}>
          {c.logo ? <Img src={staticFile(c.logo)} style={{width: "100%", height: "100%", objectFit: "cover"}} /> :
            <span style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: c.siglaCor}}>{c.sigla}</span>}
        </div>
        <div style={{position: "absolute", left: 150, top: 34, fontFamily: MONT}}>
          <div style={{fontWeight: 900, fontSize: 36, color: "#111"}}>{c.nome}</div>
          <div style={{fontWeight: 600, fontSize: 21, color: "#666", marginTop: 8, letterSpacing: 0.5}}>COMENTE E ATIVE O SININHO</div>
        </div>
        {/* like */}
        <div style={{position: "absolute", left: P.like[0] - 32, top: P.like[1] - 32, width: 64, height: 64, transform: `scale(${1 + plike * 0.35 - (liked ? 0.35 * Math.min(1, (fr - CL) / 18) : 0)})`}}>
          <svg viewBox="0 0 24 24" width={64} height={64}><path d={THUMB} fill={liked ? c.destaque : "#9a9a9a"} /></svg>
        </div>
        {/* inscrever */}
        <div style={{position: "absolute", left: P.insc[0] - 110, top: P.insc[1] - 34, width: 220, height: 68, borderRadius: 34, background: inscrito ? "#e5e5e5" : "#e00000",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 900, fontSize: 24, color: inscrito ? "#333" : "white", transform: `scale(${1 + pinsc * 0.12 - (inscrito ? 0.12 * Math.min(1, (fr - CI) / 18) : 0)})`}}>
          {inscrito ? "INSCRITO ✓" : "INSCREVER-SE"}
        </div>
        {/* sino */}
        <div style={{position: "absolute", left: P.sino[0] - 30, top: P.sino[1] - 30, width: 60, height: 60, transform: `rotate(${balanca}deg)`, transformOrigin: "50% 10%"}}>
          <svg viewBox="0 0 24 24" width={60} height={60}><path d={SINO} fill={sino ? "#e00000" : "#9a9a9a"} /></svg>
        </div>
        {/* cursor */}
        <div style={{position: "absolute", left: cur[0] - 6, top: cur[1] - 4, opacity: curOp, transform: `scale(${aperta})`, transformOrigin: "10% 10%"}}>
          <svg viewBox="0 0 24 24" width={58} height={58}><path d={SETA} fill="white" stroke="black" strokeWidth={1.4} strokeLinejoin="round" /></svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
