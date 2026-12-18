/* Componentes deste vídeo: terras raras em Minaçu (Brasil do Futuro). Verde-esmeralda escuro + dourado + branco. */
import React, {useContext} from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing, random} from "remotion";
import {MONT, f} from "./lib";
import {COR, Ctx, Geo, MAPAS} from "./geo";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const OURO = COR.ouro, OURO2 = "#d59a22", VERDE = "#0b3d2e", VERDE2 = "#06261c", VERM = "#E5484D";
const prog = (fr: number, at: number, d: number, e = Easing.out(Easing.cubic)) => interpolate(fr, [f(at), f(at + d)], [0, 1], {...clamp, easing: e});

/** Fundo verde-esmeralda do canal */
export const FundoV: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 35%, #12573f 0%, ${VERDE} 45%, ${VERDE2} 100%)`, overflow: "hidden"}}>
      <AbsoluteFill style={{backgroundImage: "linear-gradient(rgba(246,200,71,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(246,200,71,.05) 1px, transparent 1px)",
        backgroundSize: "90px 90px", transform: `translateY(${(fr * 0.35) % 90}px)`}} />
      {children}
    </AbsoluteFill>
  );
};

/** Chicote dourado: só nas trocas de capítulo (duração 0,8 s) */
export const Chicote: React.FC = () => {
  const fr = useCurrentFrame();
  const p = interpolate(fr, [0, 14], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const x = -900 + p * 3700;
  const fl = interpolate(fr, [6, 9, 22], [0, 0.55, 0], clamp);
  return (
    <AbsoluteFill style={{pointerEvents: "none", overflow: "hidden"}}>
      <div style={{position: "absolute", left: x, top: -300, width: 520, height: 1700, transform: "rotate(18deg)",
        background: `linear-gradient(90deg, transparent, ${OURO2}aa 30%, #fff3c4 50%, ${OURO}cc 70%, transparent)`, filter: "blur(6px)"}} />
      <div style={{position: "absolute", left: x - 260, top: -300, width: 180, height: 1700, transform: "rotate(18deg)",
        background: `linear-gradient(90deg, transparent, ${OURO}55, transparent)`, filter: "blur(10px)"}} />
      <AbsoluteFill style={{background: "#fff6d8", opacity: fl, mixBlendMode: "screen"}} />
    </AbsoluteFill>
  );
};

/** Título de capítulo (fica sozinho na tela, sem outro texto) */
export const CapTitulo: React.FC<{n: number; t: string; dur?: number}> = ({n, t, dur = 3.2}) => {
  const fr = useCurrentFrame();
  const g = interpolate(fr, [4, 16], [0, 1], clamp) * interpolate(fr, [f(dur) - 10, f(dur)], [1, 0], clamp);
  const lw = interpolate(fr, [8, 26], [0, 620], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center"}}>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at center, rgba(6,38,28,.82) 0%, rgba(6,38,28,.45) 60%, rgba(6,38,28,.2) 100%)", opacity: g}} />
      <div style={{textAlign: "center", opacity: g, transform: `translateY(${(1 - g) * 20}px)`}}>
        <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 38, letterSpacing: 14, color: OURO}}>CAPÍTULO {n}</div>
        <div style={{height: 5, width: lw, background: OURO, margin: "26px auto"}} />
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 96, color: "white", textTransform: "uppercase", lineHeight: 1.04, maxWidth: 1600, textShadow: "0 8px 40px rgba(0,0,0,.6)"}}>{t}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- tabela periódica ---------------- */
const SIMB = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
const pos = (z: number): [number, number] => { // [linha, coluna] 1-based; lantanídeos/actinídeos em linhas 9 e 10
  if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
  if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8];
  if (z <= 18) return [3, z <= 12 ? z - 10 : z];
  if (z <= 36) return [4, z - 18];
  if (z <= 54) return [5, z - 36];
  if (z <= 56) return [6, z - 54];
  if (z <= 71) return [9, z - 54];
  if (z <= 86) return [6, z - 68];
  if (z <= 88) return [7, z - 86];
  if (z <= 103) return [10, z - 86];
  return [7, z - 100];
};
const RARAS = new Set(["Sc", "Y", "La", "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu"]);
const NOMES: Record<string, string> = {Nd: "Neodímio", Pr: "Praseodímio", Dy: "Disprósio", Tb: "Térbio"};
/** Tabela periódica: as 17 terras raras acendem em 'rarasAt'; os 4 do ímã ficam dourados no nome; 'pesadasAt' destaca Dy e Tb */
export const Tabela: React.FC<{rarasAt: number; ouro?: {s: string; at: number}[]; pesadasAt?: number; apagaOutras?: number}> = ({rarasAt, ouro = [], pesadasAt, apagaOutras}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cw = 88, ch = 66, gap = 6, x0 = (1920 - (18 * cw + 17 * gap)) / 2, y0 = 205;
  const tabG = prog(fr, 0, 0.6);
  const zoom = 1 + 0.05 * (fr / (fps * 20));
  return (
    <FundoV>
      <div style={{position: "absolute", inset: 0, transform: `scale(${zoom})`}}>
        {SIMB.map((s, i) => {
          const z = i + 1;
          const [l, c] = pos(z);
          const y = y0 + (l - 1) * (ch + gap) + (l >= 9 ? 26 : 0);
          const x = x0 + (c - 1) * (cw + gap);
          const rara = RARAS.has(s);
          const ro = rara ? prog(fr, rarasAt + (rara ? (z % 17) * 0.04 : 0), 0.35) : 0;
          const o = ouro.find((q) => q.s === s);
          const go = o ? spring({frame: fr - f(o.at), fps, config: {damping: 11}}) : 0;
          const pes = pesadasAt !== undefined && (s === "Dy" || s === "Tb") ? spring({frame: fr - f(pesadasAt), fps, config: {damping: 12}}) : 0;
          const dim = apagaOutras !== undefined && !o ? prog(fr, apagaOutras, 0.5) : 0;
          const bg = go > 0.5 || pes > 0.5 ? OURO : rara && ro > 0.5 ? "#1f8a62" : "rgba(255,255,255,.07)";
          const sc = 1 + 0.35 * Math.max(go, pes) * (1 - Math.min(1, (fr - f(o?.at ?? pesadasAt ?? 0)) / 40));
          return (
            <div key={z} style={{position: "absolute", left: x, top: y, width: cw, height: ch, borderRadius: 8, background: bg, opacity: tabG * (1 - dim * (rara ? 0.55 : 0.85)),
              border: rara && ro > 0.5 ? `2px solid ${go > 0.5 || pes > 0.5 ? "#fff" : "#3fd69c"}` : "1px solid rgba(255,255,255,.12)",
              display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${sc})`, zIndex: go > 0 || pes > 0 ? 2 : 1,
              boxShadow: go > 0.5 || pes > 0.5 ? `0 0 30px ${OURO}` : "none"}}>
              <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 32, color: go > 0.5 || pes > 0.5 ? VERDE2 : rara && ro > 0.5 ? "white" : "rgba(255,255,255,.35)"}}>{s}</div>
            </div>
          );
        })}
        {/* chave ligando Sc/Y à linha dos lantanídeos */}
        <svg width={1920} height={1080} style={{position: "absolute", left: 0, top: 0, opacity: prog(fr, rarasAt, 0.5)}}>
          <line x1={x0 + 2 * (cw + gap) + cw / 2} y1={y0 + 5 * (ch + gap)} x2={x0 + 2 * (cw + gap) + cw / 2} y2={y0 + 8 * (ch + gap) + 20} stroke="#3fd69c" strokeWidth={3} strokeDasharray="8 8" />
        </svg>
      </div>
      {/* nomes dos 4 do ímã */}
      <div style={{position: "absolute", left: 0, right: 0, top: 975, display: "flex", justifyContent: "center", gap: 30}}>
        {ouro.map((o, k) => {
          const sp = spring({frame: fr - f(o.at), fps, config: {damping: 14}});
          if (fr < f(o.at)) return null;
          return <div key={k} style={{opacity: sp, transform: `translateY(${(1 - sp) * 30}px)`, background: OURO, color: VERDE2, fontFamily: MONT, fontWeight: 900, fontSize: 40,
            padding: "10px 26px", borderRadius: 12, textTransform: "uppercase"}}>{NOMES[o.s]}</div>;
        })}
      </div>
    </FundoV>
  );
};

/* ---------------- argila iônica (MARCA 4) ---------------- */
/** Grão de argila com íons grudados → (✕ rocha dura) → lavagem com solução de sal solta os íons */
export const Argila: React.FC<{grudaAt: number; rochaAt: number; lavaAt: number}> = ({grudaAt, rochaAt, lavaAt}) => {
  const fr = useCurrentFrame();
  const t = fr / 30;
  const cx = 760, cy = 520, R = 250;
  const zg = prog(fr, 0, 1.2);
  const ions = Array.from({length: 26}, (_, i) => {
    const a = (i / 26) * Math.PI * 2 + random(`a${i}`) * 0.2;
    return {a, d: random(`d${i}`)};
  });
  const lava = prog(fr, lavaAt, 3.5, Easing.inOut(Easing.cubic));
  const rocha = fr >= f(rochaAt) && fr < f(lavaAt) ? prog(fr, rochaAt, 0.4) : 0;
  return (
    <FundoV>
      {/* camadas do solo ao fundo (corte) */}
      <svg width={1920} height={1080} style={{position: "absolute", opacity: 0.9}}>
        <defs>
          <radialGradient id="grao" cx="40%" cy="35%"><stop offset="0%" stopColor="#e07a4a" /><stop offset="70%" stopColor="#a8452a" /><stop offset="100%" stopColor="#7a2e1c" /></radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={R * (0.6 + 0.4 * zg)} fill="url(#grao)" stroke="#f3b38c" strokeWidth={4} />
        {Array.from({length: 40}, (_, i) => (
          <circle key={i} cx={cx + (random(`gx${i}`) - 0.5) * R * 1.4} cy={cy + (random(`gy${i}`) - 0.5) * R * 1.4} r={4 + random(`gr${i}`) * 6} fill="#8d3a22" opacity={0.45 * zg} />
        ))}
        {ions.map((io, i) => {
          const solto = lava * (0.6 + io.d * 0.8);
          const queda = Math.max(0, solto - 0.2) * 520;
          const r0 = R * (0.6 + 0.4 * zg) + 16;
          const x = cx + Math.cos(io.a) * (r0 + solto * 120) + Math.sin(t * 2 + i) * 6 * Math.min(1, solto * 3);
          const y = cy + Math.sin(io.a) * (r0 + solto * 60) + queda;
          const ap = prog(fr, grudaAt + i * 0.03, 0.3);
          return <g key={i} opacity={ap * (y > 1000 ? 0 : 1)}>
            <circle cx={x} cy={y} r={15} fill={OURO} stroke="white" strokeWidth={3} />
            <text x={x} y={y + 6} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={15} fill={VERDE2}>+</text>
          </g>;
        })}
        {/* gotas da solução de sal */}
        {lava > 0 && Array.from({length: 30}, (_, i) => {
          const per = 1.1, ph = ((t - lavaAt) / per + random(`p${i}`)) % 1;
          const x = cx - 360 + random(`x${i}`) * 720, y = -40 + ph * 1150;
          return <path key={"g" + i} d={`M ${x} ${y} q 9 16 0 22 q -9 -6 0 -22 z`} fill="#7fd3ff" opacity={0.75 * Math.min(1, lava * 4)} />;
        })}
      </svg>
      {/* legendas (uma por vez, lado direito) */}
      <div style={{position: "absolute", left: 1150, top: 330, width: 700}}>
        {fr >= f(grudaAt) && fr < f(rochaAt) && <Leg t="Terras raras grudadas no grão de argila" sub="íons presos na superfície" at={grudaAt} />}
        {rocha > 0 && <Leg t="Sem explodir rocha dura" sub="sem moer pedra" at={rochaAt} x />}
        {fr >= f(lavaAt) && <Leg t="Lavagem com solução de sal" sub="os elementos se soltam" at={lavaAt} />}
      </div>
    </FundoV>
  );
};
const Leg: React.FC<{t: string; sub?: string; at: number; x?: boolean}> = ({t, sub, at, x}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sp = spring({frame: fr - f(at), fps, config: {damping: 15}});
  return (
    <div style={{opacity: sp, transform: `translateX(${(1 - sp) * 60}px)`, borderLeft: `10px solid ${x ? VERM : OURO}`, background: "rgba(5,32,23,.9)", padding: "22px 30px"}}>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 52, color: "white", textTransform: "uppercase", lineHeight: 1.08}}>{x ? "✕ " : ""}{t}</div>
      {sub && <div style={{fontFamily: MONT, fontWeight: 700, fontSize: 30, color: OURO, marginTop: 10}}>{sub}</div>}
    </div>
  );
};

/* ---------------- separação: irmãos gêmeos ---------------- */
export const Gemeos: React.FC<{chinaAt: number; precoAt: number}> = ({chinaAt, precoAt}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = fr / 30;
  const g = spring({frame: fr, fps, config: {damping: 14}});
  const tenta = Math.sin(t * 3) * 14;
  const ch = spring({frame: fr - f(chinaAt), fps, config: {damping: 13}});
  const pr = prog(fr, precoAt, 1.2);
  const Bola = ({x, s}: {x: number; s: string}) => (
    <div style={{position: "absolute", left: x - 150, top: 330, width: 300, height: 300, borderRadius: 150, transform: `scale(${g})`,
      background: `radial-gradient(circle at 35% 30%, #fff3c4, ${OURO} 45%, ${OURO2} 100%)`, boxShadow: `0 0 60px ${OURO}88`, display: "flex", alignItems: "center", justifyContent: "center"}}>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 110, color: VERDE2}}>{s}</div>
    </div>
  );
  return (
    <FundoV>
      <div style={{position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: MONT, fontWeight: 900, fontSize: 64, color: "white", opacity: g}}>
        QUASE IGUAIS, <span style={{color: OURO}}>FEITO IRMÃOS GÊMEOS</span>
      </div>
      <Bola x={760 - tenta} s="Nd" />
      <Bola x={1160 + tenta} s="Pr" />
      <div style={{position: "absolute", left: 930, top: 430, fontFamily: MONT, fontWeight: 900, fontSize: 90, color: "white", opacity: g}}>≈</div>
      {fr >= f(chinaAt) && <div style={{position: "absolute", left: 0, right: 0, top: 720, display: "flex", justifyContent: "center", opacity: ch, transform: `scale(${0.8 + 0.2 * ch})`}}>
        <div style={{background: "rgba(5,32,23,.92)", borderLeft: `10px solid ${VERM}`, padding: "18px 36px", fontFamily: MONT, fontWeight: 900, fontSize: 52, color: "white"}}>🇨🇳 SEPARAR É ONDE A CHINA MANDA</div>
      </div>}
      {pr > 0 && <div style={{position: "absolute", right: 120, top: 360 - pr * 160, opacity: Math.min(1, pr * 3), textAlign: "center"}}>
        <svg width={120} height={260} viewBox="0 0 120 260"><path d="M60 0 L120 70 L80 70 L80 260 L40 260 L40 70 L0 70 Z" fill="#3DD68C" /></svg>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: "#3DD68C"}}>PREÇO</div>
      </div>}
    </FundoV>
  );
};

/** Duas roscas lado a lado (percentuais) */
export const DuasRoscas: React.FC<{a: {pct: number; at: number; rot: string; sub: string}; b: {pct: number; at: number; rot: string; sub: string}}> = ({a, b}) => {
  const fr = useCurrentFrame();
  const x0 = 260, L = 1150;
  const um = (d: typeof a, y: number, cor: string) => {
    const p = interpolate(fr, [f(d.at), f(d.at) + 35], [0, d.pct], {...clamp, easing: Easing.out(Easing.cubic)});
    const o = prog(fr, d.at - 0.2, 0.4);
    return (
      <div style={{position: "absolute", left: x0, top: y, opacity: o}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 46, color: "white", letterSpacing: 3}}>{d.rot}</div>
        <div style={{display: "flex", alignItems: "center", marginTop: 14}}>
          <div style={{width: L, height: 70, background: "rgba(255,255,255,.08)", borderRadius: 8, position: "relative", overflow: "hidden"}}>
            <div style={{position: "absolute", left: 0, top: 0, bottom: 0, width: (L * p) / 100, background: `linear-gradient(90deg, ${cor}aa, ${cor})`, borderRadius: 8}} />
          </div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 88, color: OURO, marginLeft: 36}}>≈ {Math.round(p)}%</div>
        </div>
        <div style={{fontFamily: MONT, fontWeight: 700, fontSize: 28, color: "white", opacity: 0.75, marginTop: 10}}>{d.sub}</div>
      </div>
    );
  };
  return (
    <FundoV>
      <div style={{position: "absolute", top: 110, left: 0, right: 0, textAlign: "center", opacity: prog(fr, 0, 0.5)}}>
        <span style={{fontFamily: MONT, fontWeight: 900, fontSize: 56, color: "white", background: "rgba(5,32,23,.85)", border: `3px solid ${OURO}`, borderRadius: 12, padding: "10px 30px"}}>🇨🇳 FATIA DA CHINA</span>
      </div>
      {um(a, 380, "#7fc8a9")}
      {um(b, 700, OURO)}
    </FundoV>
  );
};

/** 1 bloco (Brasil) × 135 blocos (China) */

/** Estrela de 5 pontas (SVG path) */
const estrela = (cx: number, cy: number, R: number, rot = 0) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? R * 0.38 : R, a = -Math.PI / 2 + rot + (i * Math.PI) / 5;
    pts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
  }
  return pts.join(" ");
};
const BandeiraCN: React.FC<{w: number; h: number}> = ({w, h}) => (
  <g>
    <rect width={w} height={h} fill="#DE2910" />
    <polygon points={estrela(w * 0.17, h * 0.25, h * 0.15)} fill="#FFDE00" />
    {[[0.33, 0.1], [0.4, 0.2], [0.4, 0.35], [0.33, 0.45]].map(([x, y], i) => <polygon key={i} points={estrela(w * x, h * y, h * 0.05, i * 0.4)} fill="#FFDE00" />)}
  </g>
);
const BandeiraBR: React.FC<{w: number; h: number}> = ({w, h}) => (
  <g>
    <rect width={w} height={h} fill="#009C3B" />
    <polygon points={`${w * 0.5},${h * 0.09} ${w * 0.92},${h * 0.5} ${w * 0.5},${h * 0.91} ${w * 0.08},${h * 0.5}`} fill="#FFDF00" />
    <circle cx={w * 0.5} cy={h * 0.5} r={h * 0.25} fill="#002776" />
    <path d={`M ${w * 0.5 - h * 0.25} ${h * 0.47} Q ${w * 0.5} ${h * 0.36} ${w * 0.5 + h * 0.25} ${h * 0.55}`} stroke="white" strokeWidth={h * 0.05} fill="none" />
  </g>
);

/** Vagão de mina com bandeira, entra rolando pelo trilho e enche de minério */
const Vagao: React.FC<{cx: number; entra: number; enche: number; v: number; max: number; pais: "cn" | "br"; rot: string; cor: string}> = ({cx, entra, enche, v, max, pais, rot, cor}) => {
  const fr = useCurrentFrame();
  const BW = 470, BH = 190, TOP = 560, RODA = 40;
  const pe = prog(fr, entra, 1.7, Easing.out(Easing.cubic));
  const dx = (1 - pe) * -1500;
  const giro = (dx / RODA) * (180 / Math.PI);
  const Hm = 220 * (v / max);
  const pf = prog(fr, enche, 1.6, Easing.inOut(Easing.cubic));
  const pedras = Array.from({length: Math.round(150 * Math.sqrt(v / max))}, (_, i) => {
    const u = random(`${pais}u${i}`) * 2 - 1;
    const lim = Hm * Math.pow(Math.max(0, 1 - u * u), 0.75);
    const hy = random(`${pais}y${i}`);
    return {x: u * (BW / 2 - 30), y: -hy * lim, r: 22 + random(`${pais}r${i}`) * 16, ord: hy, c: random(`${pais}c${i}`), k: i};
  }).sort((a, b) => a.ord - b.ord);
  const num = Math.round(v * pf);
  return (
    <div style={{position: "absolute", left: cx - BW / 2 - 40 + dx, top: 0, width: BW + 80, height: 1080}}>
      <svg width={BW + 80} height={1080} style={{position: "absolute", left: 0, top: 0, overflow: "visible"}}>
        <defs>
          <linearGradient id={`aco${pais}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6b7277" /><stop offset="0.5" stopColor="#3d4347" /><stop offset="1" stopColor="#24282b" />
          </linearGradient>
        </defs>
        <g transform={`translate(${BW / 2 + 40}, ${TOP})`}>
          <polygon points={Array.from({length: 41}, (_, j) => {
            const u = j / 20 - 1, lim = Hm * Math.pow(Math.max(0, 1 - u * u), 0.75) * Math.min(1, pf * 1.1);
            return `${u * (BW / 2 - 10)},${-lim + 10}`;
          }).join(" ")} fill="#55595c" stroke="#2a2d2f" strokeWidth={3} />
          {pedras.map((p) => {
            const vis = interpolate(pf, [p.ord * 0.85, p.ord * 0.85 + 0.15], [0, 1], clamp);
            if (vis <= 0) return null;
            const queda = (1 - vis) * -60;
            const tons = ["#8a8f93", "#6d7276", "#a3a7aa", "#5b5f62", "#7c7f80"];
            const fill = p.c > 0.9 ? OURO2 : tons[Math.floor(p.c * 5) % 5];
            const pts = Array.from({length: 6}, (_, j) => {
              const a = (j / 6) * Math.PI * 2 + p.k, rr = p.r * (0.75 + random(`${pais}p${p.k}${j}`) * 0.4);
              return `${p.x + rr * Math.cos(a)},${p.y + queda + rr * Math.sin(a) * 0.8}`;
            }).join(" ");
            return <polygon key={p.k} points={pts} fill={fill} stroke="#2a2d2f" strokeWidth={2} opacity={vis} />;
          })}
          <polygon points={`${-BW / 2},0 ${BW / 2},0 ${BW / 2 - 45},${BH} ${-BW / 2 + 45},${BH}`} fill={`url(#aco${pais})`} stroke="#1a1d1f" strokeWidth={5} />
          <rect x={-BW / 2 - 10} y={-8} width={BW + 20} height={18} rx={6} fill="#555b5f" stroke="#1a1d1f" strokeWidth={4} />
          {[-1, 1].map((sx) => [30, 160].map((yy) => <circle key={`${sx}${yy}`} cx={sx * (BW / 2 - 40 - yy * 0.2)} cy={yy} r={6} fill="#9aa0a4" />))}
          <g transform={`translate(${-110}, ${35})`}>
            <rect x={-6} y={-6} width={232} height={150} rx={6} fill="#1a1d1f" />
            {pais === "cn" ? <BandeiraCN w={220} h={138} /> : <BandeiraBR w={220} h={138} />}
          </g>
          {[-BW / 2 + 95, BW / 2 - 95].map((wx) => (
            <g key={wx} transform={`translate(${wx}, ${BH + 18}) rotate(${giro})`}>
              <circle r={RODA} fill="#2b2f31" stroke="#111" strokeWidth={6} />
              <circle r={RODA * 0.35} fill="#7d8387" />
              {[0, 60, 120].map((a) => <rect key={a} x={-RODA * 0.9} y={-4} width={RODA * 1.8} height={8} fill="#555b5f" transform={`rotate(${a})`} />)}
            </g>
          ))}
        </g>
      </svg>
      <div style={{position: "absolute", left: 0, width: BW + 80, top: TOP - Hm - 140, textAlign: "center", opacity: prog(fr, enche, 0.4)}}>
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, color: cor, textShadow: "0 4px 14px rgba(0,0,0,.6)"}}>{num} milhões de t</div>
        <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 36, color: "white", letterSpacing: 3}}>{rot}</div>
      </div>
    </div>
  );
};

/** Trilho atravessando a tela */
const Trilho: React.FC = () => (
  <svg width={1920} height={1080} style={{position: "absolute", left: 0, top: 0}}>
    {Array.from({length: 26}, (_, i) => <rect key={i} x={i * 76 - 10} y={808} width={44} height={26} rx={3} fill="#3b2a1a" opacity={0.9} />)}
    <rect x={0} y={796} width={1920} height={12} fill="#9aa0a4" />
    <rect x={0} y={806} width={1920} height={5} fill="#4a4f52" />
  </svg>
);

export const Pilha: React.FC<{reservaAt: [number, number]; at: number; vagaoAt?: number}> = ({reservaAt, at, vagaoAt = 0.3}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const barra = (v: number, atb: number, y: number, rot: string, cor: string, txt: string) => {
    const p = prog(fr, atb, 1);
    return (
      <div style={{position: "absolute", left: 150, top: y, opacity: Math.min(1, p * 3)}}>
        <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 40, color: "white", marginBottom: 10}}>{rot}</div>
        <div style={{display: "flex", alignItems: "center", gap: 26}}>
          <div style={{height: 76, width: (1250 * v * p) / 44, background: cor, borderRadius: 10}} />
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 58, color: cor}}>{txt}</div>
        </div>
      </div>
    );
  };
  const fase2 = fr >= f(at);
  const g2 = prog(fr, at, 0.4);
  return (
    <FundoV>
      <div style={{position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: MONT, fontWeight: 900, fontSize: 52, color: OURO, letterSpacing: 4}}>
        {fase2 ? "PRODUÇÃO EM 2025" : "RESERVAS DE TERRAS RARAS"}
      </div>
      {!fase2 && <>
        <Trilho />
        <Vagao cx={640} entra={vagaoAt} enche={reservaAt[0]} v={44} max={44} pais="cn" rot="CHINA" cor={VERM} />
        <Vagao cx={1300} entra={vagaoAt + 0.9} enche={reservaAt[1]} v={21} max={44} pais="br" rot="BRASIL" cor={OURO} />
      </>}
      {fase2 && <div style={{opacity: g2}}>
        <div style={{position: "absolute", left: 200, top: 250, textAlign: "center", width: 300}}>
          <div style={{width: 60, height: 60, margin: "0 auto", background: OURO, borderRadius: 6, boxShadow: `0 0 30px ${OURO}`}} />
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 120, color: OURO, marginTop: 30}}>1</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 44, color: "white"}}>🇧🇷 BRASIL</div>
        </div>
        <div style={{position: "absolute", left: 640, top: 200, width: 1150, display: "flex", flexWrap: "wrap", gap: 8}}>
          {Array.from({length: 135}, (_, i) => {
            const sp = spring({frame: fr - f(at + 0.4) - i * 0.35, fps, config: {damping: 14}});
            return <div key={i} style={{width: 60, height: 52, background: VERM, borderRadius: 5, transform: `scale(${sp})`, opacity: sp}} />;
          })}
        </div>
        <div style={{position: "absolute", left: 640, top: 900, width: 1150, textAlign: "center", fontFamily: MONT, fontWeight: 900, fontSize: 54, color: "white", opacity: prog(fr, at + 2, 0.5)}}>
          <span style={{color: VERM}}>135</span> 🇨🇳 CHINA
        </div>
      </div>}
    </FundoV>
  );
};

/** Marca no mapa: X vermelho (fecha) */
export const Xis: React.FC<{p: [number, number]; at: number; t?: string}> = ({p, at, t}) => {
  const {proj, fr} = useContext(Ctx);
  const {fps} = useVideoConfig();
  if (fr < f(at)) return null;
  const [x, y] = proj(p[0], p[1]);
  const sp = spring({frame: fr - f(at), fps, config: {damping: 10}});
  return (
    <div style={{position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sp})`, textAlign: "center"}}>
      <div style={{width: 130, height: 130, borderRadius: 65, background: VERM, display: "flex", alignItems: "center", justifyContent: "center", border: "6px solid white", boxShadow: "0 10px 40px rgba(0,0,0,.6)"}}>
        <svg width={70} height={70} viewBox="0 0 24 24"><path d="M5 5 L19 19 M19 5 L5 19" stroke="white" strokeWidth={4} strokeLinecap="round" /></svg>
      </div>
      {t && <div style={{marginTop: 12, background: "rgba(5,32,23,.92)", padding: "8px 18px", fontFamily: MONT, fontWeight: 900, fontSize: 34, color: "white", whiteSpace: "nowrap"}}>{t}</div>}
    </div>
  );
};

/** Brilho pulsante grande num ponto do mapa (Goiás no centro da disputa) */
export const Brilho: React.FC<{p: [number, number]; at: number}> = ({p, at}) => {
  const {proj, fr} = useContext(Ctx);
  if (fr < f(at)) return null;
  const [x, y] = proj(p[0], p[1]);
  const ph = ((fr - f(at)) / 30) % 1;
  return (
    <svg style={{position: "absolute", left: 0, top: 0, overflow: "visible"}} width={1} height={1}>
      <circle cx={x} cy={y} r={30 + 120 * ph} fill="none" stroke={OURO} strokeWidth={6} opacity={1 - ph} />
      <circle cx={x} cy={y} r={40} fill={OURO} opacity={0.35} />
    </svg>
  );
};

/** Tom frio (cidade fantasma) por cima de um mapa */
export const Frio: React.FC<{children: React.ReactNode; at?: number}> = ({children, at = 0}) => {
  const fr = useCurrentFrame();
  const p = prog(fr, at, 1);
  return <AbsoluteFill style={{filter: `grayscale(${0.85 * p}) brightness(${1 - 0.2 * p}) contrast(1.05)`}}>{children}</AbsoluteFill>;
};

/* ---------------- descida contínua por várias imagens de satélite (MARCA 1) ---------------- */
type CamG = {t: number; lat: number; lon: number; span: number}; // span = graus de longitude visíveis na largura da tela
/** Câmera única em graus; cada camada aparece quando a vista fica menor que ela (troca suave). Filhos usam a mesma projeção. */
export const Desce: React.FC<{path: CamG[]; camadas: (keyof typeof MAPAS)[]; children?: React.ReactNode}> = ({path, camadas, children}) => {
  const fr = useCurrentFrame();
  const t = fr / 30;
  let c = path[0];
  if (path.length > 1) {
    const k = Math.max(0, Math.min(path.length - 2, path.findIndex((x, i) => i < path.length - 1 && t >= x.t && t < path[i + 1].t)));
    const a = path[k], b = path[k + 1];
    const p = Easing.inOut(Easing.cubic)(interpolate(t, [a.t, b.t], [0, 1], clamp));
    c = {t, lat: a.lat + (b.lat - a.lat) * p, lon: a.lon + (b.lon - a.lon) * p, span: Math.exp(Math.log(a.span) + (Math.log(b.span) - Math.log(a.span)) * p)};
    if (t >= path[path.length - 1].t) c = path[path.length - 1];
  }
  const proj = (lat: number, lon: number): [number, number] => [960 + ((lon - c.lon) / c.span) * 1920, 540 - ((lat - c.lat) / c.span) * 1920];
  return (
    <AbsoluteFill style={{background: "#06101c"}}>
      {camadas.map((m, i) => {
        const {bb} = MAPAS[m];
        const larg = bb[3] - bb[1];
        const op = i === 0 ? 1 : interpolate(c.span, [larg * 0.6, larg * 0.85], [1, 0], clamp);
        if (op <= 0) return null;
        return <AbsoluteFill key={m} style={{opacity: op}}><Geo m={m} cams={[{t: 0, lat: c.lat, lon: c.lon, z: larg / c.span}]} credit={false} /></AbsoluteFill>;
      })}
      <Ctx.Provider value={{proj, fr}}>{children}</Ctx.Provider>
    </AbsoluteFill>
  );
};
