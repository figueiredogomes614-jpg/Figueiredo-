/* Componentes 2D do documentário do submarino */
import React, {useContext} from "react";
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, Easing, staticFile} from "remotion";
import {MONT, f, useDims, BrilhoQuadro} from "./lib";
import {COR, Ctx} from "./geo";
import {VideoSeguro} from "./videos";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

/** Título com caixa escura só atrás do texto (fundo do vídeo continua claro) */
export const Faixa: React.FC<{t: string; sub?: string; at?: number; y?: number; size?: number; cor?: string; w?: number}> = ({t, sub, at = 0, y, size = 92, cor = "white", w}) => {
  const fr = useCurrentFrame() - f(at);
  const {H} = useDims();
  if (fr < 0) return null;
  const g = interpolate(fr, [0, 10], [0, 1], clamp);
  return (
    <div style={{position: "absolute", top: y ?? H * 0.5, left: 0, ...(w ? {width: w} : {right: 0}), display: "flex", justifyContent: "center", transform: `translateY(-50%) translateY(${(1 - g) * 26}px)`, opacity: g}}>
      <div style={{background: "linear-gradient(135deg, rgba(31,115,81,.92) 0%, rgba(13,74,51,.9) 45%, rgba(7,42,30,.92) 100%)", border: `3px solid ${COR.ouro}`, borderRadius: 14, padding: "18px 44px 22px", textAlign: "center", maxWidth: w ? w - 100 : 1700, boxShadow: "0 18px 60px rgba(0,0,0,.35)", position: "relative", overflow: "hidden"}}>
        <BrilhoQuadro at={at} />
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: size, color: cor, lineHeight: 1.05, letterSpacing: -1}}>{t}</div>
        {sub && <div style={{marginTop: 12, fontFamily: MONT, fontWeight: 800, fontSize: size * 0.4, color: COR.ouro, letterSpacing: 4, textTransform: "uppercase"}}>{sub}</div>}
      </div>
    </div>
  );
};

/** Lista com tempos próprios por item (chips), centralizada */
export const Itens: React.FC<{itens: {t: string; at: number}[]; y?: number; size?: number}> = ({itens, y, size = 60}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {H} = useDims();
  return (
    <div style={{position: "absolute", top: y ?? H * 0.3, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 22}}>
      {itens.map((it, i) => {
        if (fr < f(it.at)) return null;
        const sp = spring({frame: fr - f(it.at), fps, config: {damping: 13}});
        return <div key={i} style={{transform: `scale(${0.6 + 0.4 * sp})`, opacity: sp, padding: "14px 40px", borderRadius: 16, background: i % 2 ? "rgba(255,255,255,.96)" : COR.ouro,
          color: i % 2 ? "#06261c" : "#06261c", fontFamily: MONT, fontWeight: 900, fontSize: size, boxShadow: "0 14px 40px rgba(0,0,0,.4)"}}>{it.t}</div>;
      })}
    </div>
  );
};

/** Pino no mapa ligado por uma linha a um cartão com foto ou vídeo do lugar (cartão no canto oposto) */
export const PinCartao: React.FC<{p: [number, number]; at: number; ate?: number; img?: string; v?: string; vde?: number; leg: string; cred: string; canto?: "ne" | "nw" | "se" | "sw"}> = ({p, at, ate = 9999, img, v, vde = 0, leg, cred, canto = "ne"}) => {
  const {proj, fr} = useContext(Ctx);
  const {fps} = useVideoConfig();
  if (fr < f(at) || fr >= f(ate)) return null;
  const [x, y] = proj(p[0], p[1]);
  const Wc = 640, Hc = 360;
  const cx = canto.includes("e") ? 1920 - Wc - 70 : 70, cy = canto.includes("n") ? 90 : 1080 - Hc - 150;
  const ax = canto.includes("e") ? cx : cx + Wc, ay = cy + Hc / 2;
  const sp = spring({frame: fr - f(at), fps, config: {damping: 15}});
  const lin = interpolate(fr, [f(at), f(at) + 12], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const out = interpolate(fr, [f(ate) - 8, f(ate)], [1, 0], clamp);
  return (
    <div style={{position: "absolute", inset: 0, opacity: out}}>
      <svg width={1920} height={1080} style={{position: "absolute", left: 0, top: 0}}>
        <line x1={x} y1={y} x2={x + (ax - x) * lin} y2={y + (ay - y) * lin} stroke="rgba(0,0,0,.45)" strokeWidth={9} />
        <line x1={x} y1={y} x2={x + (ax - x) * lin} y2={y + (ay - y) * lin} stroke={COR.ouro} strokeWidth={5} />
        <circle cx={x} cy={y} r={12} fill={COR.ouro} stroke="white" strokeWidth={4} />
      </svg>
      <div style={{position: "absolute", left: cx, top: cy, width: Wc, height: Hc, borderRadius: 14, overflow: "hidden", border: `5px solid ${COR.ouro}`,
        boxShadow: "0 20px 60px rgba(0,0,0,.55)", transform: `scale(${0.7 + 0.3 * sp})`, opacity: sp, background: "#000"}}>
        {img && <Img src={staticFile(img)} style={{width: "100%", height: "100%", objectFit: "cover"}} />}
        {v && <VideoSeguro v={v} de={vde} />}
      </div>
      <div style={{position: "absolute", left: cx, top: cy + Hc + 10, width: Wc, opacity: sp}}>
        <div style={{display: "inline-block", background: "rgba(5,32,23,.85)", padding: "8px 18px", borderRadius: 10, fontFamily: MONT, fontWeight: 900, fontSize: 34, color: "white"}}>{leg}</div>
        <div style={{fontFamily: MONT, fontWeight: 600, fontSize: 17, color: "white", opacity: 0.75, marginTop: 6, textShadow: "0 1px 4px #000"}}>{cred}</div>
      </div>
    </div>
  );
};

/** Centrífuga girando ao lado de uma máquina de lavar (comparação) */
export const Centrifuga: React.FC<{at: number}> = ({at}) => {
  const fr = useCurrentFrame();
  const t = Math.max(0, (fr - f(at)) / 30);
  const g = interpolate(fr, [f(at), f(at) + 12], [0, 1], clamp);
  const Rotor: React.FC<{x: number; vel: number; label: string; sub: string; alto: number}> = ({x, vel, label, sub, alto}) => (
    <div style={{position: "absolute", left: x, top: 220, width: 420, textAlign: "center", opacity: g}}>
      <div style={{margin: "0 auto", width: 180, height: alto, borderRadius: 26, background: "linear-gradient(90deg,#9fb3c4,#eef4f8,#9fb3c4)", position: "relative", overflow: "hidden", border: "5px solid #dfe8ef"}}>
        {Array.from({length: 6}).map((_, i) => (
          <div key={i} style={{position: "absolute", left: 0, right: 0, top: 0, bottom: 0, background: "linear-gradient(90deg,transparent,rgba(242,163,58,.85),transparent)",
            width: 40, transform: `translateX(${((t * vel * 140 + i * 30) % 220) - 40}px)`}} />
        ))}
      </div>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: "white", marginTop: 26}}>{label}</div>
      <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 28, color: COR.ouro, marginTop: 8, letterSpacing: 2, textTransform: "uppercase"}}>{sub}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 40%, #2a5f86 0%, #163a57 70%)"}}>
      <Rotor x={330} vel={0.6} label="Máquina de lavar" sub="gira rápido" alto={260} />
      <Rotor x={1170} vel={9} label="Ultracentrífuga" sub="milhares de vezes mais" alto={460} />
    </AbsoluteFill>
  );
};

/** Navio descendo a rampa (lançamento clássico) — e o "só desce" */
export const Rampa: React.FC<{at: number; xAt: number}> = ({at, xAt}) => {
  const fr = useCurrentFrame();
  const p = interpolate(fr, [f(at), f(at + 2.6)], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const x = 360 + p * 760, y = 470 + p * 300;
  const xg = interpolate(fr, [f(xAt), f(xAt) + 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "linear-gradient(180deg,#9fd0f2 0%,#cfe8f8 55%,#2f86bd 55%,#1f6d9f 100%)"}}>
      <svg width={1920} height={1080}>
        <polygon points="150,470 1100,770 1100,1080 150,1080" fill="#b9ad97" />
        <line x1={150} y1={470} x2={1100} y2={770} stroke="#6b5f4a" strokeWidth={14} />
        <g transform={`translate(${x},${y}) rotate(17.5)`}>
          <polygon points="-230,-70 230,-70 190,0 -200,0" fill="#3d4652" />
          <rect x={-60} y={-130} width={110} height={60} fill="#e9edf0" />
        </g>
        {p >= 1 && <ellipse cx={1180} cy={790} rx={220 * Math.min(1, (fr - f(at + 2.6)) / 15)} ry={30} fill="white" opacity={0.6} />}
        {xg > 0 && (
          <g opacity={xg}>
            <path d="M 1200 640 C 1000 520, 700 420, 520 420" stroke={COR.verm} strokeWidth={12} fill="none" strokeDasharray="30 18" />
            <line x1={760} y1={420} x2={900} y2={560} stroke={COR.verm} strokeWidth={22} strokeLinecap="round" />
            <line x1={900} y1={420} x2={760} y2={560} stroke={COR.verm} strokeWidth={22} strokeLinecap="round" />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** Barras de comparação (toneladas, metros) */
export const Barras: React.FC<{itens: {t: string; v: number; at: number; cor?: string; rot?: string}[]; max: number; titulo?: string; at?: number}> = ({itens, max, titulo, at = 0}) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 30%, #0f4a37 0%, #06261c 75%)"}}>
      {titulo && <div style={{position: "absolute", top: 110, left: 0, right: 0, textAlign: "center", fontFamily: MONT, fontWeight: 900, fontSize: 64, color: "white",
        opacity: interpolate(fr, [f(at), f(at) + 10], [0, 1], clamp)}}>{titulo}</div>}
      {itens.map((it, i) => {
        const p = interpolate(fr, [f(it.at), f(it.at + 1)], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        const top = 300 + i * 190;
        return (
          <div key={i} style={{position: "absolute", left: 160, top, opacity: Math.min(1, p * 3)}}>
            <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 38, color: "white", marginBottom: 12}}>{it.t}</div>
            <div style={{display: "flex", alignItems: "center", gap: 26}}>
              <div style={{height: 70, width: (1350 * it.v * p) / max, background: it.cor ?? COR.ouro, borderRadius: 12, boxShadow: "0 10px 30px rgba(0,0,0,.35)"}} />
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: it.cor ?? COR.ouro}}>{it.rot}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Pressão do mar apertando o casco de todos os lados */
export const Pressao: React.FC<{at: number}> = ({at}) => {
  const fr = useCurrentFrame();
  const t = (fr - f(at)) / 30;
  const g = interpolate(fr, [f(at), f(at) + 10], [0, 1], clamp);
  const pul = 1 + 0.04 * Math.sin(t * 5);
  return (
    <AbsoluteFill style={{background: "linear-gradient(180deg,#2c8cc0 0%,#185e8a 100%)"}}>
      <svg width={1920} height={1080}>
        <circle cx={960} cy={540} r={230} fill="#3d4652" stroke="#e9edf0" strokeWidth={10} />
        <circle cx={960} cy={540} r={200} fill="none" stroke="#596068" strokeWidth={6} strokeDasharray="10 14" />
        {Array.from({length: 16}).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const r1 = 430 * pul, r2 = 270;
          const x1 = 960 + Math.cos(a) * r1, y1 = 540 + Math.sin(a) * r1, x2 = 960 + Math.cos(a) * r2, y2 = 540 + Math.sin(a) * r2;
          const hx = 960 + Math.cos(a) * (r2 - 6), hy = 540 + Math.sin(a) * (r2 - 6);
          const px = Math.cos(a + Math.PI / 2) * 22, py = Math.sin(a + Math.PI / 2) * 22;
          const bx = 960 + Math.cos(a) * (r2 + 40), by = 540 + Math.sin(a) * (r2 + 40);
          return (
            <g key={i} opacity={g}>
              <line x1={x1} y1={y1} x2={bx} y2={by} stroke={COR.ouro} strokeWidth={14} strokeLinecap="round" />
              <polygon points={`${hx},${hy} ${bx + px},${by + py} ${bx - px},${by - py}`} fill={COR.ouro} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Grade de fotos que entram uma a uma, cada uma com legenda */
export const Mosaico: React.FC<{itens: {img?: string; txt?: string; leg: string; at: number}[]; cred: string}> = ({itens, cred}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const w = itens.length > 3 ? 420 : 560, h = itens.length > 3 ? 290 : 380, gap = 36;
  const x0 = (1920 - (itens.length * w + (itens.length - 1) * gap)) / 2;
  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 30%, #0f4a37 0%, #06261c 75%)"}}>
      {itens.map((it, i) => {
        if (fr < f(it.at)) return null;
        const sp = spring({frame: fr - f(it.at), fps, config: {damping: 14}});
        return (
          <div key={i} style={{position: "absolute", left: x0 + i * (w + gap), top: 300, width: w, opacity: sp, transform: `translateY(${(1 - sp) * 60}px)`}}>
            <div style={{width: w, height: h, borderRadius: 14, overflow: "hidden", border: `5px solid ${COR.ouro}`, background: "#06261c", display: "flex", alignItems: "center", justifyContent: "center"}}>
              {it.img ? <Img src={staticFile(it.img)} style={{width: "100%", height: "100%", objectFit: "cover"}} /> :
                <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 54, color: COR.ouro, textAlign: "center", padding: 30}}>{it.txt}</div>}
            </div>
            <div style={{marginTop: 18, textAlign: "center", fontFamily: MONT, fontWeight: 900, fontSize: 46, color: "white"}}>{it.leg}</div>
          </div>
        );
      })}
      <div style={{position: "absolute", right: 28, bottom: 20, fontFamily: MONT, fontWeight: 600, fontSize: 19, color: "white", opacity: 0.6}}>{cred}</div>
    </AbsoluteFill>
  );
};

/** Mosaico 2x2 em tela cheia (o mesmo do Radar): 4 fotos entram uma a uma na palavra, cada uma com etiqueta dourada. */
export const Mosaico4: React.FC<{itens: {img?: string; v?: string; vde?: number; leg: string; at: number}[]; cred: string}> = ({itens, cred}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const G = 14, w = (1920 - 3 * G) / 2, h = (1080 - 3 * G) / 2;
  return (
    <AbsoluteFill style={{background: "#06261c"}}>
      {itens.map((it, k) => {
        if (fr < f(it.at)) return null;
        const sp = spring({frame: fr - f(it.at), fps, config: {damping: 15}});
        const x = G + (k % 2) * (w + G), y = G + Math.floor(k / 2) * (h + G);
        const z = 1.05 + 0.08 * ((fr - f(it.at)) / 300);
        return (
          <div key={k} style={{position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", borderRadius: 10, opacity: sp, transform: `scale(${0.9 + 0.1 * sp})`}}>
            {it.img && <Img src={staticFile(it.img)} style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})`, filter: "saturate(1.1) contrast(1.05)"}} />}
            {it.v && <Sequence from={f(it.at)} layout="none"><OffthreadVideo src={staticFile(it.v)} startFrom={Math.round((it.vde ?? 0) * fps)} muted style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})`}} /></Sequence>}
            <div style={{position: "absolute", left: 20, bottom: 18, background: COR.ouro, padding: "6px 18px", fontFamily: MONT, fontWeight: 900, fontSize: 46, color: "#06261c", textTransform: "uppercase"}}>{it.leg}</div>
          </div>
        );
      })}
      <div style={{position: "absolute", right: 28, bottom: 20, fontFamily: MONT, fontWeight: 600, fontSize: 19, color: "white", opacity: 0.7, textShadow: "0 1px 4px #000"}}>{cred}</div>
    </AbsoluteFill>
  );
};

/** Janela que abre de lado (sem cobrir o centro): borda dourada, abre como cortina a partir da lateral, legenda e crédito embaixo. */
export const Janela: React.FC<{at: number; ate?: number; img?: string; v?: string; vde?: number; leg: string; cred: string; lado?: "d" | "e"; y?: number; Wc?: number}> = ({at, ate = 9999, img, v, vde = 0, leg, cred, lado = "d", y = 170, Wc = 720}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (fr < f(at) || fr >= f(ate)) return null;
  const Hc = Math.round(Wc * 9 / 16);
  const cx = lado === "d" ? 1920 - Wc - 70 : 70;
  const sp = spring({frame: fr - f(at), fps, config: {damping: 18, stiffness: 120}});
  const out = interpolate(fr, [f(ate) - 8, f(ate)], [1, 0], clamp);
  const k = interpolate(fr - f(at), [0, 30 * 6], [1.0, 1.08], clamp);
  return (
    <div style={{position: "absolute", inset: 0, opacity: out}}>
      <div style={{position: "absolute", left: cx, top: y, width: Wc, height: Hc, borderRadius: 14, overflow: "hidden", border: `5px solid ${COR.ouro}`,
        boxShadow: "0 24px 70px rgba(0,0,0,.6)", background: "#000", transformOrigin: lado === "d" ? "right center" : "left center",
        transform: `translateX(${(1 - sp) * (lado === "d" ? 120 : -120)}px) scaleX(${0.05 + 0.95 * sp})`}}>
        {img && <Img src={staticFile(img)} style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${k})`}} />}
        {v && <Sequence from={f(at)} layout="none"><OffthreadVideo src={staticFile(v)} startFrom={Math.round(vde * fps)} muted style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${k})`}} /></Sequence>}
      </div>
      <div style={{position: "absolute", left: cx, top: y + Hc + 12, width: Wc, opacity: interpolate(sp, [0.6, 1], [0, 1], clamp), textAlign: lado === "d" ? "right" : "left"}}>
        <div style={{display: "inline-block", background: "rgba(5,32,23,.88)", padding: "8px 18px", borderRadius: 10, fontFamily: MONT, fontWeight: 900, fontSize: 34, color: "white"}}>{leg}</div>
        <div style={{fontFamily: MONT, fontWeight: 600, fontSize: 17, color: "white", opacity: 0.75, marginTop: 6, textShadow: "0 1px 4px #000"}}>{cred}</div>
      </div>
    </div>
  );
};
