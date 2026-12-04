# Referências consultadas — 13/11/2026

A direção visual é a imagem escolhida pelo time, não uma nova proposta baseada em outros sites. A pesquisa externa orienta clareza, navegação e custo de movimento.

## Fontes do projeto

- Prancha atual: `../../referencias/gesto-humano-telas-completas/revisao-oferta-clientes/01-abertura.png`.
- Logo oficial: `../../referencias/marca/logo-principal-drive.webp`.
- Oferta e contato: `G:/Downloads/WinfraBR_v4.html`, lido como material fornecido, sem execução de seus scripts.
- Decisão sobre confidencialidade: mensagem do usuário; clientes podem ser citados, projetos não.

## Pesquisa externa

- [Instrument](https://www.instrument.com/): apresentação separa serviços, trabalhos, clientes e contato. Referência de organização editorial e convite direto à conversa. Não copiamos vídeos ou assets.
- [thoughtbot](https://thoughtbot.com/): empresa de design/desenvolvimento com proposta explícita, serviços e CTA de conversa. Reforça a escolha de explicar o trabalho antes de apresentar demonstrações abstratas.
- [web.dev — High-performance CSS animations](https://web.dev/articles/animations-guide): priorizar transform e opacity e evitar propriedades que provoquem layout/paint; não adicionar will-change indiscriminadamente.
- [Chrome — Motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion): preferir animação compositor-friendly e manter conteúdo visível quando o movimento é desativado.
- [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion): respeitar a preferência do sistema para reduzir movimento não essencial.
- [Phosphor React](https://github.com/phosphor-icons/react): família consistente de ícones, com importação individual para manter a implementação pequena. Escolhida pela seta diagonal e controles simples próximos ao desenho aprovado.

## Aplicação

Escolha técnica: CSS nativo, imagens locais responsivas, Manrope local e movimento mínimo acionado por eventos. Não usamos GSAP, Framer Motion, vídeo, WebGL ou fontes remotas nesta tela. Os pesos são medidos no build; as fontes de pesquisa não substituem QA da implementação.

## Pesquisa de ícones — revisão 9

Consultados o [catálogo Phosphor](https://phosphoricons.com/) e a [documentação oficial para React](https://github.com/phosphor-icons/react), em 13/11/2026. A documentação oferece o peso duotone e recomenda importações individuais; os símbolos foram conferidos na versão 2.1.10 instalada e na interface real. Não foi instalada outra família.

Escolha semântica de design: Code para desenvolvimento; Handshake para parceria e processo; GlobeSimple para web; Stack para sistemas; DeviceMobileCamera para aplicativos; Brain para IA/automações. Os desenhos substituem SquaresFour, Path, Browser, DeviceMobile e Circuitry. Duotone mantém o azul da marca com uma área preenchida discreta e melhora a distinção entre os símbolos. Essa escolha é avaliação visual da implementação, não resultado de pesquisa com usuários.
