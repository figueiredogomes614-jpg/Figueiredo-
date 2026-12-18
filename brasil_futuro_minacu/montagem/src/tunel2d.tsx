/* Diagramas 2D do túnel (infográfico próprio). */
import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from "remotion";
import {MONT, f} from "./lib";
import {COR, Fundo} from "./geo";

const cl = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ap = (fr: number, at: number, d = 0.5) => interpolate(fr, [f(at), f(at + d)], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
const txt = (size: number, cor = "white", peso = 900): React.CSSProperties => ({fontFamily: MONT, fontWeight: peso, fontSize: size, color: cor, letterSpacing: 1, textTransform: "uppercase"});

/* ---------- corte transversal do túnel: 3 faixas por sentido + galeria central ---------- */
export const CorteTunel: React.FC<{faixasAt: number; vltAt: number; galeriaAt: number}> = ({faixasAt, vltAt, galeriaAt}) => {
  const fr = useCurrentFrame();
  const X = 180, Y = 300, Wd = 1560, Hd = 520, par = 46;
  const furo = (x0: number, w: number) => <rect x={x0} y={Y + par} width={w} height={Hd - 2 * par} rx={10} fill="#1d2b3a" />;
  const bw = (Wd - 4 * par - 200) / 2;
  const xL = X + par, xR = X + Wd - par - bw, xG = X + par + bw + par;
  const faixa = (x0: number, k: number, vlt: boolean) => {
    const a = ap(fr, faixasAt + k * 0.15);
    const v = vlt ? ap(fr, vltAt) : 0;
    const lw = bw / 3;
    return (
      <g key={x0 + "_" + k} opacity={a}>
        <rect x={x0 + k * lw + 6} y={Y + Hd - par - 70} width={lw - 12} height={40} rx={6} fill={v > 0 ? `rgba(242,163,58,${0.35 + 0.65 * v})` : "#3b4a5a"} />
        {k < 2 && <line x1={x0 + (k + 1) * lw} y1={Y + Hd - par - 70} x2={x0 + (k + 1) * lw} y2={Y + Hd - par - 30} stroke="white" strokeWidth={4} strokeDasharray="10 8" />}
        {/* carro */}
        <rect x={x0 + k * lw + lw / 2 - 55} y={Y + Hd - par - 150} width={110} height={60} rx={14} fill={vlt && v > 0.5 ? COR.ouro : "#7FB3FF"} />
        <rect x={x0 + k * lw + lw / 2 - 38} y={Y + Hd - par - 178} width={76} height={34} rx={10} fill={vlt && v > 0.5 ? COR.ouro : "#7FB3FF"} opacity={0.85} />
      </g>
    );
  };
  const g = ap(fr, galeriaAt);
  return (
    <Fundo>
      <svg width={1920} height={1080} style={{position: "absolute"}}>
        <rect x={X} y={Y} width={Wd} height={Hd} rx={18} fill="#a9aeb3" stroke="#d7dade" strokeWidth={4} opacity={ap(fr, faixasAt - 0.6)} />
        {furo(xL, bw)}{furo(xR, bw)}
        <rect x={xG} y={Y + par} width={200} height={Hd - 2 * par} rx={10} fill={g > 0 ? `rgba(61,214,140,${0.25 + 0.5 * g})` : "#1d2b3a"} />
        {[0, 1, 2].map((k) => faixa(xL, k, false))}
        {[0, 1, 2].map((k) => faixa(xR, k, k === 0))}
        {/* pessoa e bicicleta na galeria */}
        <g opacity={g} transform={`translate(${xG + 100}, ${Y + Hd - par - 40})`}>
          <circle cx={-40} cy={-150} r={16} fill="white" />
          <rect x={-50} y={-130} width={20} height={70} rx={8} fill="white" />
          <circle cx={30} cy={-30} r={24} fill="none" stroke="white" strokeWidth={7} />
          <circle cx={75} cy={-30} r={24} fill="none" stroke="white" strokeWidth={7} transform="translate(-20,0)" />
          <line x1={30} y1={-30} x2={50} y2={-75} stroke="white" strokeWidth={7} />
        </g>
      </svg>
      <div style={{position: "absolute", left: xL, width: bw, top: 210, textAlign: "center", ...txt(40), opacity: ap(fr, faixasAt)}}>3 faixas ←</div>
      <div style={{position: "absolute", left: xR, width: bw, top: 210, textAlign: "center", ...txt(40), opacity: ap(fr, faixasAt + 0.4)}}>3 faixas →</div>
      <div style={{position: "absolute", left: xR - 10, top: 870, ...txt(36, COR.ouro), opacity: ap(fr, vltAt)}}>↑ faixa preparada para VLT</div>
      <div style={{position: "absolute", left: xG - 80, width: 360, top: 150, textAlign: "center", ...txt(36, COR.ok), opacity: g}}>galeria: pedestres e ciclistas</div>
      <div style={{position: "absolute", right: 40, bottom: 24, fontFamily: MONT, fontWeight: 600, fontSize: 20, color: "white", opacity: 0.55}}>Ilustração simplificada, fora de escala</div>
    </Fundo>
  );
};

/* ---------- empuxo: caixa oca na água, PESO para baixo × EMPUXO para cima ---------- */
export const Empuxo: React.FC<{pesoAt: number; volumeAt: number; empuxoAt: number}> = ({pesoAt, volumeAt, empuxoAt}) => {
  const fr = useCurrentFrame();
  const nivel = 560;
  const e = ap(fr, empuxoAt, 0.8);
  const y = interpolate(fr, [f(empuxoAt), f(empuxoAt + 1.4)], [0, -40], {...cl, easing: Easing.inOut(Easing.cubic)}) + Math.sin(fr / 18) * 4 * e;
  const vol = ap(fr, volumeAt);
  const seta = (x: number, y0: number, len: number, cor: string, up: boolean, a: number) => (
    <g opacity={a}>
      <line x1={x} y1={y0} x2={x} y2={y0 + (up ? -len : len) * a} stroke={cor} strokeWidth={22} />
      <polygon points={up ? `${x - 40},${y0 - len * a + 10} ${x + 40},${y0 - len * a + 10} ${x},${y0 - len * a - 50}` : `${x - 40},${y0 + len * a - 10} ${x + 40},${y0 + len * a - 10} ${x},${y0 + len * a + 50}`} fill={cor} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: "linear-gradient(#9cc6ea 0%, #cfe4f5 50%)"}}>
      <svg width={1920} height={1080} style={{position: "absolute"}}>
        <rect x={0} y={nivel} width={1920} height={520} fill="#2a7bb0" />
        <g transform={`translate(0, ${y})`}>
          {/* caixa oca: paredes de concreto + ar dentro */}
          <rect x={560} y={440} width={800} height={240} rx={10} fill="#b9bcbf" />
          <rect x={600} y={480} width={720} height={160} rx={6} fill="#eaf4ff" />
          <text x={960} y={575} textAnchor="middle" style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, fill: "#5b7ea0", letterSpacing: 6}}>AR</text>
          {/* volume deslocado */}
          <rect x={560} y={nivel} width={800} height={680 - nivel + 0} fill="none" stroke="#ffd23f" strokeWidth={6} strokeDasharray="18 12" opacity={vol} />
        </g>
        {seta(800, 300, 110, COR.verm, false, ap(fr, pesoAt))}
        {seta(1120, 900, 170 * (0.6 + 0.4 * e), COR.ok, true, e)}
      </svg>
      <div style={{position: "absolute", left: 610, top: 180, ...txt(52, COR.verm), opacity: ap(fr, pesoAt)}}>peso</div>
      <div style={{position: "absolute", left: 1180, top: 880, ...txt(52, COR.ok), opacity: e, textShadow: "0 2px 10px rgba(0,0,0,.6)"}}>empuxo</div>
      <div style={{position: "absolute", left: 1390, top: 600, width: 460, ...txt(32, "#ffd23f"), opacity: vol, textShadow: "0 2px 10px rgba(0,0,0,.6)"}}>água empurrada para o lado</div>
      <div style={{position: "absolute", right: 40, bottom: 24, fontFamily: MONT, fontWeight: 600, fontSize: 20, color: "white", opacity: 0.6}}>Ilustração simplificada</div>
    </AbsoluteFill>
  );
};

/* ---------- comparação de comprimento: bloco × campo de futebol ---------- */
export const Comprimento: React.FC<{campoAt: number; blocoAt: number}> = ({campoAt, blocoAt}) => {
  const fr = useCurrentFrame();
  const esc = 10; // px por metro
  const x0 = (1920 - 145 * esc) / 2;
  const a = ap(fr, campoAt, 0.8), b = ap(fr, blocoAt, 1.0);
  return (
    <Fundo>
      <svg width={1920} height={1080} style={{position: "absolute"}}>
        <g opacity={a}>
          <rect x={x0} y={250} width={105 * esc} height={340} fill="#2e8b47" stroke="white" strokeWidth={5} />
          <line x1={x0 + 52.5 * esc} y1={250} x2={x0 + 52.5 * esc} y2={590} stroke="white" strokeWidth={4} />
          <circle cx={x0 + 52.5 * esc} cy={420} r={70} fill="none" stroke="white" strokeWidth={4} />
          <rect x={x0} y={340} width={16.5 * esc} height={160} fill="none" stroke="white" strokeWidth={4} />
          <rect x={x0 + 88.5 * esc} y={340} width={16.5 * esc} height={160} fill="none" stroke="white" strokeWidth={4} />
        </g>
        <rect x={x0} y={680} width={145 * esc * b} height={150} rx={6} fill="#b9bcbf" stroke="#e07a1f" strokeWidth={6} />
      </svg>
      <div style={{position: "absolute", left: x0, top: 180, ...txt(44), opacity: a}}>campo de futebol · ~105 m</div>
      <div style={{position: "absolute", left: x0, top: 850, ...txt(54, COR.ouro), opacity: b}}>1 bloco do túnel · ~145 m</div>
    </Fundo>
  );
};

/* ---------- profundidade: ~20 m de água sobre o túnel ≈ prédio de 7 andares ---------- */
export const Profundidade: React.FC<{at: number; predioAt: number}> = ({at, predioAt}) => {
  const fr = useCurrentFrame();
  const a = ap(fr, at, 0.8), p = ap(fr, predioAt, 1.0);
  const sup = 200, topo = 200 + 20 * 30; // 30 px por metro
  return (
    <AbsoluteFill style={{background: "#9cc6ea"}}>
      <svg width={1920} height={1080} style={{position: "absolute"}}>
        <rect x={0} y={sup} width={1920} height={880} fill="#1e6a99" />
        <rect x={0} y={topo + 315} width={1920} height={300} fill="#6b5a3e" />
        <rect x={0} y={topo - 10} width={1920} height={330} fill="#8a7a5c" opacity={0.6} />
        <rect x={380} y={topo} width={1160} height={315} rx={8} fill="#b9bcbf" />
        {/* régua */}
        <g opacity={a}>
          <line x1={250} y1={sup} x2={250} y2={topo} stroke="white" strokeWidth={6} />
          <line x1={225} y1={sup} x2={275} y2={sup} stroke="white" strokeWidth={6} />
          <line x1={225} y1={topo} x2={275} y2={topo} stroke="white" strokeWidth={6} />
        </g>
        {/* prédio de 7 andares dentro da água */}
        <g opacity={p}>
          {Array.from({length: 7}, (_, k) => (
            <g key={k}>
              <rect x={1250} y={topo - (k + 1) * 85.7 * p} width={200} height={82} fill="rgba(255,255,255,.18)" stroke="white" strokeWidth={3} />
              <rect x={1275} y={topo - (k + 1) * 85.7 * p + 22} width={50} height={36} fill="rgba(255,255,255,.35)" />
              <rect x={1375} y={topo - (k + 1) * 85.7 * p + 22} width={50} height={36} fill="rgba(255,255,255,.35)" />
            </g>
          ))}
        </g>
      </svg>
      <div style={{position: "absolute", left: 300, top: (sup + topo) / 2 - 40, ...txt(80, COR.ouro), opacity: a, textShadow: "0 4px 18px rgba(0,0,0,.6)"}}>~20 m</div>
      <div style={{position: "absolute", left: 300, top: (sup + topo) / 2 + 50, ...txt(32), opacity: a}}>de água sobre o túnel</div>
      <div style={{position: "absolute", left: 1480, top: topo - 640, width: 380, ...txt(36), opacity: p, textShadow: "0 2px 10px rgba(0,0,0,.6)"}}>≈ prédio de 7 andares</div>
      <div style={{position: "absolute", left: 760, top: topo + 130, ...txt(40, "#2b3a48"), opacity: a}}>túnel enterrado na vala</div>
      <div style={{position: "absolute", right: 40, bottom: 24, fontFamily: MONT, fontWeight: 600, fontSize: 20, color: "white", opacity: 0.6}}>Ilustração simplificada, valores aproximados</div>
    </AbsoluteFill>
  );
};

/* ---------- ponte × navio: a ponte é um teto para o porto ---------- */
export const PonteTeto: React.FC<{at: number; navio1At: number; navio2At: number}> = ({at, navio1At, navio2At}) => {
  const fr = useCurrentFrame();
  const a = ap(fr, at, 0.8);
  const n1 = interpolate(fr, [f(navio1At), f(navio1At + 4)], [-700, 2300], cl);
  const n2 = interpolate(fr, [f(navio2At), f(navio2At + 2.2)], [-700, 560], {...cl, easing: Easing.out(Easing.cubic)});
  const bate = fr > f(navio2At + 2.2);
  const agua = 760;
  const navio = (x: number, h: number, cor: string) => (
    <g transform={`translate(${x},0)`}>
      <polygon points={`0,${agua - 60} 520,${agua - 60} 480,${agua + 30} 30,${agua + 30}`} fill={cor} />
      <rect x={380} y={agua - 60 - h} width={90} height={h} fill="#ecf0f1" />
      {Array.from({length: 6}, (_, k) => <rect key={k} x={40 + k * 55} y={agua - 60 - (h - 60) * 0.75} width={48} height={(h - 60) * 0.75} fill={["#c0392b", "#2980b9", "#27ae60", "#f39c12", "#8e44ad", "#16a085"][k]} />)}
    </g>
  );
  return (
    <AbsoluteFill style={{background: "linear-gradient(#7fb6e6, #d6e9f8)"}}>
      <svg width={1920} height={1080} style={{position: "absolute"}}>
        {navio(n1, 260, "#1f2a36")}
        {navio(n2, 470, "#7a2a14")}
        <rect x={0} y={agua} width={1920} height={320} fill="#2a7bb0" />
        <g opacity={a}>
          <rect x={0} y={340} width={1920} height={40} fill="#5d6d7e" />
          <rect x={60} y={380} width={50} height={400} fill="#5d6d7e" />
          <rect x={1810} y={380} width={50} height={400} fill="#5d6d7e" />
        </g>
        {bate && <text x={1080} y={300} textAnchor="middle" style={{fontFamily: MONT, fontWeight: 900, fontSize: 120, fill: COR.verm}}>✕</text>}
      </svg>
      <div style={{position: "absolute", left: 140, top: 270, ...txt(40), opacity: a, textShadow: "0 2px 10px rgba(0,0,0,.5)"}}>altura máxima</div>
      <div style={{position: "absolute", right: 40, bottom: 24, fontFamily: MONT, fontWeight: 600, fontSize: 20, color: "white", opacity: 0.6}}>Ilustração simplificada</div>
    </AbsoluteFill>
  );
};

/* ---------- botão de curtir animado ---------- */
export const Curtir: React.FC<{at: number}> = ({at}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sp = spring({frame: fr - f(at), fps, config: {damping: 11}});
  const clique = spring({frame: fr - f(at + 1.0), fps, config: {damping: 8}});
  if (fr < f(at)) return null;
  const ativo = fr > f(at + 1.0);
  return (
    <div style={{position: "absolute", left: "50%", bottom: 140, transform: `translateX(-50%) scale(${sp * (1 + 0.15 * Math.sin(clique * Math.PI))})`,
      display: "flex", alignItems: "center", gap: 26, background: ativo ? "#ffffff" : "rgba(10,18,28,.92)", borderRadius: 80, padding: "24px 56px", boxShadow: "0 18px 50px rgba(0,0,0,.6)"}}>
      <svg width={86} height={86} viewBox="0 0 24 24"><path d="M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13.17 1 6.59 7.59C6.22 7.95 6 8.45 6 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" fill={ativo ? "#E5484D" : "white"} /></svg>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, color: ativo ? "#0b0b0b" : "white", letterSpacing: 2}}>{ativo ? "CURTIDO!" : "CURTIR"}</div>
    </div>
  );
};

/* ---------- caixa de comentário (chamada para comentar) ---------- */
export const Comentario: React.FC<{at: number; t: string; sub?: string}> = ({at, t, sub}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sp = spring({frame: fr - f(at), fps, config: {damping: 13}});
  if (fr < f(at)) return null;
  const n = Math.min(t.length, Math.floor((fr - f(at + 0.3)) / 2));
  return (
    <div style={{position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * sp})`, opacity: sp, width: 1300,
      background: "rgba(5,32,23,.95)", borderRadius: 28, padding: "40px 54px", boxShadow: "0 30px 90px rgba(0,0,0,.7)", borderLeft: `14px solid ${COR.ouro}`}}>
      <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 32, color: COR.ouro, letterSpacing: 6, textTransform: "uppercase"}}>💬 Comente</div>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, color: "white", marginTop: 16, minHeight: 80}}>{t.slice(0, Math.max(0, n))}<span style={{opacity: fr % 30 < 15 ? 1 : 0}}>|</span></div>
      {sub && <div style={{fontFamily: MONT, fontWeight: 600, fontSize: 34, color: "rgba(255,255,255,.75)", marginTop: 14}}>{sub}</div>}
    </div>
  );
};

/* ---------- placar de opinião: dois lados ---------- */
export const DoisLados: React.FC<{at: number; a: string; b: string; bAt: number}> = ({at, a, b, bAt}) => {
  const fr = useCurrentFrame();
  const va = ap(fr, at), vb = ap(fr, bAt);
  const caixa = (t: string, v: number, cor: string, x: number) => (
    <div style={{position: "absolute", left: x, top: 330, width: 760, height: 420, borderRadius: 24, background: "rgba(10,18,28,.9)", border: `6px solid ${cor}`,
      opacity: v, transform: `translateY(${(1 - v) * 40}px)`, display: "flex", alignItems: "center", justifyContent: "center", padding: 40, textAlign: "center", ...txt(54)}}>{t}</div>
  );
  return (
    <Fundo>
      {caixa(a, va, COR.verm, 140)}
      {caixa(b, vb, COR.ok, 1020)}
      <div style={{position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", ...txt(70, COR.ouro), opacity: vb}}>ou</div>
    </Fundo>
  );
};
