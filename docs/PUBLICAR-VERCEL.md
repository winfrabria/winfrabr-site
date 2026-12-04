# Publicar a WinfraBR pelo GitHub e pela Vercel

Preparado em 30/11/2026, atualizado em 04/12/2026. O código já foi enviado ao repositório privado [winfrabria/winfrabr-site](https://github.com/winfrabria/winfrabr-site). A importação na Vercel aguarda decisão sobre o plano Pro. Nenhum deploy ou registro DNS foi criado. Estado e pendências em [PLANO-PUBLICACAO-20261204.md](PLANO-PUBLICACAO-20261204.md).

## Qual pasta enviar

Use **`Projeto Site` como raiz do repositório**, incluindo `otica`, `src`, `public`, `scripts`, `package.json`, `package-lock.json` e `vercel.json`. Não use a pasta inteira `Fabrica de Software WINFRA` nem envie somente `otica`: a composição final compartilha componentes e arquivos com a pasta principal.

O `.gitignore` exclui dependências instaladas, builds, arquivos `.env`, capturas de QA e originais de design. As referências e os estudos locais continuam preservados. O pacote publicado usa uma entrada separada, sem navegação para as galerias de estudos.

## Conferir o pacote local

No PowerShell, com Node.js 22 ou superior:

```powershell
Set-Location -LiteralPath 'F:\Fabrica de Software WINFRA\Projeto Site'
npm.cmd ci
npm.cmd run build:vercel
npm.cmd run preview:vercel
```

Abra `http://127.0.0.1:4397/`. A versão aprovada abre em `/`, como vai abrir no domínio. `?motion=full` força as animações para revisão; sem parâmetro, a página respeita a preferência de movimento reduzido do visitante. A porta 4396 continua disponível para os estudos locais.

`build:vercel` gera `dist-vercel`, copia apenas os assets públicos necessários e verifica os limites iniciais de JavaScript e CSS. O `npm run build` antigo ainda pertence ao protótipo histórico, por isso a Vercel tem o comando final definido explicitamente.

## Passo 1 — GitHub

Crie um repositório privado vazio, por exemplo `winfrabr-site`, na conta ou organização que deve ser dona do site. Não inicialize esse repositório remoto com README, licença ou gitignore, pois eles já fazem parte do projeto local. Autentique-se no GitHub e execute:

```powershell
Set-Location -LiteralPath 'F:\Fabrica de Software WINFRA\Projeto Site'
git init -b main
git add .
git status --short
```

Confira os arquivos antes do primeiro commit. Depois:

```powershell
git commit -m "Prepara site aprovado da WinfraBR"
git remote add origin https://github.com/winfrabria/winfrabr-site.git
git push -u origin main
```

O repositório e o remote acima já foram criados em 04/12/2026. Esses comandos documentam o primeiro envio: não repita a inicialização nem recrie o remote. Em novas máquinas, clone o repositório existente.

## Passo 2 — Vercel

No painel da Vercel, use **Add New → Project**, conecte o GitHub e importe `winfrabr-site`. Como a raiz do repositório é `Projeto Site`, deixe **Root Directory** na raiz (`./`).

O arquivo `vercel.json` já define:

| Configuração | Valor |
| --- | --- |
| Framework | Vite |
| Install Command | `npm ci` |
| Build Command | `npm run build:vercel` |
| Output Directory | `dist-vercel` |

Esta versão não exige variáveis de ambiente. Faça o deploy e confira primeiro a URL `.vercel.app`. O briefing continua sendo uma prévia: não grava contatos em planilha, não envia e-mail e não usa backend. Conectar esses envios é uma etapa separada.

## Passo 3 — Domínio existente

No projeto da Vercel, abra **Settings → Domains**, adicione o domínio e, se desejado, a versão `www`. Defina qual será o endereço principal. No provedor que controla o DNS, aplique **os registros exatos apresentados pela Vercel para esse projeto**. Não é necessário transferir a compra do domínio para a Vercel.

Preserve os registros de e-mail, como MX, SPF, DKIM e DMARC. Se o domínio já atende outro site, alterar o apontamento troca o site servido nesse endereço. Depois da validação do domínio, confira HTTPS, endereço principal, versão `www`, navegação por âncoras, imagens e briefing.

## Atualizações depois da primeira publicação

Commits enviados para a branch de produção configurada na Vercel geram novos deploys. Use uma branch separada para revisar mudanças antes de integrar na `main`.

## Documentação oficial consultada

- [Enviar código local ao GitHub](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github?platform=windows)
- [Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite)
- [Integração GitHub e Vercel](https://vercel.com/docs/git/vercel-for-github)
- [Adicionar domínio existente](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
