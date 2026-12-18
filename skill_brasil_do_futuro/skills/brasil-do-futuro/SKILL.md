---
name: brasil-do-futuro
description: Regras, identidade, estilo visual e fórmula do canal Brasil do Futuro (documentário de descoberta sobre obras, tecnologia, riquezas e indústria de defesa do Brasil, com geopolítica e orgulho nacional). Use sempre que o usuário pedir tema, título, roteiro, vídeo, capa, descrição, tags ou qualquer coisa do canal Brasil do Futuro. A montagem técnica segue a skill video-por-referencia.
---

# Brasil do Futuro — skill do canal

Fale sempre em português simples com o usuário.
Montagem técnica (transcrição, Remotion, render por partes, portão antes do render, botão de inscrição) segue `~/.claude/skills/video-por-referencia/SKILL.md`. Esta skill define o que é próprio do canal.

## Identidade (pronta, aprovada pelo usuário em 15/12/2026)
- O canal antigo "Crente Curioso" foi renomeado para Brasil do Futuro (mesmo canal, mesmas horas).
- **Logo:** só o globo azul com o mapa do Brasil dourado, ocupando o círculo todo, sem texto. `assets/logo_brasil_do_futuro_800.png` (perfil) e `assets/logo_brasil_do_futuro_2400.png`. Fonte do desenho: `assets/logo_globo.html` (mapa do Brasil do world-atlas 50m, projeção Mercator).
- **Capa do canal:** `assets/capa_canal_brasil_do_futuro_2560x1440.png` (fonte `assets/capa_canal.html`).
- **Textos do canal** (descrição, palavras-chave, padrões de envio): `assets/textos_canal_brasil_do_futuro.txt`. Palavras-chave incluem defesa (KC-390, Gripen, submarino nuclear). Categoria: **Educação**.
- O canal pode reaproveitar o logo e a capa em qualquer canal do usuário (feitos do zero, sem material de terceiros).

## Linha editorial
- **Documentário de descoberta + geopolítica + orgulho nacional.** O Brasil tem/faz algo grande e o mundo está de olho. Geopolítica e sentimento patriota geram clique e comentário; o vídeo precisa prender para o clique virar hora.
- Vale a linha editorial "Radar Militar / Brasil do Futuro" da skill video-por-referencia: exaltar com fatos, problemas em 1–2 frases neutras e com enquadramento positivo, nunca "lado sombrio".
- **Sem política partidária** (divide o público e atrai comentário tóxico). Governo citado só por ato concreto (lei, banco, órgão).
- **Defesa entra pelo lado da indústria e do orgulho** ("o Brasil construiu", "o mundo comprou"). Combate, guerra e comparação de armas ficam no Radar Militar.
- **Fatos:** 2 fontes para número forte; números de empresa sempre atribuídos ("a empresa afirma…"); carta de interesse ≠ empréstimo; acordo pendente de aprovação dito como tal. Título só com o que a pesquisa confirma (ex.: não dizer que a China "se interessou" sem fonte).
- **Duração:** 10–12 min (~1.500–1.700 palavras). Roteiro com `[SUA OPINIÃO AQUI]` e escrita humana (`escrita_humana.md` + `checar_roteiro.py`, só entregar com 0 erros).
- Temas já feitos (não repetir sem ângulo novo): KC-390 na Europa (Radar), submarino nuclear, hidrogênio natural, túnel Santos–Guarujá, fertilizantes, Portonave, vulcão de Poços de Caldas e terras raras (estreia).

## Estilo visual (diferente do Radar — aprovado pelo usuário)
O Radar é azul-marinho + dourado, dinâmico, chicote lateral. O Brasil do Futuro tem que se diferenciar no primeiro segundo.
- **Cores:** base **verde-esmeralda escuro** (`#0b3d2e` → `#06261c`), **dourado** (`#f6c847` / `#d59a22`) e **branco**; o azul do logo (`#15438f`) só como detalhe. Nada de vermelho de alerta.
- **Ritmo:** documentário calmo e elegante. Planos de 6–10 s, câmera sempre em movimento lento. A abertura (0–30 s) segue a regra geral de muito movimento dentro de cada plano.
- **Música:** épica/inspiradora, crescendo; baixa sob a voz.
- **Proporção (regra do usuário): a maior parte do vídeo, pelo menos 70% do tempo de tela, é VÍDEO ou FOTO real.** Mapa de satélite, cartão de número, linha do tempo e gráfico NÃO contam como foto/vídeo. Medir antes de cada prévia (somar a duração das cenas por tipo: foto/vídeo, mapa, gráfico) e mostrar a conta ao usuário. Abaixo de 70%: encurtar o mapa e cortar para a foto do lugar; pôr número/texto sobre foto real escurecida em vez do fundo verde liso; buscar mais vídeo livre. 3D só para mostrar por dentro.
- **2D e 3D para explicar (pedido do usuário):** animação 2D/3D continua valendo, e é muito bem-vinda, quando EXPLICA algo para o leigo (como funciona, por dentro, passo a passo, comparação de tamanho). O fundo verde do canal também vale, mas não sempre: guardar para o número mais relevante, que precisa chamar atenção (ex.: "2ª maior reserva", "US$ 2,8 bi"). Os outros números vão em cima de vídeo/foto real escurecida, para alternar e manter os 70% de imagem real.
- **País falado = mapa ou o líder (pedido do usuário):** quando a narração falar da China, dos EUA ou de outro país (principalmente de um lugar de lá: Washington, Pequim, sul da China), é bom levar até o mapa, com pino e rota até o Brasil. Ou mostrar a foto real do presidente/líder político do país (ex.: Trump, Xi Jinping), sozinha ou em janela puxada do pino no mapa. Foto do líder entra só como chefe de governo, sem opinião partidária, e conta no limite de 2 usos por foto.
- **Não ficar repetindo o mesmo vídeo (regra do usuário):** cada vídeo ou foto aparece no máximo 2 vezes no vídeo inteiro, e nunca 2 vezes seguidas. Se houver pouco material, NÃO reaproveitar o mesmo clipe: pesquisar mais (Wikimedia Commons, Agência Brasil, governos, NASA/DVIDS/USGS, vídeos de divulgação das empresas citadas) e pedir ao usuário o que faltar. Antes de cada prévia, listar quantas vezes cada vídeo/foto entra e corrigir o que passar de 2.
- **Material que o usuário mandou em outro chat não chega neste:** pedir que ele mande de novo aqui, nunca fingir que tem.
- **Mineração, obra, fábrica = imagem real do trabalho:** quando o assunto é mina, usina ou fábrica, mostrar máquinas, caminhões, trabalhadores e a operação (vídeo de divulgação da empresa enviado pelo usuário, Agência Brasil/TV Brasil com crédito, Commons, governo). Nunca usar imagem de reportagem de TV/jornal (BBC, Globo, CNN etc.): delas só se usa a informação, com "segundo a…".

### As 5 marcas registradas (em todo vídeo)
1. **Abertura do espaço até o chão:** o globo/mapa-múndi de satélite gira, aproxima do Brasil e desce até o lugar exato (mapa EOX mundial `mundo11.jpg` do projeto Linha de Frente + camadas de zoom).
2. **"O mundo de olho":** mapa-múndi com setas saindo dos países interessados (bandeiras reais) e chegando ao ponto no Brasil. É o momento geopolítico do vídeo.
3. **Cartões dourados de número:** número grande dourado sobre verde-escuro + uma comparação brasileira embaixo (Maracanã, Belo Horizonte, distância entre capitais).
4. **Corte por dentro (3D simples):** camadas do solo, máquina, obra, o que não se vê.
5. **Linha do tempo dourada:** liga o passado do Brasil ao presente (ex.: ciclo do ouro → terras raras).
6. **Mosaico 2×2 (pedido do usuário, o mesmo do Radar):** pelo menos um em todo vídeo. São 4 fotos ou vídeos em tela cheia, separados por uma fresta fina; cada quadro entra na palavra que o cita, com leve zoom e uma etiqueta dourada curta no canto de baixo ("CELULAR", "FONE", "CARRO ELÉTRICO", "TURBINA EÓLICA"). Usar quando a narração lista 4 coisas seguidas (onde algo é usado, quem disputa, o que a obra muda). Modelo pronto: `assets/mosaico4.tsx`.

### Mapas (pedido do usuário, depois do vídeo do vulcão)
- **Melhor resolução sempre:** o mapa não pode ficar borrado no zoom. Antes de montar, procure a base mais nítida para cada nível de zoom: mundo (EOX Sentinel-2 / NASA Blue Marble em alta), país, região e satélite detalhado do lugar (EOX em zoom alto, baixado em blocos com `eox.py`). Regra prática: a imagem da camada precisa ter, na área que aparece na tela, pelo menos a largura do vídeo (1920 px). Se ampliar além disso, troque para a próxima camada mais detalhada. Confira em still de 960 px se o contorno e o terreno estão nítidos.
- **Setas e pinos no tempo exato da fala:** cada seta, rota, pino ou rótulo entra na palavra que o cita (tempo do `_palavras.json`), nem antes nem depois. Antes do render, confira um por um: lista "palavra falada → segundo → elemento que entra" e um still em cada um desses segundos. Se a câmera do mapa ainda não chegou ao lugar quando a palavra é dita, ajuste a câmera, nunca deixe a seta atrasada ou adiantada.
- **Lugar falado = janela com a foto do lugar (deixa o vídeo dinâmico):** sempre que a narração citar uma cidade, mina, obra, porto, lago ou região, puxe do pino uma janela (cartão com borda dourada e linha até o pino) com foto ou vídeo real do local, nome e crédito. Vale também fora do mapa: "sai a primeira carga" = janela de navio/porto abrindo do lado, sem cobrir o centro.
  - **Só quando der tempo:** a janela precisa ficar pelo menos ~3 s na tela (ideal ≥ 5 s). Menos que isso (ex.: dois lugares falados em 1 s) não põe janela; corte para a foto em tela cheia logo depois do mapa. Antes da prévia, listar todas as janelas com a duração de cada uma.
  - A janela nunca cobre o pino, o nome do pino nem outro texto: escolha o canto livre e confira em still.
  - Sem foto livre do lugar: avise o usuário antes do render (ele pode mandar), nunca use foto de outro lugar.
- **Pessoa falada = foto real da pessoa** em janela ligada ao país/lugar no mapa (ex.: "governo dos EUA" = janela com o presidente ligada a Washington).
- **Empresa ou instituição falada = foto dela AO LADO do texto (pedido do usuário):** quando a narração citar a empresa que compra/vende/investe, a agência, o banco, o centro de pesquisa etc., o texto ou número continua na tela, mas vai para o lado esquerdo, e do lado direito abre a janela com foto/vídeo da empresa (fábrica, sede, mina, laboratório, logo na fachada). Sem foto livre: pedir ao usuário antes da prévia (o quê, de quem e em que minuto entra).

### Chicote dourado (transição própria do canal)
- A cena **sobe** (de baixo para cima) com borrão de movimento, um **rastro de brilho dourado** e um whoosh grave.
- Só nas **trocas de capítulo e viradas grandes**; no resto, corte limpo. Mesmo limite do Radar: ~1 a cada 30–60 s fora da abertura, nunca em momento sério.
- Base de código: o chicote do Radar (`video-por-referencia/assets/modelos_canais/radar_latam/radar.tsx`), trocando a direção para vertical e a faixa de luz para dourado.

## Capa (thumbnail)
- Foto real e bonita do lugar/objeto, céu forte, nítida (≥ 1920 px).
- Texto **branco e dourado**, no máximo 5 palavras, que completa o título (não repete).
- Mapa do Brasil pequeno no canto como selo. Sem vermelho, sem cara de alerta.
- Pessoa real: só foto real. Capa só quando o usuário pedir.

## Entrega
Roteiro (`roteiro/narracao_para_copiar.txt`, guia de voz, números por extenso, dividido em partes de no máx. 3.000 caracteres para o CapCut) + `fontes.md` + 3 títulos → PARAR até o áudio.

### Texto para a voz do CapCut (erros que já aconteceram)
- **Nada de palavra em MAIÚSCULAS para dar ênfase** (ex.: "QUINZE anos", "SEGUNDA maior"): a voz lê estranho. Tudo em minúsculas normais; siglas (EUA, BBC, WEG) podem ficar.
- **Números sempre por extenso** ("quinze anos", "dois vírgula oito bilhões"), nunca algarismo.
- **Marcadores entre colchetes (`[PARTE 1]`, `[CAPÍTULO 2 — …]`) NÃO podem ficar no texto que o usuário cola:** a voz lê em voz alta. Entregar cada parte limpa, só com a fala; os nomes dos capítulos vão numa lista separada.
- **Palavra rara que a voz pode trocar** (ex.: "európio" virou "Europa"): evitar terminar a frase com uma palavra que gruda nela ("európio puro" → "európio."), e avisar o usuário para ouvir essa palavra antes de exportar.
- **Ao receber o áudio:** transcrever e procurar marcador lido, palavra trocada e número estranho antes de montar. Achou: cortar o trecho (marcador) ou pedir para regravar só a parte com o problema.
- **Regravação de partes:** o usuário refaz só as partes com erro; juntar com as partes boas, transcrever de novo e remapear os tempos da montagem pelo alinhamento palavra a palavra (narração antiga → nova), sem refazer as cenas à mão. Depois: prévia baixa (Gofile), aprovação, final 1080p + descrição com fontes, créditos, tags e #BrasilDoFuturo + 2 hashtags.

- **Música de fundo (BG) baixa (pedido do usuário):** volume 0,08–0,10 sob a narração (nunca acima de 0,10) e sem picos nas trocas de faixa. Antes de entregar, medir: a música sozinha tem que ficar pelo menos 20 LU abaixo da narração (`ffmpeg -af ebur128` em cada uma). Música alta derruba a retenção.

## Regra absoluta de texto
- **ESCRITA JAMAIS EM CIMA DE OUTRA ESCRITA (regra absoluta do usuário).** Nenhum texto pode tocar ou cobrir outro texto: chips, títulos, carimbos, rótulos de mapa, créditos, legendas de foto, botão de inscrição, nem letras que já vêm dentro da imagem/vídeo. Antes de um texto entrar, o anterior sai (ou fica em faixa separada da tela). Antes de entregar, conferir em still grande (960 px) cada momento com 2+ textos na tela; achou encostado = corrigir antes do render.
