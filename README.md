# LPs Flávio's

Protótipos para aprovação das landing pages da Flávio's, feitos a partir das copies aprovadas e da identidade visual do cliente. Cada LP fica em uma pasta deste repositório.

**Links de aprovação**

- Índice: https://aprovacoes.3ads.com.br/lp-flavios/
- Cartão Flávio's: https://aprovacoes.3ads.com.br/lp-flavios/cartao/
- Natal de Ouro: https://aprovacoes.3ads.com.br/lp-flavios/natal/
- Vai e Vem: https://aprovacoes.3ads.com.br/lp-flavios/vai-e-vem/

As páginas têm `noindex, nofollow` e não aparecem em buscadores. A LP da Black Flávio's fica em outro repositório (`lp-black-flavios`), porque é publicada em produção.

## Estrutura

- `build.mjs`: conteúdo das páginas e geração do HTML. Para mudar texto, edite nele e rode `node build.mjs`. Uma LP nova entra como mais um item em `PAGES`, com o `slug` igual ao nome da pasta.
- `layout-v2.mjs`: modelos das seções (mesmo padrão das LPs da Elementar).
- `assets/v2.css`: layout e cores. O padrão é o azul da marca (`#0034ab`, `#062065`, amarelo `#ffc20e`; fontes Parkinsans e Inter, as do site flavios.com.br). O Natal de Ouro usa o tema vermelho e dourado da campanha, no bloco `html[data-lp="natal"]`. Ao alterar o CSS, aumente `CSS_VERSION` no `build.mjs`.
- `assets/main.js`: animação de entrada, máscara de telefone, envio do formulário e localizador de lojas.
- `assets/img/`: logo, imagens do aplicativo e fotos de campanha da Flávio's.
- `lojas.json`: lojas publicadas em flavios.com.br/nossas-lojas, usadas no localizador do Natal.
- `copy/`: copies originais (fora do repositório).

## Pendências antes de ir ao ar

Cartão Flávio's:

- Validar as condições de tarifas: a copy pede conferência e a tabela atual também informa tarifa de manutenção de conta de R$ 3,99 (marcado em amarelo no card "Anuidade gratuita").
- Confirmar se o (62) 3212-8787 recebe os leads pelo WhatsApp e qual mensagem deve abrir a conversa (a copy não traz; o protótipo usa o texto do botão).
- Ligar o formulário a um destino real; hoje ele só abre o WhatsApp.

Natal de Ouro:

- Produtos da prévia de ofertas: nome, imagem e preços "de/por" de cada categoria (marcado em amarelo; as fotos atuais são provisórias, do material da Black Flávio's).
- Link do catálogo de Natal e destino dos cadastros; hoje o formulário só mostra uma confirmação.
- Lista de lojas participantes da promoção (o protótipo usa todas as lojas do site).

## Vai e Vem + Flávio's

https://aprovacoes.3ads.com.br/lp-flavios/vai-e-vem/

O gerador usa vai.mjs e assets/vai.css. A marca, a textura e sete logos de parceiros vêm das artes da campanha. A foto e o celular são da LP do Cartão. Ingresso.com usa o ícone do site. O bônus de Claro, TIM e Vivo usa um ícone de celular. O coração em Fome de Tudo é provisório.

Validar o regulamento (404), o destino dos leads e a mensagem de WhatsApp. O protótipo mostra a confirmação prevista na copy e abre o WhatsApp do Cartão com o texto do botão, sem gravar ou encaminhar dados pessoais.
