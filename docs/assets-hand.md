# Asset da mão — abertura Gesto humano

## Procedência

- Gerado em 13/11/2026 com Image Gen integrado, modo de edição e transparent_background: true.
- Referência anexada: F:/Fabrica de Software WINFRA/referencias/gesto-humano-telas-completas/revisao-oferta-clientes/01-abertura.png.
- Fonte gerada: C:/Users/PdrArth/.codex/generated_images/01a1d54b-702e-7bf2-8085-69d190460de6/exec-d3f9f54e-f80b-471d-a313-9137b0754f12.png.
- Cópia de consumo: docs/assets/hand-source.png.
- Dimensões reais: 1199 × 1312 px, PNG RGBA.
- Tamanho: 1.686.131 bytes.
- SHA-256: 79558cd33f134c7ccd9654acc12530256cd5ff62d189d828e25c0c1b6627d83c.
- Somente cópia do arquivo; nenhuma edição por Python, SVG ou CSS foi usada para reconstruir a fotografia.

## Inspeção

O resultado exibido pelo Image Gen preserva a pose em pinça, com indicador acima à esquerda e polegar à direita, três dedos curvados e pulso cortado na base. Não contém UI, texto, molduras, logos ou objetos. Mão em tons de cinza, pele detalhada, sem fundo.

Alpha verificado por leitura do PNG: faixa 0–255; 762.798 pixels completamente transparentes. Cantos superior esquerdo/direito e a lacuna entre os dedos têm RGBA (0,0,0,0). A maior parte da pele tem alpha 253, praticamente opaco. Exemplo na palma: (111,111,111,253). O preview local de view_image apresentou o PNG como preto apesar desses valores; verificar a composição sobre o branco do site no navegador.

## Coordenadas aproximadas para alinhar a UI

Coordenadas estimadas visualmente no raster de 1199 × 1312, não são pontos anatômicos medidos automaticamente:

- Ponta do indicador: aproximadamente (525, 20), ou (43,8%, 1,5%).
- Borda interna do indicador perto do encaixe: aproximadamente (570, 75).
- Ponta do polegar: aproximadamente (1120, 295), ou (93,4%, 22,5%).
- Retângulo livre entre os dedos: começar em aproximadamente x=570, y=65, com largura=500 e altura=215. Ajustar visualmente no navegador.
- Com largura renderizada 670 px, a altura é aproximadamente 733 px; a caixa sugerida fica x=319, y=36, largura=279, altura=120.
- Com largura renderizada 345 px, a altura é aproximadamente 378 px; a caixa sugerida fica x=164, y=19, largura=144, altura=62.

O botão e seus textos devem ser HTML separado. A transparência ocupa cerca de 48,5% do raster. O pulso chega à borda inferior, podendo ser cortado pela própria área da abertura. Para produção, codificar em WebP/AVIF e ajustar srcset sem mudar a pose.

## Prompt utilizado

```text
Use case: background-extraction / precise-object-edit.
The attached image is a WinfraBR website design board. Extract and faithfully reproduce ONLY the large black-and-white photographic human hand in the LEFT desktop design. Remove EVERYTHING else.
Deliver a standalone high-resolution photorealistic grayscale hand cutout on a genuinely transparent alpha background, approximately 1000x1120 portrait. No white background, no checkerboard painted in the pixels.
Preserve the reference hand's precise anatomy, pose, orientation, lighting, proportions, skin creases and tonal detail. The raised curved index finger is on the UPPER LEFT; its fingertip is at the top, pointing upward/right. The thumb is on the RIGHT and its tip sits lower than the index tip. The index and thumb form a wide open pinching gap toward the upper right. Three curled fingers sit across the center-left; palm faces camera. The wrist runs out through the bottom crop exactly as in the reference. No extra digits, no mirrored hand.
Composition: hand fills the canvas tightly with only a small transparent margin around fingertips and sides; wrist can extend past the bottom edge. Preserve all fingertips; do not truncate the index or thumb. The gap between index and thumb must be fully empty and transparent because a real HTML button will be placed there later.
No interface, blue selection box, text, dashed annotation, logos, frames, border, shadows cast on background, color tints, other objects, or other hands. Output just the isolated grayscale hand, sharp high-quality skin texture and clean alpha edges.
```

