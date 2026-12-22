/* Store Locator landing page (#2391, Matt's feedback 17-18 Dec 2026): #/store-locator.
   The header's "Find your local store" opens this page; a search, "Use my location" or a state chip opens
   Find a store (#1528): #/stores?q=<suburb or postcode>, #/stores?loc=1, #/stores?state=NSW.
   app.js calls CC_LANDING.render(main) from its router. Scenarios: UX.md, "Store Locator landing page". */
window.CC_LANDING = (() => {
  "use strict";
  const ROUTE = "#/store-locator";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (name, w = 24, h = w) => `<img src="../shared/icons/${name}" alt="" width="${w}" height="${h}" />`;
  const D = () => window.CC_DATA;
  const onPage = () => !!$("#lp");
  const load = (store, k, d) => { try { const v = store.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const save = () => { try { sessionStorage.setItem("cc-lp-v1", JSON.stringify(S)); } catch {} };

  // State chips. Browsing a state measures km from its capital (shown in Find a store's count line).
  const STATES = [
    ["NSW", "New South Wales"], ["VIC", "Victoria"], ["QLD", "Queensland"], ["WA", "Western Australia"],
    ["SA", "South Australia"], ["TAS", "Tasmania"], ["ACT", "Australian Capital Territory"], ["NT", "Northern Territory"],
  ];

  const S = Object.assign({ q: "", sent: null }, load(sessionStorage, "cc-lp-v1", {})); // what they typed, and the last search sent to Find a store
  let err = null;       // null | { kind: "empty" } | { kind: "unknown", q, near: [suburbs] }
  let loc = "idle";     // idle | locating | slow | failed | blocked
  let locToken = 0, locTimers = [];
  let sIdx = -1;        // active suggestion
  let quiet = false;    // focus the field after an error without opening the suggestions over the message

  /* ---------- Page ---------- */
  function render(app) {
    document.title = "Find your local store | Carpet Court";
    err = null; sIdx = -1; if (loc !== "blocked") loc = "idle";
    // Back from Find a store: the picked state and the latest search come from there (unsent typing here is kept).
    const F = load(sessionStorage, "cc-locator-v2", null);
    const picked = F && F.region === "state" ? (F.filters && F.filters.states && F.filters.states[0]) : null;
    if (F && F.query && F.region !== "state" && (S.q === S.sent || !S.q) && F.query !== S.q) { S.q = S.sent = F.query; save(); }
    app.innerHTML = `
      <div class="lp" id="lp">
        <section class="lp-hero" aria-labelledby="lp-title">
          <div class="lp-hero__inner wrap">
          <div class="lp-hero__main">
            <p class="lp-over">Store locator</p>
            <h1 class="lp-h1" id="lp-title">Find your local store</h1>
            <p class="lp-intro">See and feel our flooring, blinds and rugs in person, get advice from a local expert and book your free measure and quote.</p>
            <!-- Wireframe (#2391, Matt's mock): the search sits in a white card inside the hero -->
            <form class="lp-search" id="lp-form" role="search" autocomplete="off" novalidate>
              <label class="lp-label" for="lp-q">Where are you shopping from?</label>
              <div class="lp-search__row">
                <div class="lp-searchbar" id="lp-searchbox">
                  <div class="lp-searchbar__field">
                    ${icon("magnifying-glass.svg", 20)}
                    <input id="lp-q" type="text" enterkeyhint="search" placeholder="Enter your suburb or postcode" value="${esc(S.q)}" role="combobox" aria-expanded="false" aria-controls="lp-suggest" aria-autocomplete="list" aria-describedby="lp-err" />
                    <button type="button" class="lp-searchbar__clear" data-lp="clear" aria-label="Clear search" ${S.q ? "" : "hidden"}>${icon("close.svg", 20)}</button>
                  </div>
                  <div id="lp-suggest" class="suggest" role="listbox" aria-label="Suggestions" hidden></div>
                </div>
                <button type="submit" class="btn btn--primary lp-search__go">Find stores</button>
              </div>
              <div id="lp-err" class="lp-msg-slot"></div>
              <div class="lp-search__loc">
                <span class="lp-locslot" id="lp-locbtn"></span>
                <p class="lp-search__privacy">We only use your location to find stores near you.</p>
              </div>
              <div id="lp-lochint" class="lp-msg-slot"></div>
            </form>
            <div class="lp-states">
              <p class="lp-label" id="lp-states-label">Or browse stores by state</p>
              <ul class="lp-states__list" aria-labelledby="lp-states-label">${STATES.map(([code, name]) => `<li><a class="lp-chip ${picked === code ? "is-selected" : ""}" href="#/stores?state=${code}" data-lp-state="${code}" aria-label="Stores in ${name}"${picked === code ? ' aria-current="true"' : ""}>${code}</a></li>`).join("")}</ul>
            </div>
          </div>
          <div class="lp-map" id="lp-map"></div>
          </div>
        </section>

        <section class="lp-why" aria-labelledby="lp-why-title">
          <div class="wrap">
          <div class="lp-sh"><h2 class="lp-h2" id="lp-why-title">Why visit your local store?</h2><p class="lp-sub">Every Carpet Court store is locally owned, so you get personal service backed by Australia's largest flooring and blinds retailer.</p></div>
          <ul class="lp-why__grid">
            ${[
              ["in-store-blue.svg", "See it in person", "Feel the texture, compare colours side by side and take samples home to see them in your own light."],
              ["consultation.svg", "Free measure and quote", "Book a time that suits you and your local team will measure up at home and give you a quote."],
              ["comments-blue.svg", "Local expert advice", "Talk through your rooms, budget and lifestyle with people who know the local homes and installers."],
            ].map(([ic, t, d]) => `<li class="lp-card"><span class="lp-iconcircle" aria-hidden="true">${icon(ic, 28)}</span><div class="lp-card__txt"><h3 class="lp-h3">${t}</h3><p class="lp-card__text">${d}</p></div></li>`).join("")}
          </ul>
          </div>
        </section>

        <section class="lp-band" aria-labelledby="lp-band-title">
          <div class="wrap">
          <div class="lp-band__inner"><!-- card (May, 22 Dec) -->
            <div class="lp-sh"><h2 class="lp-h2" id="lp-band-title">Can't get to a store?</h2><p class="lp-sub">We can come to you, or you can try floors in your own room online.</p></div>
            <div class="lp-band__btns">
              <button type="button" class="btn btn--primary lp-btn--icon-right" data-action="open-chat" data-context="consultation">Book a free consultation${icon("arrow-right-white.svg")}</button>
              <a class="btn btn--secondary lp-btn--icon-left" href="#" data-lp="visualiser">${icon("visualiser-grey.svg")}Use the Room Visualiser</a>
            </div>
          </div>
          </div>
        </section>
      </div>`;
    renderLoc(); renderErr(); renderMap();
  }

  /* ---------- Map panel: Australia with every store, or the 3 nearest stores once we know where they are ---------- */
  function where() {
    const d = D(), L = load(sessionStorage, "cc-locator-v2", null);
    if (L && L.loc === "success") return { title: "Stores near you", geo: [d.ORIGIN.lat, d.ORIGIN.lng], all: "#/stores?loc=1", allLabel: "See all stores near you" };
    if (L && L.query && L.origin && L.region === "all") return { title: `Stores near ${L.searchedLabel}`, geo: [L.origin.lat, L.origin.lng], all: `#/stores?q=${encodeURIComponent(L.query)}`, allLabel: `See all stores near ${L.searchedLabel}` };
    const myId = load(localStorage, "cc-mystore", null), my = myId && d.STORES.find((s) => s.id === myId);
    if (my) return { title: "Near your store", geo: my.geo, all: `#/stores?q=${encodeURIComponent(my.postcode)}`, allLabel: `See all stores near ${my.short}` };
    return null;
  }
  const kmBetween = (a, b) => { const r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r; const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  const project = (lat, lng, z) => { const sc = 256 * 2 ** z, sin = Math.sin((lat * Math.PI) / 180); return [((lng + 180) / 360) * sc, (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * sc]; };
  const unprojectY = (y, z) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / (256 * 2 ** z)))) * 180) / Math.PI;
  let mapPts = [], mapKey = "";
  // The finder map's controls (May, 23 Dec: the same map as Find a store): Map / Satellite, full screen, zoom. Google's own buttons sit outside the view.
  let mapType = "m", mapZoom = 0;
  const FS_ICON = `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="#666" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const mapControls = () => `<div class="gmap__type mapbox__type" role="group" aria-label="Map type"><button type="button" data-lp="map-type" data-t="m" aria-pressed="${mapType === "m"}">Map</button><button type="button" data-lp="map-type" data-t="k" aria-pressed="${mapType === "k"}">Satellite</button></div>
      <button type="button" class="gmap__fs mapbox__fs" data-lp="map-full" aria-label="View map full screen">${FS_ICON}</button>
      <div class="mapbox__zoom"><button type="button" data-lp="map-zoom" data-z="1" aria-label="Zoom in">+</button><button type="button" data-lp="map-zoom" data-z="-1" aria-label="Zoom out">−</button></div>`;

  function renderMap() {
    const box = $("#lp-map"); if (!box) return;
    const d = D(), w = where();
    let pins, card;
    if (!w) {
      mapPts = d.STORES.map((s) => ({ geo: s.geo }));
      pins = mapPts.map(() => `<span class="lp-pin">${icon("pin-other.svg", 16, 21)}</span>`).join(""); // Store Map Pin, Default (mobile size)
      card = `<div class="lp-mapcard lp-mapcard--empty"><span class="lp-iconcircle" aria-hidden="true">${icon("map-pin-blue.svg", 28)}</span><div><p class="lp-h3">Your nearest stores will show here</p><p class="lp-mapcard__text">Search by suburb or postcode, or use your location, to see the stores near you and their opening hours.</p></div></div>`;
    } else {
      const near = d.STORES.map((s) => ({ s, km: kmBetween(w.geo, s.geo) })).sort((a, b) => a.km - b.km).slice(0, 3);
      // Store Map Pin: the nearest store is Selected (CC pin + label), the next two are Default.
      mapPts = near.map((n) => ({ geo: n.s.geo }));
      pins = near.map((n, i) => i === 0
        ? `<span class="lp-pin lp-pin--sel">${icon("pin-cc.svg", 40, 52)}<span class="lp-pin__label">${esc(n.s.short)}</span></span>`
        : `<span class="lp-pin">${icon("pin-other.svg", 20, 26)}</span>`).join("");
      card = `<div class="lp-mapcard"><p class="lp-h3">${esc(w.title)}</p>
        <ul class="lp-near">${near.map((n) => `<li><div class="lp-near__txt"><p class="lp-near__name">${esc(n.s.name)}</p><p class="lp-near__meta">${n.km.toFixed(1)} km · ${esc(n.s.open)}</p></div><a class="lp-tbtn lp-near__go" href="#/store/${n.s.id}" aria-label="View store page: ${esc(n.s.name)}"><span>View store page</span></a></li>`).join("")}</ul>
        <a class="lp-tbtn lp-mapcard__all" href="${w.all}"><span>${esc(w.allLabel)}</span>${icon("arrow-right-alt.svg", 16, 11)}</a></div>`;
    }
    box.innerHTML = `<div class="lp-map__view" aria-hidden="true"><iframe class="lp-map__frame" title="Map" tabindex="-1" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><div class="lp-map__pins">${pins}</div></div>${mapControls()}${card}`;
    box.classList.toggle("is-near", !!w);
    mapKey = ""; mapZoom = 0; placeMap(); // a new place starts at the fitted zoom
  }
  // Fit the points into the part of the map the card doesn't cover, then place the pins with Web Mercator.
  function placeMap() {
    const view = $("#lp-map .lp-map__view"); if (!view) return;
    const W = view.offsetWidth, H = view.offsetHeight; if (!W || !H) return;
    const card = $("#lp-map .lp-mapcard"), overlay = card && getComputedStyle(card).position === "absolute";
    const reserve = overlay ? card.offsetHeight + 24 : 0, usableH = Math.max(80, H - reserve);
    // Pins hang above their point (tip at the store); the selected pin's label sits under it. Keep room for both.
    const all = mapPts.length > 20, top = all ? 26 : 60, bottom = all ? 6 : 34;
    let z = all ? 5 : 12;
    for (; z > 2; z--) {
      const xs = mapPts.map((p) => project(p.geo[0], p.geo[1], z));
      const w = Math.max(...xs.map((x) => x[0])) - Math.min(...xs.map((x) => x[0])), h = Math.max(...xs.map((x) => x[1])) - Math.min(...xs.map((x) => x[1]));
      if (w <= W * (all ? 0.94 : 0.75) && h <= (usableH - top - bottom) * (all ? 1 : 0.8)) break;
    }
    z = Math.max(3, Math.min(18, z + mapZoom)); // + and − step from the fitted zoom, around the same centre
    const xs = mapPts.map((p) => project(p.geo[0], p.geo[1], z));
    const cx = (Math.min(...xs.map((x) => x[0])) + Math.max(...xs.map((x) => x[0]))) / 2;
    const cyPts = (Math.min(...xs.map((x) => x[1])) + Math.max(...xs.map((x) => x[1]))) / 2;
    const cy = cyPts + H / 2 - (top + usableH - bottom) / 2; // the points sit in the middle of the visible part, above the card
    const lat = unprojectY(cy, z), lng = (cx / (256 * 2 ** z)) * 360 - 180;
    const key = `${lat.toFixed(4)},${lng.toFixed(4)},${z},${mapType}`;
    const frame = $(".lp-map__frame", view);
    if (key !== mapKey) { mapKey = key; frame.src = `https://www.google.com/maps?ll=${lat.toFixed(5)},${lng.toFixed(5)}&z=${z}&t=${mapType}&output=embed`; }
    $$(".lp-map__pins > .lp-pin", view).forEach((el, i) => { const [x, y] = xs[i]; el.style.left = W / 2 + (x - cx) + "px"; el.style.top = H / 2 + (y - cy) + "px"; });
  }
  let resizeT;
  window.addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(() => onPage() && placeMap(), 150); });
  document.addEventListener("fullscreenchange", () => { if (onPage()) setTimeout(placeMap, 50); });

  /* ---------- Use my current location ---------- */
  function renderLoc() {
    const slot = $("#lp-locbtn"), hint = $("#lp-lochint"); if (!slot) return;
    const busy = loc === "locating" || loc === "slow", off = loc === "blocked";
    const ic = busy ? `<img class="spin" src="../shared/icons/spinner.svg" alt="" width="18" height="18" />` : icon(off ? "location-btn-off.svg" : "location-btn.svg", 18);
    const txt = busy ? "Locating…" : off ? "Location off" : "Use my location";
    slot.innerHTML = `<button type="button" class="lp-locbtn ${busy ? "is-loading" : ""} ${off ? "is-off" : ""}" data-lp="locate" aria-label="${off ? "Location off. Try again" : busy ? "Finding your location" : "Use my location"}" ${busy ? 'aria-busy="true"' : ""}>${ic}<span class="lp-locbtn__txt" aria-hidden="true">${txt}</span></button>`;
    const input = $("#lp-q"); if (input) input.placeholder = busy ? "Finding your location…" : "Enter your suburb or postcode"; // Location Search Bar while locating
    const msg = {
      slow: ["info", "Still looking. You can type your suburb or postcode instead."],
      failed: ["error", "We couldn't find your location. Type your suburb or postcode instead."],
      blocked: ["error", "Location is off. Allow it in your browser, or type your suburb or postcode."],
    }[loc];
    hint.innerHTML = msg ? `<p class="lp-msg lp-msg--${msg[0]}" role="${msg[0] === "error" ? "alert" : "status"}">${icon(msg[0] === "error" ? "info-error.svg" : "info-muted.svg", 18)}<span>${msg[1]}</span></p>` : ""; // Location Notice
  }
  const clearLocTimers = () => { locTimers.forEach(clearTimeout); locTimers = []; };
  function stopLocating() { if (loc === "idle") return; locToken++; clearLocTimers(); loc = "idle"; renderLoc(); }
  function locate(force) {
    const token = ++locToken; clearLocTimers(); closeSuggest();
    if (err) { err = null; renderErr(); }
    loc = "locating"; renderLoc();
    const live = () => token === locToken && onPage();
    locTimers.push(setTimeout(() => { if (live() && loc === "locating") { loc = "slow"; renderLoc(); } }, force === "slow" ? 300 : 4000));
    locTimers.push(setTimeout(() => { if (live() && (loc === "locating" || loc === "slow")) { locToken++; loc = "failed"; renderLoc(); } }, 10000));
    const done = (result) => {
      if (!live()) return; // they typed, searched or left the page meanwhile: never jump away
      clearLocTimers();
      if (result === true) { loc = "idle"; location.hash = "#/stores?loc=1"; return; }
      loc = result === "failed" ? "failed" : "blocked"; renderLoc();
    };
    if (force === "slow") return;
    if (force) return void setTimeout(() => done(force === "success" ? true : force), 900);
    if (!navigator.geolocation) return void setTimeout(() => done(false), 600);
    navigator.geolocation.getCurrentPosition(() => done(true), (e) => done(e && e.code === 1 ? false : "failed"), { timeout: 10000, maximumAge: 600000 });
  }

  /* ---------- Search ---------- */
  const matches = (q) => {
    const t = q.trim().toLowerCase(); if (!t) return [];
    return D().SUBURBS.filter((s) => s.name.toLowerCase().includes(t) || s.postcode.startsWith(t));
  };
  const exact = (q) => { const t = q.trim().toLowerCase(); return D().SUBURBS.find((s) => s.name.toLowerCase() === t) || D().SUBURBS.find((s) => s.postcode === t); };
  // Close but not exact: shared start, or one letter off ("Bondy" -> Bondi), for "Did you mean".
  function near(q) {
    const t = q.trim().toLowerCase(); if (t.length < 3) return [];
    const m = matches(t); if (m.length) return m.slice(0, 4);
    const p = t.slice(0, Math.max(3, t.length - 1));
    return D().SUBURBS.filter((s) => s.name.toLowerCase().startsWith(p) || (s.name.length === t.length && [...s.name.toLowerCase()].filter((c, i) => c !== t[i]).length === 1)).slice(0, 4);
  }
  const toFinder = (q) => { S.q = S.sent = q; save(); stopLocating(); location.hash = `#/stores?q=${encodeURIComponent(q)}`; };

  function renderErr() {
    const slot = $("#lp-err"), input = $("#lp-q"); if (!slot || !input) return;
    input.setAttribute("aria-invalid", String(!!err));
    $("#lp-searchbox").classList.toggle("is-invalid", !!err);
    if (!err) { slot.innerHTML = ""; return; }
    if (err.kind === "empty") { slot.innerHTML = `<p class="lp-msg lp-msg--error" role="alert">${icon("info-error.svg", 18)}<span>Enter a suburb or postcode to find stores near you.</span></p>`; return; }
    slot.innerHTML = `<div class="lp-msg lp-msg--error lp-msg--unknown" role="alert">${icon("info-error.svg", 18)}<div><p>We couldn't find “${esc(err.q)}”. Check the spelling, or try a postcode.</p>${err.near.length ? `<p class="lp-dym"><span>Did you mean</span>${err.near.map((s) => `<a class="lp-chip lp-dym__chip" href="#/stores?q=${encodeURIComponent(s.name)}" data-lp-pick="${esc(s.name)}">${esc(s.name)} <small>${esc(s.rest)}</small></a>`).join("")}</p>` : ""}</div></div>`;
  }
  function submit() {
    const input = $("#lp-q"), q = input.value.trim();
    const items = $$("#lp-suggest .suggest__item");
    if (sIdx >= 0 && items[sIdx]) { toFinder(items[sIdx].dataset.lpPick); return; }
    closeSuggest();
    if (!q) { err = { kind: "empty" }; renderErr(); focusQuiet(input); return; }
    const hit = exact(q);
    if (hit) { toFinder(hit.postcode === q ? q : hit.name); return; }
    err = { kind: "unknown", q, near: near(q) }; renderErr(); focusQuiet(input);
  }

  function focusQuiet(input) { quiet = true; input.focus(); quiet = false; }

  /* ---------- Suggestions (same list and look as Find a store) ---------- */
  function bold(name, q) {
    const i = name.toLowerCase().indexOf(q.trim().toLowerCase());
    if (i < 0 || !q.trim()) return esc(name);
    return esc(name.slice(0, i)) + "<b>" + esc(name.slice(i, i + q.trim().length)) + "</b>" + esc(name.slice(i + q.trim().length));
  }
  function renderSuggest() {
    const box = $("#lp-suggest"), input = $("#lp-q"); if (!box || !input) return;
    const q = input.value, t = q.trim();
    let items = [], label = "";
    if (t.length < 3 && !/^\d{2,}$/.test(t)) {
      if (t) return closeSuggest();
      items = load(localStorage, "cc-recent-v2", D().RECENT_SEED).map((r) => ({ name: r.label, rest: r.rest })); label = "Recent searches";
    } else { items = matches(t).slice(0, 6); label = "Suburbs"; }
    if (!items.length) return closeSuggest();
    if (sIdx >= items.length) sIdx = -1;
    box.innerHTML = `<p class="suggest__label">${label}</p>` + items.map((it, i) => `<button type="button" class="suggest__item ${sIdx === i ? "is-active" : ""}" role="option" id="lp-sg-${i}" aria-selected="${sIdx === i}" data-lp-pick="${esc(it.name)}">${label === "Suburbs" ? icon("map-pin-blue.svg", 18) : ICONS.clock}<span>${label === "Suburbs" ? bold(it.name, q) : esc(it.name)} <small>${esc(it.rest)}</small></span></button>`).join("");
    box.hidden = false; input.setAttribute("aria-expanded", "true");
    if (sIdx >= 0) input.setAttribute("aria-activedescendant", `lp-sg-${sIdx}`); else input.removeAttribute("aria-activedescendant");
  }
  function closeSuggest() {
    const box = $("#lp-suggest"), input = $("#lp-q"); sIdx = -1; if (!box) return;
    box.hidden = true; box.innerHTML = ""; input?.setAttribute("aria-expanded", "false"); input?.removeAttribute("aria-activedescendant");
  }

  /* ---------- Events (only act on the landing page's own elements) ---------- */
  document.addEventListener("click", (e) => {
    if (!onPage()) return;
    if (!e.target.closest("#lp-searchbox")) closeSuggest();
    const pick = e.target.closest("[data-lp-pick]");
    if (pick && pick.closest("#lp")) { e.preventDefault(); toFinder(pick.dataset.lpPick); return; }
    const st = e.target.closest("[data-lp-state]");
    if (st) { stopLocating(); return; } // the link opens Find a store
    const a = e.target.closest("[data-lp]"); if (!a) return;
    switch (a.dataset.lp) {
      case "clear": { const i = $("#lp-q"); i.value = ""; S.q = ""; save(); a.hidden = true; err = null; renderErr(); i.focus(); renderSuggest(); break; }
      case "locate": e.preventDefault(); locate(); break;
      case "visualiser": e.preventDefault(); toast("Prototype: this opens the Room Visualiser."); break;
      case "map-type": mapType = a.dataset.t; $$('#lp-map [data-lp="map-type"]').forEach((b) => b.setAttribute("aria-pressed", String(b === a))); placeMap(); break;
      case "map-zoom": mapZoom = Math.max(-3, Math.min(8, mapZoom + Number(a.dataset.z))); placeMap(); break;
      case "map-full": { const m = $("#lp-map"); if (document.fullscreenElement) document.exitFullscreen(); else if (m && m.requestFullscreen) m.requestFullscreen(); break; }
    }
  });
  document.addEventListener("submit", (e) => { if (e.target.id === "lp-form") { e.preventDefault(); submit(); } });
  document.addEventListener("input", (e) => {
    if (e.target.id !== "lp-q") return;
    S.q = e.target.value; save();
    $("#lp-form .lp-searchbar__clear").hidden = !e.target.value;
    if (err) { err = null; renderErr(); }
    if (loc !== "idle") stopLocating(); // typing wins over a pending or failed location
    sIdx = -1; renderSuggest();
  });
  document.addEventListener("focusin", (e) => { if (e.target.id === "lp-q" && !quiet && !err) renderSuggest(); });
  document.addEventListener("keydown", (e) => {
    if (e.target.id !== "lp-q") return;
    const box = $("#lp-suggest"), items = $$("#lp-suggest .suggest__item");
    if (e.key === "ArrowDown") { e.preventDefault(); if (box.hidden) { renderSuggest(); return; } if (items.length) { sIdx = (sIdx + 1) % items.length; renderSuggest(); } }
    else if (e.key === "ArrowUp" && !box.hidden && items.length) { e.preventDefault(); sIdx = sIdx <= 0 ? items.length - 1 : sIdx - 1; renderSuggest(); }
    else if (e.key === "Escape" && !box.hidden) { e.preventDefault(); e.stopPropagation(); closeSuggest(); }
    else if (e.key === "Tab") closeSuggest();
  });

  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.remove("has-action"); t.classList.add("is-on");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  /* ---------- Prototype menu: jump to the landing page's states ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest('#proto-panel [data-proto^="lp-"]'); if (!b) return;
    const k = b.dataset.proto;
    $("#proto-panel").hidden = true; $(".proto__toggle")?.setAttribute("aria-expanded", "false");
    S.q = ""; S.sent = null; save(); stopLocating(); loc = "idle";
    if (location.hash !== ROUTE) location.hash = ROUTE; else render($("#app"));
    setTimeout(() => {
      const i = $("#lp-q"); if (!i) return;
      if (k === "lp-empty") submit();
      if (k === "lp-unknown") { i.value = S.q = "Bondy"; save(); $("#lp-form .lp-searchbar__clear").hidden = false; submit(); }
      if (k === "lp-slow") locate("slow");
      if (k === "lp-blocked") locate("blocked");
    }, 80);
  });

  // Every other icon is a Style Guide file in ../shared/icons. The clock is the same one Find a store's recent searches use.
  const ICONS = {
    clock: `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#382E2C" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="#382E2C" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  };

  return { render, ROUTE };
})();
