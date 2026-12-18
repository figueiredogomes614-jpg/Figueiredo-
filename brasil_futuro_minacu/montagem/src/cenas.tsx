/* Brasil do Futuro — A descoberta em Goiás que EUA e China DISPUTAM. Narração contínua 0 → 763,76 s.
   Regras: texto entra na palavra; nunca texto sobre texto; chicote dourado só na troca de capítulo; botão de inscrição 4x (≥2,5 min entre eles). */
import React from "react";
import {Sequence} from "remotion";
import {Geo, Pin, Tag, Rota, GeoTxt, Etapas, Credito} from "./geo";
import {Sc, rr, W, H, T} from "./tempo";
import {Numero, Tempo, Ja, De} from "./util";
import {Ft} from "./fotos";
import {Faixa, Itens, PinCartao, Mosaico, Janela} from "./extra2d";
import {Comentario} from "./tunel2d";
import {f, Flash, Clip, KB} from "./lib";
import {BotaoInscrever} from "./BotaoInscrever";
import {FundoV, Chicote, CapTitulo, Tabela, Argila, Gemeos, DuasRoscas, Pilha, Xis, Brilho, Frio, Desce} from "./minacu2d";

type P = [number, number];
const PE: P = [-13.499, -48.517], SAMA: P = [-13.526, -48.243], CID: P = [-13.53, -48.216], CANA: P = [-13.66, -48.1], MESA: P = [-13.88, -48.43];
const WAS: P = [38.9, -77.04], PEQ: P = [39.9, 116.4], SULCHINA: P = [25.8, 114.9], ALEM: P = [51, 10.4], JAP: P = [36.2, 138.2], CAN: P = [56, -78];
const PRADO: P = [-17.34, -39.22], GUARA: P = [-20.67, -40.5], HAMB: P = [53.55, 10.0], LAGOA: P = [-19.63, -43.89];
const MIN: P = [-13.53, -48.22];
const CRED_SV = "Imagens: Serra Verde (divulgação)";
const VERM = "#E5484D", AZUL = "#5fb3ff";

const BOT = (de: number) => <Sequence from={f(T(de))} durationInFrames={180} layout="none"><BotaoInscrever canal="futuro" /></Sequence>;
const CHI = (de: number) => <Sequence from={f(T(de))} durationInFrames={24} layout="none"><Chicote /></Sequence>;
const TG = (t: string, at: number, sub?: string) => <Tag t={t} sub={sub} x={W * 0.05} y={H * 0.84} at={at} size={44} />;
const TGtop = (t: string, at: number, sub?: string) => <Tag t={t} sub={sub} x={W * 0.05} y={H * 0.13} at={at} size={44} />;

export const Cenas: React.FC = () => {
  let r: (t: number) => number;
  return (
    <>
      {/* ================= CAP. 1 (abertura) ================= */}
      {(r = rr(0), null)}
      <Sc a={0} b={8.76}>
        <Clip s="videos/serra_verde.mp4" de={0} z={[1.0, 1.06]} />
        <Credito t={CRED_SV} />
        <Ja ate={r(2.7)}><Faixa t="OUTUBRO DE 2026" at={r(0.05)} y={H * 0.16} size={96} /></Ja>
        <De de={r(2.8)}><Ja ate={r(4.2)}>{TG("Norte de Goiás", r(2.8), "mina de terras raras")}</Ja></De>
        <Janela at={r(3.72)} v="videos/porto.mp4" vde={3} leg="Primeira carga" cred="Vídeo: Filming Cork (CC BY 4.0) / Wikimedia Commons" />
        <De de={r(4.3)}>{TG("Primeira carga em escala comercial", r(4.32))}</De>
      </Sc>
      {(r = rr(8.76), null)}
      <Sc a={8.76} b={15.16}>
        <Geo m="mundo2" cams={[{t: 0, lat: 14, lon: -62, z: 2.5}, {t: 6.4, lat: 15, lon: -62, z: 2.7}]}>
          <Pin p={MIN} at={r(8.8)} t="Minaçu (GO)" lado="e" />
          <Pin p={WAS} at={r(11.8)} t="🇺🇸 EUA" />
          <Rota a={MIN} b={WAS} at={r(11.9)} dur={1.4} />
          <PinCartao p={WAS} at={r(11.16)} img="acervo/trump.jpg" leg="Governo Trump" cred="Foto: Daniel Torok / Casa Branca (domínio público)" canto="ne" />
        </Geo>
        <De de={r(13.72)}><Faixa t="CONTRATO DE 15 ANOS" sub="comprador montado com dinheiro do governo dos EUA" at={r(13.72)} y={H * 0.64} size={70} /></De>
      </Sc>
      {/* MARCA 1: descida do espaço até Minaçu */}
      {(r = rr(15.16), null)}
      <Sc a={15.16} b={26.6}>
        <Desce camadas={["brasil", "goias", "lagos", "minacu"]} path={[
          {t: 0, lat: -14, lon: -52, span: 60}, {t: 2.6, lat: -14.2, lon: -48.6, span: 12}, {t: 5.2, lat: -13.6, lon: -48.35, span: 1.6}, {t: 7.6, lat: -13.51, lon: -48.33, span: 0.5}, {t: 11.5, lat: -13.51, lon: -48.33, span: 0.42}]}>
          <Pin p={CID} at={r(15.98)} t="Minaçu" sub="norte de Goiás" />
          <PinCartao p={CID} at={r(16.2)} img="acervo/minacu1.jpg" leg="Minaçu (GO)" cred="Foto: EditorGoiano (CC BY-SA 4.0) / Wikimedia Commons" canto="nw" />
        </Desce>
        <De de={r(16.98)}><Ja ate={r(21.9)}>{TG("27 mil habitantes · 500 km de Goiânia", r(16.98))}</Ja></De>
        <De de={r(22.0)}>{TG("“Os dias contados”", r(22.06), "há poucos anos")}</De>
      </Sc>
      {(r = rr(26.6), null)}
      <Sc a={26.6} b={32.14}>
        <Mosaico cred="Fotos: Wikimedia Commons (licenças livres)" itens={[
          {img: "acervo/carro_eletrico.jpg", leg: "Carro elétrico", at: r(26.78)},
          {img: "acervo/turbina.jpg", leg: "Turbina de vento", at: r(28.42)},
          {img: "acervo/missil.jpg", leg: "Míssil", at: r(30.98)}]} />
      </Sc>
      {(r = rr(32.14), null)}
      <Sc a={32.14} b={35.8}>
        <Geo m="mundo2" cams={[{t: 0, lat: 30, lon: 105, z: 3.2}, {t: 3.7, lat: 30, lon: 106, z: 3.6}]}>
          <Pin p={PEQ} at={r(34.28)} t="🇨🇳 China" cor={VERM} />
        </Geo>
        {TGtop("Hoje: quase tudo depende da China", r(32.3))}
      </Sc>
      {(r = rr(35.8), null)}
      <Sc a={35.8} b={38.8}>
        <FundoV><Numero ate={2} at={r(35.8)} dur={0.5} sufixo="ª" sub="maior reserva do planeta" size={300} caixa /></FundoV>
        <Flash at={r(35.8)} color="#fff3c4" />
      </Sc>
      {(r = rr(38.8), null)}
      <Sc a={38.8} b={42.78}>
        <Geo m="mundo2" cams={[{t: 0, lat: 12, lon: 20, z: 1.55}, {t: 4, lat: 12, lon: 20, z: 1.62}]}>
          <Pin p={WAS} at={r(38.92)} t="Washington" />
          <Pin p={PEQ} at={r(39.4)} t="Pequim" cor={VERM} lado="e" />
          <Rota a={WAS} b={MIN} at={r(40.1)} dur={1.2} />
          <Rota a={PEQ} b={MIN} at={r(40.1)} dur={1.4} cor={VERM} />
          <Brilho p={MIN} at={r(41.2)} />
          <PinCartao p={PEQ} at={r(39.7)} img="acervo/xi.jpg" leg="Pequim · governo chinês" cred="Foto: Palácio do Planalto (CC BY 2.0)" canto="se" />
        </Geo>
      </Sc>
      {(r = rr(42.78), null)}
      <Sc a={42.78} b={49.24}>
        <Clip s="videos/mineracao1.mp4" de={45} z={[1.02, 1.1]} />
      </Sc>
      {BOT(43.0)}

      {CHI(49.0)}
      {(r = rr(49.24), null)}
      <Sc a={49.24} b={54.66}>
        <Geo m="minacu" cams={[{t: 0, lat: -13.52, lon: -48.25, z: 3.0}, {t: 5.5, lat: -13.525, lon: -48.24, z: 3.6}]} />
        <CapTitulo n={1} t="A cidade que quase parou" dur={5.3} />
      </Sc>
      {(r = rr(54.66), null)}
      <Sc a={54.66} b={63.16}>
        <Geo m="minacu" cams={[{t: 0, lat: -13.525, lon: -48.235, z: 3.6}, {t: 8.5, lat: -13.525, lon: -48.235, z: 4.4}]}>
          <Pin p={CID} at={r(55.0)} t="Minaçu" />
          <PinCartao p={CID} at={r(55.3)} img="acervo/minacu1.jpg" leg="Minaçu (GO)" cred="Foto: EditorGoiano (CC BY-SA 4.0) / Wikimedia Commons" canto="ne" />
        </Geo>
        <De de={r(58.42)}><Faixa t="MINA + AÇU" sub="“açu”: grande, em tupi" at={r(58.42)} y={H * 0.8} size={110} /></De>
      </Sc>
      {(r = rr(63.16), null)}
      <Sc a={63.16} b={70.38}>
        <Geo m="minacu" cams={[{t: 0, lat: -13.526, lon: -48.243, z: 4.6}, {t: 7.3, lat: -13.526, lon: -48.243, z: 5.6}]}>
          <Pin p={SAMA} at={r(63.72)} t="Mina de Cana Brava · 1962" sub="uma das maiores de amianto do mundo" lado="e" />
          <PinCartao p={SAMA} at={r(66.5)} img="acervo/amianto.jpg" leg="Amianto (crisotila)" cred="Foto: Wikimedia Commons" canto="se" />
        </Geo>
      </Sc>
      {(r = rr(70.38), null)}
      <Sc a={70.38} b={78.84}>
        <Clip s="videos/mineracao1.mp4" de={62.3} z={[1.02, 1.1]} dark={0.25} />
        <Ja ate={r(77.9)}><Itens y={H * 0.3} itens={[{t: "ESTRADA", at: r(71.16)}, {t: "COMÉRCIO", at: r(71.94)}, {t: "ESCOLA", at: r(72.66)}]} /></Ja>
        <De de={r(78.06)}><Faixa t="⚠️ O AMIANTO FAZ MAL À SAÚDE" at={r(78.06)} y={H * 0.5} size={72} cor="#ffd0d0" /></De>
      </Sc>
      {(r = rr(78.84), null)}
      <Sc a={78.84} b={84.18}>
        <Ft k="stf" z={[1.02, 1.12]} />
        {TG("2017: STF proíbe o amianto no país", r(79.16))}
      </Sc>
      {(r = rr(84.18), null)}
      <Sc a={84.18} b={93.96}>
        <>{<Clip s="videos/mineracao1.mp4" de={35} z={[1.02, 1.1]} dark={0.6} />}
          <Etapas itens={[{t: "STF proíbe (2017)", at: r(84.3)}, {t: "Goiás: lei só para exportar", at: r(85.4)}, {t: "STF derruba a lei", at: r(88.78)}, {t: "Prazo de 5 anos", at: r(91.66)}]} />
        </>
      </Sc>
      {(r = rr(93.96), null)}
      <Sc a={93.96} b={100.44}>
        <Clip s="videos/mineracao1.mp4" de={18} z={[1.02, 1.1]} />
        {TG("Mineração em ritmo menor, fim marcado", r(94.2))}
      </Sc>
      {(r = rr(100.44), null)}
      <Sc a={100.44} b={107.34}>
        <Clip s="videos/usina1.mp4" de={92.4} z={[1.02, 1.1]} dark={0.6} /><Numero ate={400} at={r(104.0)} dur={1.0} prefixo="~" sub="trabalhadores demitidos" size={240} />
        {TGtop("2019: a extração parou", r(100.6))}
      </Sc>
      {(r = rr(107.34), null)}
      <Sc a={107.34} b={113.26}>
        <Frio><Geo m="minacu" cams={[{t: 0, lat: -13.53, lon: -48.216, z: 5.5}, {t: 6, lat: -13.53, lon: -48.216, z: 6.3}]} /></Frio>
        <De de={r(111.34)}><Faixa t="“CIDADE FANTASMA”" sub="relato de um comerciante à BBC News Brasil" at={r(111.34)} y={H * 0.5} size={100} /></De>
      </Sc>
      {(r = rr(113.26), null)}
      <Sc a={113.26} b={131.32}>
        <Geo m="lagos" cams={[{t: 0, lat: -13.72, lon: -48.38, z: 1.0}, {t: 18, lat: -13.72, lon: -48.36, z: 1.06}]}>
          <Pin p={CID} at={r(113.5)} t="Minaçu" />
          <Pin p={MESA} at={r(117.84)} t="Lago de Serra da Mesa" lado="e" />
          <Pin p={CANA} at={r(118.6)} t="Lago de Cana Brava" lado="e" />
          <PinCartao p={CANA} at={r(118.9)} ate={r(124.4)} img="acervo/lago_cana.jpg" leg="Lago de Cana Brava" cred="Foto: EditorGoiano (CC0) / Wikimedia Commons" canto="se" />
          <PinCartao p={MESA} at={r(124.56)} ate={r(131.2)} img="acervo/lago_serra.jpg" leg="Lago de Serra da Mesa" cred="Foto: Robson Romeiro (CC BY-SA 4.0) / Wikimedia Commons" canto="se" />
        </Geo>
        <De de={r(120.96)}><Ja ate={r(124.4)}>{TGtop("Serra da Mesa: o maior do Brasil em volume de água", r(120.96))}</Ja></De>
        <De de={r(128.06)}>{TGtop("Mas o turismo sozinho não paga a conta", r(128.06))}</De>
      </Sc>
      {(r = rr(131.32), null)}
      <Sc a={131.32} b={136.6}>
        <Desce camadas={["minacu", "pelaema"]} path={[{t: 0, lat: -13.51, lon: -48.33, span: 0.5}, {t: 4.4, lat: -13.498, lon: -48.51, span: 0.09}, {t: 5.3, lat: -13.498, lon: -48.51, span: 0.085}]}>
          <Pin p={CID} at={r(131.5)} t="Centro" />
        </Desce>
        <De de={r(133.4)}>{TG("Argila avermelhada", r(133.4), "parece terra comum")}</De>
      </Sc>

      {/* ================= CAP. 2 ================= */}
      {CHI(136.4)}
      {(r = rr(136.6), null)}
      <Sc a={136.6} b={139.7}>
        <Geo m="pelaema" cams={[{t: 0, lat: -13.498, lon: -48.51, z: 2.0}, {t: 3.1, lat: -13.498, lon: -48.51, z: 2.3}]} />
        <CapTitulo n={2} t="O tesouro na argila" dur={3.1} />
      </Sc>
      {(r = rr(139.7), null)}
      <Sc a={139.7} b={146.62}>
        <Tabela rarasAt={r(139.88)} />
        <Ja ate={r(141.7)}>{TGtop("17 elementos químicos", r(139.88))}</Ja>
        <De de={r(141.84)}>{TGtop("O nome engana: não são tão raras", r(141.84))}</De>
      </Sc>
      {(r = rr(146.62), null)}
      <Sc a={146.62} b={152.64}>
        <Clip s="videos/usina1.mp4" de={35} z={[1.02, 1.1]} dark={0.15} />
        <De de={r(150.3)}>{TGtop("O difícil: separar um do outro", r(150.3))}</De>
      </Sc>
      {(r = rr(152.64), null)}
      <Sc a={152.64} b={160.44}>
        <Tabela rarasAt={r(152.0)} ouro={[{s: "Nd", at: r(155.62)}, {s: "Pr", at: r(156.82)}, {s: "Dy", at: r(158.14)}, {s: "Tb", at: r(159.34)}]} apagaOutras={r(152.7)} />
        {TGtop("Quatro valem ouro para a indústria", r(152.64))}
      </Sc>
      {(r = rr(160.44), null)}
      <Sc a={160.44} b={168.36}>
        <Ft k="ima_esferas" z={[1.02, 1.14]} />
        {TG("O ímã mais forte que existe", r(160.6))}
        <De de={r(164.08)}>{TGtop("Do tamanho de uma moeda", r(164.08), "segura muitas vezes o próprio peso")}</De>
      </Sc>
      {(r = rr(168.36), null)}
      <Sc a={168.36} b={175.66}>
        <Mosaico cred="Fotos: Wikimedia Commons (licenças livres)" itens={[
          {img: "acervo/celular.jpg", leg: "Celular", at: r(169.56)},
          {img: "acervo/fone.jpg", leg: "Fone", at: r(170.5)},
          {img: "acervo/carro_eletrico2.jpg", leg: "Carro elétrico", at: r(171.8)},
          {img: "acervo/turbina2.jpg", leg: "Turbina eólica", at: r(174.0)}]} />
      </Sc>
      {(r = rr(175.66), null)}
      <Sc a={175.66} b={183.42}>
        <Mosaico cred="Fotos: Wikimedia Commons (licenças livres)" itens={[
          {img: "acervo/radar.jpg", leg: "Radares", at: r(175.8)},
          {img: "acervo/drone.jpg", leg: "Drones", at: r(177.28)},
          {img: "acervo/missil2.jpg", leg: "Mísseis", at: r(177.94)}]} />
        <De de={r(179.0)}><Faixa t="QUEM CONTROLA O ÍMÃ CONTROLA A ECONOMIA DO SÉCULO" at={r(179.0)} y={H * 0.86} size={50} /></De>
      </Sc>
      {(r = rr(183.42), null)}
      <Sc a={183.42} b={192.8}>
        <Clip s="videos/usina1.mp4" de={18.6} z={[1.02, 1.1]} dark={0.2} />
        <Janela at={r(183.7)} img="acervo/disprosio.jpg" leg="Disprósio (metal)" cred="Foto: Images of Elements (CC BY 3.0)" Wc={560} />
        <Ja ate={r(186.6)}>{TGtop("Disprósio e térbio: os mais difíceis", r(183.7))}</Ja>
        <De de={r(186.74)}><Ja ate={r(189.9)}>{TGtop("Terras raras PESADAS", r(186.74))}</Ja></De>
        <De de={r(190.02)}>{TGtop("Minaçu tem de sobra", r(190.02))}</De>
      </Sc>
      {(r = rr(192.8), null)}
      <Sc a={192.8} b={198.38}>
        <Geo m="pelaema" cams={[{t: 0, lat: -13.5, lon: -48.5, z: 1.0}, {t: 5.6, lat: -13.498, lon: -48.513, z: 2.4}]}>
          <Pin p={PE} at={r(194.36)} t="Pela Ema" sub="o depósito de Minaçu" />
          <PinCartao p={PE} at={r(194.6)} v="serra_verde" vde={11} leg="Usina da Serra Verde" cred={CRED_SV} canto="ne" />
        </Geo>
        <De de={r(197.14)}>{TG("Argila iônica", r(197.14))}</De>
      </Sc>
      {/* MARCA 4: argila iônica */}
      {(r = rr(198.38), null)}
      <Sc a={198.38} b={210.46}>
        <Argila grudaAt={r(199.5)} rochaAt={r(204.02)} lavaAt={r(207.56)} />
      </Sc>
      {(r = rr(210.46), null)}
      <Sc a={210.46} b={219.84}>
        <Geo m="mundo2" cams={[{t: 0, lat: 20, lon: 100, z: 4.0}, {t: 9.4, lat: 22, lon: 108, z: 5.0}]}>
          <Pin p={SULCHINA} at={r(212.48)} t="Sul da China" sub="mesmo tipo de argila" cor={VERM} />
        </Geo>
        <De de={r(217.0)}>{TG("Fora da Ásia: muito difícil de achar", r(217.0))}</De>
      </Sc>
      {(r = rr(219.84), null)}
      <Sc a={219.84} b={225.7}>
        <Clip s="videos/serra_verde.mp4" de={8.76} z={[1.0, 1.06]} />
        <Credito t={CRED_SV} />
        {TG("Serra Verde", r(220.4), "empresa que explora Pela Ema")}
      </Sc>
      {(r = rr(225.7), null)}
      <Sc a={225.7} b={233.5}>
        <Geo m="pelaema" cams={[{t: 0, lat: -13.497, lon: -48.52, z: 1.9}, {t: 13.3, lat: -13.497, lon: -48.51, z: 2.6}]}>
          <Pin p={PE} at={r(225.8)} t="Pela Ema" sub="Minaçu (GO)" />
        </Geo>
        <De de={r(224.0)}><Ja ate={r(228.3)}>{TGtop("Quase 14 anos: da pesquisa à mina", r(224.22))}</Ja></De>
        <De de={r(229.94)}><Ja ate={r(233.5)}>{TGtop("Produção comercial: janeiro de 2024", r(229.94))}</Ja></De>
      </Sc>
      {(r = rr(233.5), null)}
      <Sc a={233.5} b={238.98}>
        <Clip s="videos/usina1.mp4" de={86.3} z={[1.02, 1.1]} />
        {TGtop("Única em grande escala fora da Ásia", r(233.62), "dos 4 elementos do ímã · segundo a empresa")}
      </Sc>
      {(r = rr(238.98), null)}
      <Sc a={238.98} b={245.48}>
        <>{<Clip s="videos/usina1.mp4" de={52.5} z={[1.02, 1.1]} dark={0.6} />}
          <Etapas itens={[{t: "Argila", at: r(239.0)}, {t: "Pó (concentrado)", at: r(239.6)}, {t: "Separação", at: r(242.9)}, {t: "Metal", at: r(243.6)}, {t: "Ímã", at: r(244.2)}]} />
        </>
        {TGtop("Minaçu está aqui: o pó", r(240.4))}
      </Sc>
      {(r = rr(245.48), null)}
      <Sc a={245.48} b={255.22}>
        <Gemeos chinaAt={r(250.6)} precoAt={r(254.26)} />
      </Sc>
      {(r = rr(255.22), null)}
      <Sc a={255.22} b={267.44}>
        <Clip s="videos/mineracao1.mp4" de={70.5} z={[1.02, 1.1]} dark={0.5} />
        <Ja ate={r(264.3)}><Numero ate={4000} at={r(257.26)} dur={1.2} sub="toneladas de óxidos por ano · meta para 2027" size={200} /></Ja>
        <De de={r(264.44)}>{TG("Parece pouco perto de uma safra de soja…", r(264.44))}</De>
      </Sc>
      {(r = rr(267.44), null)}
      <Sc a={267.44} b={273.88}>
        <Ja ate={r(272.9)}><Tabela rarasAt={r(267.44)} ouro={[{s: "Tb", at: r(267.6)}]} apagaOutras={r(267.6)} /></Ja>
        <De de={r(272.9)}><FundoV><Numero ate={2000} at={r(272.98)} dur={0.9} prefixo="+US$ " sub="por quilo de térbio · preço mínimo do contrato" size={170} caixa /></FundoV></De>
      </Sc>
      {(r = rr(273.88), null)}
      <Sc a={273.88} b={283.5}>
        <Geo m="mundo2" cams={[{t: 0, lat: 8, lon: 35, z: 1.6}, {t: 14.6, lat: 8, lon: 35, z: 1.7}]}>
          <Pin p={MIN} at={r(274.0)} t="Minaçu" lado="e" />
          <Pin p={PEQ} at={r(278.54)} t="Clientes chineses" cor={VERM} lado="e" />
          <Rota a={MIN} b={PEQ} at={r(278.54)} dur={1.3} cor={VERM} />
          <Xis p={[10, 40]} at={r(280.12)} t="Contratos encerrados · dez/2025" />
        </Geo>
      </Sc>
      {(r = rr(283.5), null)}
      <Sc a={283.5} b={288.5}>
        <Clip s="videos/mineracao1.mp4" de={12} z={[1.02, 1.1]} />
        {TG("O motivo está do outro lado do mundo", r(283.9))}
      </Sc>

      {/* ================= CAP. 3 ================= */}
      {CHI(288.3)}
      {(r = rr(288.5), null)}
      <Sc a={288.5} b={291.6}>
        <Geo m="mundo2" cams={[{t: 0, lat: 12, lon: 20, z: 1.55}, {t: 3.1, lat: 12, lon: 20, z: 1.65}]} />
        <CapTitulo n={3} t="O mundo de olho em Goiás" dur={3.1} />
      </Sc>
      {(r = rr(291.6), null)}
      <Sc a={291.6} b={306.62}>
        <DuasRoscas a={{pct: 70, at: r(293.5), rot: "MINERAÇÃO", sub: "2025 · Serviço Geológico dos EUA"}} b={{pct: 90, at: r(301.86), rot: "SEPARAÇÃO E REFINO", sub: "Agência Internacional de Energia"}} />
      </Sc>
      {(r = rr(306.62), null)}
      <Sc a={306.62} b={313.2}>
        <Ft k="xi" z={[1.02, 1.1]} pos="50% 25%" />
        {TG("Xi Jinping · presidente da China", r(306.7))}
        <De de={r(306.9)}>{TGtop("Abril de 2025: controle sobre 7 terras raras", r(306.9), "entre elas disprósio e térbio")}</De>
      </Sc>
      {(r = rr(313.2), null)}
      <Sc a={313.2} b={324.46}>
        <>{<Clip s="videos/mineracao1.mp4" de={0.5} z={[1.02, 1.1]} dark={0.6} />}
          <Tempo itens={[{ano: "ABR/25", t: "7 terras raras sob controle", at: r(313.3)}, {ano: "OUT/25", t: "lista ampliada", at: r(315.66)}, {ano: "NOV/25", t: "parte suspensa por 1 ano", at: r(319.58)}]} />
        </>
        <De de={r(322.76)}>{TGtop("As regras de abril continuam valendo", r(322.76))}</De>
      </Sc>
      {(r = rr(324.46), null)}
      <Sc a={324.46} b={331.98}>
        <Mosaico cred="Fotos: Wikimedia Commons / Força Aérea dos EUA" itens={[
          {img: "acervo/fabrica_carro.jpg", leg: "Carro · Alemanha", at: r(325.78)},
          {img: "acervo/f35.jpg", leg: "Caça · EUA", at: r(326.64)}]} />
        <Flash at={r(329.26)} color="#ff4040" />
        <De de={r(330.08)}><Faixa t="SEM ÍMÃ, A LINHA DE MONTAGEM PARA" at={r(330.08)} y={H * 0.88} size={60} cor="#ffd0d0" /></De>
      </Sc>
      {(r = rr(331.98), null)}
      <Sc a={331.98} b={337.3}>
        <Ft k="trump" z={[1.02, 1.1]} pos="50% 25%" />
        {TG("Donald Trump · presidente dos EUA", r(332.1))}
        <De de={r(334.02)}>{TGtop("Os americanos olham para o Cerrado", r(334.02))}</De>
      </Sc>
      {(r = rr(337.3), null)}
      <Sc a={337.3} b={348.24}>
        <FundoV>
          <Ja ate={r(344.6)}><Numero ate={750} at={r(337.34)} dur={1.0} prefixo="US$ " sufixo=" mi" sub="do Departamento de Guerra dos EUA" size={180} w={1100} caixa /></Ja>
          <De de={r(344.6)}><Itens y={H * 0.36} itens={[{t: "ACORDO DE 15 ANOS", at: r(344.68)}, {t: "100% DA 1ª FASE", at: r(345.96)}]} size={70} /></De>
        </FundoV>
        <Janela at={r(337.6)} ate={r(344.6)} v="videos/mineracao1.mp4" vde={51.6} leg="Comprar toda a produção" cred="Imagem ilustrativa" y={260} />
      </Sc>
      {(r = rr(348.24), null)}
      <Sc a={348.24} b={354.7}>
        <Tabela rarasAt={r(348.24)} pesadasAt={r(352.0)} />
        {TGtop("Preço mínimo garantido", r(348.4), "pela primeira vez no mercado · segundo a empresa")}
      </Sc>
      {(r = rr(354.7), null)}
      <Sc a={354.7} b={364.7}>
        <FundoV><Tag t="Agência de financiamento dos EUA" x={W * 0.05} y={H * 0.13} at={r(355.6)} size={44} /><Numero ate={565} at={r(359.6)} dur={1.0} prefixo="US$ " sufixo=" mi" sub="empréstimo para ampliar a mina" size={180} w={1100} caixa /></FundoV>
        <Janela at={r(357.0)} v="videos/usina1.mp4" vde={59.3} leg="Ampliar a mina" cred="Imagem ilustrativa" y={260} />
      </Sc>
      {BOT(356.0)}
      {(r = rr(364.7), null)}
      <Sc a={364.7} b={382.4}>
        <FundoV>
          <Ja ate={r(374.7)}><Faixa t="20 DE ABRIL DE 2026" sub="USA Rare Earth fecha acordo para comprar a Serra Verde" at={r(365.94)} y={H * 0.45} size={80} w={1100} /></Ja>
          <De de={r(374.82)}><Numero de={0} ate={2.8} dec={1} at={r(376.58)} dur={1.0} prefixo="US$ " sufixo=" bi" sub="parte em dinheiro, parte em ações" size={180} w={1100} caixa /></De>
        </FundoV>
        <Janela at={r(366.2)} ate={r(372.6)} v="videos/usina1.mp4" vde={0} leg="Usina de beneficiamento" cred="Imagem ilustrativa" y={260} />
        <Janela at={r(372.9)} v="videos/serra_verde.mp4" vde={2} leg="Serra Verde · Minaçu (GO)" cred={CRED_SV} y={260} />
      </Sc>
      {(r = rr(382.4), null)}
      <Sc a={382.4} b={391.66}>
        <>{<Clip s="videos/mineracao1.mp4" de={89.6} z={[1.02, 1.1]} dark={0.6} />}
          <Tempo itens={[{ano: "ABR", t: "acordo de compra", at: r(382.5)}, {ano: "SET", t: "compra concluída", at: r(384.06)}, {ano: "OUT", t: "1ºs carregamentos", at: r(385.38)}, {ano: "NOV", t: "1ºs pagamentos", at: r(389.14)}]} />
        </>
        {TGtop("2026", r(382.5))}
      </Sc>
      {/* MARCA 2: a ordem dos fatos */}
      {(r = rr(391.66), null)}
      <Sc a={391.66} b={412.86}>
        <Geo m="mundo2" cams={[{t: 0, lat: 15, lon: 30, z: 1.5}, {t: 21, lat: 15, lon: 30, z: 1.56}]}>
          <Xis p={SULCHINA} at={r(396.92)} t="🇨🇳 Fecha a torneira" />
          <Rota a={WAS} b={MIN} at={r(398.42)} dur={1.4} t="🇺🇸 EUA" />
          <Brilho p={MIN} at={r(404.18)} />
          <Pin p={MIN} at={r(404.18)} t="Goiás" lado="e" />
          <Rota a={ALEM} b={MIN} at={r(404.92)} dur={1.2} cor={AZUL} />
          <Rota a={JAP} b={MIN} at={r(405.66)} dur={1.4} cor={AZUL} />
          <Rota a={CAN} b={MIN} at={r(406.18)} dur={1.3} cor={AZUL} />
          <GeoTxt p={[56, 12]} t="EUROPA" at={r(404.92)} size={30} />
          <GeoTxt p={[47, 131]} t="JAPÃO" at={r(405.66)} size={30} />
          <GeoTxt p={[62, -72]} t="CANADÁ" at={r(406.18)} size={30} />
        </Geo>
        <Ja ate={r(396.8)}>{TGtop("A ordem dos fatos", r(391.8))}</Ja>
      </Sc>
      {(r = rr(412.86), null)}
      <Sc a={412.86} b={425.0}>
        <Ft k="planalto" z={[1.02, 1.12]} />
        <De de={r(416.28)}>{TGtop("Dez/2026 · CNN Brasil", r(416.28), "governo estuda limitar ou taxar a exportação aos EUA")}</De>
      </Sc>
      {(r = rr(425.0), null)}
      <Sc a={425.0} b={437.54}>
        <Ft k="bandeira" z={[1.02, 1.12]} />
        <Ja ate={r(431.0)}>{TG("Resposta às tarifas americanas", r(428.12))}</Ja>
        <De de={r(431.16)}><Ja ate={r(433.6)}>{TG("Por enquanto: só um estudo, sem decisão", r(431.16))}</Ja></De>
        <De de={r(433.74)}>{TG("A argila virou peso numa negociação entre países", r(433.74))}</De>
      </Sc>
      {(r = rr(437.54), null)}
      <Sc a={437.54} b={457.02}>
        <Pilha reservaAt={[r(443.86), r(447.84)]} at={r(451.1)} vagaoAt={r(438.0)} />
        <Ja ate={r(443.7)}>{TG("Números do governo americano (USGS)", r(437.6))}</Ja>
      </Sc>
      {(r = rr(457.02), null)}
      <Sc a={457.02} b={461.0}>
        <Geo m="pelaema" cams={[{t: 0, lat: -13.497, lon: -48.51, z: 2.2}, {t: 4, lat: -13.497, lon: -48.51, z: 2.6}]} />
        <Faixa t="O TESOURO ESTÁ AQUI" sub="a produção ainda engatinha" at={r(457.2)} y={H * 0.5} size={96} />
      </Sc>

      {/* ================= CAP. 4 ================= */}
      {CHI(460.8)}
      {(r = rr(461.0), null)}
      <Sc a={461.0} b={467.1}>
        <Ft k="guarapari" z={[1.04, 1.12]} />
        <Ja ate={r(464.4)}><CapTitulo n={4} t="Quando o mundo buscava terra rara no Brasil" dur={3.4} /></Ja>
        <De de={r(464.5)}>{TG("Nas praias brasileiras", r(464.5))}</De>
      </Sc>
      {(r = rr(467.1), null)}
      <Sc a={467.1} b={481.0}>
        <Geo m="costa" cams={[{t: 0, lat: -18.5, lon: -39.5, z: 1.0}, {t: 14, lat: -18.3, lon: -39.6, z: 1.25}]}>
          <Pin p={PRADO} at={r(471.94)} t="Prado (BA)" />
          <PinCartao p={PRADO} at={r(474.86)} img="acervo/monazita_areia.jpg" leg="Areia de monazita" cred="Foto: Wikimedia Commons" canto="se" />
        </Geo>
        <Ja ate={r(476.6)}>{TGtop("Por volta de 1885", r(468.16))}</Ja>
        <De de={r(477.16)}>{TGtop("Monazita: terras raras + tório", r(477.16))}</De>
      </Sc>
      {(r = rr(481.0), null)}
      <Sc a={481.0} b={485.8}>
        <Geo m="mundo2" cams={[{t: 0, lat: 15, lon: -20, z: 2.6}, {t: 4.8, lat: 20, lon: -15, z: 2.8}]}>
          <Pin p={PRADO} at={r(481.0)} t="Prado" lado="e" />
          <Rota a={PRADO} b={HAMB} at={r(481.6)} dur={1.6} t="⚓ destino: Europa" />
        </Geo>
      </Sc>
      {(r = rr(485.8), null)}
      <Sc a={485.8} b={494.39}>
        <Ft k="auer" z={[1.0, 1.08]} fit="contain" />
        <Ja ate={r(490.0)}>{TG("Carl Auer von Welsbach", r(485.86), "químico austríaco")}</Ja>
        <De de={r(490.12)}>{TG("A camisa do lampião precisava do tório", r(490.12))}</De>
      </Sc>
      {(r = rr(494.39), null)}
      <Sc a={494.39} b={500.0}>
        <Ft k="camisa" z={[1.04, 1.16]} />
        <De de={r(497.44)}><Faixa t="BILHÕES DE CAMISAS VENDIDAS" sub="antes da luz elétrica chegar às casas" at={r(497.44)} y={H * 0.82} size={64} /></De>
      </Sc>
      {(r = rr(500.0), null)}
      <Sc a={500.0} b={505.48}>
        <Geo m="costa" cams={[{t: 0, lat: -19.3, lon: -39.9, z: 1.2}, {t: 5.5, lat: -19.8, lon: -40.2, z: 1.5}]}>
          <Pin p={GUARA} at={r(503.0)} t="Guarapari (ES)" />
        </Geo>
      </Sc>
      {(r = rr(505.48), null)}
      <Sc a={505.48} b={515.72}>
        <>{<Clip s="videos/porto.mp4" de={8} z={[1.02, 1.1]} dark={0.55} />}
          <De de={r(508.06)}><Ja ate={r(514.6)}><Faixa t="3 A 4 MIL TONELADAS" sub="de monazita por ano" at={r(508.06)} y={H * 0.5} size={110} /></Ja></De>
          <De de={r(514.72)}><Faixa t="…até ser passado pela Índia" at={r(514.72)} y={H * 0.5} size={84} /></De>
        </>
        <Ja ate={r(510.2)}>{TGtop("Até a Primeira Guerra Mundial", r(505.6))}</Ja>
        <De de={r(510.38)}>{TGtop("O Brasil chegou a liderar o fornecimento mundial", r(510.6))}</De>
      </Sc>
      {(r = rr(515.72), null)}
      <Sc a={515.72} b={522.3}>
        <Ft k="monazita" z={[1.04, 1.16]} />
        <Faixa t="O LUCRO FICAVA LÁ FORA" at={r(516.0)} y={H * 0.82} size={76} />
      </Sc>
      {(r = rr(522.3), null)}
      <Sc a={522.3} b={524.1}>
        <Ft k="ree_oxidos" z={[1.02, 1.08]} />
      </Sc>
      {(r = rr(524.1), null)}
      <Sc a={524.1} b={531.5}>
        <Ft k="krumholz" z={[1.0, 1.1]} pos="50% 30%" />
        {TG("Orquima · São Paulo", r(524.14), "dirigida pelo químico Pawel Krumholz")}
        <De de={r(529.0)}>{TGtop("Separação com altíssima pureza", r(529.0))}</De>
      </Sc>
      {(r = rr(531.5), null)}
      <Sc a={531.5} b={537.9}>
        <Ft k="krumholz_lab" z={[1.0, 1.06]} fit="contain" />
        {TGtop("Anos 40 e 50: líder mundial em óxido de európio puro", r(531.6))}
      </Sc>
      {(r = rr(537.9), null)}
      <Sc a={537.9} b={546.12}>
        <Ft k="nautilus" z={[1.02, 1.12]} />
        <Flash at={r(537.95)} color="#fff3c4" />
        {TGtop("Európio brasileiro no reator do Nautilus", r(538.3))}
        <De de={r(542.46)}>{TG("USS Nautilus", r(542.46), "o primeiro submarino nuclear dos EUA")}</De>
      </Sc>
      {/* MARCA 5: linha do tempo */}
      {(r = rr(546.12), null)}
      <Sc a={546.12} b={571.2}>
        <>{<Clip s="videos/usina1.mp4" de={0} z={[1.02, 1.1]} dark={0.65} />}
          <Tempo itens={[{ano: "1885", t: "monazita sai de Prado", at: r(546.3)}, {ano: "1950", t: "Orquima separa em SP", at: r(549.0)}, {ano: "2000", t: "produção estatal desativada", at: r(562.94)}, {ano: "2024", t: "Serra Verde produz em Goiás", at: r(567.7)}]} />
        </>
        <Ja ate={r(552.7)}>{TGtop("Uma fábrica paulista fazia isso há 70 anos", r(549.5))}</Ja>
        <De de={r(554.5)}><Ja ate={r(562.8)}>{TGtop("Tório e urânio → material nuclear", r(554.5), "a indústria encolheu até parar")}</Ja></De>
        <De de={r(567.7)}>{TGtop("O Brasil está retomando um conhecimento que já teve", r(567.7))}</De>
      </Sc>

      {/* ================= CAP. 5 ================= */}
      {CHI(571.0)}
      {(r = rr(571.2), null)}
      <Sc a={571.2} b={574.6}>
        <Geo m="goias" cams={[{t: 0, lat: -14.5, lon: -47.5, z: 1.02}, {t: 3.4, lat: -14.5, lon: -47.5, z: 1.1}]} />
        <CapTitulo n={5} t="Do ouro de Goiás ao ímã" dur={3.4} />
      </Sc>
      {(r = rr(574.6), null)}
      <Sc a={574.6} b={590.86}>
        <>{<Clip s="videos/usina1.mp4" de={100.7} z={[1.02, 1.1]} dark={0.55} />}
          <Etapas itens={[{t: "Ouro", at: r(575.62)}, {t: "Gado", at: r(581.78)}, {t: "Soja", at: r(582.52)}, {t: "Amianto", at: r(583.52)}, {t: "Terras raras?", at: r(590.0)}]} />
        </>
        <Ja ate={r(580.1)}>{TGtop("Há 300 anos: o ouro e os bandeirantes", r(575.62))}</Ja>
        <De de={r(584.56)}>{TGtop("A riqueza saía do chão e era transformada fora", r(584.56))}</De>
      </Sc>
      {BOT(584.8)}
      {(r = rr(590.86), null)}
      <Sc a={590.86} b={595.94}>
        <Geo m="pelaema" cams={[{t: 0, lat: -13.497, lon: -48.51, z: 1.4}, {t: 5, lat: -13.497, lon: -48.51, z: 1.7}]} />
        <Faixa t="ESTE CICLO VAI SER DIFERENTE?" at={r(591.0)} y={H * 0.4} size={90} />
      </Sc>
      {(r = rr(595.94), null)}
      <Sc a={595.94} b={612.4}>
        <Geo m="minacu" cams={[{t: 0, lat: -13.53, lon: -48.216, z: 4.2}, {t: 30, lat: -13.53, lon: -48.214, z: 5.6}]}>
          <Pin p={CID} at={r(596.2)} t="Minaçu hoje" lado="e" />
          <PinCartao p={CID} at={r(596.5)} img="acervo/minacu2.jpg" leg="Minaçu hoje" cred="Foto: EditorGoiano (CC BY-SA 4.0) / Wikimedia Commons" canto="ne" />
        </Geo>
        <De de={r(601.96)}><Ja ate={r(606.8)}>{TG("Terreno: R$ 30 mil → R$ 50 a 60 mil", r(601.96))}</Ja></De>
        <De de={r(606.9)}><Ja ate={r(612.4)}>{TG("Escola reaberta em 2024: 300 alunos", r(606.9))}</Ja></De>
        {TGtop("Segundo a BBC News Brasil", r(598.8))}
      </Sc>
      {(r = rr(612.4), null)}
      <Sc a={612.4} b={619.86}>
        <Clip s="videos/usina1.mp4" de={45.2} z={[1.02, 1.1]} />
        {TG("~2 mil pessoas na mina e nas prestadoras", r(614.56), "pelas contas do prefeito")}
      </Sc>
      {(r = rr(619.86), null)}
      <Sc a={619.86} b={626.1}>
        <Ft k="senai_lab1" z={[1.1, 1.2]} />
        {TG("Filhos do amianto: curso técnico para terras raras", r(623.62))}
      </Sc>
      {(r = rr(626.1), null)}
      <Sc a={626.1} b={642.42}>
        <Geo m="pelaema" cams={[{t: 0, lat: -13.5, lon: -48.49, z: 1.0}, {t: 16.3, lat: -13.5, lon: -48.49, z: 1.15}]} />
        <Ja ate={r(631.1)}>{TG("Assentamentos vizinhos: atenção com córregos e terra", r(629.6))}</Ja>
        <De de={r(631.22)}><Ja ate={r(635.7)}>{TG("Fiscalização apontou desmatamento sem autorização", r(633.44))}</Ja></De>
        <De de={r(635.84)}>{TG("Serra Verde: diz levar a sério e trabalhar com as autoridades", r(635.84))}</De>
      </Sc>
      {(r = rr(642.42), null)}
      <Sc a={642.42} b={659.72}>
        <Clip s="videos/mineracao1.mp4" de={100} z={[1.02, 1.1]} dark={0.55} />
        <Ja ate={r(655.1)}><Numero ate={4000} at={r(650.0)} dur={1.2} prefixo="+" sub="processos de terras raras no Brasil (ANM)" size={210} /></Ja>
        <De de={r(655.24)}><Numero ate={80} at={r(655.24)} dur={0.8} prefixo="+" sufixo="%" sub="abertos de 2023 para cá" size={210} /></De>
        {TGtop("Minaçu não está sozinha", r(642.6))}
      </Sc>
      {(r = rr(659.72), null)}
      <Sc a={659.72} b={668.9}>
        <Desce camadas={["brasil"]} path={[{t: 0, lat: -16, lon: -46, span: 30}, {t: 6.5, lat: -18.5, lon: -45, span: 13}, {t: 9.2, lat: -18.5, lon: -45, span: 12.4}]}>
          <Pin p={MIN} at={r(660.0)} t="Goiás" lado="e" />
          <Pin p={LAGOA} at={r(665.9)} t="Lagoa Santa (MG)" sub="Centro de Pesquisa do Senai" />
        </Desce>
      </Sc>
      {(r = rr(668.9), null)}
      <Sc a={668.9} b={671.6}>
        <Ft k="senai_predio" z={[1.02, 1.08]} pos="50% 55%" />
        {TG("Centro de Pesquisa do Senai", r(668.95), "Lagoa Santa (MG)")}
      </Sc>
      {(r = rr(671.6), null)}
      <Sc a={671.6} b={675.7}>
        <Ft k="senai_lab1" z={[1.02, 1.1]} />
        {TGtop("Linha piloto: quase todo o caminho do ímã", r(671.6))}
      </Sc>
      {(r = rr(675.7), null)}
      <Sc a={675.7} b={688.94}>
        <KB s="acervo/senai_lab2.jpg" z={[1.04, 1.14]} dark={0.62} />
        <Credito t="Foto: divulgação / Senai" />
        <>
          <Ja ate={r(682.1)}><Faixa t="MAGBRAS" sub="WEG à frente · dezenas de empresas e institutos" at={r(676.84)} y={H * 0.45} size={150} /></Ja>
          <De de={r(682.24)}><Numero ate={20} at={r(687.72)} dur={0.6} sufixo=" kg" sub="de carbonato extraído no Brasil, para testes" size={220} /></De>
        </>
        <De de={r(682.24)}>{TGtop("2026: o primeiro lote brasileiro", r(682.4))}</De>
      </Sc>
      {(r = rr(688.94), null)}
      <Sc a={688.94} b={705.98}>
        <>{<Clip s="videos/usina1.mp4" de={69.3} z={[1.02, 1.1]} dark={0.6} />}
          <Etapas itens={[{t: "Argila", at: r(689.5)}, {t: "Separação", at: r(690.3)}, {t: "Metal", at: r(691.1)}, {t: "Ímã", at: r(691.9)}, {t: "Carro elétrico", at: r(703.0)}]} />
        </>
        <Ja ate={r(695.1)}>{TGtop("Da argila ao ímã, com material nosso", r(689.5))}</Ja>
        <De de={r(695.2)}><Ja ate={r(699.5)}>{TGtop("Meta: provar em escala até 2028", r(696.32))}</Ja></De>
        <De de={r(699.6)}>{TGtop("Vender a peça pronta, não só a argila", r(699.6))}</De>
      </Sc>
      {/* opinião */}
      {(r = rr(705.98), null)}
      <Sc a={705.98} b={718.06}>
        <Clip s="videos/usina1.mp4" de={118} z={[1.02, 1.1]} dark={0.35} />
        <Ja ate={r(713.0)}><Faixa t="O NOVO OURO DO FUTURO" at={r(710.96)} y={H * 0.5} size={110} /></Ja>
        <De de={r(713.18)}>{TG("Tudo depende de tecnologia", r(713.18), "e a tecnologia depende dessas terras")}</De>
      </Sc>
      {(r = rr(718.06), null)}
      <Sc a={718.06} b={728.7}>
        <Clip s="videos/usina1.mp4" de={28} z={[1.02, 1.1]} dark={0.3} />
        <Ja ate={r(723.4)}>{TG("Na época do ouro, a riqueza foi embora", r(718.78))}</Ja>
        <De de={r(723.48)}><Faixa t="APRENDER A SEPARAR E VENDER PRONTO" at={r(726.32)} y={H * 0.5} size={72} /></De>
      </Sc>
      {(r = rr(728.7), null)}
      <Sc a={728.7} b={734.4}>
        <Clip s="videos/mineracao1.mp4" de={25} z={[1.02, 1.1]} />
        {TGtop("Sobreviveu ao fim de um minério…", r(728.9), "e está sentada em cima de outro")}
      </Sc>
      {(r = rr(734.4), null)}
      <Sc a={734.4} b={743.22}>
        <Geo m="mundo2" cams={[{t: 0, lat: 12, lon: 5, z: 1.6}, {t: 8.8, lat: 5, lon: -20, z: 2.0}]}>
          <Rota a={WAS} b={MIN} at={r(734.52)} dur={1.2} />
          <Rota a={PEQ} b={MIN} at={r(734.52)} dur={1.4} cor={VERM} />
          <Brilho p={MIN} at={r(735.6)} />
        </Geo>
                <De de={r(737.38)}><Faixa t="DO OURO AO ÍMÃ DO CELULAR" sub="o chão de Goiás continua valendo muito" at={r(739.34)} y={H * 0.5} size={86} /></De>
      </Sc>
      {(r = rr(743.22), null)}
      <Sc a={743.22} b={755.98}>
        <Clip s="videos/mineracao1.mp4" de={82.7} z={[1.02, 1.1]} dark={0.2} />
        <De de={r(749.58)}>{TGtop("O Brasil grande, com fonte e sem exagero", r(749.58))}</De>
      </Sc>
      {BOT(743.3)}
      {(r = rr(755.98), null)}
      <Sc a={755.98} b={766.7}>
        <Clip s="videos/usina1.mp4" de={130} z={[1.02, 1.1]} dark={0.55} />
        <Comentario at={r(756.0)} t="Fabricar os ímãs aqui antes de exportar a argila?" sub="Responde aqui embaixo 👇" />
      </Sc>
    </>
  );
};
