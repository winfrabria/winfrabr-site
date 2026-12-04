# Asset do conector da anotação

- Método: Image Gen integrado, edição da referência aprovada, transparent_background: true.
- Referência: F:/Fabrica de Software WINFRA/referencias/gesto-humano-telas-completas/revisao-oferta-clientes/01-abertura.png.
- Fonte: C:/Users/PdrArth/.codex/generated_images/01a1d54b-702e-7bf2-8085-69d190460de6/exec-78e32c9a-0000-44d6-b66b-a8aa722de3ce.png.
- Asset: docs/assets/annotation-source.png.
- Dimensões reais: 1387 × 1134 px; PNG RGBA; 88.849 bytes.
- SHA-256: 70c5f5a7784505bd2f01a577a5c046658303f01835203a1e07566411665767a4.

## Inspeção

Há apenas uma linha tracejada preta: um ponto circular na base esquerda, segmento diagonal ascendente à direita e segmento horizontal na ponta. Não há texto, mão, interface, moldura azul ou fundo. A linha aparece pouco sobre o fundo preto do visualizador porque o próprio traço é preto; o consumo pretendido é sobre branco.

Alpha real: 0–255; 1.550.489 pixels totalmente transparentes. Caixa alpha > 0: (146,136) até (1313,1059); caixa alpha >= 128: (154,168) até (1306,1056). Não foi feita edição programática da imagem, somente cópia e leitura de metadados/pixels.

Coordenadas aproximadas: centro do ponto (181,1028), dobra (824,173), término (1305,173). Considerar as margens transparentes ao posicionar. A proporção do canvas é aproximadamente 1,223:1, compatível com consumo de 88 × 72 px ou largura levemente maior para manter os traços nítidos. O texto “Pensado para você” deve ficar em HTML separado.

## Prompt

```text
Use case: background-extraction / precise-object-edit.
Attached image is a WinfraBR website design board. Isolate ONLY the small black dashed annotation connector in the LEFT desktop hero: it begins with a small round black dot at the lower-left, ascends diagonally up and right, then turns into a short horizontal dashed line pointing right. This is the small connector between the blue UI selection frame and the text "Pensado para você".
Remove EVERYTHING else: absolutely NO words, NO blue line or selection frame, NO hand, NO background, NO UI. The blue annotation text must not appear. Output ONLY the black dashed connector and its starting black dot on a genuinely transparent alpha background.
Composition: tight transparent bounding box around this single connector, approximate aspect ratio 110:90, rendered at high resolution around 880x720 px. Dot at approximately (8%,90%) of canvas. Diagonal dashed segment climbs toward (70%,10%). Final horizontal dashed segment extends toward (95%,10%). Each dash is short, straight, clean, black, consistent narrow stroke with small gaps; match the reference's simple editorial technical annotation. Dot diameter approximately 8% of canvas width; stroke thickness approximately 1.6% of width. Preserve black color #0A0A0A. No glow, gradient, shadow, texture, extraneous artifacts, arrowhead, or borders.
This is an isolated raster asset, not a redesigned UI. Transparent pixels outside the strokes, not a painted checkerboard.
```

