// Protótipo: entradas de seção, máscara de telefone e envio para o WhatsApp.
// Nesta fase o formulário não grava nada; o envio só abre o WhatsApp com a mensagem da LP.
(() => {
  const root = document.documentElement;
  root.classList.add("js");

  // PROTÓTIPO: número de WhatsApp informado na copy; confirmar com o cliente antes de publicar.
  const WHATSAPP = document.body.dataset.waNumber;

  // Entrada das partes de cada seção, em cascata, uma única vez.
  const items = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // Botões que levam a um formulário: rola, marca a opção indicada e põe o foco no primeiro campo.
  document.querySelectorAll('a[href^="#form-"]').forEach((a) => {
    a.addEventListener("click", () => {
      const box = document.getElementById(a.getAttribute("href").slice(1));
      if (!box) return;
      if (a.dataset.pick) {
        const radio = [...box.querySelectorAll('input[type="radio"]')].find((r) => r.value === a.dataset.pick);
        if (radio) radio.checked = true;
      }
      const input = box.querySelector("input");
      if (input) setTimeout(() => input.focus({ preventScroll: true }), 650);
    });
  });

  // Máscara simples de telefone brasileiro.
  document.querySelectorAll('input[type="tel"]').forEach((input) => {
    input.addEventListener("input", () => {
      const d = input.value.replace(/\D/g, "").slice(0, 11);
      let out = d;
      if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
      if (d.length > 6) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
      input.value = out;
    });
  });

  // Envio: os dados não são gravados; a pessoa segue para o WhatsApp.
  document.querySelectorAll("form[data-wa]").forEach((form) => {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      const ok = form.querySelector(".form-ok");
      if (ok) ok.hidden = false;
      // Sem mensagem de WhatsApp na copy, o protótipo só confirma o envio na própria página.
      if (!form.dataset.wa) return;
      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(form.dataset.wa)}`;
      window.open(url, "_blank", "noopener");
    });
  });

  // Localizador de lojas: estado → cidade → loja.
  const finder = document.querySelector("[data-finder]");
  const data = document.getElementById("lojas-data");
  if (finder && data) {
    const lojas = JSON.parse(data.textContent);
    const [uf, cidade, loja] = finder.querySelectorAll("select");
    const out = finder.querySelector(".finder-out");
    const UF = { GO: "Goiás", MG: "Minas Gerais" };
    const fill = (sel, values, label = (v) => v) => {
      sel.length = 1;
      values.forEach((v) => sel.add(new Option(label(v), v)));
      sel.disabled = !values.length;
      sel.value = values.length === 1 ? values[0] : "";
    };
    const uniq = (list) => [...new Set(list)];
    const show = () => {
      const l = lojas.find((x) => x.loja === loja.value && x.cidade === cidade.value);
      out.hidden = !l;
      if (!l) return;
      out.replaceChildren();
      [["strong", l.loja], ["span", l.end], ["span", l.tel]].forEach(([tag, text]) => {
        if (!text) return;
        const el = document.createElement(tag);
        el.textContent = text;
        out.append(el);
      });
    };
    const onCidade = () => { fill(loja, lojas.filter((x) => x.uf === uf.value && x.cidade === cidade.value).map((x) => x.loja)); out.hidden = true; };
    const onUf = () => { fill(cidade, uniq(lojas.filter((x) => x.uf === uf.value).map((x) => x.cidade))); onCidade(); };
    fill(uf, uniq(lojas.map((x) => x.uf)), (v) => UF[v] || v);
    uf.addEventListener("change", onUf);
    cidade.addEventListener("change", onCidade);
    loja.addEventListener("change", () => { out.hidden = true; });
    finder.querySelector("button").addEventListener("click", () => {
      const empty = [uf, cidade, loja].find((sel) => !sel.value);
      if (empty) { empty.focus(); return; }
      show();
    });
  }
})();
