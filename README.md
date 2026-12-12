# LP Cartão Flávio's

Protótipo para aprovação da landing page do Cartão Flávio's, feito a partir da copy aprovada e da identidade visual da Flávio's.

**Links de aprovação**

- Índice: https://aprovacoes.3ads.com.br/lp-flavios-cartao/
- LP: https://aprovacoes.3ads.com.br/lp-flavios-cartao/cartao/

A página tem `noindex, nofollow` e não aparece em buscadores.

## Estrutura

- `build.mjs`: conteúdo da página e geração do HTML. Para mudar texto, edite nele e rode `node build.mjs`.
- `layout-v2.mjs`: modelos das seções (mesmo padrão das LPs da Elementar).
- `assets/v2.css`: layout e cores da marca (azul `#0034ab`, azul escuro `#062065`, amarelo `#ffc20e`; fontes Parkinsans e Inter, as do site flavios.com.br). Ao alterar, aumente o número em `v2.css?v=N` (`cssVersion` no `build.mjs`).
- `assets/main.js`: animação de entrada, máscara de telefone e envio do formulário.
- `assets/img/`: logo, imagem do aplicativo e foto da campanha, todas fornecidas pela Flávio's.
- `copy/`: copy original (fora do repositório).

## Pendências antes de ir ao ar

- Validar as condições de tarifas: a copy pede conferência e a tabela atual também informa tarifa de manutenção de conta de R$ 3,99 (marcado em amarelo no card "Anuidade gratuita").
- Link do Aviso de Privacidade citado no formulário (marcado em amarelo).
- Confirmar se o (62) 3212-8787 recebe os leads pelo WhatsApp e qual mensagem deve abrir a conversa (a copy não traz; o protótipo usa o texto do botão).
- Ligar o formulário a um destino real; hoje ele só abre o WhatsApp.
