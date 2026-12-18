/* Vídeos reais (licença livre): tela cheia ou em quadro com texto ao lado.
   Cada trecho fica dentro de UMA cena do arquivo original (cortes medidos com detecção de cena),
   desacelerando até 0,3x ou congelando no fim — nunca aparece imagem por milésimos. */
import React from "react";
import {OffthreadVideo, Freeze, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {MONT, f, src} from "./lib";
import {COR, Fundo} from "./geo";
import {CORTES_V, CRED_V} from "./videos_dados";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const planoSeguro = (v: string, de: number, rate: number, durS: number) => {
  const cs = CORTES_V[v] || [];
  const prox = cs.find((c) => c > de - 0.02 && c - de < 0.5);
  const ini = prox !== undefined ? prox + 0.06 : de;
  const fim = (cs.find((c) => c > ini + 0.05) ?? 99999) - 0.08;
  const disp = fim - ini;
  let r = rate;
  if (disp < durS * r) r = Math.max(0.3, disp / durS);
  return {ini, r, congelaEm: disp / r};
};

export const VideoSeguro: React.FC<{v: string; de: number; rate?: number; style?: React.CSSProperties}> = ({v, de, rate = 1, style}) => {
  const fr = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const p = planoSeguro(v, de, rate, durationInFrames / fps);
  const fz = Math.floor(p.congelaEm * fps) - 1;
  return (
    <Freeze frame={Math.max(0, fz)} active={fr >= fz}>
      <OffthreadVideo src={src(`videos/${v}.mp4`)} startFrom={Math.round(p.ini * fps)} muted playbackRate={p.r}
        style={{width: "100%", height: "100%", objectFit: "cover", ...style}} />
    </Freeze>
  );
};

const Credito: React.FC<{v: string; style?: React.CSSProperties}> = ({v, style}) => (
  <div style={{position: "absolute", fontFamily: MONT, fontWeight: 600, fontSize: 20, color: "white", opacity: 0.7, textShadow: "0 2px 6px rgba(0,0,0,.9)", ...style}}>
    {CRED_V[v]}
  </div>
);

/** Vídeo em tela cheia com zoom lento */
const semLogo = (v: string) => v === "colheita" || v === "plano";
export const Vd: React.FC<{v: string; de: number; rate?: number; z?: [number, number]; claro?: number}> = ({v, de, rate = 1, z = [1.0, 1.08], claro = 1}) => {
  const fr = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const s0 = interpolate(fr, [0, durationInFrames], z, clamp);
  const s = semLogo(v) ? s0 * 1.38 : s0;
  return (
    <Fundo>
      <div style={{position: "absolute", inset: 0, overflow: "hidden"}}>
        <VideoSeguro v={v} de={de} rate={rate} style={{transform: `scale(${s})`, transformOrigin: semLogo(v) ? "85% 85%" : "50% 50%", filter: claro !== 1 ? `brightness(${claro}) contrast(1.05) saturate(1.1)` : undefined}} />
      </div>
      <Credito v={v} style={{right: 28, bottom: 14}} />
    </Fundo>
  );
};

/** Vídeo num quadro (como no Phenom) + itens de texto entrando ao lado */
export const QuadroV: React.FC<{v: string; de: number; itens: {t: string; at: number; sub?: string}[]; titulo?: string; rate?: number}> = ({v, de, itens, titulo, rate = 1}) => {
  const fr = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const g = interpolate(fr, [0, 10], [0, 1], clamp);
  const z = interpolate(fr, [0, Math.min(durationInFrames, 600)], [1.0, 1.06], clamp);
  const X = 70, Y = 175, Wq = 1120, Hq = 630;
  return (
    <Fundo>
      <div style={{position: "absolute", left: X, top: Y, width: Wq, height: Hq, borderRadius: 18, overflow: "hidden", border: `4px solid ${COR.ouro}`,
        boxShadow: "0 30px 90px rgba(0,0,0,.75)", opacity: g, transform: `scale(${0.96 + 0.04 * g})`, background: "black"}}>
        <VideoSeguro v={v} de={de} rate={rate} style={{transform: `scale(${z})`}} />
      </div>
      <Credito v={v} style={{left: X, top: Y + Hq + 18, opacity: 0.6 * g}} />
      <div style={{position: "absolute", left: X + Wq + 50, top: Y, width: 1920 - (X + Wq + 50) - 60}}>
        {titulo && <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: COR.ouro, marginBottom: 30, textTransform: "uppercase", opacity: g}}>{titulo}</div>}
        {itens.map((it, k) => {
          if (fr < f(it.at)) return null;
          const sp = spring({frame: fr - f(it.at), fps, config: {damping: 16}});
          return (
            <div key={k} style={{display: "flex", gap: 18, alignItems: "flex-start", marginBottom: 26, opacity: sp, transform: `translateX(${(1 - sp) * 50}px)`}}>
              <div style={{minWidth: 14, height: 14, marginTop: 18, borderRadius: 7, background: COR.ouro}} />
              <div>
                <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: "white", lineHeight: 1.1, textTransform: "uppercase"}}>{it.t}</div>
                {it.sub && <div style={{fontFamily: MONT, fontWeight: 600, fontSize: 28, color: COR.ouro, marginTop: 6}}>{it.sub}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </Fundo>
  );
};
