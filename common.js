// Effetti condivisi: navbar, carrello, biografia, animazioni di comparsa, bottoni contatto.
(function () {
  const nav = document.querySelector(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const actions = document.createElement("div");
  actions.className = "nav-actions";
  if (nav) nav.appendChild(actions);

  /* ======================================================
     CARRELLO (salvato nel browser, condiviso tra le pagine)
     ====================================================== */
  const KEY = "ms-cart";
  let memory = {};
  const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return { ...memory }; }
  };
  const write = (c) => {
    memory = c;
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
    listeners.forEach((fn) => fn());
  };
  const listeners = [];
  const byId = (id) => (typeof PRODUCTS !== "undefined" ? PRODUCTS.find((p) => p.id === id) : null);

  // ogni riga del carrello ha una chiave "id|colore|taglia"
  const keyOf = (id, colore = "", taglia = "") => [id, colore, taglia].join("|");
  window.Cart = {
    items() {
      const c = read();
      return Object.entries(c).map(([key, q]) => {
        const [id, colore = "", taglia = ""] = key.split("|");
        return { key, p: byId(id), q, colore, taglia };
      }).filter((x) => x.p && x.q > 0);
    },
    add(id, n = 1, opt = {}) { const c = read(); const k = keyOf(id, opt.colore, opt.taglia); c[k] = (c[k] || 0) + n; write(c); },
    set(key, q) { const c = read(); if (q <= 0) delete c[key]; else c[key] = q; write(c); },
    remove(key) { const c = read(); delete c[key]; write(c); },
    clear() { write({}); },
    count() { return this.items().reduce((s, x) => s + x.q, 0); },
    subtotal() { return this.items().reduce((s, x) => s + x.q * x.p.prezzo, 0); },
    onChange(fn) { listeners.push(fn); },
  };
  // aggiorna se il carrello cambia in un'altra scheda
  window.addEventListener("storage", (e) => { if (e.key === KEY) listeners.forEach((fn) => fn()); });

  if (nav && typeof PRODUCTS !== "undefined") {
    const cartBtn = document.createElement("button");
    cartBtn.type = "button";
    cartBtn.className = "cart-btn";
    cartBtn.setAttribute("aria-label", "Apri il carrello");
    cartBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 4h2.2l2.1 10.4a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2L21 8H6.2"/>
        <circle cx="9.5" cy="20" r="1.3"/><circle cx="17.5" cy="20" r="1.3"/>
      </svg>
      <span class="cart-count">0</span>`;
    actions.appendChild(cartBtn);

    const mini = document.createElement("div");
    mini.className = "mini-cart";
    mini.setAttribute("role", "dialog");
    mini.setAttribute("aria-label", "Anteprima carrello");
    document.body.appendChild(mini);

    const toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
    let toastT;
    window.showToast = (msg) => {
      toast.innerHTML = msg;
      toast.classList.add("show");
      clearTimeout(toastT);
      toastT = setTimeout(() => toast.classList.remove("show"), 2200);
    };

    const badge = cartBtn.querySelector(".cart-count");
    let lastCount = Cart.count();

    const renderMini = () => {
      const items = Cart.items();
      const n = Cart.count();
      badge.textContent = n;
      badge.classList.toggle("empty", n === 0);
      if (n > lastCount) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
      lastCount = n;

      if (!items.length) {
        mini.innerHTML = `
          <div class="mc-head"><b>Il tuo carrello</b><button class="mc-x" data-mc-close aria-label="Chiudi">✕</button></div>
          <div class="mc-empty">
            <div class="mc-empty-ico">🛒</div>
            <p>Il carrello è vuoto.<br /><span>Anche Mattia, all'inizio, non aveva niente.</span></p>
            <a href="negozio.html" class="btn solid">Vai al negozio <span class="arr">→</span></a>
          </div>`;
      } else {
        mini.innerHTML = `
          <div class="mc-head"><b>Il tuo carrello</b><span>${n} ${n === 1 ? "articolo" : "articoli"}</span><button class="mc-x" data-mc-close aria-label="Chiudi">✕</button></div>
          <ul class="mc-list">
            ${items.map(({ key, p, q, colore, taglia }) => `
              <li>
                <div class="mc-thumb">${productImage(p, colore)}</div>
                <div class="mc-info">
                  <b>${p.nome}</b>
                  <span>${[colore, taglia && "Taglia " + taglia].filter(Boolean).join(" · ") || formatEuro(p.prezzo)}</span>
                  <div class="qty">
                    <button data-dec="${key}" aria-label="Togli uno">−</button>
                    <output>${q}</output>
                    <button data-inc="${key}" aria-label="Aggiungi uno">+</button>
                  </div>
                </div>
                <div class="mc-right">
                  <b>${formatEuro(p.prezzo * q)}</b>
                  <button class="mc-rm" data-rm="${key}">Rimuovi</button>
                </div>
              </li>`).join("")}
          </ul>
          <div class="mc-foot">
            <div class="mc-total"><span>Subtotale</span><b>${formatEuro(Cart.subtotal())}</b></div>
            <small>Spedizione calcolata al checkout · gratuita sopra 50 €</small>
            <a href="checkout.html" class="btn solid mc-go">Vai al checkout <span class="arr">→</span></a>
            <a href="negozio.html" class="mc-continue">Continua lo shopping</a>
          </div>`;
      }
    };
    renderMini();
    Cart.onChange(renderMini);

    const openMini = () => { mini.classList.add("open"); cartBtn.classList.add("active"); };
    const closeMini = () => { mini.classList.remove("open"); cartBtn.classList.remove("active"); };
    window.openMiniCart = openMini;
    cartBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      mini.classList.contains("open") ? closeMini() : openMini();
    });
    mini.addEventListener("click", (e) => {
      e.stopPropagation();
      const t = e.target.closest("button");
      if (!t) return;
      if (t.dataset.inc) { const it = Cart.items().find((x) => x.key === t.dataset.inc); if (it) Cart.set(it.key, it.q + 1); }
      else if (t.dataset.dec) { const it = Cart.items().find((x) => x.key === t.dataset.dec); if (it) Cart.set(it.key, it.q - 1); }
      else if (t.dataset.rm) Cart.remove(t.dataset.rm);
      else if (t.hasAttribute("data-mc-close")) closeMini();
    });
    document.addEventListener("click", closeMini);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMini(); });
  }

  /* ======================================================
     BIOGRAFIA
     ====================================================== */
  if (nav && typeof BIO !== "undefined") {
    const btn = document.createElement("button");
    btn.className = "bio-btn";
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML = '<span class="bio-dot"></span><span class="bio-lbl">Biografia</span>';
    actions.appendChild(btn);

    const panel = document.createElement("div");
    panel.className = "bio-overlay";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", "Biografia di Mattia Salvatori");
    panel.innerHTML = `
      <div class="bio-backdrop" data-close></div>
      <aside class="bio-panel" tabindex="-1">
        <div class="bio-top">
          <span class="eyebrow">Biografia</span>
          <button class="bio-close" type="button" data-close aria-label="Chiudi la biografia">✕</button>
        </div>
        <div class="bio-cover">
          <img src="elegante.png" alt="Mattia Salvatori in abito elegante" />
          <div>
            <h2>Mattia<br /><em>Salvatori</em></h2>
            <p>La vera storia dell'uomo che c'è sempre.</p>
          </div>
        </div>
        <dl class="bio-facts">
          ${BIO.scheda.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
        </dl>
        <nav class="bio-index">
          ${BIO.capitoli.map((c, i) => `<a href="#bio-cap-${i}">${String(i + 1).padStart(2, "0")} · ${c.titolo}</a>`).join("")}
        </nav>
        ${BIO.capitoli.map((c, i) => `
          <section class="bio-chapter" id="bio-cap-${i}">
            <span class="bio-n">Capitolo ${String(i + 1).padStart(2, "0")}</span>
            <h3>${c.titolo}</h3>
            ${c.testo.map((p, k) => `<p${i === 0 && k === 0 ? ' class="dropcap"' : ""}>${p}</p>`).join("")}
          </section>
          ${i === 2 ? '<div class="bio-trio"><div>🍺<span>Birra</span></div><div>🍑<span>Figa</span></div><div>🏎️<span>Ferrari</span></div></div>' : ""}
          ${i === 4 ? '<blockquote class="bio-quote">Nessun datore di lavoro ha mai detto di no due volte.</blockquote>' : ""}
        `).join("")}
        <blockquote class="bio-quote big">${BIO.citazione}<cite>— Mattia Salvatori</cite></blockquote>
        <div class="bio-end">
          <a class="btn solid" href="index.html#lavori" data-close>Guarda i suoi lavori <span class="arr">→</span></a>
        </div>
      </aside>`;
    document.body.appendChild(panel);

    const box = panel.querySelector(".bio-panel");
    const open = () => {
      panel.classList.add("open");
      document.documentElement.classList.add("no-scroll");
      box.scrollTop = 0;
      setTimeout(() => box.focus(), 50);
    };
    const close = () => {
      panel.classList.remove("open");
      document.documentElement.classList.remove("no-scroll");
    };
    btn.addEventListener("click", (e) => { e.stopPropagation(); open(); });
    panel.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("open")) close(); });

    panel.querySelectorAll(".bio-index a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const t = panel.querySelector(a.getAttribute("href"));
      box.scrollTo({ top: t.offsetTop - 80, behavior: "smooth" });
    }));

    if (location.hash === "#biografia") open();
    window.openBio = open;
  }

  window.observeReveals = function () {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
  };

  window.setupContacts = function () {
    document.querySelectorAll("[data-call]").forEach((a) => {
      if (CONTATTI.telefono) a.href = "tel:" + CONTATTI.telefono.replace(/\s/g, "");
      else a.href = "index.html#contatti";
    });
    document.querySelectorAll("[data-mail]").forEach((a) => {
      if (CONTATTI.whatsapp) {
        a.href = "https://wa.me/" + CONTATTI.whatsapp + "?text=" + encodeURIComponent(CONTATTI.messaggio || "");
        a.target = "_blank";
        a.rel = "noopener";
      } else a.href = "index.html#contatti";
    });
    document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  };
})();
