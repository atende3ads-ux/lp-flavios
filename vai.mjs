import { wave } from './layout-v2.mjs';

const t = [
  "",
  "Hero",
  "Novidade pra quem tem Cartão Flávio's",
  "Seu dinheiro vai… e volta.",
  "Com o Vai e Vem + Flávio's, você paga R$ 12,99 por mês na fatura do seu Cartão Flávio's e todo mês esse valor volta pra você em vale de Uber, Americanas, cinema, lanche e muito mais.",
  "",
  "Quero o Vai e Vem",
  "Sem fidelidade. Se não quiser mais, é só pedir pra sair.",
  "O que é",
  "O que você paga, volta pra você",
  "O Vai e Vem + Flávio's é um pacote do seu Cartão Flávio's. A tarifa é de R$ 12,99 por mês e vem na sua fatura. Mas ela não fica parada: todo mês que você paga a fatura, você ganha recompensas pra usar com marcas que você já conhece.",
  "Pode ser uma corrida de Uber, um vale pra comprar na Americanas, um ingresso de cinema, um sorvete no Bob's. Você escolhe o que fizer mais sentido pra você naquele mês.",
  "Como funciona",
  "É simples assim",
  "Faça sua adesão. Pelo App Cartão Flávio's, pelo SAC ou em qualquer loja Flávio's.",
  "Pague sua fatura. Pode ser o valor total ou o mínimo. É isso que libera sua recompensa do mês.",
  "Receba o SMS. Em até 24 horas depois do pagamento, chega um link no seu celular.",
  "Escolha em até 5 dias. Entre no link e escolha suas recompensas. Dá pra juntar mais de uma até completar seu saldo.",
  "Use em até 30 dias. Ative o vale e use no parceiro escolhido.",
  "Fica de olho no SMS! O link vale só por 5 dias. Mantenha seu celular sempre atualizado no cadastro do Cartão Flávio's.",
  "",
  "Quero entrar no Vai e Vem",
  "Recompensas",
  "Olha o que você pode escolher todo mês",
  "Uber · R$ 13 de desconto numa viagem · uso no app Uber",
  "Americanas · vale-compra de R$ 13 · Uso exclusivo no site da Americanas. Não vale no app nem em loja física.",
  "Pague Menos · vale-compra de R$ 13 · Uso no app ou site da Pague Menos.",
  "Ingresso.com · R$ 10 ou R$ 12 pro cinema · Uso no site ou app Ingresso.com. Não vale na bilheteria física do cinema. Crédito de uso único, sem saldo remanescente ou troco.",
  "99 Food · R$ 10 pra pedir comida · Uso no app 99, opção Food. Compra única, sem saldo remanescente ou troco.",
  "99 Táxi · R$ 10 em corrida · Uso no app 99. Compra única, sem saldo remanescente ou troco.",
  "AppGas · R$ 10 no gás · Uso no app ou site AppGas. Compra única, sem saldo remanescente ou troco.",
  "Bob's · R$ 6 por 1 casquinha<br>R$ 11 por 2 casquinhas<br>R$ 12 por 1 sundae · Lojas Bob's participantes.",
  "McDonald's · Vale Méqui de R$ 5 · Balcão, drive-thru e McCafé participantes. Não vale em totens de autoatendimento, app ou delivery.",
  "Claro, TIM e Vivo · Bônus celular de R$ 13,00 · Bônus para celular conforme a regra vigente do parceiro.",
  "Fome de Tudo · doação solidária · ajuda quem precisa",
  "Pode usar mais de um benefício, de acordo com seus créditos.",
  "",
  "Na prática, fica assim",
  "Você paga R$ 12,99 no mês. Pagou a fatura, chega o SMS. Você escolhe R$ 13 de desconto no Uber e vai pro trabalho, pro médico ou pra casa da sua mãe pagando menos. No mês seguinte, se quiser, troca por um cinema com a família.",
  "",
  "Quero o Vai e Vem",
  "Sem fidelidade",
  "Não gostou? Sai quando quiser.",
  "No Vai e Vem não tem multa nem fidelidade. Se quiser voltar pro pacote anterior, é só pedir pelo App ou pelo SAC antes do fechamento da sua fatura.",
  "Dúvidas frequentes",
  "Qual o valor?",
  "O Vai e Vem Flávio's é cobrado diretamente na fatura do Cartão Flávio's e o valor é de R$ 12,99.",
  "Preciso pagar a fatura inteira pra ganhar?",
  "Não. Pagando o valor total ou o mínimo, você ganha a recompensa do mês. Pagamento abaixo do mínimo ou pagamentos de faturas com cartão cancelado, não estão elegíveis a recompensa.",
  "Como recebo minha recompensa?",
  "Em até 24hs após o pagamento da fatura que tenha Vai e Vem Flávio's, chegará um SMS com um link que mostrará todas as opções disponíveis. O prazo para escolher é de até 5 dias.",
  "E se eu perder o prazo do SMS?",
  "O link vence depois de 5 dias e a recompensa daquele mês se perde. Por isso, mantenha seu celular atualizado.",
  "Quanto tempo tenho pra usar?",
  "30 dias depois de ativar o vale, seguindo as regras de cada parceiro.",
  "Posso escolher mais de uma recompensa?",
  "Pode. Dá pra combinar até completar o saldo do mês.",
  "Ganho mais de uma vez no mês?",
  "Não. É uma recompensa por mês.",
  "Posso desabilitar quando quiser?",
  "Pode sim. Para desabilitar basta acessar nosso APP Cartão Flávio's ou entrando em contato com o nosso time atendimento SAC. O contato precisa ser feito antes do fechamento de sua fatura.",
  "Os parceiros podem mudar?",
  "Sim, os parceiros e as recompensas podem mudar conforme a disponibilidade.",
  "Formulário",
  "Quero meu Vai e Vem",
  "Deixe seus dados que a gente te chama pra ativar.",
  "",
  "",
  "Quero ativar",
  "",
  "Aderir pelo App",
  "",
  "Pronto! Recebemos seus dados. Em breve a gente te chama pra ativar seu Vai e Vem. Se preferir, já pode aderir agora pelo App Cartão Flávio's.",
  "Chamada final",
  "Sua fatura agora te dá alguma coisa de volta.",
  "",
  "Quero o Vai e Vem",
  "Rodapé",
  "Flávio's Calçados · Cartão Flávio's",
  "Tarifa de R$ 12,99 por mês cobrada na fatura do Cartão Flávio's. Recompensa liberada mediante pagamento da fatura (total ou mínimo), limitada a 1 por mês. Prazo de 5 dias pra escolher e 30 dias pra usar. Parceiros sujeitos a alteração. Regulamento completo em www.cartaoflavios.com.br/vaievem"
];

const img = '../assets/img/';
const icons = ['0.webp','4.webp','3.webp','ingresso.com.png','5.webp','5.webp','6.webp','1.webp','2.webp','celular.svg'];
const icon = i => icons[i] ? `<img src="${img}vai/${icons[i]}" alt="" width="58" height="58">` : '<span class="heart" aria-hidden="true">♥</span>';
const cta = i => `<a class="action" href="#adesao">${t[i]}</a>`;
const head = i => `<span class="label">${t[i]}</span><h2>${t[i+1]}</h2>`;
const form = id => `<div class="panel" id="${id}">
<h2>${t[64]}</h2>
<form>
<p>${t[65]}</p>
<label>Nome<input autocomplete="name" required pattern=".*\\S.*"></label>
<label>Celular com DDD <small>(o mesmo do cadastro do cartão)</small><input type="tel" autocomplete="tel-national" required maxlength="15" placeholder="(00) 00000-0000" pattern="\\([0-9]{2}\\) [0-9]{5}-[0-9]{4}"></label>
<label>Cidade<input autocomplete="address-level2" required pattern=".*\\S.*"></label>
<label>Você já tem o Cartão Flávio's?<select required><option value="">Selecione</option><option>Sim</option><option>Não, mas quero fazer</option></select></label>
<button class="action">${t[68]}</button>
</form>
<p hidden role="status">${t[72]}</p>
<details class="app"><summary>${t[70]}</summary>
<a href="https://play.google.com/store/apps/details?id=com.ercard.flavios.cliente">Google Play</a> · <a href="https://apps.apple.com/br/app/cart%C3%A3o-fl%C3%A1vios/id1501396073">App Store</a></details>
</div>`;

const pageUrl = 'https://aprovacoes.3ads.com.br/lp-flavios/vai-e-vem/';
const shareImage = pageUrl + 'compartilhamento.png';
const shareTitle = "Vai e Vem + Flávio's";
const shareAlt = `${shareTitle}. ${t[3]} Cliente mostrando o aplicativo do Cartão Flávio's.`;

export const vai = {
 slug:'vai-e-vem', brand:"Vai e Vem + Flávio's", hero:{h1:t[3]},
 render: fonts => `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${shareTitle}</title>
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${shareTitle}">
<meta property="og:description" content="${t[4]}">
<meta property="og:url" content="${pageUrl}">
<meta property="og:image" content="${shareImage}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${shareAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${shareTitle}">
<meta name="twitter:description" content="${t[4]}">
<meta name="twitter:image" content="${shareImage}">
<meta name="twitter:image:alt" content="${shareAlt}">
<link rel="icon" href="${img}favicon.svg"><link rel="stylesheet" href="${fonts}">
<link rel="stylesheet" href="../assets/vai.css?v=2"></head><body>
<header><div class="box"><img src="${img}logo-flavios-branca.webp" width="156" alt="Flávio's"><nav>${[8,12,22,44].map(i=>`<a href="#s${i}">${t[i]}</a>`).join('')}</nav>${cta(6)}</div></header>
<main>
<section class="sun hero"><div class="box">
<img class="mark" src="${img}vai-e-vem.webp" alt="Vai e Vem + Flávio's">
<strong>${t[2]}</strong><h1>${t[3]}</h1><p>${t[4]}</p>${cta(6)}<p class="note">${t[7]}</p></div>
${wave('white')}</section>
<section id="s8"><div class="box split"><div>${head(8)}<p>${t[10]}</p><p>${t[11]}</p></div>
<img class="model" src="${img}modelo-cartao.webp" alt="Cliente com o aplicativo do Cartão Flávio's"></div>${wave('light')}</section>
<section id="s12"><div class="box">${head(12)}
<div class="steps">${t.slice(14,19).map((line,i)=>{const end=line.indexOf('.')+1;return `<article><b>0${i+1}</b><h3>${line.slice(0,end)}</h3>${line.slice(end)}</article>`}).join('')}</div>
<p class="notice">${t[19]}</p>${cta(21)}</div>${wave('white')}</section>
<section id="s22"><div class="box">${head(22)}
<div class="grid">${t.slice(24,35).map((line,i)=>{const [name,value,channel]=line.split(' · ');return `<article>${icon(i)}<h3>${name}</h3><div>${value}</div><div class="channel">${channel}</div></article>`}).join('')}
<article class="combo">${t[35]}</article></div>
<div class="example"><h2>${t[37]}</h2><p>${t[38]}</p>${cta(40)}</div></div>${wave('deep')}</section>
<section class="blue"><div class="box">${head(41)}<p>${t[43]}</p></div>${wave('light')}</section>
<section id="s44"><div class="box"><h2>${t[44]}</h2>
${Array.from({length:9},(_,i)=>`<details><summary>${t[45+i*2]}</summary><p>${t[46+i*2]}</p></details>`).join('')}</div>${wave('gold')}</section>
<section class="sun"><div class="box split"><img class="phone" src="${img}cartao-app.webp" alt="App Cartão Flávio's">${form('adesao')}</div>${wave('deep')}</section>
<section class="blue"><h2>${t[74]}</h2>${cta(76)}${wave('deep')}</section></main>
<footer><strong>${t[78]}</strong><p>${t[79]} <mark>Link a confirmar</mark></p>
<p>FLAVIOS CALCADOS & ESPORTES LTDA | CNPJ: 02.138.006/0001-55 | Avenida 24 de outubro nº 1.383, Qd. 39, Lt. 01 | Bairro: Campinas | Goiânia / GO | CEP 74505-010</p>
<p>sac@flavios.com.br | tel. (62) 3414-8550 e (64) 3051-6615 | Atendimento DE SEG. A SEX. DAS 09H ÀS 17:30H. EXCETO SÁBADOS, DOMINGOS E FERIADOS</p></footer>
<script>
for(const form of document.forms){
 const phone=form.querySelector('input[type=tel]');
 phone.oninput=()=>{
  const d=phone.value.replace(/[^0-9]/g,'').slice(0,11);
  phone.value=d.length>2?'('+d.slice(0,2)+') '+d.slice(2,7)+(d.length>7?'-'+d.slice(7):''):d;
 };
 form.onsubmit=e=>{
  e.preventDefault();
  window.open('https://wa.me/556232128787?text='+encodeURIComponent('${t[68]}'),'_blank','noopener,noreferrer');
  form.reset();
  form.hidden=true;
  form.nextElementSibling.hidden=false;
 };
}
</script></body></html>`
};
