/* Mosaico 2x2 do Brasil do Futuro (o mesmo do Radar). Usado no vídeo de Minaçu (terras raras).
   Depende de: MONT (fonte 'Barlow Condensed'), f (segundos -> frames) e COR.ouro do projeto. Exemplo:
   <Mosaico4 cred="Fotos: ..." itens={[{img: "acervo/celular.jpg", leg: "Celular", at: r(169.56)}, {v: "videos/x.mp4", vde: 3, leg: "Fone", at: r(170.5)}, ...]} /> */
import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, Sequence, spring, useCurrentFrame, useVideoConfig, staticFile} from "remotion";
import {MONT, f} from "./lib";
import {COR} from "./geo";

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

