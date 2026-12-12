// Gera a LP do Cartão Flávio's a partir da copy aprovada (copy/cartao.txt).
// Uso: node build.mjs   →   cartao/index.html e index.html
// A copy é intocável: os textos abaixo são transcrição literal do documento.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pageV2 } from "./layout-v2.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const LOGO = { src: "logo-flavios-branca.webp", w: 600, h: 127 };
const APP = { src: "cartao-app.webp", alt: "Celular com o aplicativo e o Cartão Digital Flávio’s", w: 520, h: 948 };

const PAGES = [
  {
    slug: "cartao",
    brand: "Cartão Flávio’s",
    title: "Cartão Flávio’s | Até 60 dias para pagar a primeira compra",
    desc: "Tenha um limite para comprar na Flávio’s sem comprometer o limite de outros cartões e acompanhe suas compras e fatura pelo aplicativo sempre que precisar.",
    favicon: "favicon.svg",
    fonts: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Parkinsans:wght@400;500&display=swap",
    cssVersion: 1,
    logo: LOGO,
    // WhatsApp do rodapé da copy: (62) 3212-8787.
    waNumber: "556232128787",
    contact: { label: "(62) 3212-8787", href: "https://wa.me/556232128787" },
    nav: [
      ["#vantagens", "Vantagens"],
      ["#seguranca", "Segurança e controle"],
      ["#duvidas", "Dúvidas"],
      ["#aplicativo", "Aplicativo"],
    ],
    hero: {
      label: "CARTÃO DIGITAL FLÁVIO’S",
      icon: "card",
      h1: "Até 60 dias para pagar a sua primeira compra com o Cartão Flávio’s",
      sub: "Tenha um limite para comprar na Flávio’s sem comprometer o limite de outros cartões e acompanhe suas compras e fatura pelo aplicativo sempre que precisar.",
      note: "Sujeito à análise de crédito.",
      cta: { label: "Quero meu Cartão Flávio’s", href: "#form-hero" },
      photo: APP,
    },
    form: {
      aria: "Solicite seu Cartão Flávio’s",
      fields: [
        ["nome", "Nome", "text"],
        ["whatsapp", "WhatsApp", "tel"],
        ["email", "E-mail", "email"],
        ["cidade", "Cidade", "text"],
      ],
      checks: [
        { name: "privacidade", label: "Estou ciente do Aviso de Privacidade.", required: true, todo: "link do Aviso de Privacidade" },
        { name: "ofertas", label: "Quero receber ofertas e novidades da Flávio’s.", required: false },
      ],
      submit: "Quero meu Cartão Flávio’s",
      note: "Solicitação sujeita à análise cadastral e de crédito.",
      // A copy não traz a mensagem do WhatsApp; o protótipo usa o texto do próprio botão.
      wa: "Quero meu Cartão Flávio’s",
    },
    sections: [
      {
        type: "cards",
        id: "vantagens",
        cols: 4,
        label: "Vantagens do Cartão Flávio’s",
        h2: "Condições que fazem diferença na hora de comprar na Flávio’s",
        text: "Mais prazo na primeira compra, opções de parcelamento e controle do cartão direto pelo celular.",
        items: [
          { icon: "calendar", t: "Até 60 dias na primeira compra", d: "Faça sua primeira compra no Cartão Flávio’s e tenha até 60 dias para o pagamento." },
          { icon: "clock", t: "Até 40 dias para pagar", d: "Mais prazo entre a compra e o vencimento da fatura, conforme as condições do cartão." },
          { icon: "split", t: "Parcelamento em até 12x fixas", d: "Você pode parcelar suas compras em até 12 vezes fixas, conforme taxas e condições vigentes." },
          { icon: "percent", t: "Até 5x sem juros", d: "Compras parceladas em até 5 vezes contam com taxa de juros de 0% nas condições atuais do cartão." },
          {
            icon: "tag",
            t: "Anuidade gratuita",
            d: "A tabela de tarifas vigente informa a cobrança de anuidade gratuita.",
            // Observação interna da copy, entre colchetes: não é texto de página.
            todo: "condições de tarifas. A tabela atual também informa tarifa de manutenção de conta de R$ 3,99.",
          },
          { icon: "list", t: "Escolha a data de vencimento", d: "São 7 opções de vencimento para escolher a que combina melhor com o seu mês." },
          { icon: "users", t: "Cartões adicionais", d: "Tenha cartões adicionais vinculados à sua conta Cartão Flávio’s." },
          { icon: "search", t: "Análise cadastral e de crédito com agilidade", d: "A solicitação passa por análise cadastral e de crédito antes da aprovação e definição do limite." },
        ],
        cta: "Quero solicitar meu cartão",
      },
      {
        type: "rows",
        id: "seguranca",
        label: "Segurança e controle",
        h2: "Biometria facial e aplicativo para acompanhar seu cartão de perto",
        text: "O Cartão Flávio’s é digital e pode ser acompanhado pelo celular, desde a consulta do limite até o pagamento da fatura.",
        photo: { ...APP, cls: "device" },
        items: [
          { icon: "face", t: "Compras com biometria facial", d: "A biometria facial adiciona uma etapa de segurança ao uso do cartão." },
          { icon: "gauge", t: "Consulte seu limite", d: "Veja pelo aplicativo quanto você tem disponível para novas compras." },
          { icon: "receipt", t: "Acompanhe suas compras", d: "Consulte suas movimentações e o histórico do cartão sem precisar esperar a fatura chegar." },
          { icon: "mobile", t: "Fatura pelo celular", d: "Acesse a fatura pelo aplicativo e faça o pagamento via PIX." },
          { icon: "forward", t: "Antecipe compras pelo app", d: "O aplicativo também permite consultar e realizar a antecipação de compras." },
        ],
      },
      {
        type: "formsec",
        id: "solicitar",
        label: "Solicite seu Cartão Flávio’s",
        h2: "Quer aproveitar essas condições nas suas próximas compras?",
        text: "Preencha seus dados para iniciar o atendimento. A emissão do cartão e a definição do limite estão sujeitas à análise de crédito.",
        photo: { src: "modelo-cartao.webp", alt: "Cliente sorrindo mostra o Cartão Digital Flávio’s no celular", w: 1100, h: 1198, cls: "cutout" },
      },
      {
        type: "faq",
        id: "duvidas",
        label: "Dúvidas sobre o Cartão Flávio’s",
        h2: "Antes de pedir o seu, confira as principais condições",
        items: [
          ["A primeira compra realmente pode ter até 60 dias para pagar?", "Sim. O Cartão Flávio’s informa até 60 dias para o pagamento da primeira compra, conforme as condições vigentes."],
          ["O Cartão Flávio’s tem anuidade?", "A tabela de tarifas atual informa anuidade gratuita. Também existe tarifa de manutenção de conta de R$ 3,99 na tabela vigente. Consulte as regras e tarifas atualizadas antes da contratação."],
          ["Posso parcelar minhas compras?", "Sim. O Cartão Flávio’s oferece parcelamento em até 12x fixas. Nas condições vigentes, compras parceladas em até 5 vezes têm taxa de juros de 0%. Parcelamentos maiores podem ter juros e encargos."],
          ["A aprovação é imediata?", "Não há garantia de aprovação imediata. A Flávio’s informa agilidade na análise cadastral e de crédito, mas a emissão do cartão e o limite concedido dependem da análise de cada solicitação."],
          ["Onde posso usar o Cartão Flávio’s?", "O cartão é destinado a compras na rede credenciada do Sistema Flávio’s, conforme as regras de utilização vigentes."],
          ["Preciso ter o cartão físico para comprar?", "O Cartão Flávio’s também possui versão digital e pode ser acompanhado pelo aplicativo."],
          ["Posso acompanhar a fatura pelo celular?", "Sim. Pelo aplicativo você pode acompanhar compras e limite, consultar a fatura, pagar via PIX e realizar antecipação de compras."],
        ],
      },
      {
        type: "app",
        id: "aplicativo",
        label: "Cartão Flávio’s no celular",
        h2: "Limite, compras e fatura na palma da mão",
        text: "Baixe o aplicativo do Cartão Flávio’s para acompanhar o limite disponível, consultar suas compras, acessar a fatura e fazer pagamentos pelo celular.",
        avail: "Disponível para Android e iPhone",
        // Links das lojas publicados em cartaoflavios.com.br (consultado em 12/12/2026).
        stores: [
          { label: "Baixar no Google Play", icon: "android", href: "https://play.google.com/store/apps/details?id=com.ercard.flavios.cliente" },
          { label: "Baixar na App Store", icon: "apple", href: "https://apps.apple.com/br/app/cart%C3%A3o-fl%C3%A1vios/id1501396073" },
        ],
        note: "O uso do cartão e a concessão de crédito estão sujeitos à análise e às condições vigentes.",
        photo: APP,
      },
    ],
    footer: {
      brand: [
        "Cartão Flávio’s",
        "FLAVIOS CALCADOS ADMINISTRADORA DE CARTAO LTDA",
        "CNPJ: 33.587.453/0001-15",
        "Avenida Dom Emanuel, s/n, Qd 0001G, Lt 00001",
        "Jardim Todos os Santos II",
        "Senador Canedo / GO",
        "CEP 75261-306",
      ],
      cols: [
        [
          { title: "Atendimento", lines: ["De segunda a sexta, das 08h às 18h", "Exceto sábados, domingos e feriados"] },
          { title: "WhatsApp", lines: [["(62) 3212-8787", "https://wa.me/556232128787"]] },
        ],
        [
          { title: "Goiânia e Região", lines: [["(62) 3212-8787", "tel:+556232128787"], ["(62) 3414-8550", "tel:+556234148550"]] },
          { title: "Interior de Goiás", lines: [["(64) 3051-6615", "tel:+556430516615"]] },
        ],
        [
          { title: "Interior de Minas Gerais", lines: [["(34) 2018-1012", "tel:+553420181012"]] },
          { title: "E-mail", lines: [["sac@flavios.com.br", "mailto:sac@flavios.com.br"]] },
        ],
      ],
      credit: "Protótipo para aprovação. Imagens fornecidas pela Flávio’s.",
    },
  },
];

for (const p of PAGES) {
  mkdirSync(join(ROOT, p.slug), { recursive: true });
  writeFileSync(join(ROOT, p.slug, "index.html"), pageV2(p, { esc }));
  console.log("ok", p.slug);
}

// Página-índice com o link do protótipo.
writeFileSync(
  join(ROOT, "index.html"),
  `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Protótipo de LP | Cartão Flávio’s</title>
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="assets/img/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Parkinsans:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/v2.css?v=1">
<style>
.hub{min-height:100svh;display:flex;flex-direction:column;justify-content:center;gap:32px;background:linear-gradient(120deg,var(--deep),var(--brand));color:#fff}
.hub img{height:40px;width:auto}
.hub h1{color:#fff;max-width:18em}
.hub .card{display:flex;flex-direction:column;align-items:flex-start;gap:14px;max-width:560px;color:var(--ink)}
</style>
</head>
<body>
<main class="hub">
  <div class="wrap" style="display:grid;gap:32px">
    <img src="assets/img/logo-flavios-branca.webp" alt="Flávio’s" width="600" height="127">
    <h1>Protótipo da landing page do Cartão Flávio’s</h1>
    <div class="card tab">
      <h3>Cartão Flávio’s</h3>
      <p class="lede">Até 60 dias para pagar a sua primeira compra com o Cartão Flávio’s</p>
      <a class="btn" href="cartao/"><span>Abrir o protótipo</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></i></a>
    </div>
  </div>
</main>
</body>
</html>
`
);
console.log("ok index");
