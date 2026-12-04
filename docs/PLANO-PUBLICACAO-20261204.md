# Publicação do site WinfraBR

Atualizado em 04/12/2026. Publicação, repositório público e troca do apontamento do domínio autorizados pelo proprietário. O briefing continua sendo apenas uma prévia, sem envio de dados.

## Destinos confirmados

- Site publicado: https://winfrabr-site.vercel.app/
- Código: repositório público https://github.com/winfrabria/winfrabr-site, branch `main`.
- Fonte local: `Projeto Site`, com a versão final em `otica`.
- Vercel: equipe `winfrabr-5508s-projects`, atualmente no plano Hobby.
- Painel do projeto: https://vercel.com/winfrabr-5508s-projects/winfrabr-site
- Domínio: `winfrabr.com.br`, listado na Hostinger.
- Projeto antigo: `desirable-dream` na Railway. O serviço inspecionado mostrou somente o endereço `railway.app`, sem o domínio próprio. Nenhum serviço antigo foi alterado.

## Sequência de execução

1. Conferir os arquivos incluídos no Git, gerar o pacote final e enviar o código ao repositório autorizado.
2. Importar o repositório na Vercel com `npm ci`, `npm run build:vercel` e saída `dist-vercel`. A raiz é `./` e não há variáveis de ambiente obrigatórias.
3. Validar a URL de publicação, recursos locais, navegação e briefing antes de mudar DNS.
4. Adicionar domínio principal e `www` ao projeto e usar os registros exatos apresentados pela Vercel. Registrar os valores DNS anteriores para eventual reversão; preservar MX e demais registros de e-mail.
5. Remover somente o vínculo antigo confirmado e aplicar os apontamentos novos. Validar domínio, HTTPS e redirecionamento entre principal e `www`.

## Estado da execução

- Repositório criado e posteriormente tornado público com autorização do proprietário. Código enviado à `main` e presença dos arquivos confirmada no GitHub. Commit inicial: `95f55d9`.
- Importação e build de produção concluídos na Vercel. A URL pública respondeu HTTP 200 com o título correto. Nenhum upgrade ou serviço pago foi contratado nesta execução.
- Os domínios `winfrabr.com.br` e `www.winfrabr.com.br` foram cadastrados na Vercel; a validação do DNS ainda está pendente.
- O serviço inspecionado no projeto `desirable-dream` mostra somente `winfrabrmonitorhwn.up.railway.app` em Public networking, sem o domínio próprio. Nenhum vínculo foi removido.
- Nenhum registro DNS foi alterado. A Hostinger continuou retornando erro no painel do domínio, inclusive após recarregar e tentar a entrada geral de DNS.
- Consulta pública ao Google DNS retornou `Status: 2` (SERVFAIL), informando recusa de consulta pelos servidores autoritativos. É necessário conferir a zona/delegação no provedor; não inferir valores novos de DNS a partir desse erro.
- Chat separado de controle de finanças criado no projeto local `F:\winfra-rafael`, cujo remote é `winfrabria/Controle-Finan-as-Rafa`. Nenhum código ou serviço financeiro foi alterado.

## Domínio pendente

Os dois domínios continuam com **Invalid Configuration** na Vercel. O endereço `www.winfrabr.com.br` está associado à produção; o domínio sem `www` foi configurado para redirecionamento 308 para ele.

Registros solicitados pela Vercel em 04/12/2026:

| Tipo | Nome | Valor |
| --- | --- | --- |
| A | `@` | `216.198.79.1` |
| CNAME | `www` | `53be39b1ab187d75.vercel-dns-017.com.` |

Esses valores ainda **não foram aplicados no DNS**. Antes de alterar, registrar os valores anteriores e preservar os registros de e-mail e demais serviços. Não substituir nameservers sem recuperar os registros existentes. Depois, verificar HTTPS e redirecionamento.

## Impedimentos constatados

- O bloqueio de importação do repositório privado foi resolvido tornando-o público com autorização. A equipe Vercel continua no plano Hobby; não houve upgrade, teste pago ou contratação.
- O painel individual do domínio na Hostinger retorna erro de carregamento, e o editor DNS da conta não lista uma zona para gerenciar. Os registros ainda não foram lidos nem alterados. É necessário regularizar o acesso à zona no provedor.
- Railway mostra três alterações pendentes preexistentes, incluindo a remoção de MySQL. Não aplicar, descartar ou modificar essas alterações como parte desta publicação.

## Verificação local

`npm run build:vercel` passou em 04/12/2026, inclusive em uma cópia limpa do commit `95f55d9`, após `npm ci`. Orçamento inicial gzip: JavaScript 83.032 bytes e CSS 10.176 bytes, abaixo dos limites de 92.160 e 12.288 bytes. A cópia de verificação está em `otica/qa/publicacao-20261204/checkout`, ignorada pelo Git. Posteriormente, o build de produção também foi concluído na Vercel.

## Verificação em produção

- Brave WINFRABR: capa, navegação, quatro soluções, quatro etapas, perguntas frequentes e briefing com validação, resumo e edição.
- Movimento dos mockups observado pela mudança das transformações; pausar desativa a animação e ativar a restaura. A preferência de movimento reduzido é preservada.
- Nenhuma imagem quebrada, overflow horizontal no desktop ou erro de console observado nas verificações realizadas.
- O override móvel não alterou o viewport do Brave nesta sessão. Essa tentativa não comprova revisão móvel em produção. Não houve teste em aparelho físico.
- O briefing permanece sem backend ou envio; rascunho mantido apenas na memória da página.

Evidências operacionais locais em `otica/qa/publicacao-20261204/`, ignoradas pelo Git.

## Documentação

- https://vercel.com/docs/plans/hobby
- https://vercel.com/docs/limits/fair-use-guidelines
- https://vercel.com/docs/git
- Instruções técnicas adicionais em `PUBLICAR-VERCEL.md`.
