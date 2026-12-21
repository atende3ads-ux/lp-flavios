// Gera as LPs da Flávio's a partir das copies aprovadas (copy/cartao.txt e copy/natal.txt).
// Uso: node build.mjs   →   cartao/index.html, natal/index.html e index.html
// A copy é intocável: os textos abaixo são transcrição literal do documento.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pageV2 } from "./layout-v2.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const LOGO = { src: "logo-flavios-branca.webp", w: 600, h: 127 };
const FONTS = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Parkinsans:wght@400;500&display=swap";
const CSS_VERSION = 8;
// Aviso de Privacidade publicado no site da Flávio's.
const PRIVACIDADE = "https://www.flavios.com.br/aviso-de-privacidade";
// Regulamento publicado em flavios.com.br/regulamentos (consultado em 12/12/2026).
const REGULAMENTO = "https://storage-dash.increazy.com/folders/575/72561/Regulamento%20de%20Campanha%20-%20PDF%20t%C3%ADtulo%20e%20descri%C3%A7ao/1795468094_Regulamento_Natal_de_Ouro_Fl%C3%A1vio's_FINAL.pdf";
// Lojas listadas em flavios.com.br/nossas-lojas (consultado em 12/12/2026).
const LOJAS = JSON.parse(readFileSync(join(ROOT, "lojas.json"), "utf8"));
const APP = { src: "cartao-app.webp", alt: "Celular com o aplicativo e o Cartão Digital Flávio’s", w: 520, h: 948 };

const PAGES = [
  {
    slug: "cartao",
    waves: true,
    brand: "Cartão Flávio’s",
    title: "Cartão Flávio’s | Até 60 dias para pagar a primeira compra",
    desc: "Tenha um limite para comprar na Flávio’s sem comprometer o limite de outros cartões e acompanhe suas compras e fatura pelo aplicativo sempre que precisar.",
    favicon: "favicon.svg",
    fonts: FONTS,
    cssVersion: 13,
    heroForm: false,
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
      cta: { label: "Quero meu Cartão Flávio’s", href: "#form-final" },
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
        { name: "privacidade", label: "Estou ciente do Aviso de Privacidade.", required: true, link: ["Aviso de Privacidade", PRIVACIDADE] },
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
        split: true,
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
          { label: "Baixar no Google Play", badge: { src: "badge-google-play.webp", w: 646, h: 192 }, href: "https://play.google.com/store/apps/details?id=com.ercard.flavios.cliente" },
          { label: "Baixar na App Store", badge: { src: "badge-app-store.svg", w: 120, h: 40 }, href: "https://apps.apple.com/br/app/cart%C3%A3o-fl%C3%A1vios/id1501396073" },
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
  {
    slug: "natal",
    brand: "Natal de Ouro Flávio’s",
    title: "Natal de Ouro Flávio’s | Concorra a R$ 50 mil em barras de ouro",
    desc: "Faça suas compras de Natal na Flávio’s, cadastre seus comprovantes e participe. Pagando com o Cartão Flávio’s, você recebe números da sorte em dobro.",
    favicon: "favicon.svg",
    fonts: FONTS,
    cssVersion: 12,
    logo: LOGO,
    // A copy não traz telefone nem WhatsApp: o topo leva ao formulário do catálogo.
    waNumber: "",
    topCta: "Acessar catálogo de Natal",
    // A copy só prevê formulário na seção 06.
    heroForm: false,
    nav: [
      ["#ofertas", "Ofertas"],
      ["#cartao", "Cartão Flávio’s"],
      ["#lojas", "Lojas"],
      ["#duvidas", "Como funciona"],
    ],
    hero: {
      cover: true,
      // Pinheiros da transição: posição (%), altura e quanto sobem na colina.
      snow: [[2.5, 118, 0.22], [8.5, 74, 0.32], [21, 62, 0.22], [26, 104, 0.25], [66, 66, 0.3], [70.5, 48, 0.25], [80, 58, 0.12], [85.5, 92, 0.2]],
      label: "Natal de Ouro Flávio’s",
      icon: "gift",
      // Selo oficial da campanha, enviado pela 3ADS: entra no lugar do rótulo de texto (mesmo conteúdo).
      seal: { src: "natal-selo.webp", alt: "Natal de Ouro Flávio’s", w: 1000, h: 334 },
      kicker: "5 GANHADORES • R$ 10 MIL EM BARRAS DE OURO PARA CADA UM",
      h1: "A cada R$ 350 em compras, ganhe 1 número da sorte e concorra a R$ 50 mil em barras de ouro",
      sub: "Faça suas compras de Natal na Flávio’s, cadastre seus comprovantes e participe. Pagando com o Cartão Flávio’s, você recebe números da sorte em dobro.",
      cta: { label: "Acessar catálogo de Natal", href: "#form-final" },
      note: "Compras participantes de 24/11/2026 a 04/01/2027. Consulte o regulamento completo.",
      // Foto da campanha, recortada do banner publicado em flavios.com.br.
      photo: { src: "natal-hero-papai-noel-ouro.webp", alt: "Papai Noel segurando uma barra de ouro da Flávio’s, com luzes de Natal ao fundo", w: 2000, h: 1032 },
    },
    form: {
      aria: "Catálogo de Natal",
      stack: true,
      fields: [
        ["nome", "Nome", "text"],
        ["whatsapp", "WhatsApp", "tel"],
        ["email", "E-mail", "email", true],
      ],
      checks: [
        { name: "privacidade", label: "Li e estou de acordo com o Aviso de Privacidade", required: true, link: ["Aviso de Privacidade", PRIVACIDADE] },
        { name: "ofertas", label: "Quero receber ofertas e novidades da Flávio’s", required: false },
      ],
      submit: "Acessar catálogo de Natal",
      // Sem WhatsApp na copy: o protótipo só confirma o envio; o catálogo ainda não existe.
      ok: "Protótipo: nesta fase os dados não são gravados. O catálogo de Natal será liberado aqui após o envio.",
      todo: "link do catálogo de Natal e destino dos cadastros",
    },
    sections: [
      {
        type: "products",
        id: "ofertas",
        label: "Ofertas para o seu Natal",
        h2: "Presente bom é aquele que combina com quem vai receber",
        text: "Tênis, sandálias, calçados para as festas e opções para presentear toda a família. Confira uma prévia das ofertas que estarão no catálogo.",
        items: [
          { cat: "Feminino", name: "[Nome do produto]", de: "[00,00]", por: "[00,00]", photo: { src: "natal-cat-feminino.webp", alt: "", w: 640, h: 640 }, todo: "produto, imagem e preços" },
          { cat: "Masculino", name: "[Nome do produto]", de: "[00,00]", por: "[00,00]", photo: { src: "natal-cat-masculino.webp", alt: "", w: 640, h: 640 }, todo: "produto, imagem e preços" },
          { cat: "Infantil", name: "[Nome do produto]", de: "[00,00]", por: "[00,00]", photo: { src: "natal-cat-infantil.webp", alt: "", w: 640, h: 640 }, todo: "produto, imagem e preços" },
          { cat: "Esportivo", name: "[Nome do produto]", de: "[00,00]", por: "[00,00]", photo: { src: "natal-cat-esportivo.webp", alt: "", w: 640, h: 640 }, todo: "produto, imagem e preços" },
        ],
        cta: "Quero ver todas as ofertas",
      },
      {
        type: "cards",
        id: "cartao",
        cols: 3,
        label: "Com o Cartão Flávio’s, suas chances aumentam",
        h2: "Pagou com o Cartão Flávio’s? Seus números da sorte valem em dobro",
        text: "A cada R$ 350 em compras, você recebe 1 número da sorte. Se o valor for pago com o Cartão Flávio’s, você recebe 2 números.",
        items: [
          { icon: "ticket", t: "1 número a cada R$ 350", d: "Comprou R$ 350 usando outra forma de pagamento? Você recebe 1 número da sorte." },
          { icon: "card", t: "2 números com o Cartão Flávio’s", d: "Pagou os R$ 350 com o Cartão Flávio’s? Você recebe 2 números da sorte." },
          { icon: "coins", t: "O saldo que sobrar continua valendo", d: "Se a compra ultrapassar R$ 350 e não completar outro múltiplo, o valor restante fica acumulado para as próximas compras durante a promoção." },
        ],
        cta: "Acessar catálogo de Natal",
      },
      {
        type: "finder",
        id: "lojas",
        label: "Tem uma Flávio’s perto de você",
        h2: "Encontre a loja mais próxima e escolha seus presentes",
        text: "Consulte as unidades participantes da promoção e encontre a melhor opção para comprar na sua região.",
        fields: [
          ["uf", "Estado", "Selecionar estado"],
          ["cidade", "Cidade", "Selecionar cidade"],
          ["loja", "Loja", "Selecionar loja"],
        ],
        cta: "Ver loja mais próxima",
        note: "Consulte no regulamento as lojas participantes. Estoques, modelos, cores e numerações podem variar entre as unidades.",
        todo: "lista de lojas participantes (o protótipo usa as lojas publicadas em flavios.com.br/nossas-lojas)",
        stores: LOJAS,
      },
      {
        type: "faq",
        id: "duvidas",
        label: "Antes de participar",
        h2: "Veja como funciona o Natal de Ouro Flávio’s",
        items: [
          ["Como faço para participar?", "Faça compras nas lojas participantes ou no site da Flávio’s durante o período da promoção. Depois, acesse a página do Natal de Ouro, faça seu cadastro e envie uma foto do cupom ou nota fiscal emitida no seu CPF."],
          ["Quanto preciso comprar para ganhar um número da sorte?", "A cada R$ 350 acumulados em compras válidas, você recebe um número da sorte. O valor não precisa estar em uma única compra. O saldo restante pode ser acumulado para as próximas compras durante a campanha."],
          ["Qual é a premiação?", "Serão 5 ganhadores. Cada contemplado receberá uma barra de ouro no valor de referência de R$ 10 mil, totalizando R$ 50 mil em prêmios."],
          ["O Cartão Flávio’s dá mais números da sorte?", "Sim. Quando os R$ 350 em compras são pagos com o Cartão Flávio’s, o cliente recebe números da sorte em dobro."],
          ["Preciso cadastrar minha compra?", "Sim. Apenas realizar a compra não garante a participação. É necessário fazer o cadastro e enviar o comprovante fiscal pelo site da promoção dentro do prazo previsto no regulamento."],
          ["A nota fiscal pode estar no CPF de outra pessoa?", "Não. O regulamento determina que o comprovante fiscal esteja no CPF da pessoa participante."],
          ["Até quando posso participar?", "As compras participantes podem ser realizadas de 24/11/2026 a 04/01/2027 às 23h59. Os comprovantes também precisam ser cadastrados dentro do período estabelecido no regulamento."],
          ["Quem pode participar?", "Consumidores maiores de 18 anos, com CPF válido, que cumpram as condições previstas no regulamento."],
        ],
        cta: { label: "Consultar regulamento completo", href: REGULAMENTO },
      },
      {
        type: "formsec",
        id: "catalogo",
        label: "Catálogo de Natal",
        h2: "Veja as ofertas e escolha seus presentes de Natal",
        text: "Preencha seus dados para acessar o catálogo da campanha e conferir os produtos selecionados.",
      },
    ],
    footer: {
      brand: ["Flávio’s", "CNPJ 02.138.006/0001-55", "Deptomarketing@flavios.com.br"],
      cols: [
        [{ title: "Natal de Ouro Flávio’s", lines: ["Certificado de Autorização SPA/ME nº 04.054432/2026"] }],
        [{ title: "", lines: [["Regulamento completo", REGULAMENTO], ["Aviso de Privacidade", PRIVACIDADE]] }],
      ],
      notice: ["Informação importante", "Promoção válida conforme o Regulamento Natal de Ouro Flávio’s. Período de participação de 24/11/2026 a 04/01/2027. A participação exige cadastro completo e validação dos comprovantes fiscais. Consulte o regulamento para lojas participantes, critérios de participação, datas de apuração e demais condições."],
      credit: "Protótipo para aprovação. Imagens da campanha e do site da Flávio’s.",
    },
  },
];

import { vai } from "./vai.mjs";
for (const p of PAGES) {
  mkdirSync(join(ROOT, p.slug), { recursive: true });
  writeFileSync(join(ROOT, p.slug, "index.html"), pageV2(p, { esc }));
  console.log("ok", p.slug);
}

// Página-índice com os links dos protótipos.
mkdirSync(join(ROOT, vai.slug), { recursive: true });
writeFileSync(join(ROOT, vai.slug, "index.html"), vai.render(FONTS));
writeFileSync(
  join(ROOT, "index.html"),
  `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Protótipos de LP | Flávio’s</title>
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="assets/img/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS}" rel="stylesheet">
<link rel="stylesheet" href="assets/v2.css?v=${CSS_VERSION}">
<style>
.hub{min-height:100svh;display:flex;flex-direction:column;justify-content:center;gap:32px;padding-block:48px;background:linear-gradient(120deg,var(--deep),var(--brand));color:#fff}
.hub img{height:40px;width:auto}
.hub h1{color:#fff;max-width:18em}
.hub ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}
.hub .card{display:flex;flex-direction:column;align-items:flex-start;gap:14px;color:var(--ink)}
.hub .card .btn{margin-top:auto}
</style>
</head>
<body>
<main class="hub">
  <div class="wrap" style="display:grid;gap:32px">
    <img src="assets/img/logo-flavios-branca.webp" alt="Flávio’s" width="600" height="127">
    <h1>Protótipos das landing pages da Flávio’s</h1>
    <ul>
      ${[...PAGES, vai].map(
        (p) => `<li class="card tab">
        <h3>${esc(p.brand)}</h3>
        <p class="lede">${esc(p.hero.h1)}</p>
        <a class="btn" href="${p.slug}/"><span>Abrir o protótipo</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></i></a>
      </li>`
      ).join("\n      ")}
    </ul>
  </div>
</main>
</body>
</html>
`
);
console.log("ok index");
