/* Componentes próprios deste documentário: mapa de satélite com câmera geográfica, etiquetas, gráficos. */
import React, {createContext, useContext} from "react";
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from "remotion";
import {MONT, PLAYN, f, src, useDims} from "./lib";
import {geoNaturalEarth1, geoPath, geoCentroid} from "d3-geo";
import {feature} from "topojson-client";
import mundo110 from "world-atlas/countries-110m.json";

export const COR = {ouro: "#f6c847", azul: "#06261c", petro: "#111", verm: "#E5484D", ok: "#3DD68C", claro: "#E9EEF3"};
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ease = Easing.bezier(0.42, 0, 0.58, 1);

/* ---------------- mapa de satélite ---------------- */
export type BBox = [number, number, number, number]; // [latS, lonW, latN, lonE]
export const MAPAS: Record<string, {bb: BBox; ar: number}> = {
  mundo: {bb: [-52.3, -75, 66.4, 136], ar: 16 / 9},
  eua: {bb: [18, -128, 55.125, -62], ar: 16 / 9},
  americas: {bb: [-36, -125, 42, 13.6667], ar: 16 / 9},
  mundo2: {bb: [-58, -180, 80, 180], ar: 360 / 138},
  escandinavia: {bb: [52, 0, 71.6875, 35], ar: 16 / 9},
  europa: {bb: [33, -14, 71, 53.556], ar: 16 / 9},
  antartida: {bb: [-70, -80, -50, -44.444], ar: 16 / 9},
  brasil: {bb: [-34, -75.5, 6, -4.4], ar: 16 / 9},
  sudeste: {bb: [-24.6, -48.3, -21.8, -43.633], ar: 4.667 / 2.8},
  brasil_sul: {bb: [-34, -62, -14, -26.444], ar: 16 / 9},
  nevada: {bb: [33, -122, 40.875, -108], ar: 16 / 9},
  atlantico_sul: {bb: [-55, -75, -15, -3.889], ar: 16 / 9},
  itaguai: {bb: [-23.08, -44.05, -22.84, -43.65], ar: 0.4 / 0.24},
  santos_regiao: {bb: [-24.06, -46.45, -23.88, -46.15], ar: 5 / 3},
  santos_canal: {bb: [-24.005, -46.345, -23.957, -46.265], ar: 5 / 3},
  sp_litoral: {bb: [-24.4, -47.2, -23.5, -45.7], ar: 5 / 3},
  goias: {bb: [-16.6, -51.2, -12.4, -43.73], ar: 5439 / 3160},
  minacu: {bb: [-13.66, -48.62, -13.36, -48.087], ar: 3105 / 1798},
  pelaema: {bb: [-13.55, -48.585, -13.45, -48.4073], ar: 4141 / 2396},
  lagos: {bb: [-14.6, -49.0, -13.2, -47.9], ar: 3204 / 4201},
  costa: {bb: [-21.4, -42.6, -16.6, -34.07], ar: 3106 / 1849},
};
const EOX24 = "Imagem: Sentinel-2 cloudless 2024 by EOX (dados Copernicus), CC BY 4.0";
const CRED_MAPA: Record<string, string> = {
  goias: EOX24, minacu: EOX24, pelaema: EOX24, lagos: EOX24,
  sudeste: "Imagem: Sentinel-2 cloudless 2016 by EOX (dados Copernicus), CC BY 4.0",
  itaguai: "Imagem: Sentinel-2 cloudless 2016 by EOX (dados Copernicus), CC BY 4.0",
  santos_regiao: "Imagem: Sentinel-2 cloudless 2016 by EOX (dados Copernicus), CC BY 4.0",
  santos_canal: "Imagem: Sentinel-2 cloudless 2016 by EOX (dados Copernicus), CC BY 4.0",
  sp_litoral: "Imagem: Sentinel-2 cloudless 2016 by EOX (dados Copernicus), CC BY 4.0",
};
export const LUG = {
  melbourne: [28.1, -80.65] as [number, number],
  sjc: [-23.23, -45.87] as [number, number],
  wichita: [37.69, -97.34] as [number, number],
  omaha: [41.26, -95.94] as [number, number],
  columbus: [39.96, -83.0] as [number, number],
  ny: [40.71, -74.0] as [number, number],
  dallas: [32.78, -96.8] as [number, number],
  brasil: [-21.9, -48.3] as [number, number],
  santos: [-23.962, -46.333] as [number, number],
  guaruja: [-23.99, -46.256] as [number, number],
  vicente: [-23.962, -46.29] as [number, number],
  tunelS: [-23.9745, -46.2935] as [number, number],
  tunelG: [-23.9735, -46.2862] as [number, number],
  lisboa: [38.72, -9.14] as [number, number],
  amarante: [41.27, -8.08] as [number, number],
  pequim: [39.9, 116.4] as [number, number],
  washington: [38.9, -77.04] as [number, number],
  panama: [8.95, -79.55] as [number, number],
  paranagua: [-25.5, -48.5] as [number, number],
  mar_sul_china: [12, 114] as [number, number],
  copenhague: [55.68, 12.57] as [number, number],
  fehmarn: [54.57, 11.2] as [number, number],
  hongkong: [22.3, 114.0] as [number, number],
};
type Cam = {t: number; lat: number; lon: number; z: number};
type Proj = (lat: number, lon: number) => [number, number];
export const Ctx = createContext<{proj: Proj; fr: number}>({proj: () => [0, 0], fr: 0});

/** Mapa com câmera: cams = pontos-chave (t em segundos desde o início da cena). z=1 → largura do mapa = largura do vídeo. */
export const Geo: React.FC<{m: keyof typeof MAPAS; cams: Cam[]; dark?: number; children?: React.ReactNode; credit?: boolean}> = ({m, cams, dark = 0, children, credit = true}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const t = fr / 30;
  const {bb, ar} = MAPAS[m];
  let c = cams[0];
  if (cams.length > 1) {
    const k = Math.max(0, cams.findIndex((x, i) => i < cams.length - 1 && t >= x.t && t < cams[i + 1].t));
    const a = cams[Math.min(k, cams.length - 2)], b = cams[Math.min(k, cams.length - 2) + 1];
    const p = ease(interpolate(t, [a.t, b.t], [0, 1], clamp));
    const lz = Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * p;
    c = {t, lat: a.lat + (b.lat - a.lat) * p, lon: a.lon + (b.lon - a.lon) * p, z: Math.exp(lz)};
  }
  const dw = W * c.z, dh = dw / ar;
  { // mantém o mapa cobrindo a tela (sem borda preta)
    const hl = ((bb[3] - bb[1]) * (W / dw)) / 2, hv = ((bb[2] - bb[0]) * (H / dh)) / 2;
    const lon = hl < (bb[3] - bb[1]) / 2 ? Math.min(bb[3] - hl, Math.max(bb[1] + hl, c.lon)) : (bb[1] + bb[3]) / 2;
    const lat = hv < (bb[2] - bb[0]) / 2 ? Math.min(bb[2] - hv, Math.max(bb[0] + hv, c.lat)) : (bb[0] + bb[2]) / 2;
    c = {...c, lon, lat};
  }
  const proj: Proj = (lat, lon) => [W / 2 + ((lon - c.lon) / (bb[3] - bb[1])) * dw, H / 2 - ((lat - c.lat) / (bb[2] - bb[0])) * dh];
  const [x0, y0] = proj(bb[2], bb[1]);
  return (
    <AbsoluteFill style={{background: "#06101c", overflow: "hidden"}}>
      <Img src={src(`mapas/${m}.jpg`)} style={{position: "absolute", left: x0, top: y0, width: dw, height: dh, filter: `saturate(1.1) contrast(1.05) brightness(${({atlantico_sul: 1.6, brasil_sul: 1.4, brasil: 1.35, escandinavia: 1.1, europa: 1.15, antartida: 1.25, mundo2: 1.15, nevada: 1.05} as Record<string, number>)[m] ?? 1})`}} />
      {dark > 0 && <AbsoluteFill style={{background: "black", opacity: dark * 0.4}} />}
      <Ctx.Provider value={{proj, fr}}>{children}</Ctx.Provider>
      {credit && <Credito t={CRED_MAPA[m] ?? "Imagem: NASA Blue Marble / GIBS"} />}
    </AbsoluteFill>
  );
};

const aparece = (fr: number, at: number, d = 8) => interpolate(fr, [f(at), f(at) + d], [0, 1], clamp);

/** Ponto pulsante + etiqueta (estilo: caixa escura com barra dourada) */
export const Pin: React.FC<{p: [number, number]; at?: number; t?: string; sub?: string; cor?: string; lado?: "d" | "e"}> = ({p, at = 0, t, sub, cor = COR.ouro, lado = "d"}) => {
  const {proj, fr} = useContext(Ctx);
  const [x, y] = proj(p[0], p[1]);
  const g = aparece(fr, at);
  if (g <= 0) return null;
  const ph = ((fr - f(at)) / 40) % 1;
  return (
    <>
      <svg style={{position: "absolute", left: 0, top: 0, overflow: "visible"}} width={1} height={1}>
        <circle cx={x} cy={y} r={14 + 46 * ph} fill="none" stroke={cor} strokeWidth={4} opacity={g * (1 - ph)} />
        <circle cx={x} cy={y} r={11 * g} fill={cor} stroke="white" strokeWidth={4} />
      </svg>
      {t && <Tag t={t} sub={sub} x={lado === "d" ? x + 34 : x - 34} y={y} at={at + 0.15} cor={cor} alinha={lado === "d" ? "esq" : "dir"} abs />}
    </>
  );
};

/** Etiqueta solta em coordenada geográfica (região, país, oceano) */
export const GeoTxt: React.FC<{p: [number, number]; t: string; at?: number; size?: number; op?: number}> = ({p, t, at = 0, size = 34, op = 0.85}) => {
  const {proj, fr} = useContext(Ctx);
  const [x, y] = proj(p[0], p[1]);
  const g = aparece(fr, at, 12);
  return <div style={{position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", opacity: g * op, fontFamily: MONT, fontWeight: 800, fontSize: size,
    letterSpacing: size * 0.25, color: "white", textShadow: "0 2px 12px rgba(0,0,0,.9)", whiteSpace: "nowrap"}}>{t}</div>;
};

/** Linha tracejada que se desenha entre dois pontos, com etiqueta de distância no meio */
export const Rota: React.FC<{a: [number, number]; b: [number, number]; at?: number; dur?: number; t?: string; cor?: string}> = ({a, b, at = 0, dur = 1.2, t, cor = COR.ouro}) => {
  const {proj, fr} = useContext(Ctx);
  const [x1, y1] = proj(a[0], a[1]), [x2, y2] = proj(b[0], b[1]);
  const p = interpolate(fr, [f(at), f(at + dur)], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  if (p <= 0) return null;
  const xe = x1 + (x2 - x1) * p, ye = y1 + (y2 - y1) * p;
  return (
    <>
      <svg style={{position: "absolute", left: 0, top: 0, overflow: "visible"}} width={1} height={1}>
        <line x1={x1} y1={y1} x2={xe} y2={ye} stroke="rgba(0,0,0,.5)" strokeWidth={9} strokeDasharray="22 14" strokeLinecap="round" />
        <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={cor} strokeWidth={5} strokeDasharray="22 14" strokeLinecap="round" />
      </svg>
      {t && p > 0.6 && <Tag t={t} x={(x1 + x2) / 2} y={(y1 + y2) / 2} at={at + dur * 0.6} cor={cor} chip abs alinha="centro" />}
    </>
  );
};

/* ---------------- textos ---------------- */
/** Etiqueta: caixa escura com barra colorida (ou chip colorido com texto escuro) */
export const Tag: React.FC<{t: string; sub?: string; x: number; y: number; at?: number; cor?: string; chip?: boolean; size?: number; alinha?: "esq" | "dir" | "centro"; abs?: boolean}> = ({t, sub, x, y, at = 0, cor = COR.ouro, chip, size = 40, alinha = "esq", abs}) => {
  const fr0 = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fr = fr0 - f(at);
  if (fr < 0) return null;
  const sp = spring({frame: fr, fps, config: {damping: 16, stiffness: 170}});
  const tx = alinha === "esq" ? "0%" : alinha === "dir" ? "-100%" : "-50%";
  return (
    <div style={{position: "absolute", left: x, top: y, transform: `translate(${tx}, -50%) scale(${0.85 + 0.15 * sp})`, opacity: sp, transformOrigin: alinha === "dir" ? "right center" : "left center"}}>
      <div style={{display: "flex", alignItems: "stretch", boxShadow: "0 10px 30px rgba(0,0,0,.55)"}}>
        {!chip && <div style={{width: 10, background: cor}} />}
        <div style={{padding: `${size * 0.22}px ${size * 0.5}px`, background: chip ? cor : "rgba(5,32,23,.92)", color: chip ? "#0b0b0b" : "white",
          fontFamily: MONT, fontWeight: 900, fontSize: size, letterSpacing: 1.5, textTransform: "uppercase", whiteSpace: "nowrap", lineHeight: 1.1}}>
          {t}
          {sub && <div style={{fontWeight: 600, fontSize: size * 0.55, opacity: 0.85, letterSpacing: 1, marginTop: 4}}>{sub}</div>}
        </div>
      </div>
    </div>
  );
};

/** Crédito discreto no canto */
export const Credito: React.FC<{t: string}> = ({t}) => (
  <div style={{position: "absolute", right: 28, bottom: 20, fontFamily: MONT, fontWeight: 600, fontSize: 20, color: "white", opacity: 0.55, textShadow: "0 1px 4px #000"}}>{t}</div>
);

/** Título grande com subtítulo (entra suave) */
export const Titulo: React.FC<{t: string; sub?: string; at?: number; y?: number; size?: number; cor?: string}> = ({t, sub, at = 0, y, size = 110, cor = "white"}) => {
  const fr = useCurrentFrame() - f(at);
  const {H} = useDims();
  if (fr < 0) return null;
  const g = interpolate(fr, [0, 12], [0, 1], clamp);
  return (
    <div style={{position: "absolute", top: y ?? H * 0.45, left: 80, right: 80, textAlign: "center", transform: `translateY(-50%) translateY(${(1 - g) * 30}px)`, opacity: g}}>
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: size, color: cor, lineHeight: 1.02, textShadow: "0 8px 40px rgba(0,0,0,.7)", letterSpacing: -1}}>{t}</div>
      {sub && <div style={{marginTop: 22, fontFamily: MONT, fontWeight: 700, fontSize: size * 0.36, color: COR.ouro, letterSpacing: 6, textTransform: "uppercase"}}>{sub}</div>}
    </div>
  );
};

/** Lista que aparece item a item (✓ confirmado, ✗ não existe, ? a provar) */
export const Lista: React.FC<{itens: {t: string; at: number; m: "ok" | "x" | "?" | ">"}[]; titulo?: string; y?: number}> = ({itens, titulo, y}) => {
  const fr0 = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {H, W} = useDims();
  const cor = {ok: COR.ok, x: COR.verm, "?": COR.ouro, ">": "#7FB3FF"};
  const sim = {ok: "✓", x: "✕", "?": "?", ">": "→"};
  return (
    <div style={{position: "absolute", top: y ?? H * 0.24, left: W * 0.16, right: W * 0.16}}>
      {titulo && <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 38, letterSpacing: 8, color: COR.ouro, marginBottom: 40, opacity: interpolate(fr0, [0, 10], [0, 1], clamp)}}>{titulo}</div>}
      {itens.map((it, k) => {
        const sp = spring({frame: fr0 - f(it.at), fps, config: {damping: 15}});
        return (
          <div key={k} style={{display: "flex", alignItems: "center", gap: 34, marginBottom: 34, opacity: sp, transform: `translateX(${(1 - sp) * -60}px)`}}>
            <div style={{width: 92, height: 92, borderRadius: 14, background: cor[it.m], display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: MONT, fontWeight: 900, fontSize: 58, color: "#0b0b0b"}}>{sim[it.m]}</div>
            <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 62, color: "white", textTransform: "uppercase", letterSpacing: 1}}>{it.t}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Fundo escuro com leve gradiente e linhas de grade (para telas de gráfico) */
export const Fundo: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 40%, #0f4a37 0%, #06261c 75%)", overflow: "hidden"}}>
      <AbsoluteFill style={{backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)",
        backgroundSize: "80px 80px", transform: `translateY(${(fr * 0.4) % 80}px)`}} />
      {children}
    </AbsoluteFill>
  );
};

/** Vinheta de capítulo: número pequeno + título, sobre fundo escuro com mapa ao fundo */
export const Cap: React.FC<{n: number | string; t: string}> = ({n, t}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const g = interpolate(fr, [0, 14], [0, 1], clamp);
  const lw = interpolate(fr, [4, 22], [0, W * 0.32], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill>
      <Geo m="atlantico" cams={[{t: 0, lat: 2, lon: -45, z: 1.5}, {t: 3, lat: 2, lon: -46, z: 1.62}]} dark={0.62} credit={false} />
      <div style={{position: "absolute", top: H * 0.38, left: 0, right: 0, textAlign: "center", opacity: g}}>
        <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 36, letterSpacing: 14, color: COR.ouro}}>{typeof n === "number" ? `CAPÍTULO ${n}` : n}</div>
        <div style={{height: 4, width: lw, background: COR.ouro, margin: "26px auto"}} />
        <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 92, color: "white", letterSpacing: 1, textTransform: "uppercase", padding: "0 120px", lineHeight: 1.05,
          transform: `translateY(${(1 - g) * 20}px)`}}>{t}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Corte do oceano: superfície, coluna de água que desce até 'prof' metros, contador de profundidade, prédios opcionais */
export const Oceano: React.FC<{prof?: number; at?: number; dur?: number; torres?: number; torresAt?: number; rotulo?: string; plataforma?: boolean}> = ({prof = 2886, at = 0.3, dur = 2.5, torres = 0, torresAt = 0, rotulo = "LÂMINA D'ÁGUA", plataforma = true}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const top = H * 0.2, base = H * 0.9, esc = (base - top) / 3000;
  const p = interpolate(fr, [f(at), f(at + dur)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const yProf = top + prof * esc * p;
  const cam = interpolate(fr, [0, 300], [1, 1.04], clamp);
  const torreH = 828 * esc, torreW = 46;
  return (
    <AbsoluteFill style={{background: "linear-gradient(#0d2236 0%, #0d2236 20%, #0a3a5c 20.1%, #062238 55%, #02070d 100%)", transform: `scale(${cam})`}}>
      {/* superfície */}
      <div style={{position: "absolute", top: top - 2, left: 0, right: 0, height: 4, background: "#7fc4ff", opacity: 0.8}} />
      {plataforma && <svg style={{position: "absolute", left: W * 0.3 - 80, top: top - 120}} width={160} height={130}>
        <rect x={20} y={60} width={120} height={22} fill="#d9d9d9" /><rect x={40} y={82} width={14} height={48} fill="#bbb" /><rect x={106} y={82} width={14} height={48} fill="#bbb" />
        <polygon points="70,60 80,0 90,60" fill="none" stroke="#e0e0e0" strokeWidth={5} /><rect x={110} y={44} width={22} height={16} fill={COR.ouro} />
      </svg>}
      {/* fundo do mar */}
      <div style={{position: "absolute", top: top + prof * esc, left: 0, right: 0, bottom: 0, background: "linear-gradient(#3a2a1a, #1a120a)", opacity: interpolate(p, [0.85, 1], [0, 1], clamp)}} />
      {/* coluna (broca descendo) */}
      <div style={{position: "absolute", left: W * 0.3 - 3, top, width: 6, height: Math.max(0, yProf - top), background: COR.ouro, boxShadow: `0 0 18px ${COR.ouro}`}} />
      {/* régua */}
      {[0, 500, 1000, 1500, 2000, 2500, 3000].map((m) => (
        <div key={m} style={{position: "absolute", left: W * 0.06, top: top + m * esc, transform: "translateY(-50%)", fontFamily: MONT, fontWeight: 700, fontSize: 26, color: "white", opacity: 0.5}}>
          {m.toLocaleString("pt-BR")} m <span style={{display: "inline-block", width: 40, height: 2, background: "white", verticalAlign: "middle", marginLeft: 10}} />
        </div>
      ))}
      {/* contador */}
      {p > 0 && <div style={{position: "absolute", left: W * 0.3 + 40, top: yProf, transform: "translateY(-50%)", fontFamily: MONT, fontWeight: 900, fontSize: 84, color: "white", textShadow: "0 4px 20px #000"}}>
        {Math.round(prof * p).toLocaleString("pt-BR")} m
        <div style={{fontSize: 30, letterSpacing: 6, color: COR.ouro}}>{rotulo}</div>
      </div>}
      {/* torres (Burj Khalifa estilizado, 828 m) empilhadas */}
      {Array.from({length: torres}, (_, k) => {
        const g = interpolate(fr, [f(torresAt + k * 0.45), f(torresAt + k * 0.45) + 10], [0, 1], clamp);
        const y = top + k * torreH;
        const hv = Math.min(torreH, top + prof * esc - y);
        if (hv <= 0) return null;
        return <svg key={k} style={{position: "absolute", left: W * 0.55, top: y, opacity: g, transform: `translateY(${(1 - g) * -40}px)`, overflow: "hidden"}} width={torreW * 3} height={hv}>
          <polygon points={`${torreW * 1.5},0 ${torreW * 1.5 + 6},${torreH * 0.25} ${torreW * 2.3},${torreH} ${torreW * 0.7},${torreH} ${torreW * 1.5 - 6},${torreH * 0.25}`} fill="#c9d6e3" stroke="#0a1420" strokeWidth={2} />
        </svg>;
      })}
      {torres > 0 && <Tag t="BURJ KHALIFA = 828 m" sub="prédio mais alto do mundo" x={W * 0.55 + torreW * 3 + 20} y={top + torreH * 0.5} at={torresAt} />}
      {torres > 0 && <Tag t="MAIS DE 3 EMPILHADOS" x={W * 0.55 + torreW * 3 + 20} y={top + torreH * 3.25} at={torresAt + 2.5} chip />}
    </AbsoluteFill>
  );
};

/** Poço vertical com intervalos de petróleo que acendem */
export const Poco: React.FC<{marcas: {at: number; t: string}[]; titulo?: string; tituloAt?: number}> = ({marcas, titulo, tituloAt = 0}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const top = H * 0.12, base = H * 0.92;
  const desce = interpolate(fr, [0, 40], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const camadas = ["#5b4632", "#6e5639", "#4a3a2a", "#7a6040", "#3e3022", "#5c4a33"];
  return (
    <AbsoluteFill style={{background: "#0b0f14"}}>
      {camadas.map((c, k) => <div key={k} style={{position: "absolute", left: 0, right: 0, top: top + ((base - top) / camadas.length) * k, height: (base - top) / camadas.length, background: c, opacity: 0.85,
        borderTop: "2px solid rgba(0,0,0,.35)"}} />)}
      <div style={{position: "absolute", top: 0, height: top, left: 0, right: 0, background: "linear-gradient(#0a3a5c, #062238)"}} />
      <div style={{position: "absolute", left: W * 0.35 - 5, top, width: 10, height: (base - top) * desce, background: "#d9d9d9"}} />
      {marcas.map((m, k) => {
        const g = interpolate(fr, [f(m.at), f(m.at) + 8], [0, 1], clamp);
        const y = top + (base - top) * (0.35 + k * 0.2);
        return <React.Fragment key={k}>
          <div style={{position: "absolute", left: W * 0.35 - 90, top: y - 30, width: 180, height: 60, borderRadius: 30, background: "#111", opacity: g * 0.9,
            boxShadow: `0 0 ${40 * g}px ${COR.ouro}`, border: `4px solid ${COR.ouro}`}} />
          <Tag t={m.t} x={W * 0.35 + 130} y={y} at={m.at + 0.1} />
        </React.Fragment>;
      })}
      {titulo && <Tag t={titulo} x={W * 0.5} y={H * 0.06 + 10} at={tituloAt} chip alinha="centro" size={46} />}
    </AbsoluteFill>
  );
};

/** Dois blocos lado a lado com "≠" */
export const Versus: React.FC<{a: string; b: string; atA: number; atB: number; sinal?: string}> = ({a, b, atA, atB, sinal = "≠"}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const ga = aparece(fr, atA, 10), gb = aparece(fr, atB, 10), gx = aparece(fr, atB - 0.3, 8);
  const box = (t: string, g: number, cor: string) => (
    <div style={{width: W * 0.34, padding: "60px 40px", border: `5px solid ${cor}`, borderRadius: 20, opacity: g, transform: `scale(${0.9 + 0.1 * g})`, textAlign: "center",
      fontFamily: MONT, fontWeight: 900, fontSize: 70, color: "white", lineHeight: 1.1, background: "rgba(0,0,0,.35)"}}>{t}</div>
  );
  return (
    <div style={{position: "absolute", top: H * 0.5, left: 0, right: 0, transform: "translateY(-50%)", display: "flex", justifyContent: "center", alignItems: "center", gap: 60}}>
      {box(a, ga, COR.ouro)}
      <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 150, color: COR.verm, opacity: gx}}>{sinal}</div>
      {box(b, gb, "#7FB3FF")}
    </div>
  );
};

export {PLAYN};

/* ---------------- capítulo 3: sísmica e sistema petrolífero (ilustrações) ---------------- */
const curva = (W: number, y: number, amp: number, fase = 0) => {
  let d = `M -50 ${y}`;
  for (let x = -50; x <= W + 50; x += 40) d += ` L ${x} ${y - amp * Math.exp(-Math.pow((x - W * 0.5) / (W * 0.22), 2)) + Math.sin(x / 140 + fase) * 6}`;
  return d;
};
/** Navio emitindo ondas sonoras que descem, refletem nas camadas e voltam; depois vira "imagem sísmica" */
export const Sismica: React.FC<{refleteAt: number; imagemAt: number}> = ({refleteAt, imagemAt}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const mar = H * 0.32;
  const camadas = [0.42, 0.52, 0.62, 0.72, 0.83].map((k) => H * k);
  const navX = W * 0.3 + fr * 0.6;
  const img = interpolate(fr, [f(imagemAt), f(imagemAt) + 20], [0, 1], clamp);
  const cores = ["#4a3b2a", "#5e4a33", "#3f3224", "#6b5539", "#3a2e22", "#544230"];
  return (
    <AbsoluteFill style={{background: "#0b1520"}}>
      <div style={{position: "absolute", top: 0, height: mar, left: 0, right: 0, background: "linear-gradient(#0d2a44, #0a3a5c)"}} />
      <svg width={W} height={H} style={{position: "absolute"}}>
        {cores.map((c, k) => {
          const y0 = k === 0 ? mar : camadas[k - 1];
          const y1 = k < camadas.length ? camadas[k] : H + 50;
          return <path key={k} d={`${curva(W, y0, k ? 60 + k * 8 : 0)} L ${W + 50} ${y1 + 200} L -50 ${y1 + 200} Z`} fill={c} opacity={1 - img * 0.85} />;
        })}
        {/* ondas descendo */}
        {Array.from({length: 6}, (_, k) => {
          const t0 = k * 22, ph = (fr - t0) / 70;
          if (ph < 0 || ph > 1 || img > 0.9) return null;
          return <circle key={k} cx={navX} cy={mar} r={ph * H * 0.7} fill="none" stroke="#7fd3ff" strokeWidth={3} opacity={(1 - ph) * 0.8} />;
        })}
        {/* reflexos subindo */}
        {fr > f(refleteAt) && img < 0.9 && camadas.map((y, k) => {
          const ph = ((fr - f(refleteAt) + k * 9) % 60) / 60;
          const x = navX + 120 + k * 60;
          return <line key={k} x1={x} y1={y - 60 - k * 8 - ph * (y - mar - 60)} x2={x} y2={y - 60 - k * 8 - ph * (y - mar - 60) + 50} stroke={COR.ouro} strokeWidth={4} opacity={1 - ph} />;
        })}
        {/* imagem sísmica: linhas onduladas */}
        {img > 0 && Array.from({length: 46}, (_, k) => {
          const y = mar + 20 + k * ((H - mar) / 46);
          return <path key={"s" + k} d={curva(W, y, 40 + (k > 10 && k < 30 ? (k - 10) * 4 : 0), k * 0.7)} stroke={k % 3 === 0 ? "#e8e8e8" : "#555"} strokeWidth={k % 3 === 0 ? 3 : 2} fill="none" opacity={img} />;
        })}
      </svg>
      {/* navio */}
      <svg style={{position: "absolute", left: navX - 90, top: mar - 62}} width={180} height={70}>
        <polygon points="0,40 180,40 160,68 20,68" fill="#e06a2c" /><rect x={40} y={14} width={70} height={26} fill="#eee" /><rect x={120} y={22} width={30} height={18} fill="#ccc" />
      </svg>
      {img > 0.5 && <Tag t="Imagem sísmica" sub="ilustração" x={W * 0.94} y={H * 0.08} at={imagemAt + 0.5} alinha="dir" />}
    </AbsoluteFill>
  );
};

/** Corte geológico: geradora → migração → reservatório (dobra) → selo, cada um acende no seu tempo */
export const SistemaPetro: React.FC<{at: [number, number, number, number]; falhaAt?: number; okAt?: number}> = ({at, falhaAt, okAt}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const g = at.map((a) => interpolate(fr, [f(a), f(a) + 12], [0, 1], clamp));
  const falha = falhaAt !== undefined ? interpolate(fr, [f(falhaAt), f(falhaAt) + 8], [0, 1], clamp) : 0;
  const ok = okAt !== undefined ? interpolate(fr, [f(okAt), f(okAt) + 10], [0, 1], clamp) : 0;
  const yS = H * 0.36, yR = H * 0.5, yG = H * 0.78;
  const dobra = (y: number, a: number) => `M -50 ${y} C ${W * 0.25} ${y}, ${W * 0.35} ${y - a}, ${W * 0.5} ${y - a} S ${W * 0.75} ${y}, ${W + 50} ${y}`;
  const fecha = falha > 0 ? 1 - falha : 1;
  return (
    <AbsoluteFill style={{background: "#120e0a"}}>
      <svg width={W} height={H} style={{position: "absolute"}}>
        <rect x={0} y={0} width={W} height={H * 0.16} fill="#0a3a5c" />
        <path d={`${dobra(H * 0.28, 120)} L ${W + 50} ${H} L -50 ${H} Z`} fill="#4c3d2c" />
        {/* selo */}
        <path d={`${dobra(yS, 150)} L ${W + 50} ${yS + 70} L -50 ${yS + 70} Z`} fill="#77787c" opacity={0.35 + 0.65 * g[3] * fecha} />
        {/* reservatório */}
        <path d={`${dobra(yR, 160)} L ${W + 50} ${yR + 90} L -50 ${yR + 90} Z`} fill="#b08a4a" opacity={0.3 + 0.7 * g[2]} />
        {g[2] > 0 && Array.from({length: 60}, (_, k) => <circle key={k} cx={(k * 97) % W} cy={yR + 30 + ((k * 53) % 50) - 160 * Math.exp(-Math.pow((((k * 97) % W) - W * 0.5) / (W * 0.18), 2))} r={4} fill="#2a1f12" opacity={g[2]} />)}
        {/* óleo acumulado no topo da dobra */}
        <ellipse cx={W * 0.5} cy={yR - 110} rx={W * 0.12 * g[2] * g[1] * (falha ? 1 - falha : 1)} ry={34} fill="#0a0a0a" stroke={COR.ouro} strokeWidth={3} opacity={g[1] * g[2]} />
        {/* geradora */}
        <rect x={0} y={yG} width={W} height={H - yG} fill="#2b2118" opacity={0.4 + 0.6 * g[0]} />
        {/* migração */}
        {g[1] > 0 && [0.38, 0.5, 0.62].map((x, k) => {
          const off = (fr * 3 + k * 40) % 80;
          return <line key={k} x1={W * x} y1={yG} x2={W * 0.5 + (W * x - W * 0.5) * 0.3} y2={yR - 60} stroke={COR.ouro} strokeWidth={6} strokeDasharray="20 60" strokeDashoffset={-off} opacity={g[1]} />;
        })}
        {/* vazamento quando o selo falha */}
        {falha > 0 && <line x1={W * 0.5} y1={yR - 120} x2={W * 0.5} y2={H * 0.16} stroke={COR.verm} strokeWidth={8} strokeDasharray="16 16" strokeDashoffset={-fr * 4} opacity={falha} />}
      </svg>
      <Tag t="1 · Rocha geradora" x={W * 0.06} y={H * 0.9} at={at[0]} />
      <Tag t="2 · Migração" x={W * 0.66} y={H * 0.68} at={at[1]} />
      <Tag t="3 · Rocha-reservatório" sub="poros que guardam o óleo" x={W * 0.06} y={yR + 40} at={at[2]} />
      <Tag t="4 · Camada impermeável" sub="a tampa" x={W * 0.58} y={yS - 40} at={at[3]} />
      {falha > 0 && falha < 1.01 && okAt === undefined && <Tag t="Um falha → poço seco" x={W / 2} y={H * 0.08} at={falhaAt!} chip cor={COR.verm} alinha="centro" size={48} />}
      {ok > 0 && <Tag t="Morpho: 3 intervalos com petróleo" sub="o sistema funciona naquele ponto" x={W / 2} y={H * 0.08} at={okAt!} chip cor={COR.ok} alinha="centro" size={48} />}
    </AbsoluteFill>
  );
};

/** Cofre com 4 fechaduras que se fecham */
export const Cofre: React.FC<{at: number}> = ({at}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  return (
    <AbsoluteFill style={{background: "radial-gradient(circle, #1b2633, #070b10)", justifyContent: "center", alignItems: "center"}}>
      <div style={{width: W * 0.36, height: H * 0.62, borderRadius: 30, background: "linear-gradient(135deg,#3a4552,#1f262e)", border: "10px solid #56626f",
        boxShadow: "0 40px 120px rgba(0,0,0,.7)", display: "grid", gridTemplateColumns: "1fr 1fr", padding: 50, gap: 40}}>
        {["Geradora", "Migração", "Reservatório", "Selo"].map((n, k) => {
          const g = interpolate(fr, [f(at + k * 0.35), f(at + k * 0.35) + 8], [0, 1], clamp);
          return <div key={k} style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14}}>
            <div style={{width: 90, height: 90, borderRadius: 45, border: `8px solid ${g > 0.5 ? COR.ouro : "#8894a0"}`, transform: `rotate(${g * 90}deg)`, position: "relative"}}>
              <div style={{position: "absolute", left: 33, top: 6, width: 8, height: 34, background: g > 0.5 ? COR.ouro : "#8894a0"}} />
            </div>
            <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 30, color: "white", textTransform: "uppercase"}}>{n}</div>
          </div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- capítulo 4: deriva continental ---------------- */
const PAISES2 = (feature(mundo110 as any, (mundo110 as any).objects.countries) as any).features as any[];
const AS = PAISES2.filter((c) => { const [lo, la] = geoCentroid(c); return lo > -85 && lo < -33 && la < 13 && la > -57; });
const AF = PAISES2.filter((c) => { const [lo, la] = geoCentroid(c); return lo > -20 && lo < 52 && la > -36 && la < 38 && c.properties.name !== "Madagascar" && la < 37.5 && !(lo > 34 && la > 12); });
/** América do Sul e África juntas que se afastam; 'sep' 0→1 entre sepA e sepB (s) */
export const Deriva: React.FC<{sepA: number; sepB: number; baciasAt?: number; rotulo?: [string, string]}> = ({sepA, sepB, baciasAt, rotulo = ["Há mais de 100 milhões de anos", "Hoje"]}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const s = interpolate(fr, [f(sepA), f(sepB)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const proj = geoNaturalEarth1().center([-15, -10]).scale(W * 0.42).translate([W / 2, H / 2]);
  const path = geoPath(proj);
  const dx = -W * 0.27 * (1 - s), rot = 30 * (1 - s), dy = H * 0.19 * (1 - s);
  const [cx, cy] = proj([20, 0]) as [number, number];
  const b = baciasAt !== undefined ? interpolate(fr, [f(baciasAt), f(baciasAt) + 15], [0, 1], clamp) : 0;
  return (
    <AbsoluteFill style={{background: "radial-gradient(circle at 50% 50%, #0f2a44, #050b14)"}}>
      <svg width={W} height={H}>
        <g>{AS.map((c, i) => <path key={i} d={path(c) || ""} fill="#5d7a3a" stroke="#2e3d1c" strokeWidth={1} />)}</g>
        <g transform={`translate(${dx} ${dy}) rotate(${rot} ${cx} ${cy})`}>{AF.map((c, i) => <path key={i} d={path(c) || ""} fill="#8a7a46" stroke="#3d3520" strokeWidth={1} />)}</g>
        {b > 0 && <g opacity={b}>
          {AS.filter((c) => ["Brazil", "Guyana", "Suriname"].includes(c.properties.name)).map((c, i) => <path key={i} d={path(c) || ""} fill="none" stroke={COR.ouro} strokeWidth={6} strokeDasharray="10 10" style={{filter: `drop-shadow(0 0 10px ${COR.ouro})`}} />)}
          <g transform={`translate(${dx} ${dy}) rotate(${rot} ${cx} ${cy})`}>{AF.filter((c) => ["Ghana", "Côte d'Ivoire", "Liberia", "Sierra Leone", "Guinea", "Nigeria", "Gabon", "Angola"].includes(c.properties.name)).map((c, i) => <path key={i} d={path(c) || ""} fill="none" stroke={COR.ouro} strokeWidth={6} strokeDasharray="10 10" />)}</g>
        </g>}
      </svg>
      <Tag t={s < 0.5 ? rotulo[0] : rotulo[1]} x={W * 0.06} y={H * 0.1} at={0} size={40} />
      <Tag t="América do Sul" x={W * 0.2} y={H * 0.86} at={0.3} size={34} />
      <Tag t="África" x={W * 0.7} y={H * 0.86} at={0.3} size={34} />
      <Credito t="Ilustração simplificada" />
    </AbsoluteFill>
  );
};

/* ---------------- capítulo 5/6: faixa de incerteza, etapas, barras simples ---------------- */
/** Faixa de incerteza (valores em milhões de barris): mínimo, média, máximo */
export const Faixa: React.FC<{min: number; med: number; max: number; medAt: number; faixaAt: number; titulo?: string}> = ({min, med, max, medAt, faixaAt, titulo}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const x0 = W * 0.1, x1 = W * 0.9, esc = (v: number) => x0 + (v / 7000) * (x1 - x0);
  const gm = interpolate(fr, [f(medAt), f(medAt) + 15], [0, 1], clamp);
  const gf = interpolate(fr, [f(faixaAt), f(faixaAt) + 25], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const y = H * 0.55;
  const fmt = (v: number) => (v >= 1000 ? `${(v / 1000).toLocaleString("pt-BR", {maximumFractionDigits: 1})} bi` : `${v} mi`);
  return (
    <AbsoluteFill>
      {titulo && <Tag t={titulo} sub="petróleo convencional não descoberto · Bacia da Foz do Amazonas" x={W / 2} y={H * 0.14} at={0} alinha="centro" size={44} />}
      <div style={{position: "absolute", left: x0, width: x1 - x0, top: y - 4, height: 8, background: "rgba(255,255,255,.15)"}} />
      {[0, 1000, 2000, 3000, 4000, 5000, 6000, 7000].map((v) => <div key={v} style={{position: "absolute", left: esc(v), top: y + 30, transform: "translateX(-50%)", fontFamily: MONT, fontWeight: 700, fontSize: 24, color: "white", opacity: 0.45}}>{v === 0 ? "0" : fmt(v)}</div>)}
      <div style={{position: "absolute", left: esc(med) - (esc(med) - esc(min)) * gf, width: (esc(max) - esc(min)) * gf, top: y - 26, height: 52, background: `linear-gradient(90deg, ${COR.ouro}55, ${COR.ouro}aa, ${COR.ouro}33)`, borderRadius: 26, opacity: gf}} />
      <div style={{position: "absolute", left: esc(med) - 4, top: y - 60, width: 8, height: 120, background: "white", opacity: gm}} />
      {gm > 0 && <Tag t={`Média: ~${fmt(med)} de barris`} x={esc(med)} y={y - 110} at={medAt} chip alinha="centro" size={46} />}
      {gf > 0.6 && <Tag t={`~${fmt(min)}`} x={esc(min)} y={y + 110} at={faixaAt + 0.6} alinha="centro" size={36} />}
      {gf > 0.6 && <Tag t={`>${fmt(max)}`} x={esc(max)} y={y + 110} at={faixaAt + 0.9} alinha="centro" size={36} />}
      <Credito t="Fonte: USGS, Fact Sheet 2026-3066" />
    </AbsoluteFill>
  );
};

/** Etapas em sequência (setas) que acendem */
export const Etapas: React.FC<{itens: {t: string; at: number}[]; titulo?: string}> = ({itens, titulo}) => {
  const fr0 = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {W, H} = useDims();
  const n = itens.length, w = (W * 0.86) / n;
  return (
    <AbsoluteFill>
      {titulo && <Tag t={titulo} x={W / 2} y={H * 0.18} at={0} alinha="centro" size={42} />}
      {itens.map((it, k) => {
        const sp = spring({frame: fr0 - f(it.at), fps, config: {damping: 15}});
        return <div key={k} style={{position: "absolute", left: W * 0.07 + k * w, top: H * 0.42, width: w - 30, height: H * 0.22, opacity: 0.15 + 0.85 * sp, transform: `translateY(${(1 - sp) * 30}px)`,
          background: sp > 0.5 ? "rgba(246,200,71,.16)" : "rgba(255,255,255,.04)", border: `4px solid ${sp > 0.5 ? COR.ouro : "#445"}`, borderRadius: 18, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20}}>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 64, color: COR.ouro}}>{k + 1}</div>
          <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 34, color: "white", textAlign: "center", textTransform: "uppercase", lineHeight: 1.15}}>{it.t}</div>
          {k < n - 1 && <div style={{position: "absolute", right: -34, top: "50%", transform: "translateY(-50%)", fontSize: 50, color: COR.ouro, fontFamily: MONT, fontWeight: 900}}>›</div>}
        </div>;
      })}
    </AbsoluteFill>
  );
};

/** Comparação de volumes em barras horizontais */
export const BarrasH: React.FC<{dados: {t: string; v: number; cor?: string; at: number; rot?: string}[]; max: number; titulo?: string}> = ({dados, max, titulo}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  return (
    <AbsoluteFill>
      {titulo && <Tag t={titulo} x={W * 0.08} y={H * 0.16} at={0} size={42} />}
      {dados.map((d, k) => {
        const g = interpolate(fr, [f(d.at), f(d.at) + 25], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        const y = H * 0.34 + k * H * 0.2;
        return <div key={k} style={{position: "absolute", left: W * 0.08, top: y, width: W * 0.84}}>
          <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 34, color: "white", marginBottom: 12, opacity: Math.min(1, g * 3), textTransform: "uppercase"}}>{d.t}</div>
          <div style={{height: 64, width: `${Math.max(0.6, (d.v / max) * 100) * g}%`, background: d.cor ?? COR.ouro, borderRadius: 8, boxShadow: "0 10px 30px rgba(0,0,0,.4)", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 16}} />
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 40, color: "white", marginTop: 8, opacity: g}}>{d.rot}</div>
        </div>;
      })}
    </AbsoluteFill>
  );
};

/* ---------------- capítulo 7/8: rosca, curvas, cenários ---------------- */
export const Rosca: React.FC<{pct: number; at: number; rot: string; sub?: string}> = ({pct, at, rot, sub}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const p = interpolate(fr, [f(at), f(at) + 30], [0, pct], {...clamp, easing: Easing.out(Easing.cubic)});
  const R = H * 0.26, c = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{position: "absolute"}}>
        <circle cx={W * 0.32} cy={H * 0.52} r={R} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={70} />
        <circle cx={W * 0.32} cy={H * 0.52} r={R} fill="none" stroke={COR.ouro} strokeWidth={70} strokeDasharray={`${(c * p) / 100} ${c}`} transform={`rotate(-90 ${W * 0.32} ${H * 0.52})`} />
      </svg>
      <div style={{position: "absolute", left: W * 0.32, top: H * 0.52, transform: "translate(-50%,-50%)", fontFamily: MONT, fontWeight: 900, fontSize: 120, color: "white"}}>{pct % 1 ? p.toFixed(1).replace(".", ",") : Math.round(p)}%</div>
      <div style={{position: "absolute", left: W * 0.58, top: H * 0.4, width: W * 0.36, fontFamily: MONT, fontWeight: 900, fontSize: 64, color: "white", textTransform: "uppercase", lineHeight: 1.05, opacity: p > 1 ? 1 : 0}}>{rot}
        {sub && <div style={{fontWeight: 600, fontSize: 32, color: COR.ouro, marginTop: 18, textTransform: "none"}}>{sub}</div>}</div>
    </AbsoluteFill>
  );
};

/** Curva de produção: pontos [ano, valor]; desenha ao longo de [at, at+dur]; marcas opcionais */
export const Curva: React.FC<{pts: [number, number][]; at: number; dur?: number; ymax: number; un: string; marcas?: {x: number; t: string; at: number; cor?: string}[]; tracejadoDe?: number; titulo?: string; semEixoX?: boolean}> = ({pts, at, dur = 2.5, ymax, un, marcas = [], tracejadoDe, titulo, semEixoX}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const x0 = W * 0.1, x1 = W * 0.9, y0 = H * 0.8, y1 = H * 0.25;
  const a0 = pts[0][0], a1 = pts[pts.length - 1][0];
  const X = (a: number) => x0 + ((a - a0) / (a1 - a0)) * (x1 - x0), Y = (v: number) => y0 - (v / ymax) * (y0 - y1);
  const p = interpolate(fr, [f(at), f(at + dur)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const d = pts.map(([a, v], k) => `${k ? "L" : "M"} ${X(a)} ${Y(v)}`).join(" ");
  const len = 4000;
  return (
    <AbsoluteFill>
      {titulo && <Tag t={titulo} x={W * 0.1} y={H * 0.12} at={0} size={40} />}
      <svg width={W} height={H} style={{position: "absolute"}}>
        <line x1={x0} y1={y0} x2={x1} y2={y0} stroke="rgba(255,255,255,.3)" strokeWidth={3} />
        <path d={d} fill="none" stroke={COR.ouro} strokeWidth={8} strokeLinejoin="round" strokeDasharray={`${len * p} ${len}`} />
        {tracejadoDe !== undefined && <rect x={X(tracejadoDe)} y={y1 - 40} width={x1 - X(tracejadoDe)} height={y0 - y1 + 40} fill="rgba(255,255,255,.04)" />}
      </svg>
      {!semEixoX && pts.map(([a], k) => (k % Math.ceil(pts.length / 9) === 0 || k === pts.length - 1) && <div key={k} style={{position: "absolute", left: X(a), top: y0 + 16, transform: "translateX(-50%)", fontFamily: MONT, fontWeight: 700, fontSize: 26, color: "white", opacity: 0.55}}>{a}</div>)}
      <div style={{position: "absolute", left: x0, top: y1 - 70, fontFamily: MONT, fontWeight: 700, fontSize: 26, color: "white", opacity: 0.55}}>{un}</div>
      {marcas.map((m, k) => {
        const v = pts.find(([a]) => a === m.x)?.[1] ?? 0;
        const g = interpolate(fr, [f(m.at), f(m.at) + 8], [0, 1], clamp);
        return <React.Fragment key={k}>
          <div style={{position: "absolute", left: X(m.x) - 12, top: Y(v) - 12, width: 24, height: 24, borderRadius: 12, background: m.cor ?? "white", opacity: g, boxShadow: `0 0 20px ${m.cor ?? "white"}`}} />
          <Tag t={m.t} x={X(m.x)} y={Y(v) - 70} at={m.at} chip cor={m.cor ?? COR.ouro} alinha="centro" size={38} />
        </React.Fragment>;
      })}
    </AbsoluteFill>
  );
};

/** Bateria que descarrega */
export const Bateria: React.FC<{de: number; ate: number; at: number; dur: number}> = ({de, ate, at, dur}) => {
  const fr = useCurrentFrame();
  const {W, H} = useDims();
  const v = interpolate(fr, [f(at), f(at + dur)], [de, ate], {...clamp, easing: Easing.inOut(Easing.quad)});
  const cor = v > 60 ? COR.ok : v > 30 ? COR.ouro : COR.verm;
  return (
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center"}}>
      <div style={{position: "relative", width: W * 0.4, height: H * 0.34, border: "14px solid white", borderRadius: 36, padding: 18}}>
        <div style={{position: "absolute", right: -58, top: "32%", width: 40, height: "36%", background: "white", borderRadius: 8}} />
        <div style={{width: `${v}%`, height: "100%", background: cor, borderRadius: 16}} />
        <div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 900, fontSize: 110, color: "white", textShadow: "0 4px 20px #000"}}>{Math.round(v)}%</div>
      </div>
    </AbsoluteFill>
  );
};

/** Três cartões de cenário; 'ativo' destaca um */
export const Cenarios: React.FC<{at: [number, number, number]; ativo?: number; ativoAt?: number}> = ({at, ativo, ativoAt = 0}) => {
  const fr0 = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {W, H} = useDims();
  const dados = [{n: "Pequeno", d: "Bom poço, sem campo comercial", c: "#7FB3FF"}, {n: "Intermediário", d: "Projeto viável, anos de trabalho", c: COR.ouro}, {n: "Grande", d: "Nova província petrolífera", c: COR.ok}];
  const ga = ativo !== undefined ? interpolate(fr0, [f(ativoAt), f(ativoAt) + 10], [0, 1], clamp) : 0;
  return (
    <AbsoluteFill style={{flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 40}}>
      {dados.map((d, k) => {
        const sp = spring({frame: fr0 - f(at[k]), fps, config: {damping: 14}});
        const foco = ativo === undefined ? 1 : k === ativo ? 1 : 1 - 0.7 * ga;
        return <div key={k} style={{width: W * 0.29, height: H * 0.5, borderRadius: 24, border: `6px solid ${d.c}`, background: "rgba(5,10,18,.75)", opacity: sp * foco,
          transform: `translateY(${(1 - sp) * 60}px) scale(${ativo === k ? 1 + 0.06 * ga : 1})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 30, gap: 20}}>
          <div style={{fontFamily: MONT, fontWeight: 800, fontSize: 32, letterSpacing: 6, color: d.c}}>CENÁRIO {k + 1}</div>
          <div style={{fontFamily: MONT, fontWeight: 900, fontSize: 50, color: "white", textTransform: "uppercase"}}>{d.n}</div>
          <div style={{fontFamily: MONT, fontWeight: 700, fontSize: 34, color: "white", opacity: 0.85, textAlign: "center"}}>{d.d}</div>
        </div>;
      })}
    </AbsoluteFill>
  );
};
