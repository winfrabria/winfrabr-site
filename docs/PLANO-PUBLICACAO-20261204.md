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

## Estado da execução

- Repositório privado criado, código enviado à `main` e presença dos arquivos confirmada no GitHub. Commit inicial: `95f55d9`.
- A importação foi aberta na Vercel, que reconheceu repositório, branch e framework Vite. A tela exige Pro para continuar; nenhum projeto ou deploy foi concluído.
- O serviço inspecionado no projeto `desirable-dream` mostra somente `winfrabrmonitorhwn.up.railway.app` em Public networking, sem o domínio próprio. Nenhum vínculo foi removido.
- Nenhum registro DNS foi alterado. A Hostinger continuou retornando erro no painel do domínio, inclusive após recarregar e tentar a entrada geral de DNS.
- Consulta pública ao Google DNS retornou `Status: 2` (SERVFAIL), informando recusa de consulta pelos servidores autoritativos. É necessário conferir a zona/delegação no provedor; não inferir valores novos de DNS a partir desse erro.
- Chat separado de controle de finanças criado no projeto local `F:\winfra-rafael`, cujo remote é `winfrabria/Controle-Finan-as-Rafa`. Nenhum código ou serviço financeiro foi alterado.

## Impedimentos constatados

- A equipe Vercel está no plano Hobby. A documentação restringe esse plano a uso pessoal não comercial e não permite a importação de repositório privado de organização. Nenhum upgrade, teste pago ou contratação foi autorizado.
- O painel individual do domínio na Hostinger retorna erro de carregamento. Os registros ainda não foram lidos nem alterados.
- Railway mostra três alterações pendentes preexistentes, incluindo a remoção de MySQL. Não aplicar, descartar ou modificar essas alterações como parte desta publicação.

## Verificação local

`npm run build:vercel` passou em 04/12/2026, inclusive em uma cópia limpa do commit `95f55d9`, após `npm ci`. Orçamento inicial gzip: JavaScript 83.032 bytes e CSS 10.176 bytes, abaixo dos limites de 92.160 e 12.288 bytes. A cópia de verificação está em `otica/qa/publicacao-20261204/checkout`, ignorada pelo Git. Isso valida o pacote local no Windows; não comprova build Linux, publicação ou DNS.

## Documentação

- https://vercel.com/docs/plans/hobby
- https://vercel.com/docs/limits/fair-use-guidelines
- https://vercel.com/docs/git
- Instruções técnicas adicionais em `PUBLICAR-VERCEL.md`.
