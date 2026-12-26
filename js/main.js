/* TheWatchgirl Brand — site behaviour. Content lives in content.js, settings in config.js. */
(function () {
  "use strict";

  var cfg = window.TWG_CONFIG || {};
  var number = String(cfg.WHATSAPP_NUMBER || "").replace(/\D/g, "");
  var catalogUrl = cfg.CATALOG_URL || (number ? "https://wa.me/c/" + number : "");

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function waLink(message) {
    if (!number) return "";
    return "https://wa.me/" + number + (message ? "?text=" + encodeURIComponent(message) : "");
  }

  var toastTimer;
  function toast(msg) {
    var t = $(".toast") || document.body.appendChild(el("div", "toast"));
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 3500);
  }

  function pending(a, msg) {
    a.classList.add("is-pending");
    a.setAttribute("href", "#contact");
    a.addEventListener("click", function (e) { e.preventDefault(); toast(msg); });
  }

  function wireLinks(root) {
    $all("[data-wa]", root).forEach(function (a) {
      if (a.dataset.wired) return;
      a.dataset.wired = "1";
      var href = waLink(a.getAttribute("data-wa"));
      if (href) { a.href = href; a.target = "_blank"; a.rel = "noopener"; }
      else pending(a, "Our WhatsApp line will be here very soon.");
    });
    $all("[data-catalog]", root).forEach(function (a) {
      if (a.dataset.wired) return;
      a.dataset.wired = "1";
      if (catalogUrl) { a.href = catalogUrl; a.target = "_blank"; a.rel = "noopener"; }
      else pending(a, "Our catalog link will be here very soon.");
    });
  }

  /* Header menu */
  var menuBtn = $(".menu-btn"), nav = $("#nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $all("#nav a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); });
  });

  /* Footer bits */
  $("#year").textContent = new Date().getFullYear();
  $all("[data-founded]").forEach(function (n) { n.textContent = cfg.FOUNDED || "2022"; });
  $all("[data-social]").forEach(function (a) {
    var url = cfg[a.getAttribute("data-social")];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; }
  });

  var watchSvg = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="24" y="2" width="16" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="24" y="50" width="16" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="32" cy="32" r="19" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M32 21v11l7 5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><rect x="51" y="29" width="4" height="6" rx="1" fill="currentColor"/></svg>';

  /* Shop */
  var products = window.TWG_PRODUCTS || [];
  var productWrap = $("#products");
  products.forEach(function (p) {
    var card = el("article", "product");
    var media = el("div", "product-media");
    if (p.image) {
      var img = el("img"); img.src = p.image; img.alt = p.name; img.loading = "lazy";
      media.appendChild(img);
    } else {
      var ph = el("div", "placeholder"); ph.innerHTML = watchSvg; media.appendChild(ph);
    }
    if (p.tag) media.appendChild(el("span", "product-tag", p.tag));
    var body = el("div", "product-body");
    body.appendChild(el("h3", null, p.name));
    body.appendChild(el("p", null, p.note));
    var foot = el("div", "product-foot");
    foot.appendChild(el("span", "price", p.price || "Ask for price"));
    var btn = el("a", "btn btn-dark btn-sm", "Ask on WhatsApp");
    btn.setAttribute("data-wa", "Hello Watch Girl! I'm interested in: " + p.name + ". Is it available, and how much is it?");
    btn.href = "#contact";
    foot.appendChild(btn);
    body.appendChild(foot);
    card.appendChild(media); card.appendChild(body);
    productWrap.appendChild(card);
  });

  /* Carousels */
  var talks = window.TWG_CAROUSELS || [];
  var rail = $("#rail");
  talks.forEach(function (t, i) {
    var card = el("button", "talk");
    card.type = "button";
    card.setAttribute("aria-label", "Open carousel: " + t.title);
    var cover = el("div", "talk-cover");
    var slides = t.slides || [];
    if (slides.length) {
      var img = el("img"); img.src = slides[0]; img.alt = ""; img.loading = "lazy";
      cover.appendChild(img);
      cover.appendChild(el("span", "talk-count", slides.length + " slides"));
    } else {
      var ph = el("div", "talk-placeholder");
      ph.appendChild(el("span", "num", String(i + 1).padStart(2, "0")));
      ph.appendChild(el("span", "t", t.title));
      cover.appendChild(ph);
    }
    var body = el("div", "talk-body");
    body.appendChild(el("h3", null, t.title));
    if (t.caption) body.appendChild(el("p", null, t.caption));
    card.appendChild(cover); card.appendChild(body);
    card.addEventListener("click", function () { openViewer(i); });
    rail.appendChild(card);
  });
  $(".rail-btn.prev").addEventListener("click", function () { rail.scrollBy({ left: -300, behavior: "smooth" }); });
  $(".rail-btn.next").addEventListener("click", function () { rail.scrollBy({ left: 300, behavior: "smooth" }); });

  /* Viewer */
  var viewer = $("#viewer"), vTitle = $("#viewer-title"), vSlide = $("#viewer-slide"),
      vDots = $("#viewer-dots"), vLink = $("#viewer-link"), current = 0, slideIx = 0, lastFocus;

  function renderSlide() {
    var t = talks[current], slides = t.slides || [];
    vSlide.innerHTML = "";
    if (slides.length) {
      var img = el("img"); img.src = slides[slideIx]; img.alt = t.title + ", slide " + (slideIx + 1) + " of " + slides.length;
      vSlide.appendChild(img);
    } else {
      var ph = el("div", "talk-placeholder");
      ph.appendChild(el("span", "num", String(current + 1).padStart(2, "0")));
      ph.appendChild(el("span", "t", t.caption || t.title));
      vSlide.appendChild(ph);
    }
    vDots.innerHTML = "";
    for (var i = 0; i < Math.max(slides.length, 1); i++) vDots.appendChild(el("span", i === slideIx ? "on" : ""));
    var many = slides.length > 1;
    $all(".viewer-nav").forEach(function (b) { b.hidden = !many; });
  }
  function openViewer(i) {
    current = i; slideIx = 0; lastFocus = document.activeElement;
    vTitle.textContent = talks[i].title;
    if (talks[i].link) { vLink.href = talks[i].link; vLink.hidden = false; } else vLink.hidden = true;
    renderSlide();
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    $(".viewer-close").focus();
  }
  function closeViewer() {
    viewer.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function step(d) {
    var n = (talks[current].slides || []).length;
    if (n < 2) return;
    slideIx = (slideIx + d + n) % n;
    renderSlide();
  }
  $(".viewer-close").addEventListener("click", closeViewer);
  $(".viewer-nav.prev").addEventListener("click", function () { step(-1); });
  $(".viewer-nav.next").addEventListener("click", function () { step(1); });
  viewer.addEventListener("click", function (e) { if (e.target === viewer) closeViewer(); });
  document.addEventListener("keydown", function (e) {
    if (viewer.hidden) return;
    if (e.key === "Escape") closeViewer();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  var touchX = null;
  vSlide.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  vSlide.addEventListener("touchend", function (e) {
    if (touchX == null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* Q&A list */
  var qa = window.TWG_QA || [];
  var qaList = $("#qa-list"), qaEmpty = $("#qa-empty");
  qa.forEach(function (item, i) {
    var d = el("details", "qa-item");
    if (i === 0) d.open = true;
    var s = el("summary");
    var wrap = el("span");
    if (item.category) { wrap.appendChild(el("span", "qa-cat", item.category)); wrap.appendChild(document.createElement("br")); }
    wrap.appendChild(document.createTextNode(item.q));
    s.appendChild(wrap);
    var a = el("div", "qa-a"); a.appendChild(el("p", null, item.a));
    d.appendChild(s); d.appendChild(a);
    d.dataset.search = (item.q + " " + item.a + " " + (item.category || "")).toLowerCase();
    qaList.appendChild(d);
  });
  $("#qa-search").addEventListener("input", function (e) {
    var term = e.target.value.trim().toLowerCase(), shown = 0;
    $all(".qa-item", qaList).forEach(function (d) {
      var hit = !term || d.dataset.search.indexOf(term) !== -1;
      d.hidden = !hit; if (hit) shown++;
    });
    qaEmpty.hidden = shown !== 0;
  });

  /* Ask form → WhatsApp */
  $("#ask-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#ask-name").value.trim(), watch = $("#ask-watch").value.trim(), q = $("#ask-q").value.trim();
    var err = $("#ask-error");
    if (!q) { err.hidden = false; $("#ask-q").focus(); return; }
    err.hidden = true;
    var msg = "Hello Watch Girl! I have a watch question." +
      (name ? "\nName: " + name : "") +
      (watch ? "\nWatch: " + watch : "") +
      "\nQuestion: " + q;
    var href = waLink(msg);
    if (!href) { toast("Our WhatsApp line will be here very soon."); return; }
    window.open(href, "_blank", "noopener");
  });

  wireLinks(document);
})();
