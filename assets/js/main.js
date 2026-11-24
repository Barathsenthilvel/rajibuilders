(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Contact details from SITE ---------- */
  const telHref = "tel:" + SITE.phone.replace(/[^\d+]/g, "");
  const telHref2 = "tel:" + SITE.phone2.replace(/[^\d+]/g, "");
  const waMsg = encodeURIComponent(SITE.defaultMsg);
  const waHref = "https://wa.me/" + SITE.whatsapp + "?text=" + waMsg;
  const waHref2 = "https://wa.me/" + SITE.whatsapp2 + "?text=" + waMsg;

  $$(".js-phone").forEach((el) => (el.textContent = SITE.phone));
  $$(".js-phone2").forEach((el) => (el.textContent = SITE.phone2));
  $$(".js-email").forEach((el) => (el.textContent = SITE.email));
  $$(".js-phone-link").forEach((el) => (el.href = telHref));
  $$(".js-phone-link2").forEach((el) => (el.href = telHref2));
  $$(".js-email-link").forEach((el) => (el.href = "mailto:" + SITE.email));
  $$(".js-wa-link").forEach((el) => (el.href = waHref));
  $$(".js-wa-link2").forEach((el) => (el.href = waHref2));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Header / nav ---------- */
  const header = $("#header"), nav = $("#nav"), burger = $("#burger"), toTop = $("#toTop");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", scrollY > 40);
    toTop.classList.toggle("is-visible", scrollY > 600);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0 }));
  burger.addEventListener("click", () => {
    nav.classList.toggle("is-open");
    burger.classList.toggle("is-open");
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.classList.remove("is-open");
  }));

  // active link on scroll
  const navLinks = $$(".nav a:not(.btn)");
  const sections = navLinks.map((a) => {
    const href = a.getAttribute("href");
    return href && href.startsWith("#") ? $(href) : null;
  }).filter(Boolean);

  if (sections.length > 0) {
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => navIO.observe(s));
  }

  /* ---------- Hero slider ---------- */
  const slides = $$(".hero__slide"), dotsWrap = $("#heroDots");
  let current = 0, timer;
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Slide " + (i + 1));
    b.addEventListener("click", () => go(i));
    dotsWrap.appendChild(b);
  });
  const dots = $$("button", dotsWrap);
  function go(i) {
    slides[current].classList.remove("is-active");
    dots[current].classList.remove("is-active");
    current = (i + slides.length) % slides.length;
    slides[current].classList.add("is-active");
    dots[current].classList.add("is-active");
    clearInterval(timer);
    timer = setInterval(() => go(current + 1), 6000);
  }
  $(".hero__arrow--prev").addEventListener("click", () => go(current - 1));
  $(".hero__arrow--next").addEventListener("click", () => go(current + 1));
  go(0);

  /* ---------- Package cards ---------- */
  $("#pkgGrid").innerHTML = PACKAGES.map((p) => `
    <article class="pkg reveal ${p.featured ? "pkg--featured" : ""} pkg--${p.id}">
      ${p.featured ? `<span class="pkg__ribbon">Popular</span>` : ""}
      <span class="pkg__tag">${esc(p.tag)}</span>
      <h3 class="pkg__name">${esc(p.name)}</h3>
      <div class="pkg__price-banner">
        <div class="pkg__price-val">₹ ${Math.round(p.rate).toLocaleString("en-IN")}</div>
        <div class="pkg__price-unit">PER SQ.FT</div>
      </div>
      <ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="pkg__btns">
        <a href="#compare" class="btn ${p.featured ? "btn--gold" : "btn--outline"}" data-open-pkg="${p.id}">View Full Specification</a>
        <a href="#pkgScope" class="btn btn--outline" data-open-scope="${p.id}" style="font-size:12.5px;padding:9px 18px">View Scope &amp; Extras →</a>
        <a href="#calculator" class="link" style="text-align:center" data-calc-pkg="${p.id}">Calculate cost →</a>
      </div>
    </article>`).join("");

  /* ---------- Package Inclusions & Exclusions Scope ---------- */
  const scopeWrap = $("#pkgScopeBody");
  const scopeTabs = $("#pkgScopeTabs");

  const renderSingleScope = (pkgKey) => {
    const data = PACKAGE_EXTRAS[pkgKey];
    if (!data) return "";
    return `
      <div class="pkg-scope__card-wrap">
        <div class="pkg-scope__meta-bar">
          <div class="pkg-scope__meta-info">
            <span class="pkg-scope__badge">${esc(data.tag)}</span>
            <h4 class="pkg-scope__card-title">${esc(data.name)}</h4>
            <span class="pkg-scope__card-rate">${inr(data.rate)} <small>/ sqft</small></span>
          </div>
          <div class="pkg-scope__meta-pills">
            <span class="pill-tag pill-tag--included"><svg class="ico"><use href="#i-check"/></svg> 8 Works Included</span>
            <span class="pill-tag pill-tag--excluded"><svg class="ico"><use href="#i-shield"/></svg> Transparent Add-on Rates</span>
          </div>
        </div>

        <div class="pkg-scope__grid">
          <!-- INCLUDED WORKS -->
          <div class="pkg-scope__col pkg-scope__col--included">
            <div class="pkg-scope__bar pkg-scope__bar--included">
              <svg class="ico"><use href="#i-check"/></svg>
              <span>OTHER WORKS INCLUDED IN PACKAGE</span>
            </div>
            <ul class="pkg-scope__list pkg-scope__list--included">
              ${data.included.map((item) => {
                const isRoof = item.includes("roof") || item.includes("Cooling") || item.includes("Terrace");
                return `
                  <li class="${isRoof ? "is-highlight-included" : ""}">
                    <span class="list-bullet-ico"><svg class="ico"><use href="#i-check"/></svg></span>
                    <span class="item-text">${esc(item)}</span>
                    ${isRoof ? `<span class="tag-spec">Package Roof Spec</span>` : ""}
                  </li>`;
              }).join("")}
            </ul>
          </div>

          <!-- NOT INCLUDED -->
          <div class="pkg-scope__col pkg-scope__col--excluded">
            <div class="pkg-scope__bar pkg-scope__bar--excluded">
              <svg class="ico"><use href="#i-x"/></svg>
              <span>What’s not included in any packages</span>
            </div>
            <ul class="pkg-scope__list pkg-scope__list--excluded">
              ${data.notIncluded.map((item) => `
                <li class="${item.isRate ? "has-rate" : ""}">
                  <span class="bullet-dot"></span>
                  <div class="item-content">
                    <span class="item-name">${esc(item.name)}</span>
                    <span class="rate-badge ${item.isRate ? "rate-badge--price" : ""}">${esc(item.rate)}</span>
                  </div>
                </li>
              `).join("")}
            </ul>
            <p class="pkg-scope__note">* Some jobs may increase or decrease based on Agreement &amp; Packages.</p>
          </div>
        </div>
      </div>
    `;
  };

  const renderAllScopes = () => {
    const keys = ["standard", "premium", "luxury"];
    return `
      <div class="pkg-scope-all">
        ${keys.map((k) => {
          const data = PACKAGE_EXTRAS[k];
          return `
            <div class="pkg-scope-all__card ${data.featured ? "is-featured" : ""}">
              <div class="pkg-scope-all__head">
                ${data.featured ? `<span class="pkg-scope-all__pop">Popular</span>` : ""}
                <span class="pkg-scope-all__tag">${esc(data.tag)}</span>
                <h4>${esc(data.name)}</h4>
                <div class="pkg-scope-all__price">${inr(data.rate)}<span>/sqft</span></div>
              </div>

              <!-- Included -->
              <div class="pkg-scope-all__sec">
                <div class="pkg-scope__bar pkg-scope__bar--included">
                  <svg class="ico"><use href="#i-check"/></svg>
                  <span>OTHER WORKS INCLUDED</span>
                </div>
                <ul class="pkg-scope__list pkg-scope__list--compact pkg-scope__list--included">
                  ${data.included.map((item) => {
                    const isRoof = item.includes("roof") || item.includes("Cooling") || item.includes("Terrace");
                    return `<li class="${isRoof ? "is-highlight-included" : ""}"><span class="list-bullet-ico"><svg class="ico"><use href="#i-check"/></svg></span><span class="item-text">${esc(item)}</span></li>`;
                  }).join("")}
                </ul>
              </div>

              <!-- Excluded -->
              <div class="pkg-scope-all__sec">
                <div class="pkg-scope__bar pkg-scope__bar--excluded">
                  <svg class="ico"><use href="#i-x"/></svg>
                  <span>What’s not included in packages</span>
                </div>
                <ul class="pkg-scope__list pkg-scope__list--compact pkg-scope__list--excluded">
                  ${data.notIncluded.map((item) => `
                    <li class="${item.isRate ? "has-rate" : ""}">
                      <span class="bullet-dot"></span>
                      <div class="item-content">
                        <span class="item-name">${esc(item.name)}</span>
                        <span class="rate-badge ${item.isRate ? "rate-badge--price" : ""}">${esc(item.rate)}</span>
                      </div>
                    </li>
                  `).join("")}
                </ul>
                <p class="pkg-scope__note">* May vary based on Agreement.</p>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  };

  const setScopeView = (scope) => {
    if (!scopeWrap) return;
    if (scope === "all") {
      scopeWrap.innerHTML = renderAllScopes();
    } else {
      scopeWrap.innerHTML = renderSingleScope(scope);
    }
    if (scopeTabs) {
      $$("button", scopeTabs).forEach((b) => {
        b.classList.toggle("is-active", b.dataset.scope === scope);
      });
    }
  };

  if (scopeTabs) {
    scopeTabs.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b && b.dataset.scope) setScopeView(b.dataset.scope);
    });
  }
  setScopeView("standard");

  /* ---------- Spec comparison ---------- */
  const compare = $("#compare"), tabs = $("#compareTabs"), acc = $("#specAccordion");
  const views = [["all", "Compare All"], ...PACKAGES.map((p) => [p.id, p.name])];
  tabs.innerHTML = views.map(([id, label]) => `<button role="tab" data-view="${id}">${esc(label)}</button>`).join("");
  const setView = (v) => {
    compare.dataset.view = v;
    $$("button", tabs).forEach((b) => b.classList.toggle("is-active", b.dataset.view === v));
    if (typeof setScopeView === "function") {
      if (v === "all") {
        setScopeView("all");
      } else if (PACKAGE_EXTRAS[v]) {
        setScopeView(v);
      }
    }
  };
  tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setView(b.dataset.view); });
  setView("all");

  const cell = (txt, i) => {
    const p = PACKAGES[i];
    const na = txt === "—";
    return `<div data-pkg="${p.id}"${na ? ' class="na"' : ""}><span class="spec__cell-label">${esc(p.name)}</span>${esc(txt)}</div>`;
  };
  acc.innerHTML = SPECS.map((cat, n) => `
    <div class="acc${n === 0 ? " is-open" : ""}">
      <button class="acc__btn" aria-expanded="${n === 0}">
        <span class="acc__num">${String(n + 1).padStart(2, "0")}</span>
        <span class="acc__icon"><svg><use href="#i-${cat.icon}"/></svg></span>
        <span class="acc__title">${esc(cat.title)}</span>
        <span class="acc__plus"></span>
      </button>
      <div class="acc__panel"><div class="acc__inner"><div class="spec">
        <div class="spec__row spec__row--head"><div class="spec__label">Item</div>${PACKAGES.map((p) => `<div data-pkg="${p.id}">${esc(p.name)}</div>`).join("")}</div>
        ${cat.rows.map(([label, ...vals]) => `<div class="spec__row"><div class="spec__label">${esc(label)}</div>${vals.map(cell).join("")}</div>`).join("")}
      </div></div></div>
    </div>`).join("");
  acc.addEventListener("click", (e) => {
    const btn = e.target.closest(".acc__btn");
    if (!btn) return;
    const item = btn.parentElement, open = !item.classList.contains("is-open");
    item.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open);
  });

  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open-pkg]");
    if (o) setView(o.dataset.openPkg);
    const s = e.target.closest("[data-open-scope]");
    if (s) {
      setScopeView(s.dataset.openScope);
    }
    const c = e.target.closest("[data-calc-pkg]");
    if (c) { calcPkg.value = c.dataset.calcPkg; calc(); }
  });

  /* ---------- Calculator ---------- */
  const calcPkg = $("#calcPkg");
  calcPkg.innerHTML = PACKAGES.map((p) => `<option value="${p.id}"${p.featured ? " selected" : ""}>${esc(p.name)} — ${inr(p.rate)}/sqft</option>`).join("");
  function calc() {
    const p = PACKAGES.find((x) => x.id === calcPkg.value);
    const pExtra = PACKAGE_EXTRAS[calcPkg.value];

    if (pExtra) {
      const cRateEl = $("#calcCompoundRate");
      const sRateEl = $("#calcSumpRate");
      if (cRateEl) cRateEl.textContent = "₹" + pExtra.compoundRate + "/sqft";
      if (sRateEl) sRateEl.textContent = "₹" + pExtra.sumpRate + "/L";
    }

    const floors = +$("#calcFloors").value || 1;
    const area = Math.max(0, +$("#calcArea").value || 0);
    const parking = Math.max(0, +$("#calcParking").value || 0);
    const totalArea = area * floors + parking;
    const houseCost = totalArea * p.rate;

    const compoundArea = Math.max(0, +($("#calcCompoundArea")?.value || 0));
    const sumpLitres = Math.max(0, +($("#calcSumpLitres")?.value || 0));
    const compoundCost = pExtra ? compoundArea * pExtra.compoundRate : 0;
    const sumpCost = pExtra ? sumpLitres * pExtra.sumpRate : 0;
    const grandTotal = houseCost + compoundCost + sumpCost;

    $("#calcTotalArea").textContent = totalArea.toLocaleString("en-IN") + " sqft";
    $("#calcRate").textContent = inr(p.rate);
    const houseCostEl = $("#calcHouseCost");
    if (houseCostEl) houseCostEl.textContent = inr(houseCost);

    const cRow = $("#calcCompoundRow");
    if (cRow) {
      if (compoundArea > 0) {
        cRow.style.display = "flex";
        $("#calcCompoundAreaDisplay").textContent = compoundArea.toLocaleString("en-IN");
        $("#calcCompoundCost").textContent = inr(compoundCost);
      } else {
        cRow.style.display = "none";
      }
    }

    const sRow = $("#calcSumpRow");
    if (sRow) {
      if (sumpLitres > 0) {
        sRow.style.display = "flex";
        $("#calcSumpLitresDisplay").textContent = sumpLitres.toLocaleString("en-IN");
        $("#calcSumpCost").textContent = inr(sumpCost);
      } else {
        sRow.style.display = "none";
      }
    }

    $("#calcTotal").textContent = inr(grandTotal);
  }
  $("#calcForm").addEventListener("input", calc);
  calc();

  /* ---------- Process timeline & steel ---------- */
  $("#timeline").innerHTML = STAGES.map((s, i) => `
    <div class="step reveal"><span class="step__num">${i + 1}</span><h4>${esc(s.title)}</h4>
    <ul>${s.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("");
  $("#steelGrid").innerHTML = STEEL.map(([k, v]) => `<div class="steel__item"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("");

  /* ---------- Ongoing Sites ---------- */
  if ($("#ongoingSitesGrid")) {
    $("#ongoingSitesGrid").innerHTML = ONGOING_SITES.map((site) => `
      <article class="site-card reveal">
        <div class="site-card__img">
          <img src="${site.img}" alt="${esc(site.name)} Ongoing Site" />
          <span class="site-card__badge"><span class="site-card__pulse"></span> Ongoing</span>
        </div>
        <div class="site-card__body">
          <div class="site-card__loc">
            <svg class="ico"><use href="#i-pin"/></svg>
            <span>${esc(site.region)}</span>
          </div>
          <h3 class="site-card__title">${esc(site.name)}</h3>
          <p class="site-card__type">${esc(site.type)}</p>
          <div class="site-card__stage">
            <svg class="ico"><use href="#i-helmet"/></svg>
            <span>Current Stage: <b>${esc(site.stage)}</b></span>
          </div>
          <a href="#contact" class="btn btn--outline btn--block site-card__btn" data-site-loc="${esc(site.name)}, ${esc(site.region)}">
            Inquire About Site →
          </a>
        </div>
      </article>`).join("");

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-site-loc]");
      if (btn) {
        const locInput = $("#siteLocationInput");
        if (locInput) locInput.value = btn.dataset.siteLoc;
      }
    });
  }

  /* ---------- Site Videos ---------- */
  if ($("#siteVideosGrid") && typeof SITE_VIDEOS !== "undefined") {
    $("#siteVideosGrid").innerHTML = SITE_VIDEOS.map((vid) => `
      <article class="video-card reveal">
        <div class="video-card__player">
          <video controls preload="metadata" poster="${vid.poster}">
            <source src="${vid.src}" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div class="video-card__body">
          <div class="video-card__loc">
            <svg class="ico"><use href="#i-pin"/></svg>
            <span>${esc(vid.location)}</span>
          </div>
          <h3 class="video-card__title">${esc(vid.title)}</h3>
        </div>
      </article>`).join("");
  }

  /* ---------- Gallery filter + lightbox ---------- */
  const figs = $$("#gallery figure");
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("#filters button").forEach((x) => x.classList.toggle("is-active", x === b));
    figs.forEach((f) => f.classList.toggle("is-hidden", b.dataset.filter !== "all" && f.dataset.cat !== b.dataset.filter));
  });
  const lb = $("#lightbox"), lbImg = $("img", lb);
  figs.forEach((f) => f.addEventListener("click", () => {
    lbImg.src = $("img", f).src.replace(/w=\d+/, "w=1600");
    lb.classList.add("is-open");
  }));
  lb.addEventListener("click", (e) => { if (e.target !== lbImg) lb.classList.remove("is-open"); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("is-open"); });

  /* ---------- Enquiry form -> WhatsApp ---------- */
  $("#enquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const lines = [
      "*New Enquiry — Raji Builders*",
      "Name: " + d.name,
      "Mobile: " + d.mobile,
      d.email && "Email: " + d.email,
      d.location && "Site Location: " + d.location,
      d.package && "Package: " + d.package,
      d.area && "Built-up Area: " + d.area + " sqft",
      d.message && "Message: " + d.message,
    ].filter(Boolean);
    window.open(waHref + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    e.target.reset();
  });

  /* ---------- Reveal on scroll + counters ---------- */
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length;
    const pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-IN")) + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      const c = e.target.querySelector("[data-count]");
      if (c) countUp(c);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
})();
