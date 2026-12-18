/* Brasil do Futuro — Minaçu e as terras raras. LONGO 1920x1080, narração contínua (voz do usuário via CapCut). */
import React from "react";
import {AbsoluteFill, Audio, interpolate, staticFile, Sequence} from "remotion";
import {Grain, f, TEMA} from "./lib";
TEMA.cor = "#f6c847"; TEMA.escuro = "#0b3d2e"; TEMA.claro = "#fff3c4";
import {Cenas} from "./cenas";
import {T, TOTAL as TOTAL_} from "./tempo";

export {LARGURA, ALTURA, TOTAL} from "./tempo";

const Music: React.FC<{file: string; from: number; to: number; startAt?: number; vol?: number}> = ({file, from, to, startAt = 0, vol = 0.08}) => {
  const len = f(to) - f(from);
  return (
    <Sequence from={f(from)} durationInFrames={len} layout="none">
      <Audio src={staticFile(`musica/${file}`)} startFrom={f(startAt)}
        volume={(fr) => vol * interpolate(fr, [0, 45, len - 60, len], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})} />
    </Sequence>
  );
};
const Fx: React.FC<{n: string; at: number; v?: number}> = ({n, at, v = 0.3}) => (
  <Sequence from={Math.max(0, f(at))} layout="none"><Audio src={staticFile(`audio/${n}.wav`)} volume={v} /></Sequence>
);
/** volume que deixa a faixa em ~-37 LUFS (voz em -16): 21 LU abaixo; nunca acima de 0,10 */
const vol = (lufs: number) => Math.min(0.1, Math.pow(10, (-37 - lufs) / 20));

export const TRILHA: [string, number, number, number, number][] = [
  // arquivo, LUFS medido, de, até, início dentro da faixa
  ["Intended_Force.mp3", -21.4, 0, 111.5, 0],
  ["Revival.mp3", -15.4, 110.5, 288.8, 0],
  ["Stratosphere.mp3", -14.8, 287.8, 349.8, 0],
  ["Revival.mp3", -15.4, 348.8, 461.4, 420],
  ["Consort_for_Brass.mp3", -11.7, 460.4, 510.8, 0],
  ["Revival.mp3", -15.4, 509.8, 690.0, 700],
  ["Thaxted.mp3", -16.0, 689.0, 766.7, 50],
];
const CHICOTES = [49.0, 136.4, 288.3, 460.8, 571.0];
export const FX: [string, number, number?][] = [
  ["impacto", 0.05, 0.3], ["whoosh", 8.5, 0.25], ["whoosh", 15.0, 0.3], ["pop", 26.78, 0.15], ["pop", 28.42, 0.15], ["pop", 30.98, 0.15], ["impacto", 35.8, 0.35],
  ["whoosh", 40.0, 0.2], ["pop", 71.16, 0.12], ["pop", 71.94, 0.12], ["pop", 72.66, 0.12], ["impacto", 104.0, 0.25], ["impacto", 139.88, 0.25],
  ["tick", 155.62, 0.2], ["tick", 156.82, 0.2], ["tick", 158.14, 0.2], ["tick", 159.34, 0.2], ["pop", 169.56, 0.12], ["pop", 170.5, 0.12], ["pop", 171.8, 0.12],
  ["pop", 174.0, 0.12], ["pop", 175.8, 0.12], ["pop", 177.28, 0.12], ["pop", 177.94, 0.12], ["riser", 205.6, 0.18], ["impacto", 257.26, 0.25], ["impacto", 272.98, 0.25],
  ["impacto", 280.12, 0.25], ["impacto", 293.5, 0.25], ["impacto", 301.86, 0.25], ["tick", 313.3, 0.2], ["tick", 315.66, 0.2], ["tick", 319.58, 0.2],
  ["impacto", 329.26, 0.25], ["impacto", 337.34, 0.3], ["pop", 344.68, 0.15], ["pop", 345.96, 0.15], ["impacto", 359.6, 0.25], ["impacto", 376.58, 0.35],
  ["tick", 382.5, 0.2], ["tick", 384.06, 0.2], ["tick", 385.38, 0.2], ["tick", 389.14, 0.2], ["impacto", 396.92, 0.3], ["whoosh", 398.4, 0.2], ["impacto", 404.18, 0.3],
  ["whoosh", 404.92, 0.15], ["whoosh", 405.66, 0.15], ["whoosh", 406.18, 0.15], ["impacto", 443.86, 0.2], ["impacto", 447.84, 0.2], ["riser", 451.4, 0.15],
  ["impacto", 455.4, 0.3], ["whoosh", 481.6, 0.2], ["impacto", 497.44, 0.25], ["impacto", 508.06, 0.2], ["impacto", 537.95, 0.3], ["tick", 546.3, 0.2],
  ["tick", 549.0, 0.2], ["tick", 562.94, 0.2], ["tick", 567.7, 0.2], ["pop", 575.62, 0.12], ["pop", 581.78, 0.12], ["pop", 582.52, 0.12], ["pop", 583.52, 0.12],
  ["impacto", 650.0, 0.25], ["impacto", 687.72, 0.25], ["impacto", 710.96, 0.3], ["impacto", 739.34, 0.25], ["pop", 756.0, 0.15],
  ...CHICOTES.map((t) => ["chicote", t, 0.35] as [string, number, number]),
];
const Som: React.FC = () => (
  <>
    <Audio src={staticFile("audio/narracao.wav")} />
    {TRILHA.map(([a, l, de, ate, ini], k) => <Music key={k} file={a} vol={vol(l)} from={T(de)} to={Math.min(T(ate), TOTAL_)} startAt={ini} />)}
    {FX.map(([n, at, v], k) => <Fx key={"fx" + k} n={n} at={T(at)} v={v ?? 0.25} />)}
  </>
);
export const Video: React.FC = () => (
  <AbsoluteFill style={{background: "black"}}>
    <Cenas />
    <Grain />
    <Som />
  </AbsoluteFill>
);
