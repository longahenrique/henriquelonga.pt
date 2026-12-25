# Guia de estilo · henriquelonga.pt

Regras visuais do site. Todas as páginas partilham o mesmo CSS base (gerado por `build.py` a partir de `home.html`), por isso uma mudança nos valores abaixo muda o site inteiro. O jogo Política Pixel e a sua página de imprensa têm identidade própria (ver o fim deste guia).

## Cores

| Nome | Variável | Valor | Uso |
|---|---|---|---|
| Papel | `--paper` | `#faf6ea` | Fundo dos cartões e do texto corrido, texto dos botões |
| Tinta | `--ink` | `#141414` | Texto, contornos, botões |
| Texto secundário | `--muted` | `#4b5046` | Subtítulos, datas, notas |
| Mar | `--sea` | `#b4caad` | Fundo da página e das secções com cor |
| Texto sobre o mar | `--on-sea` | `#141414` | Texto e botões sobre o fundo verde |
| Tinta clara | `--tint` | `#ecefdc` | Secções alternadas |
| Destaque | `--accent` | `#4a6a45` | Ligações em destaque, detalhes |
| Linha | `--line` | `#d3d4bd` | Separadores finos |

Não usar cores soltas no CSS. O alto contraste (modo de acessibilidade) é a única exceção, com `#000` e `#fff`.

## Letra

- **Títulos, menu, botões e etiquetas:** Archivo, pesos 500 e 800, alojada no próprio site (`/fonts`), com «Archivo Fallback» para não saltar ao carregar.
- **Texto corrido:** Source Serif 4, 400 e 600, com «Source Serif Fallback».
- **Escala:**
  - h1: 66 px (página inicial até 104 px), peso 800, entrelinha 1,05, espaçamento −0,02 em
  - h2 de secção: 30 px (página inicial 46 px), peso 800, maiúsculas
  - h2 dentro de artigos: 22 px, peso 800
  - h3: 22 px, peso 800, entrelinha 1,2. Títulos de cartões pequenos: 18 px
  - Texto: 19 px, entrelinha 1,7. Texto de destaque (lead): 19 a 23 px, peso 600
  - Menu: 18 px, peso 800. Rodapé: 15 px, peso 600
  - Mínimo em qualquer ecrã: 12 px

## Espaçamento e alinhamento

- Largura máxima do conteúdo: 1040 px, centrada (`.wrap`).
- Margens laterais: 24 px, ou a margem do notch se for maior (`--pl`, `--pr`).
- Secções: 72 px em cima e em baixo no computador, 44 px no telemóvel.
- Tudo alinhado à esquerda dentro do `.wrap`. Centrado só nos cabeçalhos do jogo.
- Barra de deslocamento sempre reservada (`scrollbar-gutter: stable`) para o conteúdo não saltar entre páginas.

## Componentes

- **Botão:** fundo tinta, texto papel, Archivo 800 16 px, 14 × 26 px de margem interior, cantos de 4 px.
- **Ligações:** herdam a cor do texto, sublinhado afastado 4 a 6 px do texto.
- **Foco do teclado:** contorno de 3 px na cor de destaque, afastado 3 px, em todos os elementos clicáveis.
- **Movimento:** com «reduzir movimento» ligado, não há animações nem transições.

## Política Pixel (identidade própria)

- **Letra:** Jost 600 e 800 nos títulos e botões, Silkscreen nos números em pixel, letra do sistema no texto.
- **Cores:** fundo `#faf6ea`, cartões `#fffdf8`, tinta `#141414`, vermelho `#b3262c`, verde `#2f9e5b`, amarelo `#f5c518`, texto secundário `#5d574c`.
- **Contornos:** 3 px de tinta com sombra dura de 3 a 8 px, sem cantos redondos.
- **Fecho das janelas:** botão de fechar sempre à esquerda.
- **Números:** espaço fino antes do % (`\u202f%`).
