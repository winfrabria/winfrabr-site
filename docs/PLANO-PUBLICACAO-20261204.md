# Publicação do site WinfraBR

Atualizado em 04/12/2026. Publicação e troca do apontamento do domínio autorizadas pelo proprietário. O briefing continua sendo apenas uma prévia, sem envio de dados.

## Destinos confirmados

- Código: repositório privado https://github.com/winfrabria/winfrabr-site, branch `main`.
- Fonte local: `Projeto Site`, com a versão final em `otica`.
- Vercel: equipe `winfrabr-5508s-projects`, atualmente no plano Hobby.
- Domínio: `winfrabr.com.br`, listado na Hostinger.
- Projeto antigo: `desirable-dream` na Railway. O vínculo exato do domínio ainda precisa ser confirmado; não foi encontrado no Replit.

## Sequência de execução

1. Conferir os arquivos incluídos no Git, gerar o pacote final e enviar o código ao repositório privado.
2. Importar o repositório na Vercel com `npm ci`, `npm run build:vercel` e saída `dist-vercel`. A raiz é `./` e não há variáveis de ambiente obrigatórias.
3. Validar a URL de publicação, recursos locais, navegação e briefing antes de mudar DNS.
4. Adicionar domínio principal e `www` ao projeto e usar os registros exatos apresentados pela Vercel. Registrar os valores DNS anteriores para eventual reversão; preservar MX e demais registros de e-mail.
5. Remover somente o vínculo antigo confirmado e aplicar os apontamentos novos. Validar domínio, HTTPS e redirecionamento entre principal e `www`.

## Impedimentos constatados

- A equipe Vercel está no plano Hobby. A documentação restringe esse plano a uso pessoal não comercial e não permite a importação de repositório privado de organização. Nenhum upgrade, teste pago ou contratação foi autorizado.
- O painel individual do domínio na Hostinger retorna erro de carregamento. Os registros ainda não foram lidos nem alterados.
- Railway mostra três alterações pendentes preexistentes, incluindo a remoção de MySQL. Não aplicar, descartar ou modificar essas alterações como parte desta publicação.

## Verificação local

`npm run build:vercel` passou em 04/12/2026. Orçamento inicial gzip: JavaScript 83.032 bytes e CSS 10.176 bytes, abaixo dos limites de 92.160 e 12.288 bytes. Isso valida o pacote local; não comprova publicação ou DNS.

## Documentação

- https://vercel.com/docs/plans/hobby
- https://vercel.com/docs/limits/fair-use-guidelines
- https://vercel.com/docs/git
- Instruções técnicas adicionais em `PUBLICAR-VERCEL.md`.
