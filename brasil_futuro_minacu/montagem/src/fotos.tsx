/* Fotos livres (Wikimedia Commons) com crédito na tela — créditos gerados de public/acervo/meta.json */
import React from "react";
import {AbsoluteFill} from "remotion";
import {KB} from "./lib";
import {Credito} from "./geo";
import CRED from "./creditos.json";

const C = CRED as Record<string, string>;
export type K = "nautilus" | "auer" | "camisa" | "guarapari" | "monazita_areia" | "ima_esferas" | "ree_oxidos" | "stf" | "monazita" | "xi" | "trump" | "planalto" | "bandeira" | "krumholz" | "krumholz_lab" | "senai_predio" | "senai_lab1" | "senai_lab2" | "stf2" | "bandeira2" | "praia" | "camisa2" | "monazita2";
export const Ft: React.FC<{k: K; z?: [number, number]; x?: [number, number]; y?: [number, number]; fit?: "cover" | "contain"; pos?: string}> = ({k, z = [1.04, 1.16], x, y, fit, pos}) => (
  <>
    <AbsoluteFill style={{filter: "brightness(1.04) contrast(1.05) saturate(1.1)"}}>
      <KB s={`acervo/${k}.jpg`} z={z} x={x} y={y} dark={0.04} fit={fit} pos={pos} />
    </AbsoluteFill>
    <Credito t={C[k] ?? "Foto: Wikimedia Commons"} />
  </>
);
