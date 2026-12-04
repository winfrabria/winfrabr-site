# Tipografia da abertura

O usuário aprovou a composição da quinta revisão e autorizou trocar a fonte para dar mais personalidade à primeira tela. Manrope mantém a estrutura sem serifa e as proporções sóbrias, com desenho mais geométrico. Essa é uma escolha de design, não uma exigência da identidade original.

Usamos o arquivo variável latino servido pelo Google Fonts, versão da URL v23, sem modificar o binário. Origem: [Google Fonts](https://fonts.google.com/specimen/Manrope), [licença do repositório oficial](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt). Download em 13/11/2026 a partir de `https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2`.

O arquivo local `public/fonts/manrope-latin-variable.woff2` pesa 24.532 bytes e atende aos pesos 200–800. Licença SIL OFL 1.1 e copyright preservados em `public/fonts/OFL-Manrope.txt`. Não confundir essa distribuição com outras edições da Manrope oferecidas pelo autor sob termos próprios.

Após o feedback sobre peso e compactação, o site usa título e navegação em 400, corpo em 400 e identificação em 500. O tracking do título passou de -0,065em a -0,035em; a entrelinha passou de 1,08 para 1,13. A descrição recebeu tamanho menor e entrelinha maior, mantendo a cor original. A família e o arquivo variável são os mesmos: nenhum novo download. Há preload, font-display swap e fallback Helvetica/Arial; não existe requisição a Google Fonts no navegador do visitante. O orçamento da fonte é 40 KiB e integra `npm run check:budgets`.

Na revisão 8, o novo título “Sites e software. Feitos para o seu negócio.” mantém peso 400 e tracking -0,035em, com entrelinha desktop de 1,12. O tamanho passa a `clamp(50px, 4.35cqw, 96px)`; navegação de 16 px e descrição de 19 a 22 px. Cards usam título de 14 a 16 px, peso 500 no desktop e 400 no celular. A coluna do título chega a 740 px para manter a primeira linha inteira em desktops de 2560 px.

As quebras foram conferidas no Brave em 320, 360, 390, 700, 768, 1024, 1199, 1200, 1280, 1366, 1707, 1920 e 2560 px. Evidência atual em `qa/hero-v8/`, incluindo comparação conjunta sem mudar a escala. Isso não substitui a avaliação em aparelhos físicos ou em conexões reais.
