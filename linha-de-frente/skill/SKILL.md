---
name: linha-de-frente
description: Regras, identidade e ferramentas do canal Linha de Frente (notícias da guerra na Ucrânia no mapa, com movimento e aproximação, identidade própria). Use sempre que o usuário pedir tema, roteiro, vídeo, mapa, ícones, descrição ou tags do Linha de Frente. A montagem técnica segue a skill video-por-referencia.
---

# Linha de Frente — skill do canal

Fale sempre em português simples com o usuário.
Montagem técnica (transcrição, Remotion, portão antes do render): `~/.claude/skills/video-por-referencia/SKILL.md`.
Projeto: `/home/user/projeto-ucrania` (montagem em `montagem/`, um `VideoN.tsx` por vídeo, entregas em `entrega/`).

## Identidade
- Notícias da guerra no mapa, na técnica de mapa animado, mas com **identidade própria**.
- **Logo:** o globo, sem texto (`montagem/public/logos/logo_linha_de_frente_800.png`).
- Botão de inscrição: `BotaoInscrever canal="linha"`, a cada 3–4 min, nunca com menos de 2,5 min entre um e outro.
- Nunca copiar roteiro, títulos, filmagens, identidade ou logo de outro canal, nem traduzido. O canal anterior, "Repórter da Ucrânia", caiu por imitação. Vídeo de referência enviado pelo usuário serve só para o tema; o roteiro é pesquisa nossa, do zero.

## Cores (regra do usuário)
- **Rússia sempre VERMELHO VIVO** (`#ff2b1c`). **Ucrânia sempre AZUL VIVO** (`#1f7bff`). Nada de laranja, dourado, sépia ou cor apagada para os lados.
- **Ucrânia TODA azul e Rússia TODA vermelha (regra do usuário, vale em todo mapa).** O país inteiro pintado, não só uma borda ou tinta fraca: Ucrânia livre preenchida de azul; Rússia inteira preenchida de vermelho, **inclusive todo o território invadido/ocupado** (Crimeia e áreas ocupadas = vermelho igual à Rússia). Território que a Ucrânia retomou no fato do vídeo = **VERDE** (regra abaixo). Nenhum pedaço dos dois países sem cor.
- **Território que a Ucrânia ACABOU de recuperar = VERDE VIVO** (`#1fd760`, opacidade ≈0,6, borda `#b4ffd0`), pedido do usuário. É **só a área do fato do vídeo**, não tudo o que já foi libertado: compare dois retratos do DeepState (`/api/history/public` lista as datas; `/api/history/<id>/geojson`), um antes e um depois do fato (ex.: Filiia = 29/11 × 01/12), e pinte de verde só o que era ocupado ou cinza e deixou de ser (diferença com shapely). O que já tinha sido retomado antes continua AZUL. Tropas, setas e ícones ucranianos continuam azuis.
- **Não misturar as cores (pedido do usuário, LF12):** nada de mancha listrada vermelho+azul. Lugar "em disputa" (fontes divergentes) fica com a cor do DeepState e ganha só um contorno branco tracejado + pino "EM DISPUTA" + fonte na tela. Quando a narração diz que a Ucrânia RECUPEROU um lugar, pinte de VERDE (pedido do usuário, LF12), mesmo que o DeepState ainda não mostre; nesse caso escreva na tela "retomada, segundo Kiev" e a data do DeepState.
- **Sem linha tracejada de fronteira** entre Ucrânia e Rússia (pedido do usuário, LF12): o limite aparece só pela troca de cor (azul × vermelho).
- Mapa: nenhuma borda azul vazia. Se a câmera abrir mais que a foto de satélite, a camada de baixo tem que aparecer (o `MapaZ` em `lib2.tsx` já confere isso).
- Território ocupado: vermelho com opacidade alta o bastante para ficar vivo também sobre o mapa azul (≈0,8 em zoom aberto, ≈0,55 sobre satélite). Zona cinzenta: hachura vermelha clara.
- Lado ucraniano sobre satélite: leve tinta azul por cima.

## Mapa
- **Mais movimento e aproximação** (pedido do usuário): câmera sempre andando, do país até a cidade, com zoom contínuo (`MapaZ` em `assets/lib2_mapa.tsx`; camadas por zoom: base geral → `ucr` → satélite da frente → satélite detalhado da cidade).
- Satélite: EOX Sentinel-2 cloudless (CC BY 4.0), baixado com `eox.py` e clareado (brilho 1,75, saturação 1,15, contraste 1,08).
- Linha de frente: DeepState (`https://deepstatemap.live/api/history/last`), polígonos "Occupied"/CADR/Crimea = ocupado e "Unknown" = zona cinzenta. Creditar "Linha de frente: DeepState (data)".
- Coordenadas de cidades: Nominatim (nome em ucraniano), com User-Agent genérico.
- Setas e áreas são esquema ilustrativo: escrever isso na tela (Fonte) e na descrição.

## Imagens reais do local (pedido do usuário: sair do mapa em alguns momentos)
- **Foto e vídeo SEMPRE numa janela por cima do mapa** (combinado com o usuário a partir do vídeo 8): nunca tela cheia, para quem assiste não sair do mapa e não se confundir. Janela grande (~70% da tela, 1344×756), borda branca arredondada, o mapa continua aparecendo e se mexendo em volta. Quando a imagem é de um lugar, pino no mapa + linha branca até a janela + rótulo do lugar (componente `NaJanela` em `montagem/src/Video8.tsx`). Opcional: quadrado vermelho/azul desenhado sobre o vídeo marcando o alvo, com palavra curta.
- **Pessoa citada pelo nome = foto da pessoa na tela (pedido do usuário, LF13).** Toda vez que a narração disser o nome de alguém (analista, comandante, político, soldado), mostre a foto dele (cartão com foto + nome + cargo, sem cobrir texto) quando o nome é dito pela primeira vez. Procure foto de uso livre (Wikimedia Commons, ArmyInform/ZSU CC BY 4.0, perfil oficial). **Se não conseguir a foto, liste para o usuário os nomes que faltam (nome, cargo e em que momento aparece) e peça que ele envie** — não deixe sem foto nem use rosto genérico.
- Em todo vídeo, depois de alguns pinos no mapa, **cortar para imagem real do lugar ou do fato**: tela cheia ≥ 5 s ou cartão ligado ao pino. Alvo: ~1 imagem real a cada 40–60 s de mapa.
- Onde buscar, nesta ordem, sempre com licença:
  1. **Forças Armadas da Ucrânia (zsu.gov.ua) e ArmyInform (armyinform.com.ua)**: CC BY 4.0 "salvo indicação em contrário" (conferido em 12/2026). Fotos de brigadas, soldados, veículos. Creditar "Foto: ZSU / ArmyInform (CC BY 4.0)". mil.gov.ua NÃO tem licença livre declarada.
  2. **Presidência da Ucrânia** (president.gov.ua, CC BY 4.0).
  3. **Wikimedia Commons**: fotos da cidade, ponte, rio, fábrica (antes ou durante a guerra), com legenda "foto de arquivo" quando não for do dia.
  4. **Satélite Copernicus Sentinel-2 recente** (uso livre, crédito "Contém dados modificados do Copernicus Sentinel"): para antes e depois de ataques grandes, sabendo que a resolução é de 10 m (serve para áreas grandes, não para um prédio).
  5. **Vídeo ou foto que o usuário baixar e mandar**, de canal oficial de brigada, com crédito na tela e na descrição.
- Vídeo de drone de Telegram ou de outro canal sem licença: **não usar**, e nunca com marca d'água de terceiros.
- Nunca usar imagem de outro lugar fingindo ser aquele. Se não houver imagem do lugar, fica só o pino.
- Se o Commons der 429, não insistir: listar os links e pedir ao usuário para baixar.
- Na pesquisa do roteiro, já anotar para cada lugar citado qual imagem real existe (`videoN/roteiro/imagens_reais.md`).

## Ícones do mapa (aprovados pelo usuário)
- Componente pronto: `assets/icones.tsx` → copie para `montagem/src/icones.tsx`. Amostra: `assets/icones_mapa.jpg`.
- Marcador redondo com ponta que aponta o lugar, degradê, anel branco, brilho e sombra no chão. Entra com "pulo" e pulsa. Visual nosso: **não usar hexágonos** (são do outro canal).
- Uso: `<Icone tipo="soldado" lado="ua" x={px} y={py} t={t} a={seg} legenda="425º Skelia" />`. `(x, y)` é o ponto do lugar no mapa (use `P(lon, lat)`).
- Tipos: soldado, infiltrado, baixa, alvo, alerta, explosao, drone, tanque, artilharia, comando, defesa, bandeira, aviao, missil, fortificacao. Lado: `ua` (azul) ou `ru` (vermelho).
- Use para mostrar tropas segurando a cidade, grupos infiltrados, baixas numa área, ataques, unidades citadas. Nunca um ícone em cima de rótulo ou de outro ícone.
- **ÍCONE/EMOJI JAMAIS EM CIMA DE OUTRO (regra absoluta do usuário — no vídeo da ponte apareceu um sobre o outro).** Vale para ícones, emojis de drone/explosão, marcadores e pinos. Antes de pôr um ícone, confira a distância em pixels na tela para todos os outros visíveis no mesmo tempo (mínimo ≈ 1,3× o diâmetro do maior), **inclusive durante o zoom da câmera** (aproximando, os pontos se separam; afastando, se juntam: confira no quadro mais afastado). Se ficarem perto: espalhe ao redor do ponto, mostre um de cada vez (o anterior sai antes do próximo entrar) ou junte num só ícone com legenda "×3". Conferir em still grande (960 px) cada momento com 2+ ícones antes do render.
- **Ícone de tropa no lado certo da cor (pedido do usuário, LF13: soldado ucraniano apareceu em cima do vermelho).** Ícone/pino de tropa ucraniana só em área azul/livre do DeepState; de tropa russa só em área vermelha. O corpo do ícone e a legenda também não podem cair na cor do outro lado nem na hachura cinza. Antes do render, testar cada ícone com shapely: a caixa do ícone (ponto até ≈0,012° acima e a legenda abaixo) não pode tocar `occ`/`unk` (ucraniano) ou ficar fora deles (russo). Se a vila citada estiver pintada do outro lado, ponha o ícone no ponto livre mais perto e escreva "PELO SUL (NOME)" / "A PARTIR DE (NOME)". Seta de ataque pode entrar na cor do inimigo; o ícone, não.

## Roteiro: retenção e tom (pedido do usuário — vale sempre)
- **O canal tem vídeo e atualização TODOS OS DIAS (pedido do usuário).** No roteiro, nunca falar "toda semana", "resumo da semana" ou "semana que vem". Use "todo dia", "a cada atualização", "amanhã tem mais". Ex. de chamada: "Quer acompanhar o front pelo mapa todo dia? Liga o sininho."
**Escrita humana e sem repetição (obrigatório):** seguir `~/.claude/skills/video-por-referencia/referencias/escrita_humana.md` e rodar `checar_roteiro.py` antes de entregar; só sai com 0 ERROS. A chamada de like/inscrição e a pergunta final são reescritas em todo vídeo (as dos vídeos 2–10 eram quase iguais).
O roteiro tem que **segurar a pessoa e destacar a Ucrânia**, sem inventar nada. A versão "fria" (video7 v1) foi reprovada: abria com "os números não batem" e tinha um capítulo inteiro de ressalvas.
- **Abertura:** começa pela conquista ou virada ucraniana, mais um dado forte que Moscou "não gosta de mostrar". Nunca abrir com dúvida, ressalva ou "não é bem assim".
- **Gancho a cada ~1 min**, sempre com palavras novas (nunca repetir ganchos de vídeos anteriores; nada de "agora olha", "vai ver no mapa").
- **Conquistas primeiro:** vilarejos retomados, perdas russas, recuos seguidos. Sempre com a fonte dita ("segundo o general…", "segundo o ISW").
- **Ressalvas em UMA frase cada**, dentro de um capítulo positivo. Ex.: "nas redes falam em cinco quilômetros, mas isso ainda não foi confirmado". Nunca um capítulo inteiro de "calma".
- **Traduzir para o leigo por que importa:** "sete quilômetros, para um drone, é nada".
- **Ter um capítulo "o dilema russo"** (a escolha difícil de Moscou) e um capítulo "vitórias russas que não aparecem no mapa" (anúncios desmentidos pelo ISW).
- **Fechamento:** volta à virada e deixa a expectativa ("a próxima notícia pode vir de dentro da cidade"). Pergunta de comentário a favor da Ucrânia.
- **Honestidade:** nada inventado. Superlativo que não dá para provar ("a maior desde 2022") sai. Número de um lado é sempre atribuído.
- **Conferir antes de entregar:** a abertura prende? Tem gancho a cada minuto? A Ucrânia aparece como protagonista? Alguma ressalva está ocupando mais de uma frase?

## Estradas, rios e setas (pedido do usuário — vale sempre)
- Componentes prontos: `assets/linhas.tsx` → copie para `montagem/src/linhas.tsx`. Amostra: `assets/linhas_mapa.jpg`.
- Pontos já projetados: `pts={LISTA.map((p) => P(p[0], p[1]))}`. A curva é suavizada sozinha, então bastam 4–8 pontos.
- **Fala cita estrada** (rodovia, "a estrada que liga X a Y", rota de abastecimento): desenhe com `<Estrada>` na palavra.
  - Placa com o número (`nome="O-0509"`) quando ele for conhecido.
  - `fluxo="ru"` ou `"ua"` quando a fala for sobre abastecimento.
  - `corte={{em, a, lado}}` quando a estrada for cortada ou estiver sob controle de fogo.
  - `tipo="secundaria"` para estradas menores.
- **Fala cita rio**: `<Rio>` na palavra, com `nome="Rio …"`. Os pontos vão da nascente para a foz, porque o brilho corre nesse sentido.
  - Traçado pelo satélite: Overpass/OSM quando funcionar; se não, a olho sobre a imagem EOX.
  - Nome do rio nunca em cima de rótulo de cidade.
- **Setas de ataque ou avanço**: `<SetaAtaque lado="ua|ru">`, finas e elegantes (larg 16–22; nunca grossas), cores vivas, contorno branco fino.
  - Use 3 pontos para fazer a curva.
  - `tracejada` = avanço possível ou planejado (ou anúncio não confirmado).
  - `rotulo` curto, de 1 a 3 palavras.
  - No máximo 2 setas ao mesmo tempo.
  - A seta antiga `Seta` do lib fica só para ligações finas (pino → cartão).
- **Fala cita ferrovia ou trem**: `<Ferrovia>` na palavra, no padrão preto e branco com dormentes.
  - `trem="ru|ua"` mostra um trem andando, para falas sobre abastecimento por trem.
  - `corte={{em, a}}` quando a linha for cortada.
  - `nome` curto (ex.: "Ferrovia Pokrovsk–Zaporizhzhia").
- **Regra do ícone redondo (pedido do usuário):** quando o lugar já tem o ícone redondo, não se desenha mais nada embaixo dele (nem tabuleiro, nem cancela, nem zona). O ícone basta.
- **Fala cita ponte**: `<Ponte x y lado legenda>` = só o ícone redondo `ponte` apontando o lugar real da ponte (conferir no satélite).
  - `destruidaEm={s}`: explosão no lugar, e o ícone troca para `ponte_destruida`.
- **Corte de estrada ou ferrovia**: `corte={{em, a, lado}}` mostra o ícone redondo `corte` (X branco em círculo vermelho ou azul, com brilho e pulso) em cima da linha, e o trecho depois do corte fica apagado.
- **Bloqueio num ponto**: `<Bloqueio x y lado legenda>` = só o ícone redondo `bloqueio`.
  - Junto com `<Estrada corte={{em, a, semX: true}}>`, as setinhas de abastecimento param no bloqueio.
- **Linha de defesa ou corredor fechado**: `<Barreira pts lado dentes minas legenda>` (`assets/bloqueio.tsx`), linha com dentes virados para o inimigo e minas opcionais.
- Nunca usar placa de "proibido" (círculo vermelho com barra branca) nem hexágonos: são do outro canal.
- Catálogo visual de tudo: `assets/catalogo_elementos.jpg` (elementos) e `assets/icones_mapa.jpg` (todos os ícones). Composição `Catalogo.tsx`.
- **Explosões no mapa** (ataque, bombardeio, drone, míssil): `assets/explosao.tsx` → `montagem/src/explosao.tsx`. Amostra: `assets/explosao_mapa.jpg`.
  - O efeito tem clarão, bola de fogo irregular, onda de choque, faíscas, fumaça subindo e marca queimada no chão.
  - `<Explosao x y t a>` no segundo exato da palavra ("atingiu", "explodiu").
  - `<Explosoes pts>` para bombardeio em sequência; `repete` para ataque contínuo.
  - Nunca em cima de rótulo, nem mais de 7 ao mesmo tempo.
  - Explosão em vídeo real só com licença; nada de vídeo de Telegram com marca d'água.
- Estradas, ferrovias, pontes, setas, explosões e o traçado do rio são esquema ilustrativo: deixar isso escrito na Fonte da tela.

## Kit completo dentro da skill (não depende das pastas antigas)
- `assets/modelo_montagem/`: base Remotion do canal. Inclui:
  - `src/` com lib, lib2, ícones, linhas, explosão, bloqueio, BotaoInscrever e fontes;
  - `Video7.tsx` como modelo de vídeo completo e `Catalogo.tsx`;
  - `package.json`;
  - `public/mapas` com os mapas-base ucr, eur, rus, reg e frente;
  - `public/logos` e `public/musica`.
- Projeto novo: copie `modelo_montagem` para `<projeto>/montagem`, rode `npm install` e crie `VideoN.tsx` partindo do `Video7.tsx`.
- `ferramentas/eox.py`: baixa o satélite EOX Sentinel-2 de uma área.
- `ferramentas/stills5.mjs`: tira os quadros de conferência. Uso: `node stills5.mjs <bundle> VideoN <pasta> <quadros.json> 0.5`.
- Render quando o disco estiver apertado: `export TMPDIR=/dev/shm/rt`, render por partes de 500 quadros com `--muted` e o áudio mixado no ffmpeg (narração + música 0,13). O Chrome falha com "disk space is low" se a pasta temporária ficar no disco cheio.

## Regras de sempre
- **ESCRITA JAMAIS EM CIMA DE OUTRA ESCRITA (regra absoluta do usuário).** Nenhum texto pode tocar ou cobrir outro texto: chips, títulos, carimbos, rótulos de mapa, créditos, legendas de foto, botão de inscrição, nem letras que já vêm dentro da imagem/vídeo. Antes de um texto entrar, o anterior sai (ou fica em faixa separada da tela). Antes de entregar, conferir em still grande (960 px) cada momento com 2+ textos na tela; achou encostado = corrigir antes do render.
  - **Título/chip fixo × nome de cidade que anda com o zoom (erro do LF13: "RETOMADOS DESDE SETEMBRO" em cima de "LYMAN").** Chips, faixas, carimbos e números ficam parados na tela, mas os pinos e rótulos do mapa andam com a câmera. Antes de pôr um texto fixo, calcule a posição na tela (`P(lon, lat)`) de todo pino visível **ao longo de todo o movimento da câmera** (a cada 0,25 s, do instante em que o texto entra até ele sair) e confira que nenhum entra na caixa do texto fixo (com folga de 30 px). Se entrar: mude o texto de lugar (canto oposto da tela), tire o pino antes ou mude o lado do rótulo. Vale também para rótulo de país ("UCRÂNIA", "RÚSSIA") ao lado do número grande da abertura. Conferir em still de cada momento de entrada **e** de cada fim de movimento de câmera, nunca só um quadro.
- **Música de fundo (BG) baixa (pedido do usuário):** volume 0,08–0,10 sob a narração (nunca acima de 0,10) e sem picos nas trocas de faixa. Antes de entregar, medir: a música sozinha tem que ficar pelo menos 20 LU abaixo da narração (`ffmpeg -af ebur128` em cada uma). Música alta derruba a retenção.
- Roteiro primeiro (`videoN/roteiro/narracao_para_copiar.txt`, números por extenso, guia de pronúncia, dividido em partes de no máx. 3.000 caracteres para o CapCut) e PARAR até o usuário mandar o áudio.
- Toda acusação ou número de um lado é atribuído ("segundo o comando ucraniano", "anúncio russo pela TASS", "segundo o ISW").
- Pessoa citada = foto real dela. Se o usuário mandar foto, usar a dele; quando a origem é desconhecida, creditar "Foto: reprodução".
- **Nunca repetir a mesma foto de uma pessoa de um vídeo para outro** (pedido do usuário). Cada vídeo usa foto nova de Putin, Zelensky etc.: antes de montar, confira com `grep` nos `VideoN.tsx` anteriores quais fotos já foram usadas e peça fotos novas ao usuário. Fotos já usadas: zel2, peskov_2023, shoigu_2022 (vídeos 1–2); putin2, zel3, prokopenko (vídeo 3); v5_zel (Páscoa 2025), v5_apostol (vídeo 5).
- Foto ou vídeo com boa resolução (regra "Qualidade da imagem" da skill video-por-referencia): nada granulado ou esticado.
- **Estilo de texto do Linha de Frente** (pedido do usuário): faixa no topo (`Faixa`), chips no rodapé, carimbo, números (`Stat`) e painéis. **Nada de frase grande no meio da tela** (estilo "GUARDA ESSE NOME:" do Radar Militar): isso é só do Radar.
- Cada plano ≥ 5 s, música baixa sempre (0,08–0,10, ver regra do BG), sem legenda, YAVG > 70, nada de texto sobre texto.
- **Capa com pessoa real (pedido do usuário):** rosto de pessoa real (Zelensky, Trump, Putin, militares…) só com FOTO REAL. Nunca rosto gerado ou refeito por IA. No prompt de capa para o GPT, pedir para usar a foto real que o usuário anexar, sem redesenhar o rosto, e sem cena falsa com a pessoa (gesto, lugar ou fato que não aconteceu). Fotos de fato (captura, bandeira) só se forem do fato mesmo; senão, nenhuma foto. Crédito "Foto: reprodução" na descrição.
- Capa só quando pedir. Mensagem com link curta. Entrega por Gofile + descrição (títulos, fontes, créditos, música, tags, #LinhaDeFrente + 2 hashtags).
