# Logos de clientes — origem e processamento

14/11/2026. Onze News, HWN Engenharia, MRA Nelore e Lies Intimates foram confirmadas pelo usuário como clientes. O uso nesta página se limita aos nomes e logos; nenhum projeto, resultado ou depoimento é divulgado.

Os arquivos foram encontrados em `F:/Fabrica de Software WINFRA/referencias/gesto-humano-telas-completas/revisao-oferta-clientes/fontes/`. O `LEIA-ME.md` dessa pasta registra sua extração dos dados embutidos no HTML fornecido pelo time, originalmente `G:/Downloads/WinfraBR_v4.html`. Esse HTML não estava mais disponível nesse endereço nesta rodada; os arquivos extraídos foram inspecionados visualmente e preservados em `docs/assets/clientes/`. Não foram buscadas versões alternativas na web nem geradas ou redesenhadas marcas.

| Cliente | Original preservado | Arquivo web | Dimensões | Bytes web |
|---|---|---|---|---|
| Onze News | onze-news.webp | onze-news.webp | 720×84 | 10.612 |
| HWN Engenharia | hwn-engenharia.webp | hwn-engenharia.webp | 200×200 | 2.738 |
| MRA Nelore | mra-nelore.png | mra-nelore.webp | 400×400 | 28.800 |
| Lies Intimates | lies-intimates.webp | lies-intimates.webp | 720×127 | 8.708 |

Onze, HWN e Lies foram copiados byte a byte. MRA foi convertido para WebP com Sharp, quality 94 e effort 6, sem recorte, redimensionamento ou recoloração. A compressão é com perdas; não há alegação de identidade de pixels com o PNG. Total web: 50.858 bytes. O orçamento conjunto de 64 KiB é verificado por `npm run check:budgets`.

Reprodução da única conversão, na raiz do projeto:

```powershell
node --input-type=module -e 'import sharp from "sharp"; await sharp("docs/assets/clientes/mra-nelore.png").webp({quality:94,effort:6}).toFile("public/assets/clientes/mra-nelore.webp");'
```

Manifesto de arquivos e SHA-256: `docs/qa/clients-v12/assets.json`. Os nomes, caminhos e dimensões da interface ficam em `src/content.js`. O CSS mantém a proporção original e as cores dos logos, com fundo branco comum. Todos têm nome acessível; nenhum é um botão ou um link presumido para projeto.
