/* Carpet Court store pages prototype: router, Store Locator, Store Details, overlays. */
(() => {
  "use strict";
  const D = window.CC_DATA;
  const app = document.getElementById("app");
  const overlayRoot = document.getElementById("overlay-root");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mq = window.matchMedia("(max-width: 1023px)");
  const isMobile = () => mq.matches;
  const icon = (name, w = 24, h = w, alt = "") => `<img src="../shared/icons/${name}" alt="${alt}" width="${w}" height="${h}" />`;
  const storeById = (id) => D.STORES.find((s) => s.id === id);
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const store = (k, v) => { try { v === undefined ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const load = (k, d) => { try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };

  /* ================= State ================= */
  const L = Object.assign({
    query: "", searchedLabel: "", region: "all", status: "ready", view: "list",
    filters: { services: [], states: [], weekends: [] }, sort: "rated",
    selectedId: "south-melbourne", loc: "idle", showAll: false, origin: null,
  }, load("cc-locator-v2", {}));
  if (L.status === "loading") L.status = "ready";
  if (!D.SORTS.some((x) => x.id === L.sort)) L.sort = "rated"; // "Soonest available" was removed (no earliest times on cards, #1528)
  let failNext = false;
  let openDrop = null; // "services" | "states" | "weekends" | "all" | "sort"
  let draft = null;
  let suggestIdx = -1;
  let recent = (() => { try { return JSON.parse(localStorage.getItem("cc-recent-v2")) || D.RECENT_SEED; } catch { return D.RECENT_SEED; } })();
  const saveL = () => store("cc-locator-v2", L);
  // Distances: every store's km is measured from L.origin (the searched suburb, or the default spot before a search).
  const RADIUS = 50;
  const kmBetween = (a, b) => { const r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r; const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  const originGeo = () => (L.origin ? [L.origin.lat, L.origin.lng] : [D.ORIGIN.lat, D.ORIGIN.lng]);
  function setDistances() { const o = originGeo(); D.STORES.forEach((s) => { s.km = Math.round(kmBetween(o, s.geo) * 10) / 10; }); }
  const nearestStore = () => D.STORES.reduce((m, s) => (!m || s.km < m.km ? s : m), null);
  setDistances();
  if (!D.STORES.some((s) => s.id === L.selectedId)) L.selectedId = null;

  const DS = { month: 8, year: 2026, day: 8, time: null, playing: false };

  /* ================= My store (shared by header, locator and details) ================= */
  // Fresh visitors have no store. "Make this my store" (locator card, map bar, store page) is the only way to set it.
  const readMy = () => { try { return JSON.parse(localStorage.getItem("cc-mystore")); } catch { return null; } };
  const MY = { id: readMy() };
  const saveMy = () => { try { localStorage.setItem("cc-mystore", JSON.stringify(MY.id)); } catch {} };
  const SM = D.DETAIL_ONLY;
  const anyStore = (id) => storeById(id) || (id === SM.id ? { ...SM, suburb: "South Melbourne VIC 3205", km: null, open: "Open till 5pm" } : null);
  if (MY.id && !anyStore(MY.id)) MY.id = null;
  const isMy = (id) => MY.id === id;
  // One control everywhere: "Set as my store" (outline pill) becomes "My store ✕" (soft blue pill). ✕ removes it.
  const myStoreHTML = (id, cls = "") => isMy(id)
    ? `<span class="mypill is-on ${cls}">${icon("map-pin-blue.svg", 14)}My store<button type="button" class="mypill__x" data-action="clear-store" aria-label="Remove ${esc(anyStore(id).name)} as my store">${icon("close.svg", 14)}</button></span>`
    : `<button type="button" class="mypill ${cls}" data-action="set-store" data-id="${id}">${icon("map-pin-blue.svg", 14)}Set as my store</button>`;

  // Header entry point: "Find your local store" (or the saved store's name) always opens the Find a store page. No dropdown.
  let hdrMenu = false; // header "My store" menu open?
  function renderHeaderStore() {
    const s = MY.id && anyStore(MY.id);
    const h = location.hash.replace(/^#/, "").split("?")[0] || "/";
    const onFind = h.startsWith("/stores") || h.startsWith("/store-locator"), onMine = s && h.startsWith(`/store/${s.id}`);
    const cur = (on) => (on ? ' aria-current="page"' : "");
    // No store saved: one link to Find a store. Store saved: the name opens a small menu (store page, find another, remove).
    const menu = (k) => `<div class="hdr-menu" id="hdr-menu-${k}" role="menu"><a role="menuitem" href="#/store/${s.id}">${icon("d-store-locator1.svg", 20)}View store page</a><a role="menuitem" href="#/stores">${icon("magnifying-glass.svg", 20)}Find another store</a><button type="button" role="menuitem" data-action="clear-store">${icon("close.svg", 20)}Remove my store</button></div>`;
    const btn = (k, inner, cls) => `<button type="button" class="${cls}" data-action="hdr-menu" aria-haspopup="menu" aria-expanded="${hdrMenu}" aria-controls="hdr-menu-${k}"${cur(onMine)}>${inner}</button>`;
    $("#hdr-storelinks").innerHTML = s
      ? `<div class="hdr-mine">${btn("d", `${icon("store-locator.svg")}<span>${esc(s.name)}</span>${icon("chevron.svg", 14)}`, "hdr-store hdr-store--mine")}${hdrMenu ? menu("d") : ""}</div>`
      : `<a class="hdr-store" href="#/stores"${cur(onFind)}>${icon("store-locator.svg")}<span>Find your local store</span></a>`;
    const ss = $("#snav-store"); // the Sticky Nav's menu has the same store link, as a plain link
    if (ss) ss.innerHTML = s ? `<a class="hdr-store hdr-store--mine" href="#/store/${s.id}">${icon("store-locator.svg")}<span>${esc(s.name)}</span></a>` : `<a class="hdr-store" href="#/stores"${cur(onFind)}>${icon("store-locator.svg")}<span>Find your local store</span></a>`;
    if (drawer) renderDrawer();
    $$('.hdr-store[href="#/stores"]').forEach((a) => a.setAttribute("href", LANDING)); // #2391: "Find your local store" opens the Store Locator landing page (also any copy of the link, e.g. a sticky nav)
  }
  const LANDING = "#/store-locator";

  /* Mobile menu (burger). Same layout as carpetcourt.com.au: consultation button, product search, store card,
     Room Visualiser, category list, call link. The store card is the mobile entry point to Find a store. */
  let drawer = false, drawerStore = false; const drawerOpenSubs = new Set();
  const NAV = [
    ["Carpet", ["All carpet", "Wool carpet", "Nylon carpet", "Carpet tiles"]],
    ["Flooring", ["Hybrid", "Laminate", "Vinyl", "Timber"]],
    ["Curtains & Blinds"],
    ["Rugs", ["All rugs", "Custom rugs"]],
    ["Promotions"], ["Commercial Flooring"], ["Blog"],
  ];
  function renderDrawer() {
    const s = MY.id && anyStore(MY.id);
    const storeCard = s
      ? `<div class="mdcard mdcard--mine"><button type="button" class="mdcard__row" data-action="drawer-store" aria-expanded="${drawerStore}" aria-controls="md-store-menu">${icon("store-locator.svg", 24)}<span class="mdcard__txt"><span class="sr-only">My store: </span><span class="mdcard__name">${esc(s.name)}</span></span><img class="mdcard__chev" src="../shared/icons/chevron.svg" alt="" width="16" height="16" /></button>${drawerStore ? `<div class="mdcard__menu" id="md-store-menu"><a href="#/store/${s.id}">${icon("d-store-locator1.svg", 20)}View store page</a><a href="#/stores">${icon("magnifying-glass.svg", 20)}Find another store</a><button type="button" data-action="clear-store">${icon("close.svg", 20)}Remove my store</button></div>` : ""}</div>`
      : `<a class="mdcard mdcard__row" href="${LANDING}">${icon("store-locator.svg", 24)}<span class="mdcard__txt"><span class="mdcard__name">Find your local store</span></span></a>`;
    const nav = NAV.map(([label, subs], i) => subs
      ? `<li><button type="button" class="mdnav__row" data-action="drawer-sub" data-i="${i}" aria-expanded="${drawerOpenSubs.has(i)}" aria-controls="md-sub-${i}">${esc(label)}<img class="mdnav__chev" src="../shared/icons/chevron.svg" alt="" width="18" height="18" /></button>${drawerOpenSubs.has(i) ? `<ul class="mdnav__sub" id="md-sub-${i}">${subs.map((x) => `<li><a href="#">${esc(x)}</a></li>`).join("")}</ul>` : ""}</li>`
      : `<li><a class="mdnav__row" href="#">${esc(label)}</a></li>`).join("");
    $("#mdrawer").innerHTML = `<div class="mdrawer__top">
        <button type="button" class="btn btn--outline-blue btn--icon-left mdrawer__consult" data-action="open-chat" data-context="consultation">${icon("consultation.svg")}Book a free consultation</button>
        <form class="mdrawer__search" id="md-search" role="search"><label class="sr-only" for="md-q">Search products</label><input id="md-q" type="search" placeholder="Enter Keyword or Item" autocomplete="off" /></form>
        ${storeCard}
        <a class="mdcard mdcard__row" href="#">${icon("visualiser1.svg", 24)}<span class="mdcard__txt"><span class="mdcard__name">Room Visualiser</span></span></a>
      </div>
      <ul class="mdnav">${nav}</ul>
      <a class="mdrawer__call" href="tel:1300227738">Call 1300 CARPET</a>`;
  }
  function openDrawer(on, { focus = true } = {}) {
    if (drawer === on) return;
    drawer = on; const d = $("#mdrawer"), b = $("#hdr-burger");
    if (on) {
      window.scrollTo(0, 0); renderDrawer(); d.hidden = false;
      d.style.top = `${Math.max(0, $(".hdr-mobile").getBoundingClientRect().bottom)}px`;
      document.body.classList.add("drawer-open");
      if (focus) d.querySelector("button, a, input")?.focus({ preventScroll: true });
    } else {
      d.hidden = true; d.innerHTML = ""; drawerStore = false; drawerOpenSubs.clear();
      document.body.classList.remove("drawer-open");
      if (focus) b.focus({ preventScroll: true });
    }
    b.setAttribute("aria-expanded", String(on)); b.setAttribute("aria-label", on ? "Close menu" : "Open menu");
    b.querySelector("img").outerHTML = on ? icon("close.svg", 24) : '<img src="../shared/icons/menu.svg" alt="" width="18" height="12" />';
  }
  function setMyStore(id) {
    const s = anyStore(id); if (!s || MY.id === id) return;
    MY.id = id; saveMy(); refreshMyStoreUI(); toast(`My store is now ${s.name}`);
  }
  // "Remove" next to the My store badge: back to no saved store (header reads "Find your local store" again).
  function clearMyStore() {
    if (!MY.id) return;
    const prev = MY.id, s = anyStore(prev); MY.id = null; hdrMenu = false; drawerStore = false; saveMy(); refreshMyStoreUI();
    toast(`${s ? s.name : "Store"} is no longer your store`, { label: "Undo", run: () => setMyStore(prev) });
  }
  function refreshMyStoreUI() {
    renderHeaderStore();
    if ($("#results")) renderResults();
    const bar = $(".ssbar"); if (bar) { const s = storeById(L.selectedId); if (s) bar.outerHTML = ssbarHTML(s); }
    $$(".js-mystore").forEach((hm) => { const had = hm.contains(document.activeElement); hm.innerHTML = heroMyStoreHTML(detailStore(DS.storeId)); if (had) hm.querySelector("button").focus({ preventScroll: true }); });
  }

  /* ================= Router =================
     #/                 Home page (like staging.carpetcourt.com.au)
     #/stores           Find a store (list)         #/stores/map   map view (desktop only)
     #/stores?q=3205    Find a store with a search  #/store/<id>   Store page
     #/store-locator    Store Locator landing page (landing.js, #2391)
     #/stores?state=NSW Find a store, every store in a state   #/stores?loc=1  Find a store near my location */
  function route() {
    closeOverlays(); hdrMenu = false; openDrawer(false, { focus: false });
    $$(".ftr__col").forEach((d) => (d.open = !isMobile())); // footer link groups fold away on mobile
    let [h, qs = ""] = (location.hash.replace(/^#/, "") || "/").split("?");
    if (h.startsWith("/map")) { history.replaceState(null, "", "#/stores/map"); h = "/stores/map"; } // old links
    const params = new URLSearchParams(qs);
    const m = h.match(/^\/store\/([\w-]+)/);
    document.body.classList.remove("has-mcta", "nav-pinned");
    renderHeaderStore();
    if (m) renderDetails(m[1]);
    else if (h.startsWith("/stores")) {
      const map = h.startsWith("/stores/map");
      if (map && isMobile()) history.replaceState(null, "", "#/stores"); // no map view on mobile (client feedback 27 Nov)
      L.view = map && !isMobile() ? "map" : "list"; saveL(); renderLocator();
      if (params.get("q")) { const q = params.get("q"); $("#loc-q").value = q; $(".searchbox__clear").hidden = false; runSearch(q); }
      else if (params.get("loc")) useLocation();
      else if (params.get("state")) browseState(params.get("state"));
    } else if (h.startsWith("/store-locator") && window.CC_LANDING) window.CC_LANDING.render(app);
    else renderHome();
    window.scrollTo({ top: 0, behavior: "instant" }); // a new page starts at the top, no gliding
    app.focus({ preventScroll: true });
    if (m && /#book$/.test(h)) setTimeout(() => scrollToId("book"), 60); // "More times" deep link
    if (m && /#visit$/.test(h)) setTimeout(() => scrollToId("visit", { instant: true }), 60); // "Contact this store" from a store card or the map
  }
  window.addEventListener("hashchange", route);

  /* ================= Home page (quick copy of the staging home page, to show where "Find your local store" lives) ================= */
  const SLIDES = [
    { img: "hero-1-consult", alt: "Book a free measure and quote", href: "#", chat: true },
    { img: "hero-2-rugs", alt: "Free delivery on rugs online", href: "#" },
    { img: "hero-3-catalogue", alt: "Summer catalogue", href: "#" },
    { img: "hero-4-windows", alt: "Curtains and blinds", href: "#" },
  ];
  const TRENDS = [
    ["trend-1", "Flooring & windows forecast", "It's that time of year when the clever interiors forecasters treat us to their predictions about what we will be craving next for our living spaces."],
    ["trend-2", "Flooring details to consider", "Choosing flooring is about more than colour and durability. Discover how finish, plank width, grain and laying direction shape your space."],
    ["trend-3", "Shift to natural materials", "The desire now is to make a home feel real, comfortable and natural to touch: a feeling of ease in response to the world outside."],
  ];
  let slide = 0;
  function renderHome() {
    document.title = "Shop Carpets, Rugs, Flooring, Curtains + Blinds For Your Home | Carpet Court";
    const H = "assets/img/home/";
    app.innerHTML = `
      <section class="hhero" aria-roledescription="carousel" aria-label="Offers">
        <div class="hhero__track" id="hhero-track" style="transform:translateX(-${slide * 100}%)">${SLIDES.map((sl, i) => `<a class="hhero__slide" href="${sl.href}" ${sl.chat ? 'data-action="open-chat" data-context="consultation"' : ""} aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES.length}: ${esc(sl.alt)}" ${i === slide ? "" : 'aria-hidden="true" tabindex="-1"'}><picture><source media="(max-width: 767px)" srcset="${H}${sl.img}-m.webp" /><img src="${H}${sl.img}.webp" alt="${esc(sl.alt)}" ${i ? 'loading="lazy"' : ""} /></picture></a>`).join("")}</div>
        <button type="button" class="hhero__arrow hhero__arrow--prev" data-action="hhero" data-dir="-1" aria-label="Previous slide">${icon("chevron.svg", 18)}</button>
        <button type="button" class="hhero__arrow hhero__arrow--next" data-action="hhero" data-dir="1" aria-label="Next slide">${icon("chevron.svg", 18)}</button>
        <div class="hhero__dots">${SLIDES.map((_, i) => `<button type="button" class="hhero__dot ${i === slide ? "is-on" : ""}" data-action="hhero-go" data-i="${i}" aria-label="Go to slide ${i + 1}" ${i === slide ? 'aria-current="true"' : ""}></button>`).join("")}</div>
      </section>
      <section class="hintro wrap">
        <img class="hintro__img" src="${H}dream-it.webp" alt="Dream it. Style it. Live it." />
        <div class="hintro__text">
          <p>Carpet Court has a growing network of over 200 stores across every state and territory. Each location is proudly Australian, as well as locally owned and operated.</p>
          <p>In many cases, the people who own the store are the same people who work in the store. This means that our people work hard to give you exactly what you want at the best possible price.</p>
          <a class="hintro__link" href="${LANDING}">${icon("store-locator.svg", 20)}Find your local store</a>
        </div>
      </section>
      <section class="hcats wrap" aria-label="Shop by category">${[["cat-carpet", "Carpet"], ["cat-flooring", "Flooring"], ["cat-curtains", "Curtains &amp; Blinds"], ["cat-rugs", "Rugs"]].map(([img, l]) => `<a class="hcat" href="#"><img src="${H}${img}.webp" alt="" loading="lazy" /><span>${l}</span></a>`).join("")}</section>
      <section class="htrend wrap" aria-labelledby="htrend-title">
        <div class="htrend__head"><h2 id="htrend-title">Trending styles</h2><p>Get inspiration from the latest interior design gurus. They will help you discover future trends, product inspiration, design concepts and more.</p></div>
        <div class="htrend__grid">${TRENDS.map(([img, t, d]) => `<article class="htcard"><img src="${H}${img}.webp" alt="" loading="lazy" /><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="btn btn--secondary btn--sm" href="#">Read article</a></article>`).join("")}</div>
        <a class="htrend__more" href="#">Find more inspiration</a>
      </section>`;
  }
  function goSlide(i) {
    slide = (i + SLIDES.length) % SLIDES.length;
    const t = $("#hhero-track"); if (!t) return;
    t.style.transform = `translateX(-${slide * 100}%)`;
    $$(".hhero__slide", t).forEach((a, k) => { a.toggleAttribute("aria-hidden", k !== slide); a.tabIndex = k === slide ? 0 : -1; });
    $$(".hhero__dot").forEach((d, k) => { d.classList.toggle("is-on", k === slide); d.toggleAttribute("aria-current", k === slide); });
  }

  /* ================= Store Locator ================= */
  function resultsList() {
    if (L.region === "none") return [];
    const f = L.filters;
    let list = D.STORES.filter((s) => (s.km <= RADIUS || (L.region === "state" && f.states.length > 0)) &&
      f.services.every((x) => s.services.includes(x)) &&
      (f.states.length === 0 || f.states.includes(s.state)) &&
      (!f.weekends.includes("sat") || s.sat) && (!f.weekends.includes("sun") || s.sun));
    const by = { nearest: (a, b) => a.km - b.km, rated: (a, b) => b.rating - a.rating || b.reviews - a.reviews };
    return list.sort(by[L.sort]);
  }
  const filterCount = () => L.filters.services.length + L.filters.states.length + L.filters.weekends.length;

  function renderLocator() {
    document.title = "Find a store | Carpet Court";
    const split = L.view === "map" && !isMobile();
    app.innerHTML = `
      <div class="${split ? "loc-split" : ""}">
        <section class="loc ${split ? "" : "wrap"}" ${split ? 'style="padding-left:32px"' : ""} aria-labelledby="loc-title">
          <h1 id="loc-title" class="loc__title">Find a store</h1>
          <form class="loc__bar" id="loc-form" role="search" autocomplete="off" novalidate>
            <div class="loc__search-row">
              <div class="searchbox" id="searchbox">
                <div class="searchbox__field">
                  ${icon("magnifying-glass.svg", 20)}
                  <label class="sr-only" for="loc-q">Suburb or postcode</label>
                  <input id="loc-q" type="text" enterkeyhint="search" placeholder="Enter your suburb or postcode" value="${esc(L.query)}" role="combobox" aria-expanded="false" aria-controls="suggest" aria-autocomplete="list" />
                  <button type="button" class="searchbox__clear" data-action="clear-q" aria-label="Clear search" ${L.query ? "" : "hidden"}>${icon("close.svg", 20)}</button>
                </div>
                <div id="suggest" class="suggest" role="listbox" aria-label="Suggestions" hidden></div>
              </div>
              <div class="loc__actions">
                <button type="submit" class="btn btn--primary btn--search">Search</button>
                <span id="locbtn-slot"></span>
              </div>
            </div>
            <button type="button" class="btn btn--secondary btn--icon-right btn--map-desktop" data-action="toggle-view">${L.view === "map" ? `Close map ${icon("close.svg", 20)}` : `Map view ${icon("map-trifold.svg")}`}</button>
          </form>
          <div id="notice"></div>
          <div class="loc__mobile-row" id="mobile-row"></div>
          <div id="rh"></div>
          <div id="map-mobile"></div>
          <div id="results" aria-live="polite" aria-busy="false"></div>
        </section>
        ${split ? '<div id="map-desktop"></div>' : ""}
      </div>`;
    updateLocator();
  }
  const listIcon = () => `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" stroke="#63666A" stroke-width="2" stroke-linecap="round"/></svg>`;

  function updateLocator() {
    if (!$("#loc-form")) return;
    renderLocBtn(); syncField(); renderMobileRow(); renderNotice(); renderRH(); renderMap(); renderResults(); saveL();
  }

  /* Location feedback lives in the search field and the button (no boxes). Blocked adds one quiet hint line. */
  const infoIco = (size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 11v5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor"/></svg>`;
  function renderLocBtn() {
    const slot = $("#locbtn-slot"); if (!slot) return;
    const st = L.loc, off = st === "blocked";
    const cls = st === "locating" ? "is-loading" : st === "success" ? "is-located" : off ? "is-off" : "";
    const ic = st === "locating" ? `<img class="spin" src="../shared/icons/spinner.svg" alt="" width="20" height="20" />` : st === "success" ? icon("location-located.svg", 20) : off ? icon("navigation-arrow.svg") : icon("navigation-arrow.svg");
    const txt = st === "locating" ? "Locating…" : st === "success" ? "My location" : off ? "Location off" : "Use my location";
    slot.innerHTML = `<button type="button" class="btn btn--secondary btn--icon-left locbtn locbtn--icon ${cls}" data-action="use-location" aria-label="${off ? "Location off. Try again" : txt}" ${st === "locating" ? 'aria-busy="true"' : ""}>${ic}<span class="locbtn__txt">${txt}</span></button>`;
  }
  // The search field shows the location state: "Finding your location…" while locating, "Current location" once located.
  function syncField() {
    const i = $("#loc-q"), box = $("#searchbox"); if (!i || !box) return;
    const located = L.loc === "success";
    box.classList.toggle("is-located", located);
    i.placeholder = L.loc === "locating" ? "Finding your location…" : "Enter your suburb or postcode";
    if (located) { i.value = "Current location"; const c = $(".searchbox__clear"); if (c) c.hidden = false; }
    const ic = $(".searchbox__field > img"); if (ic) ic.src = located ? "../shared/icons/location-located.svg" : "../shared/icons/magnifying-glass.svg";
  }
  function leaveLocation() { if (L.loc === "idle") return; L.loc = "idle"; renderLocBtn(); renderNotice(); renderRH(); syncField(); saveL(); }

  function renderMobileRow() {
    const el = $("#mobile-row"); if (!el) return;
    const n = filterCount();
    el.innerHTML = `
      <button type="button" class="chip ${n ? "is-selected" : ""}" data-action="open-filter-sheet">${n ? `Filters (${n})` : "Filters"} ${icon(n ? "chevron-blue.svg" : "chevron.svg", 14)}</button>`;
  }

  function renderNotice() {
    const el = $("#notice"); if (!el) return;
    if (L.loc === "blocked") el.innerHTML = `<p class="lochint" role="status">${infoIco()}<span>Location is off. Allow it in your browser, or type a suburb or postcode above.</span></p>`;
    else el.innerHTML = "";
  }

  function chip(key, label, count) {
    const exp = openDrop === key;
    return `<div class="chip-wrap"><button type="button" class="chip ${count ? "is-selected" : ""}" data-action="drop" data-key="${key}" aria-expanded="${exp}" aria-haspopup="true">${esc(label)}${count ? ` (${count})` : ""} ${icon(count ? "chevron-blue.svg" : "chevron.svg", 14)}</button>${exp ? dropdown(key) : ""}</div>`;
  }
  const optionsFor = (key) => key === "services" ? D.SERVICES.map((s) => [s.id, s.label]) : key === "states" ? D.STATES.map((s) => [s, s]) : D.WEEKENDS.map((s) => [s.id, s.label]);
  function checkOpts(key, sel) {
    return optionsFor(key).map(([id, label]) => `<label class="opt"><input type="checkbox" data-group="${key}" value="${id}" ${sel.includes(id) ? "checked" : ""} /><span class="opt__box">${icon("checkbox-tick.svg", 10, 8)}</span>${esc(label)}</label>`).join("");
  }
  function radioOpts(name, cur) {
    return D.SORTS.map((s) => `<label class="opt"><input type="radio" name="${name}" data-group="sort" value="${s.id}" ${cur === s.id ? "checked" : ""} /><span class="opt__radio"></span>${esc(s.label)}</label>`).join("");
  }
  function dropdown(key) {
    if (key === "sort") return `<div class="dropdown" role="dialog" aria-label="Sort">${radioOpts("sort-dd", L.sort)}</div>`;
    if (key === "all") {
      return `<div class="dropdown" role="dialog" aria-label="Filters" style="width:320px;max-height:60vh;overflow:auto">
        ${["services", "states", "weekends"].map((k) => `<p class="h6 muted" style="padding:8px 12px 4px">${{ services: "Services", states: "State", weekends: "Weekends" }[k]}</p>${checkOpts(k, draft[k])}`).join("")}
        <hr class="divider" /><div class="dropdown__actions"><button type="button" class="btn btn--text" data-action="drop-clear">Clear</button><button type="button" class="btn btn--primary" data-action="drop-apply">Apply</button></div></div>`;
    }
    return `<div class="dropdown" role="dialog" aria-label="${key}">${checkOpts(key, draft[key])}<hr class="divider" /><div class="dropdown__actions"><button type="button" class="btn btn--text" data-action="drop-clear">Clear</button><button type="button" class="btn btn--primary" data-action="drop-apply">Apply</button></div></div>`;
  }

  function renderRH() {
    const el = $("#rh"); if (!el) return;
    const list = resultsList();
    const count = L.status === "ready" && L.region !== "none" ? `<p class="rh__count">${plural(list.length, "store", "stores")} ${countWhere()}</p>` : "";
    const split = L.view === "map" && !isMobile();
    const f = L.filters;
    const sortLabel = D.SORTS.find((s) => s.id === L.sort).label;
    const desktop = split
      ? `<div class="rh rh--desktop"><div class="rh__group">${chip("all", "Filters", filterCount())}<div class="chip-wrap"><button type="button" class="chip is-selected" data-action="drop" data-key="sort" aria-expanded="${openDrop === "sort"}">Sort: ${esc(sortLabel)} ${icon("chevron-blue.svg", 14)}</button>${openDrop === "sort" ? dropdown("sort") : ""}</div></div>${count}</div>`
      : `<div class="rh rh--desktop"><div class="rh__group"><span class="rh__label">Filters</span>${chip("services", "Services", f.services.length)}${chip("states", "State", f.states.length)}${chip("weekends", "Weekends", f.weekends.length)}</div>
         <div class="rh__group" role="radiogroup" aria-label="Sort"><span class="rh__label">Sort</span>${D.SORTS.map((s) => `<button type="button" role="radio" aria-checked="${L.sort === s.id}" class="chip ${L.sort === s.id ? "is-selected" : ""}" data-action="sort" data-sort="${s.id}">${s.label}</button>`).join("")}</div>${count}</div>`;
    const mobile = `<div class="rh rh--mobile"><div class="rh__sort" role="radiogroup" aria-label="Sort">${D.SORTS.map((s) => `<button type="button" role="radio" aria-checked="${L.sort === s.id}" class="chip ${L.sort === s.id ? "is-selected" : ""}" data-action="sort" data-sort="${s.id}">${s.short}</button>`).join("")}</div>${count}</div>`;
    el.innerHTML = desktop + mobile;
  }

  /* ----- Desktop store card (option C: photo on top, chosen 2026-11-26). Mobile keeps the featured/compact card. ----- */
  const useGridCard = () => false; // desktop uses the text row card everywhere (chosen 2026-12-02)
  const statusClass = (s) => s.status === "soon" ? "status--soon" : s.status === "temp" ? "status--temp" : /^Closed/.test(s.open) ? "status--closed" : "";
  const statusHTML = (s) => `<span class="status ${statusClass(s)}"><span class="status__dot" aria-hidden="true"></span>${esc(s.open)}</span>`;
  const ratingHTML = (s) => s.status === "soon" ? `<span class="vnew">New store</span>` : `<span class="vrating">${icon("star.svg", 14)}<b>${s.rating}</b><span>(${s.reviews})</span></span>`;
  // Mobile "See on map" (feedback 8 Dec 2026: people want to SEE the store on a map, not only get directions).
  //   Option 1: a full-screen map inside the CCA site, with "Get directions" to Google Maps from there.
  //   Option 2: opens Google Maps at the store (the app on a phone), where directions are one tap away.
  const dirURL = (s) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.name + ", " + s.address.split(", ")[0] + ", " + (s.suburb || ""))}`;
  const dirLink = (s) => `<button type="button" class="scard__dir" data-action="see-map" data-id="${s.id}" aria-haspopup="dialog">${icon("map-pin-blue.svg", 16)}See on map</button>`;
  function openStoreMap(id, opener) {
    if (!storeById(id)) return;
    closeOverlays({ restore: false }); lastFocus = opener || document.activeElement; overlayKind = "fmap";
    L.selectedId = id; saveL(); Object.assign(mapState, { x: 0, y: 0, z: 1, moved: false, areaLoading: false });
    overlayRoot.innerHTML = `<div class="fmap" role="dialog" aria-modal="true" aria-labelledby="fmap-title">
      <div class="fmap__bar"><button type="button" class="fmap__close" data-action="close-overlay" aria-label="Close map and go back to the list">${icon("close.svg", 24)}</button><div class="fmap__head"><p class="fmap__title" id="fmap-title">Map</p><p class="fmap__count" id="fmap-count"></p></div></div>
      <div class="fmap__map" id="fmap-map"></div></div>`;
    document.body.style.overflow = "hidden";
    renderFmap();
    setTimeout(() => $(".fmap__close", overlayRoot)?.focus(), 30);
  }


  function cardHTML(s, i) {
    const sel = s.id === L.selectedId && (isMobile() || L.view === "map"); // the desktop list has no selected card: a click opens the store page
    const featured = sel || (!L.selectedId && i === 0);
    return `<article class="scard ${sel ? "is-selected" : ""} ${featured ? "is-featured" : ""}" data-action="select-store" data-id="${s.id}" aria-label="${esc(s.name)}">
      <div class="scard__media">${s.img ? `<img class="scard__img" src="${s.img}" alt="${esc(s.short)} showroom" loading="lazy" />` : `<span class="scard__img scard__img--none" role="img" aria-label="No photo yet">${icon("store-locator.svg", 28)}</span>`}${myStoreHTML(s.id, "mypill--media")}</div>
      <div class="scard__details">
        <div class="scard__name-row"><h2 class="scard__name">${esc(s.name)}</h2><span class="scard__km">${s.km.toFixed(1)} km</span>${myStoreHTML(s.id, "mypill--row")}</div>
        <div class="meta-row"><span class="scard__addr">${esc(s.address)}</span>
          ${s.status === "soon" ? "" : `<span class="meta-item"><span aria-hidden="true">·</span><span class="rating"><span class="stars" aria-hidden="true">${icon("star.svg", 12).repeat(5)}</span><span class="rating__score">${s.rating}</span><span class="rating__count">(${s.reviews})</span></span></span>`}
          <span class="meta-item"><span aria-hidden="true">·</span>${statusHTML(s)}</span></div>
        <div class="scard__tags">${s.services.map((id) => `<span class="tag tag--plain">${esc(D.SERVICES.find((x) => x.id === id).label)}</span>`).join("")}</div>
      </div>
      ${rowBookingHTML(s, featured)}
    </article>`;
  }
  // Store card actions (Matt's feedback, #1528, 17 Dec): not every store has a calendar, so no earliest measure time.
  // Every open store gets the same three: Book a consultation (AI chat), View store page, Contact this store (store page, Visit us).
  const contactHref = (s) => `#/store/${s.id}#visit`;
  function rowBookingHTML(s, featured) {
    const dir = isMobile() ? dirLink(s) : "";
    if (isMobile() && !featured) return `<div class="scard__booking scard__booking--dir">${dir}</div>`;
    // Desktop (May, 21 Dec): Book a consultation and View store page as pill buttons, one under the other (200 wide, 40px / 14px), then Contact this store as a Text Button (Tertiary).
    if (!s.status && !isMobile()) return `<div class="scard__booking scard__booking--stack">
        <button type="button" class="btn btn--primary btn--block" data-action="open-chat" data-context="consult-store" data-id="${s.id}">Book a consultation</button>
        <a class="btn btn--secondary btn--block" href="#/store/${s.id}">View store page</a>
        <a class="btn btn--tertiary scard__contact" href="${contactHref(s)}">${icon("phone.svg", 16)}<span>Contact this store</span></a>
      </div>`;
    // Phones (May, 22 Dec): three full-width pills (Book a consultation, View store page, Contact this store), then See on map.
    if (!s.status) return `<div class="scard__booking scard__booking--ctas">
        <button type="button" class="btn btn--primary btn--block" data-action="open-chat" data-context="consult-store" data-id="${s.id}">Book a consultation</button>
        <a class="btn btn--secondary btn--block" href="#/store/${s.id}">View store page</a>
        <a class="btn btn--secondary btn--block" href="${contactHref(s)}">Contact this store</a>
        ${dir}
      </div>`;
    return `<div class="scard__booking"><a class="btn btn--secondary btn--block" href="#/store/${s.id}">View store page</a>${dir}</div>`;
  }

  function renderResults() {
    const el = $("#results"); if (!el) return;
    el.setAttribute("aria-busy", L.status === "loading");
    if (L.status === "loading" && useGridCard()) {
      el.innerHTML = `<div class="results results--c">${Array.from({ length: 3 }, () => `<div class="vcard-c" aria-hidden="true" style="cursor:default"><div class="skel" style="aspect-ratio:16/10;border-radius:0"></div><div class="vcard-c__body"><div class="skel" style="width:60%;height:18px"></div><div class="skel" style="width:80%;height:12px;border-radius:6px"></div><div class="skel" style="width:50%;height:12px;border-radius:6px"></div></div><div class="vcard-c__foot"><div class="skel" style="width:100%;height:16px"></div><div class="vcard-c__btns"><div class="skel" style="flex:1;height:44px;border-radius:22px"></div><div class="skel" style="flex:1;height:44px;border-radius:22px"></div></div></div></div>`).join("")}<span class="sr-only">Searching for stores…</span></div>`;
      return;
    }
    if (L.status === "loading") {
      el.innerHTML = `<div class="results">${Array.from({ length: 3 }, () => `<div class="scard scard--skel" aria-hidden="true"><div class="skel" style="width:96px;height:96px"></div><div style="flex:1;display:flex;flex-direction:column;gap:8px"><div class="skel" style="width:220px;height:16px"></div><div class="skel" style="width:300px;max-width:100%;height:10px;border-radius:5px"></div><div style="display:flex;gap:8px"><div class="skel" style="width:64px;height:18px;border-radius:9px"></div><div class="skel" style="width:64px;height:18px;border-radius:9px"></div><div class="skel" style="width:64px;height:18px;border-radius:9px"></div></div></div><div style="width:200px;max-width:100%;display:flex;flex-direction:column;gap:8px;align-items:flex-end"><div class="skel" style="width:120px;height:10px;border-radius:5px"></div><div class="skel" style="width:100%;height:36px;border-radius:18px"></div></div></div>`).join("")}<span class="sr-only">Searching for stores…</span></div>`;
      return;
    }
    if (L.status === "error") {
      el.innerHTML = `<div class="results"><div class="msg" role="alert"><div class="msg__icon">${icon("warning-circle.svg", 28)}</div><p class="msg__title">We couldn't load stores</p><p class="msg__text">Check your connection and try again. Your search and filters are kept.</p><div class="msg__actions"><button type="button" class="btn btn--primary" data-action="retry">Try again</button></div></div></div>`;
      return;
    }
    const list = resultsList();
    if (!list.length) {
      const where = L.searchedLabel || "your area";
      const byFilter = L.region !== "none";
      el.innerHTML = `<div class="results"><div class="msg" role="status"><div class="msg__icon">${icon("magnifying-28.svg", 28)}</div>
        <p class="msg__title">${byFilter ? "No stores match those filters" : `No stores within 50 km of ${esc(where)}`}</p>
        <p class="msg__text">${(() => { const n = nearestStore(); const known = L.region !== "none" || D.SUBURBS.some((x) => x.name === L.searchedLabel); const tail = known && n ? ` The nearest store to ${esc(where)} is ${esc(n.name)} (${n.km.toFixed(1)} km).` : ""; return byFilter ? `Try removing a filter or searching a nearby suburb.${tail}` : known ? `There's no store within ${RADIUS} km.${tail}` : "Check the spelling, or search by suburb or postcode."; })()}</p>
        <div class="msg__actions">${byFilter ? `<button type="button" class="btn btn--secondary" data-action="clear-filters">Clear filters</button>` : ""}<button type="button" class="btn btn--text" style="color:var(--black)" data-action="search-another">Search another suburb</button></div></div></div>`;
      return;
    }
    if (!list.some((s) => s.id === L.selectedId)) L.selectedId = list[0].id;
    const limit = isMobile() && !L.showAll ? 4 : list.length;
    el.innerHTML = `<div class="results">${list.slice(0, limit).map(cardHTML).join("")}</div>${limit < list.length ? `<button type="button" class="link-btn show-more" data-action="show-more">Show more (${list.length - limit})</button>` : ""}`;
  }

  /* ----- Map ----- */
  const mapState = { x: 0, y: 0, z: 1, t: "m", moved: false, areaLoading: false };
  // Store Locator map: a live Google map as the base (same look as Find us / carpetcourt.com.au), not clickable itself.
  // Our pins sit on each store's real town, projected with Web Mercator from the map centre and zoom.
  // Mobile: zoom out one step and centre further south so every pin sits above the selected-store bar.
  let mapView = { lat: D.ORIGIN.lat, lng: D.ORIGIN.lng, z: 10 };
  function fitView() {
    const layer = $("#maplayer"); const list = L.status === "ready" ? resultsList() : [];
    const pts = list.map((s) => s.geo).concat([originGeo()]);
    const lats = pts.map((p) => p[0]), lngs = pts.map((p) => p[1]);
    const c = { lat: (Math.min(...lats) + Math.max(...lats)) / 2, lng: (Math.min(...lngs) + Math.max(...lngs)) / 2 };
    // the layer is 140% of the visible map; keep pins inside the visible part with room for the selected-store bar
    const vw = (layer ? layer.offsetWidth : 900) / 1.4 * 0.8, vh = (layer ? layer.offsetHeight : 600) / 1.4 * 0.6;
    let z = 12;
    for (; z > 4; z--) { const xs = pts.map((p) => project(p[0], p[1], z)); const w = Math.max(...xs.map((x) => x[0])) - Math.min(...xs.map((x) => x[0])), h = Math.max(...xs.map((x) => x[1])) - Math.min(...xs.map((x) => x[1])); if (w <= vw && h <= vh) break; }
    mapView = { lat: c.lat, lng: c.lng, z };
  }
  const mapCentre = () => ({ lat: mapView.lat, lng: mapView.lng });
  const mapZoom = () => mapView.z;
  const locatorMapSrc = (z, t) => `https://www.google.com/maps?ll=${mapCentre().lat},${mapCentre().lng}&z=${z}&t=${t}&output=embed`;
  const project = (lat, lng, z) => { const sc = 256 * 2 ** z, sin = Math.sin((lat * Math.PI) / 180); return [((lng + 180) / 360) * sc, (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * sc]; };
  function positionPins() {
    const layer = $("#maplayer"); if (!layer) return;
    const z = mapZoom(), W = layer.offsetWidth, H = layer.offsetHeight;
    const frame = $(".mapbox__frame", layer), want = locatorMapSrc(z, mapState.t);
    if (frame && frame.dataset.src !== want) { frame.src = want; frame.dataset.src = want; }
    const c0 = mapCentre(), [cx, cy] = project(c0.lat, c0.lng, z);
    $$(".pin[data-id]", layer).forEach((p) => { const st = storeById(p.dataset.id); if (!st || !st.geo) return; const [x, y] = project(st.geo[0], st.geo[1], z); p.style.left = W / 2 + (x - cx) + "px"; p.style.top = H / 2 + (y - cy) + "px"; });
  }
  function renderMap() {
    if (overlayKind === "fmap") return renderFmap(); // mobile "See on map", Option 1
    const target = L.view === "map" ? (isMobile() ? $("#map-mobile") : $("#map-desktop")) : null;
    const other = isMobile() ? $("#map-desktop") : $("#map-mobile");
    if (other) other.innerHTML = "";
    if (!target || isMobile()) { const mm = $("#map-mobile"); if (mm) mm.innerHTML = ""; return; }
    const list = L.status === "ready" ? resultsList() : [];
    const sel = list.find((s) => s.id === L.selectedId);
    target.innerHTML = mapboxHTML(list, sel, "");
    fitMap(); fitView(); positionPins();
  }
  // Mobile "See on map" Option 1: the same map as desktop (all stores, grey pins, blue selected pin, selected-store bar), full screen.
  function renderFmap() {
    const target = $("#fmap-map"); if (!target) return;
    const list = L.status === "ready" ? resultsList() : [];
    const sel = list.find((s) => s.id === L.selectedId);
    target.innerHTML = mapboxHTML(list, sel, "mapbox--full");
    const c = $("#fmap-count"); if (c) c.textContent = `${plural(list.length, "store", "stores")} ${countWhere()}`;
    fitView(); positionPins();
  }
  function mapboxHTML(list, sel, extra) {
    return `<div class="mapbox ${extra}" id="mapbox" aria-label="Map of stores">
      <div class="mapbox__layer" id="maplayer" style="transform:translate(${mapState.x}px,${mapState.y}px) scale(${mapState.z})">
        <iframe class="mapbox__frame" title="Map" tabindex="-1" aria-hidden="true" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        ${list.map((s) => pinHTML(s, s.id === L.selectedId)).join("")}
      </div>
      <div class="gmap__type mapbox__type" role="group" aria-label="Map type"><button type="button" data-action="lmap-type" data-t="m" aria-pressed="${mapState.t === "m"}">Map</button><button type="button" data-action="lmap-type" data-t="k" aria-pressed="${mapState.t === "k"}">Satellite</button></div>
      <button type="button" class="gmap__fs mapbox__fs" data-action="lmap-full" aria-label="View map full screen"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="#666" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div class="mapbox__zoom"><button type="button" data-action="zoom" data-z="1" aria-label="Zoom in">+</button><button type="button" data-action="zoom" data-z="-1" aria-label="Zoom out">−</button></div>
      ${mapState.moved || mapState.areaLoading ? `<button type="button" class="mapbox__area" data-action="search-area" ${mapState.areaLoading ? "aria-busy=true" : ""}>${mapState.areaLoading ? `<img class="spin" src="../shared/icons/circle-notch.svg" alt="" width="18" height="18" />Searching...` : `${icon("arrow-clockwise.svg", 18)}Search this area`}</button>` : ""}
      ${sel ? ssbarHTML(sel) : ""}
    </div>`;
  }
  // Desktop split view: the map fills the visible screen below the header, then sticks while the list scrolls.
  function fitMap() {
    const wrap = $("#map-desktop"), box = $("#mapbox", wrap || undefined);
    if (!wrap || !box) return;
    const top = wrap.getBoundingClientRect().top;
    box.style.height = Math.max(420, innerHeight - Math.max(0, top)) + "px";
  }
  window.addEventListener("scroll", () => { if (L.view === "map" && !isMobile()) fitMap(); }, { passive: true });
  window.addEventListener("resize", () => { if (L.view === "map") { if (!isMobile()) fitMap(); positionPins(); } });
  document.addEventListener("fullscreenchange", () => setTimeout(positionPins, 50));
  function pinHTML(s, sel) {
    // The layer is 140% of the visible map (inset -20%), so map design % to layer %.
    const pos = "left:50%;top:50%"; // replaced by real positions in positionPins()
    if (!sel) return `<button type="button" class="pin" style="${pos}" data-action="select-pin" data-id="${s.id}" aria-label="${esc(s.name)}"><span class="pin__other">${icon("pin-other.svg", 20, 26)}</span></button>`; // other stores: small white pin, same shape as the blue one (May, 22 Dec, option B)
    return `<button type="button" class="pin is-selected" style="${pos}" data-action="select-pin" data-id="${s.id}" aria-label="${esc(s.name)}, selected" aria-pressed="true"><span class="pin__cc">${icon("pin-cc.svg", 40, 52)}</span><span class="pin__label">${esc(s.short)}</span></button>`; // selected: Carpet Court blue pin with a C (#2290, Matt 17 Dec)
  }
  function ssbarHTML(s) {
    return `<div class="ssbar" role="region" aria-label="Selected store">
      <div class="ssbar__store"><span class="ssbar__badge">${icon("d-map-pin.svg", 20)}</span><div class="ssbar__text"><p class="ssbar__name">${esc(s.name)}</p><p class="ssbar__meta ssbar__addr">${s.km.toFixed(1)} km · <a class="ssbar__dir" href="${dirURL(s)}" target="_blank" rel="noopener" aria-label="${esc(s.shortAddress)}. Get directions in Google Maps"><span class="ssbar__addrtext">${esc(s.shortAddress)}</span>${icon("arrow-square-out-blue.svg", 14)}</a></p>${s.status ? `<p class="ssbar__meta">${statusHTML(s)}</p>` : ""}</div></div>
      <div class="ssbar__actions"><a class="btn btn--secondary" href="#/store/${s.id}">View store page</a>${!s.status ? `<a class="btn btn--primary" href="${contactHref(s)}">Contact</a>` : ""}</div>
      <button type="button" class="ssbar__close" data-action="close-ssbar" aria-label="Close selected store">${icon("close.svg", 24)}</button></div>`;
  }
  // Drag to pan
  let drag = null;
  document.addEventListener("pointerdown", (e) => {
    const layer = e.target.closest("#maplayer"); if (!layer || e.target.closest(".pin")) return;
    drag = { sx: e.clientX, sy: e.clientY, x: mapState.x, y: mapState.y, moved: false };
    layer.setPointerCapture(e.pointerId); $("#mapbox").classList.add("is-dragging");
  });
  document.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
    const lim = 140;
    mapState.x = Math.max(-lim, Math.min(lim, drag.x + dx)); mapState.y = Math.max(-lim, Math.min(lim, drag.y + dy));
    const layer = $("#maplayer"); if (layer) layer.style.transform = `translate(${mapState.x}px,${mapState.y}px) scale(${mapState.z})`;
  });
  const endDrag = () => { if (!drag) return; const moved = drag.moved; drag = null; $("#mapbox")?.classList.remove("is-dragging"); if (moved && !mapState.moved) { mapState.moved = true; renderMap(); } };
  document.addEventListener("pointerup", endDrag); document.addEventListener("pointercancel", endDrag);

  /* ----- Suggestions ----- */
  function suggestions(q) {
    const t = q.trim().toLowerCase();
    if (t.length < 3 && !/^\d{2,}$/.test(t)) return { mode: "recent" };
    const items = D.SUBURBS.filter((s) => s.name.toLowerCase().includes(t) || s.postcode.startsWith(t)).slice(0, 6);
    return items.length ? { mode: "list", items } : { mode: "empty" };
  }
  function bold(name, q) {
    const i = name.toLowerCase().indexOf(q.trim().toLowerCase());
    if (i < 0 || !q.trim()) return esc(name);
    return esc(name.slice(0, i)) + "<b>" + esc(name.slice(i, i + q.trim().length)) + "</b>" + esc(name.slice(i + q.trim().length));
  }
  function renderSuggest(open = true) {
    const box = $("#suggest"), input = $("#loc-q"); if (!box || !input) return;
    if (!open) { box.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); suggestIdx = -1; return; }
    const q = input.value; const s = suggestions(q);
    let html = `<button type="button" class="suggest__loc" data-action="use-location" role="option" id="sg-loc">${icon("navigation-arrow.svg")}Use my current location</button>`;
    if (s.mode === "recent") {
      html += recent.length ? `<p class="suggest__label">Recent searches</p>` + recent.map((r, i) => `<button type="button" class="suggest__item ${suggestIdx === i ? "is-active" : ""}" role="option" id="sg-${i}" data-action="pick" data-value="${esc(r.label)}"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#382E2C" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="#382E2C" stroke-width="1.8" stroke-linecap="round"/></svg><span>${esc(r.label)} <small>${esc(r.rest)}</small></span></button>`).join("") : "";
    } else if (s.mode === "list") {
      html += `<p class="suggest__label">Suburbs</p>` + s.items.map((it, i) => `<button type="button" class="suggest__item ${suggestIdx === i ? "is-active" : ""}" role="option" id="sg-${i}" aria-selected="${suggestIdx === i}" data-action="pick" data-value="${esc(it.name)}">${icon("map-pin-blue.svg", 18)}<span>${bold(it.name, q)} <small>${esc(it.rest)}</small></span></button>`).join("");
    } else {
      html = `<div class="suggest__empty" role="status">${icon("magnifying-glass.svg", 18)}<span>No suburbs match "${esc(q.trim())}". Check the spelling, or search by postcode.</span></div>`;
    }
    box.innerHTML = html; box.hidden = false; input.setAttribute("aria-expanded", "true");
    if (suggestIdx >= 0) input.setAttribute("aria-activedescendant", `sg-${suggestIdx}`); else input.removeAttribute("aria-activedescendant");
  }
  const suggestItems = () => $$("#suggest .suggest__item");

  /* ----- Search ----- */
  function resolveQuery(q) {
    const t = q.trim(); const lower = t.toLowerCase();
    const sub = D.SUBURBS.find((s) => s.name.toLowerCase() === lower) || D.SUBURBS.find((s) => s.postcode === t);
    if (!sub) return { label: t, rest: "", region: "none", origin: null };
    const origin = { lat: sub.geo[0], lng: sub.geo[1] };
    const any = D.STORES.some((s) => kmBetween(sub.geo, s.geo) <= RADIUS);
    return { label: sub.name, rest: sub.rest, region: any ? "all" : "none", origin };
  }
  function runSearch(q, opts = {}) {
    const r = resolveQuery(q);
    leaveState();
    L.query = q.trim(); L.searchedLabel = r.label; L.region = r.region; L.showAll = false;
    if (r.origin) { L.origin = r.origin; setDistances(); }
    if (!opts.fromLocation) L.loc = "idle";
    if (L.query && !opts.fromLocation && (r.region === "all" || D.SUBURBS.some((s) => s.name === r.label))) {
      recent = [{ label: r.label, rest: r.rest || "" }, ...recent.filter((x) => x.label.toLowerCase() !== r.label.toLowerCase())].slice(0, 3);
      try { localStorage.setItem("cc-recent-v2", JSON.stringify(recent)); } catch {}
    }
    fetchStores();
  }
  /* Browse by state, from the Store Locator landing page (#2391): every store in the state, no 50 km limit.
     km are measured from the state's capital, and the count line says so. The State filter shows the state;
     a new search or "Use my location" drops it again. */
  const CAPITALS = { NSW: ["Sydney", -33.8688, 151.2093], VIC: ["Melbourne", -37.8136, 144.9631], QLD: ["Brisbane", -27.4698, 153.0251], WA: ["Perth", -31.9523, 115.8613], SA: ["Adelaide", -34.9285, 138.6007], TAS: ["Hobart", -42.8821, 147.3272], ACT: ["Canberra", -35.2809, 149.13], NT: ["Darwin", -12.4634, 130.8456] };
  function browseState(code) {
    const st = String(code).toUpperCase(), cap = CAPITALS[st]; if (!cap) return;
    L.query = ""; L.searchedLabel = st; L.region = "state"; L.showAll = false; L.loc = "idle";
    L.filters = { ...L.filters, states: [st] };
    L.origin = { lat: cap[1], lng: cap[2] }; setDistances();
    const i = $("#loc-q"); if (i) { i.value = ""; $(".searchbox__clear").hidden = true; }
    fetchStores(500);
  }
  function leaveState() {
    if (L.region !== "state") return;
    L.region = "all"; L.filters = { ...L.filters, states: [] };
    if (/[?&]state=/.test(location.hash)) history.replaceState(null, "", location.hash.split("?")[0]); // a refresh keeps the new search, not the state
  }
  function countWhere() {
    const f = L.filters.states;
    if (L.region === "state" && f.length) return `in ${f.join(" and ")}${f.length === 1 && CAPITALS[f[0]] ? ` · distance from ${CAPITALS[f[0]][0]}` : ""}`;
    return L.loc === "success" ? "near you" : "within 50 km";
  }
  let fetchTimer;
  function fetchStores(delay = 900) {
    clearTimeout(fetchTimer);
    L.status = "loading"; mapState.moved = false; updateLocator();
    fetchTimer = setTimeout(() => {
      L.status = failNext ? "error" : "ready"; failNext = false;
      const list = resultsList(); L.selectedId = list[0]?.id || null;
      updateLocator();
    }, delay);
  }

  /* ----- Use my location ----- */
  function useLocation(force) {
    renderSuggest(false);
    L.loc = "locating"; updateLocator();
    const done = (ok) => {
      L.loc = ok ? "success" : "blocked";
      if (ok) { leaveState(); L.query = ""; L.region = "all"; L.searchedLabel = "your location"; L.origin = null; setDistances(); fetchStores(600); }
      else updateLocator();
    };
    if (force) return setTimeout(() => done(force === "success"), 900);
    if (!navigator.geolocation) return setTimeout(() => done(false), 600);
    navigator.geolocation.getCurrentPosition(() => done(true), () => done(false), { timeout: 8000, maximumAge: 600000 });
  }

  /* ----- Filters (draft until Apply) ----- */
  const cloneF = () => JSON.parse(JSON.stringify(L.filters));
  function openDropdown(key) {
    openDrop = openDrop === key ? null : key; draft = cloneF(); renderRH();
    if (openDrop) $(`.chip[data-key="${key}"]`)?.parentElement.querySelector(".dropdown input")?.focus();
  }
  function closeDropdown() { if (!openDrop) return; const k = openDrop; openDrop = null; draft = null; renderRH(); $(`.chip[data-key="${k}"]`)?.focus(); }
  function applyFilters(next) { L.filters = next; openDrop = null; draft = null; fetchStores(500); }

  function openFilterSheet() {
    draft = cloneF(); let draftSort = L.sort;
    const counts = () => { const save = L.filters, ss = L.sort; L.filters = draft; L.sort = draftSort; const n = resultsList().length; L.filters = save; L.sort = ss; return n; };
    const groups = () => `<div class="sheet__group"><p class="h4">Sort by</p>${radioOpts("sort-sheet", draftSort)}</div>
      ${["services", "states", "weekends"].map((k) => `<div class="sheet__group"><p class="h4">${{ services: "Services", states: "State", weekends: "Weekends" }[k]}</p>${checkOpts(k, draft[k])}</div>`).join("")}`;
    const footLabel = () => { const n = counts(); return `Show ${plural(n, "store", "stores")}`; };
    openSheet(`<div class="sheet__handle"><span></span></div>
      <div class="sheet__head"><h2 class="h3" id="sheet-title">Filters</h2><button type="button" class="popover__close" data-action="close-overlay" aria-label="Close filters">${icon("close.svg", 24)}</button></div>
      <div class="sheet__body" id="sheet-body">${groups()}</div>
      <div class="sheet__foot"><button type="button" class="btn btn--secondary" data-action="sheet-clear">Clear all</button><button type="button" class="btn btn--primary" data-action="sheet-apply" id="sheet-apply">${footLabel()}</button></div>`, "sheet-title");
    sheetHooks = {
      change(input) { if (input.dataset.group === "sort") draftSort = input.value; else toggleIn(draft[input.dataset.group], input.value, input.checked); $("#sheet-apply").textContent = footLabel(); },
      clear() { draft = { services: [], states: [], weekends: [] }; $("#sheet-body").innerHTML = groups(); $("#sheet-apply").textContent = footLabel(); },
      apply() { L.sort = draftSort; closeOverlays(); applyFilters(draft); },
    };
  }
  const toggleIn = (arr, v, on) => { const i = arr.indexOf(v); if (on && i < 0) arr.push(v); if (!on && i >= 0) arr.splice(i, 1); };

  /* ================= Store Details ================= */
  function detailStore(id) {
    const s = storeById(id);
    if (s) {
      const x = (window.CC_DETAILS || {})[id] || {};
      const photos = Array.from({ length: x.photos || 0 }, (_, i) => `assets/img/gallery/${id}-${i + 1}.jpg`);
      return { ...s, fullAddress: s.address.includes(",") ? `${s.address.split(",")[0]}, ${s.suburb}` : s.suburb, short: s.short,
        intro: x.intro || "", teamText: x.team || "", servicesReal: x.services || [], photos, faqs: x.faqs || [], areas: x.areas || [], areasTotal: x.areasTotal || 0 };
    }
    return { ...D.DETAIL_ONLY, fullAddress: D.DETAIL_ONLY.address, rating: 4.8, reviews: 84 };
  }
  const TABS = [["team", "Team"], ["about", "Showroom"], ["promotions", "Promotions"], ["services", "Services"], ["reviews", "Reviews"], ["why-us", "Why us"], ["areas", "Areas"], ["socials", "Socials"], ["faqs", "FAQs"], ["visit", "Visit"]];

  const todayIdx = () => (new Date().getDay() + 6) % 7; // Monday = 0
  const weekOf = (st) => (st && st.hours) || D.HOURS;
  function statusOf(st) {
    const today = todayIdx(), week = weekOf(st), t = week[today][1];
    const status = t === "Closed" ? `Closed today${(() => { for (let k = 1; k <= 7; k++) { const n = week[(today + k) % 7]; if (n[1] !== "Closed") return ` · opens ${n[1].split(" - ")[0]} ${k === 1 ? "tomorrow" : n[0]}`; } return ""; })()}` : `Open today · closes ${t.split(" - ")[1] || ""}`;
    return { status, closed: t === "Closed" };
  }
  function hoursHTML(withHeader, st = detailStore(DS.storeId)) {
    const today = todayIdx(), week = weekOf(st), { status, closed } = statusOf(st);
    return `<div class="hours">${withHeader ? `<div class="popover__head"><p class="h4" id="hours-title">Opening hours</p><button type="button" class="popover__close" data-action="close-overlay" aria-label="Close opening hours">${icon("close.svg", 20)}</button></div>` : ""}
      <p class="hours__status ${closed ? "is-closed" : ""}"><span class="hours__dot"></span>${esc(status)}</p>
      <div class="hours__days">${week.map(([d, h], i) => `<div class="hours__row ${i === today ? "is-today" : ""}"><span>${d}</span><span class="${h === "Closed" ? "closed" : ""}">${esc(h)}</span></div>`).join("")}</div>
      <p class="hours__note">Public holiday hours may vary.</p></div>`;
  }
  // Real photos only (May, 4 Dec 2026): each slot uses the store's own staging photos; when a store has none, a neutral placeholder.
  const PH_PHOTO = `<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="9.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 18l5.5-5.5 4 4L17 13l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  const PH_PERSON = `<svg width="44" height="44" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 20c1.2-3.6 4.1-5.5 7.5-5.5s6.3 1.9 7.5 5.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const phPhoto = (cls = "") => `<span class="ph ${cls}" role="img" aria-label="Photo coming soon">${PH_PHOTO}</span>`;
  const photoAt = (st, k) => (st && st.photos && st.photos.length ? st.photos[k % st.photos.length] : null); // cycles the store's photos
  const arrowIco = `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const caret = (dir) => `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="${dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // Meet the team (Matt, 17 Dec, #1792): one team photo and the team text, instead of a card per person.
  // Staging has no team photos, so the photo is a neutral placeholder until the store sends one.
  const PH_TEAM = `<svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="2.6" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="16" cy="9" r="2.6" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12" cy="7.5" r="3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3 19c.6-2.6 2.6-4.2 5-4.2M21 19c-.6-2.6-2.6-4.2-5-4.2M6.5 20c.9-3.2 3-5 5.5-5s4.6 1.8 5.5 5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`;
  // Long store text: the first sentence leads (bigger, black), the rest follows as body text. No words are added or changed.
  function leadHTML(text) {
    const m = text.match(/^([\s\S]{40,260}?[.!?])\s+(?=[A-Z\u2018\u201c])([\s\S]+)$/);
    return m ? `<p class="lead">${esc(m[1])}</p><p class="copy">${esc(m[2])}</p>` : `<p class="${text.length > 260 ? "copy" : "lead"}">${esc(text)}</p>`;
  }
  // "Eltham Carpet Court": the place in Primary Blue, as the micro site hero. Other name patterns stay black.
  const nameHTML = (st) => (st.name === `${st.short} Carpet Court` ? `<span class="hero__place">${esc(st.short)}</span> Carpet Court` : esc(st.name));
  // Visit: days with the same hours share a row, as the wireframe ("Mon–Thu").
  function visitHoursHTML(st) {
    const week = weekOf(st), today = todayIdx(), groups = [];
    week.forEach(([d, h], i) => { const g = groups[groups.length - 1]; if (g && g.h === h) { g.to = d; g.days.push(i); } else groups.push({ from: d, to: d, h, days: [i] }); });
    const { status, closed } = statusOf(st);
    return `<p class="vstatus ${closed ? "is-closed" : ""}"><span aria-hidden="true"></span>${esc(status)}</p>
      <dl class="vhours">${groups.map((g) => `<div class="${g.days.includes(today) ? "is-today" : ""}"><dt>${g.from === g.to ? g.from : `${g.from.slice(0, 3)} – ${g.to.slice(0, 3)}`}</dt><dd>${esc(g.h.replace(" - ", " – "))}</dd></div>`).join("")}</dl>`;
  }
  const sh = (over, title, sub) => `<div class="sh"><p class="overline">${over}</p><h2 class="h2">${title}</h2>${sub ? `<p class="sh__sub">${sub}</p>` : ""}</div>`;
  const featureVideo = (id, caption, thumb) => `<div class="vfeature">
      <div class="vfeature__player" id="vp-${id}" data-video="${id}">
        ${thumb ? `<img src="${thumb}" alt="" />` : phPhoto("ph--dark")}
        <button type="button" class="vfeature__play" data-action="video-play" data-video="${id}" aria-label="Play video: ${esc(caption)}"><span class="playbtn playbtn--lg">${icon("d-play-circle1.svg", 28)}</span></button>
        <p class="vfeature__cap">${esc(caption)}</p>
        <button type="button" class="fsbtn" data-action="video-full" data-video="${id}" data-caption="${esc(caption)}" aria-label="View full screen">${icon("d-corners-out.svg", 20)}</button>
      </div></div>`;

  // Find us map: a live Google map (free embed) styled like carpetcourt.com.au, with our Store Map Pin on top until the
  // visitor uses the map (the embed cannot show a custom pin, so Google's own pin takes over once the map is live).
  const gmapSrc = (q, t) => `https://www.google.com/maps?q=${q}&z=16&t=${t}&output=embed`;
  const fsIcon = `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="#666" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  function mapCardHTML(st, extra = "") {
    const q = st.geo ? `${st.geo[0]},${st.geo[1]}` : encodeURIComponent(st.name + ", " + st.fullAddress);
    const reviews = `https://www.google.com/search?q=${encodeURIComponent(st.name + " reviews")}`;
    return `<section class="card mapcard ${extra}" aria-labelledby="map-title-${extra || "d"}">${sh("MAP", `<span id="map-title-${extra || "d"}">Find us</span>`)}
      <div class="gmap" data-q="${q}">
        <iframe class="gmap__frame" title="Map of ${esc(st.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${gmapSrc(q, "m")}"></iframe>
        <button type="button" class="gmap__cover" data-action="map-activate" aria-label="Explore the map of ${esc(st.name)}"><span class="pin is-selected gmap__pin" aria-hidden="true"><span class="pin__cc">${icon("pin-cc.svg", 40, 52)}</span><span class="pin__label">${esc(st.short)}</span></span></button>
        <div class="gmap__type" role="group" aria-label="Map type"><button type="button" data-action="map-type" data-t="m" aria-pressed="true">Map</button><button type="button" data-action="map-type" data-t="k" aria-pressed="false">Satellite</button></div>
        <button type="button" class="gmap__fs" data-action="map-full" aria-label="View map full screen">${fsIcon}</button>
        <a class="gmap__review" href="${reviews}" target="_blank" rel="noopener" aria-label="Review us on Google"><span class="gmap__review-t">Review us on</span><span class="gmap__g" aria-hidden="true"><b style="color:#4285F4">G</b><b style="color:#EA4335">o</b><b style="color:#FBBC05">o</b><b style="color:#4285F4">g</b><b style="color:#34A853">l</b><b style="color:#EA4335">e</b></span></a>
      </div>
      <p class="p-xs muted">${esc(st.fullAddress)}</p>
      <a class="btn btn--secondary btn--block" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Get directions</a></section>`;
  }

  // Hero: the Style Guide's Text Button (Icon Left). Desktop: beside the address. Phones: opposite the breadcrumb, so it doesn't add a line.
  const heroMyStoreHTML = (st) => isMy(st.id)
    ? `<span class="hero__saved">My store</span><button type="button" class="btn btn--tertiary" data-action="clear-store" aria-label="Remove ${esc(st.name)} as my store">${icon("close.svg", 24)}<span class="only-d">Remove</span></button>`
    : `<button type="button" class="btn btn--tertiary" data-action="set-store" data-id="${st.id}">${icon("map-pin-black.svg", 24)}<span>Set as my store</span></button>`;
  function renderDetails(id) {
    const st = detailStore(id);
    document.title = `${st.name} | Carpet Court`;
    DS.time = DS.time && DS.storeId === id ? DS.time : null; if (DS.storeId !== id) DS.bmqErrs = null; DS.storeId = id;
    const dir = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.name + " " + st.fullAddress)}`;
    app.innerHTML = `
      <section class="hero">
        <div class="hero__txt">
          <img class="hero__bg" src="assets/img/d-hero-sections.png" alt="" />
          <div class="hero__top"><p class="hero__crumbs"><a href="#/">Home</a> / <a href="#/stores">Find a store</a></p><span class="hero__mystore hero__mystore--m js-mystore">${heroMyStoreHTML(st)}</span></div>
          <div class="hero__inner">
            <p class="hero__badge">Locally owned since 2001</p>
            <h1 class="hero__name ${st.name.length > 30 ? "hero__name--long" : ""}">${nameHTML(st)}</h1>
            <div class="hero__desc"><p id="hero-desc">${esc(st.intro || `Carpet Court is a trusted carpet and flooring store in ${st.short} for flooring solutions and window furnishings. We offer a wide range of carpets, rugs, timber, vinyl and laminate flooring, curtains and blinds to create your dream space.`)}</p><button type="button" class="hero__more" data-action="hero-more" aria-expanded="false" aria-controls="hero-desc" hidden>Read more</button></div>
            <div class="hero__facts">
              <div class="hero__addr">${icon("d-store-locator1.svg")}<div class="hero__addr-row"><span>${esc(st.fullAddress)}</span><span class="hero__mystore hero__mystore--d js-mystore">${heroMyStoreHTML(st)}</span></div></div>
              <div class="hero__hours hours-anchor">
                <a class="hero__rating" href="#reviews" data-action="scroll-to" data-target="reviews" aria-label="${st.rating} out of 5 from ${st.reviews} Google reviews"><span class="hero__stars" aria-hidden="true">★<span class="only-d">★★★★</span></span> ${st.rating} <span>(${st.reviews})</span></a>
                <div class="hero__open"><span class="hero__today"><span>Today</span> ${esc(weekOf(st)[todayIdx()][1].replace(" - ", " – "))}</span>
                <button type="button" class="link-btn" data-action="hours" aria-haspopup="dialog" aria-label="View full hours"><span class="only-d">View full hours</span><span class="only-m"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button></div>
              </div>
            </div>
            <div class="hero__ctas" id="hero-ctas">
              <button type="button" class="btn btn--primary" data-action="open-chat" data-context="consultation">Book a consultation</button>
              <a class="btn btn--secondary" href="../microsite/#/${st.id}/">Full store details</a>
              <a class="btn btn--secondary" href="${dir}" target="_blank" rel="noopener">Get directions</a>
            </div>
          </div>
        </div>
        <div class="hero__media">${(st.photos && st.photos[0]) || st.img ? `<img class="hero__img" src="${(st.photos && st.photos[0]) || st.img}" alt="${esc(st.short)} showroom" />` : phPhoto("hero__img")}</div>
      </section>
      <nav class="subnav" id="subnav" aria-label="On this page"><div class="subnav__inner wrap">
        <span class="subnav__brand">${esc(st.name)}</span>
        <div class="subnav__tabs" id="tabs"><a class="tab tab--mobile-only" href="#book" data-action="scroll-to" data-target="book">${st.calendar ? "Book" : "Contact"}</a>${TABS.filter(([k]) => (k !== "areas" || (st.areas && st.areas.length))).map(([k, l]) => `<a class="tab" href="#${k}" data-action="scroll-to" data-target="${k}">${l}</a>`).join("")}</div>
        <button type="button" class="btn btn--primary subnav__cta" data-action="open-chat" data-context="consultation" tabindex="-1">Book a consultation</button>
      </div></nav>
      <div class="details wrap">
        <div class="details__main">
          <section class="card section" id="team">
            <div class="team-hd">${sh("MEET THE TEAM", "Get to know the showroom")}<div class="team-hd__txt">${leadHTML(st.teamText || "The people who'll measure, quote and lay your floor.")}</div></div>
            <span class="ph teamfeat__img" role="img" aria-label="Team photo coming soon">${PH_TEAM}<span class="teamfeat__ph-t">Team photo coming soon</span></span>
          </section>
          <section class="card section showroom" id="about">${sh("OUR SHOWROOM", `Flooring and window furnishings in ${esc(st.short)}`)}
            <p class="copy showroom__text">Come in and see carpet, timber, hybrid, laminate and vinyl side by side, and talk through curtains and blinds for every room. Bring photos or rough measurements of your space and we'll help you narrow down the options before we come out to measure and quote, free of charge.</p>
            <button type="button" class="tour" data-action="open-tour" aria-haspopup="dialog"><span class="tour__media">${photoAt(st, 1) ? `<img src="${photoAt(st, 1)}" alt="" loading="lazy" />` : phPhoto("ph--dark")}<span class="tour__badge">${icon("view-360.svg", 20)}360°</span></span>
              <span class="tour__txt"><span class="overline">360° VIEW</span><span class="tour__t">Take a look inside</span><span class="tour__d">Look around the ${esc(st.short)} showroom before you visit. Drag to turn.</span><span class="tour__cta">Open the 360° view ${arrowIco}</span></span></button>
            ${st.photos && st.photos.length >= 3 ? `<div class="showroom__gallery" id="gallery"><div class="showroom__ghead"><h3 class="showroom__h">Gallery</h3>${st.photos.length > 5 ? `<button type="button" class="link-btn showroom__all" data-action="open-gallery" data-i="0">View all ${st.photos.length} photos ${arrowIco}</button>` : ""}</div>
              <div class="gallery gallery--n${Math.min(st.photos.length, 5)}">${st.photos.slice(0, 5).map((p, i) => `<button type="button" class="gallery__item" data-action="open-gallery" data-i="${i}" aria-label="Open photo ${i + 1} of ${st.photos.length}"><img src="${p}" alt="" loading="lazy" /></button>`).join("")}</div></div>` : ""}
          </section>
          <section class="card section" id="awards">${sh("AWARDS", "What we're recognised for")}
            <div class="awards">${[["Winner", "Best Performing New Member 2026"], ["Finalist", "State Member of the Year NSW/ACT 2026"], ["Finalist", "Window Furnishings Growth & Excellence 2026"]].map(([s, a]) => `<div class="award"><span class="award__ic">${icon("d-trophy.svg", 28)}</span><div><p class="award__t">${s}</p><p class="award__d">${esc(a)}</p></div></div>`).join("")}</div>
          </section>
          <section class="card section" id="promotions">${sh("PROMOTIONS", `What's on at ${esc(st.short)}`)}
            <div class="promos">${[
              { img: "cat-carpet", label: "Network offer · ends 30 Sept", t: "<span>Up to</span> <strong>30% off</strong> <span>selected carpet</span>", cta: "View offer" },
              { img: "cat-flooring", label: "Available in store", t: "Interest-free payment plans", cta: "View plans" },
              { img: "cat-curtains", label: `${esc(st.short)} only`, t: "Free underlay with blinds bundle", cta: "View offer" },
            ].map((p, i) => `<a class="offer ${i === 0 ? "offer--lead" : ""}" href="#promotions" data-action="promo">
              <span class="offer__media"><img src="assets/img/home/${p.img}.webp" alt="" loading="lazy" /></span>
              <span class="offer__txt"><span class="offer__label">${p.label}</span><span class="offer__t">${p.t}</span><span class="offer__cta">${p.cta} ${arrowIco}</span></span></a>`).join("")}</div>
          </section>
          <section class="card section" id="services">${sh("SERVICES AVAILABLE", "What we do here")}
            <div class="services">${(st.servicesReal && st.servicesReal.length ? st.servicesReal.map((t) => [t, ""]) : [["Free in-home measure", ""], ["Installation", ""], ["Blinds & curtains", ""]]).map(([t, c]) => `<div class="service">${icon("d-check-circle.svg")}<div class="item-text"><p class="h6">${esc(t)}</p>${c ? `<p class="p-xs muted">${esc(c)}</p>` : ""}</div></div>`).join("")}</div>
          </section>
          <section class="card section" id="reviews"><div class="reviews">
            <div class="rsum"><p class="overline">REVIEWS</p><h2 class="h2">${st.rating} from ${st.reviews} Google reviews</h2><span class="stars stars--gap2" aria-label="${st.rating} out of 5 stars">${icon("d-star1.svg", 18).repeat(5)}</span><p class="p-xs muted">Pulled live from the store's Google Business Profile.</p><a class="btn btn--secondary btn--icon-right" href="https://www.google.com/search?q=${encodeURIComponent(st.name + " reviews")}" target="_blank" rel="noopener">Read them on Google ${icon("d-arrow-square-out.svg")}</a></div>
            ${[["“They came on time, had all the carpet books in the van, and the quote arrived the same afternoon.”", "David H. · Google"], ["“Incredibly helpful in choosing a water-resistant laminate for our holiday rental.”", "Jennifer B. · Google"]].map(([q, a]) => `<figure class="review" style="margin:0"><span class="stars stars--gap2" aria-label="5 out of 5 stars">${icon("d-star.svg", 14).repeat(5)}</span><blockquote class="review__quote" style="margin:0">${q}</blockquote><figcaption class="p-xs muted">${a}</figcaption></figure>`).join("")}
          </div></section>
          <section class="card section" id="why-us">${sh("WHY US", "Here is why we're the best at what we do")}
            <div class="whyus"><div class="whyus__text"><p class="lead">At Carpet Court, we're proud to offer the best in flooring and window furnishings.</p><p class="copy">With years of experience, we provide expert advice and personalised service to help you find the perfect carpets, rugs, timber, vinyl and laminate flooring that match your style and budget.</p><p class="copy">Our wide range of curtains and blinds pairs beautifully with the flooring options, helping you create a cohesive and welcoming space. We're committed to quality and customer satisfaction, using only top-grade materials and trusted brands to ensure durability and elegance.</p></div>
            ${featureVideo("whyus", "2 minutes with the team", photoAt(st, 2))}</div>
          </section>
          ${st.areas && st.areas.length ? `<section class="card section" id="areas">${sh("SERVICE AREAS", "Where we come to you", `Free measure and quote across ${esc(st.short)} and surrounds.`)}
            <div class="areas"><iframe class="areas__map" title="Map of the area around ${esc(st.short)}" loading="lazy" tabindex="-1" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?${st.geo ? `ll=${st.geo[0]},${st.geo[1]}` : `q=${encodeURIComponent(st.fullAddress)}`}&z=11&t=m&output=embed"></iframe><div class="areas__tags">${st.areas.slice(0, 24).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}${st.areasTotal > 24 ? `<span class="tag tag--more">+ ${st.areasTotal - 24} more</span>` : ""}</div></div>
          </section>` : ""}
          <section class="card section" id="socials"><div class="social-head">${sh("SOCIALS", `Word is getting around ${esc(st.short)}`)}<a class="btn btn--secondary" href="https://www.instagram.com/" target="_blank" rel="noopener">View on Instagram</a></div>
            <div class="social-grid">${Array.from({ length: 8 }, (_, i) => (st.photos || [])[i]).map((f) => (f ? `<a href="#" aria-label="Instagram post"><img src="${f}" alt="" loading="lazy" /></a>` : `<span class="social-grid__ph">${phPhoto("ph--fill")}</span>`)).join("")}</div>
          </section>
          <section class="card section" id="faqs">${sh("FAQS", "Questions we get asked here")}
            <div class="faqs"><div class="faqs__list">${(st.faqs && st.faqs.length ? st.faqs.map(([q, a]) => ({ q, a })) : D.FAQS).map((f, i) => `<div class="faq ${i === 0 ? "is-open" : ""}" id="faq-${i}"><button type="button" class="faq__q" data-action="faq" aria-expanded="${i === 0}" aria-controls="faq-a-${i}"><span>${esc(f.q)}</span><i class="faq__icon" aria-hidden="true"></i></button><p class="faq__a" id="faq-a-${i}" ${i === 0 ? "" : "hidden"}>${esc(f.a)}</p></div>`).join("")}</div>
            <button type="button" class="vcard vcard--sm" data-action="video-full" data-video="faq" data-caption="1-minute video"><span class="vthumb">${photoAt(st, 3) ? `<img src="${photoAt(st, 3)}" alt="" />` : phPhoto("ph--dark")}<span class="playbtn">${icon("d-play-circle.svg", 20)}</span></span><span class="vcard__txt"><span class="vcard__t">1-minute video</span></span></button></div>
          </section>
          <section class="card section" id="visit">${sh("VISIT US", "Pop in - the kettle's on")}
            <div class="visit"><div class="visit__media">${st.img || (st.photos && st.photos[0]) ? `<img class="visit__img" src="${st.img || st.photos[0]}" alt="${esc(st.name)} storefront" loading="lazy" />` : phPhoto("visit__img")}</div>
              <div class="visit__info"><p class="visit__addr">${esc(st.fullAddress)}</p>${visitHoursHTML(st)}
                <div class="visit__actions"><a class="btn btn--primary" href="${dir}" target="_blank" rel="noopener">Get directions</a><a class="btn btn--secondary" href="tel:${st.phone.replace(/\s/g, "")}">Call ${esc(st.phone)}</a></div></div></div>
          </section>
          ${mapCardHTML(st, "mapcard--mobile")}
        </div>
        <aside class="details__side">
          <section class="card bpanel" id="book" aria-labelledby="book-title"></section>
          <section class="card bpanel bmqcard" id="bmq-card" aria-labelledby="bmq-title" hidden></section>
          ${mapCardHTML(st)}
        </aside>
      </div>
      <div class="mcta" id="mcta" aria-hidden="true">
        <div class="mcta__text"><p class="p-xs muted">${esc(st.short)}</p><p class="h6" style="line-height:16px">Free Measure &amp; Quote</p></div>
        <a class="mcta__call" href="tel:${st.phone.replace(/\s/g, "")}" aria-label="Call ${esc(st.phone)}" tabindex="-1">${icon("phone-call.svg", 20)}</a>
        <button type="button" class="btn btn--primary btn--sm" data-action="scroll-to" data-target="book" tabindex="-1">${st.calendar ? "Book measure" : "Get in touch"}</button>
      </div>`;
    renderBooking();
    setupSticky();
    fitHeroText(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeroText);
  }
  // Store intros run from 1 to 14 lines: more than 4 lines fold behind "Read more", so the buttons stay on screen.
  function fitHeroText() {
    const p = $("#hero-desc"), b = $(".hero__more"); if (!p || !b || b.getAttribute("aria-expanded") === "true") return;
    b.hidden = p.scrollHeight <= p.clientHeight + 2;
  }
  window.addEventListener("resize", fitHeroText);

  /* ----- Booking panel ----- */
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const isAvail = (y, m, d) => { const wd = new Date(y, m, d).getDay(); if (wd === 0) return false; if (m === 8) return d >= 8 && d !== 15; return true; };
  const slotsFor = (d) => ["9:00am", "10:30am", "1:00pm", "2:30pm"].map((t, i) => ({ t, off: (d % 3 === 0 && i === 2) || (d % 4 === 1 && i === 0) }));
  function renderBooking() {
    const el = $("#book"); if (!el) return;
    const st = detailStore(DS.storeId);
    el.classList.toggle("bpanel--contact", !st.calendar);
    if (!st.calendar) { renderContact(el, st); return; } // no online diary at this store (Matt, #1792)
    const bc = $("#bmq-card"); if (bc) { bc.hidden = true; bc.innerHTML = ""; }
    const { year: y, month: m } = DS;
    const first = (new Date(y, m, 1).getDay() + 6) % 7; // Monday first
    const days = new Date(y, m + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < first; i++) cells.push(`<span class="day" aria-hidden="true"></span>`);
    for (let d = 1; d <= days; d++) {
      const av = isAvail(y, m, d); const sel = DS.day === d;
      const label = `${WD[new Date(y, m, d).getDay()]} ${d} ${MONTHS[m]}`;
      cells.push(av ? `<button type="button" class="day day--avail ${sel ? "is-selected" : ""}" data-action="pick-day" data-day="${d}" aria-pressed="${sel}" aria-label="${label}${sel ? ", selected" : ""}">${d}</button>` : `<span class="day" aria-label="${label}, unavailable">${d}</span>`);
    }
    const slots = DS.day ? slotsFor(DS.day) : [];
    const left = slots.filter((s) => !s.off).length;
    const dLabel = DS.day ? `${WD[new Date(y, m, DS.day).getDay()]} ${DS.day} ${m === 8 ? "Sept" : MONTHS[m].slice(0, 3)}` : "";
    el.innerHTML = `
      <div class="sh"><p class="overline">BOOK ONLINE</p><h2 class="h2" id="book-title">Pick a time that suits</h2><p class="sh__sub">Live availability from the store's diary</p></div>
      <div class="bcard">
        <div class="cal">
          <div class="cal__head"><div class="cal__month"><p class="cal__title" aria-live="polite">${MONTHS[m]} ${y}</p>
            <button type="button" class="cal__nav cal__nav--prev" data-action="month" data-dir="-1" aria-label="Previous month" ${m <= 8 ? "disabled" : ""}><img src="../shared/icons/${m <= 8 ? "d-prev-month-disabled-current-month.svg" : "d-next-month.svg"}" alt="" width="20" height="20" style="${m <= 8 ? "" : "transform:rotate(180deg)"}" /></button>
            <button type="button" class="cal__nav" data-action="month" data-dir="1" aria-label="Next month" ${m >= 9 ? "disabled" : ""}><img src="../shared/icons/${m >= 9 ? "d-prev-month-disabled-current-month.svg" : "d-next-month.svg"}" alt="" width="20" height="20" style="${m >= 9 ? "transform:rotate(180deg)" : ""}" /></button></div>
          </div>
          <div class="cal__grid" role="group" aria-label="${MONTHS[m]} ${y}">${["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((w) => `<span class="cal__wd" aria-hidden="true">${w}</span>`).join("")}${cells.join("")}</div>
        </div>
        ${DS.day ? `<div class="btimes"><p class="times-label"><span class="times-label__d">${dLabel}</span><span class="left">· ${plural(left, "time", "times")} left</span></p>
          <div class="times" role="group" aria-label="Times on ${dLabel}">${slots.map((s) => `<button type="button" class="slot ${DS.time === s.t ? "is-selected" : ""}" data-action="pick-time" data-time="${s.t}" ${s.off ? "disabled aria-label=\"" + s.t + ", taken\"" : `aria-pressed="${DS.time === s.t}"`}>${s.t}${DS.time === s.t ? icon("check-white.svg", 16) : ""}</button>`).join("")}</div></div>` : `<p class="p-xs muted">Pick a day to see times.</p>`}
        <div class="baction">
          <button type="button" class="btn btn--primary btn--block" data-action="book-continue" ${DS.time ? "" : 'disabled aria-disabled="true"'}>Continue</button>
          <p class="note">${DS.time ? "Two fields after this. No account needed." : "Pick a time to continue. Two fields after that, no account needed."}</p>
        </div>
      </div>
      <hr class="divider" />
      <p class="note">Rather we called you? The store will ring back the same day.</p>
      <button type="button" class="btn btn--secondary btn--block" data-action="open-chat" data-context="callback">Request a callback</button>`;
  }

  /* ----- Get in touch (stores without an online calendar, Matt 17 Dec, #1792) ----- */
  // Ways to connect, then the BMQ (book a measure & quote) form. What's typed is kept in DS.bmq, so a redraw never loses it.
  const INTERESTS = ["Carpet", "Timber", "Hybrid", "Laminate", "Vinyl", "Blinds & curtains", "Rugs"];
  function renderContact(el, st) {
    const f = DS.bmq || (DS.bmq = { name: "", phone: "", email: "", postcode: "", interests: [], message: "" });
    const errs = DS.bmqErrs || {};
    const tel = st.phone.replace(/\s/g, ""), today = weekOf(st)[todayIdx()][1];
    const dir = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.name + " " + st.fullAddress)}`;
    const field = (k, label, type, auto, ph) => `<div class="fld ${errs[k] ? "has-error" : ""}"><label class="fld__label" for="bmq-${k}">${label}</label>
      <input class="fld__input" id="bmq-${k}" name="${k}" type="${type}" autocomplete="${auto}" ${ph ? `placeholder="${ph}"` : ""} value="${esc(f[k])}" ${errs[k] ? `aria-invalid="true" aria-describedby="bmq-${k}-err"` : ""} />
      ${errs[k] ? `<p class="fld__err" id="bmq-${k}-err">${errs[k]}</p>` : ""}</div>`;
    const sent = DS.bmqSent && DS.bmqSent.store === st.id ? DS.bmqSent : null;
    el.innerHTML = `
      <div class="sh"><p class="overline">GET IN TOUCH</p><h2 class="h2" id="book-title">Get in touch with the store</h2><p class="sh__sub">${esc(st.short)} doesn't take online bookings yet. Pick the way that suits you.</p></div>
      <ul class="ways" role="list">
        <li><a class="way" href="tel:${tel}"><span class="way__ic">${icon("phone-call.svg", 20)}</span><span class="way__txt"><span class="way__t">Call the store</span><span class="way__d">${esc(st.phone)}</span></span></a></li>
        <li><button type="button" class="way" data-action="open-chat" data-context="callback"><span class="way__ic">${icon("phone.svg", 20)}</span><span class="way__txt"><span class="way__t">Request a callback</span><span class="way__d">The store rings you back, usually the same day</span></span></button></li>
        <li><a class="way" href="${dir}" target="_blank" rel="noopener"><span class="way__ic">${icon("d-store-locator1.svg", 20)}</span><span class="way__txt"><span class="way__t">Visit the showroom</span><span class="way__d">${esc(st.fullAddress)} · Today ${esc(today.replace(" - ", " – "))}</span></span></a></li>
      </ul>`;
    // Book a free measure & quote: its own card (May, 22 Dec)
    const bc = $("#bmq-card"); if (!bc) return;
    bc.hidden = false;
    bc.innerHTML = `<div class="sh"><p class="overline">MEASURE &amp; QUOTE</p><h2 class="h2" id="bmq-title">Book a free measure &amp; quote</h2><p class="sh__sub">Leave your details and the store will call to arrange a time.</p></div>
      ${sent ? `<div class="bmq-done" role="status"><span class="bmq-done__ic">${icon("d-check-circle.svg", 28)}</span><p class="h4">Thanks, ${esc(sent.first)}.</p><p class="copy">Your request is with ${esc(st.name)}. They'll call you on ${esc(sent.phone)} to arrange a time, usually within one business day.</p><p class="note">Prototype: nothing was actually sent.</p><button type="button" class="btn btn--secondary btn--block" data-action="bmq-again">Send another request</button></div>`
      : `<form class="bmq" id="bmq" novalidate aria-labelledby="bmq-title">
        ${field("name", "Full name", "text", "name")}
        ${field("phone", "Phone", "tel", "tel")}
        ${field("email", "Email", "email", "email")}
        ${field("postcode", "Suburb or postcode", "text", "postal-code")}
        <fieldset class="fld fld--chips"><legend class="fld__label">What are you interested in? <span class="fld__opt">(optional)</span></legend>
          <div class="chips">${INTERESTS.map((t) => `<label class="ichip"><input type="checkbox" name="interests" value="${esc(t)}" ${f.interests.includes(t) ? "checked" : ""} /><span>${esc(t)}</span></label>`).join("")}</div></fieldset>
        <div class="fld"><label class="fld__label" for="bmq-message">Message <span class="fld__opt">(optional)</span></label><textarea class="fld__input fld__input--area" id="bmq-message" name="message" rows="3" placeholder="Rooms, timing, anything we should know">${esc(f.message)}</textarea></div>
        <button type="submit" class="btn btn--primary btn--block">Send request</button>
        <p class="note">We'll only use your details to arrange your measure and quote.</p>
      </form>`}`;
  }
  function submitBmq(form) {
    const f = DS.bmq, errs = {};
    if (!f.name.trim()) errs.name = "Enter your name.";
    if (f.phone.replace(/\D/g, "").length < 8) errs.phone = "Enter a phone number with at least 8 digits, like 0412 345 678.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) errs.email = "Enter an email address, like name@example.com.";
    if (!f.postcode.trim()) errs.postcode = "Enter your suburb or postcode.";
    DS.bmqErrs = Object.keys(errs).length ? errs : null;
    if (DS.bmqErrs) { renderBooking(); $(`#bmq-${Object.keys(errs)[0]}`)?.focus(); return; }
    DS.bmqSent = { store: DS.storeId, first: f.name.trim().split(/\s+/)[0], phone: f.phone.trim() };
    DS.bmq = null; renderBooking();
    $("#bmq-card .bmq-done")?.setAttribute("tabindex", "-1"); $("#bmq-card .bmq-done")?.focus();
  }

  /* ----- 360° view (Matt, #1792): pops out, drag / swipe / arrow keys to look around, loops ----- */
  // Prototype: a look-around built from the store's own photos. The store's real 360° tour goes here.
  const TOUR = { x: 0, w: 0, drag: null };
  function openTour() {
    const st = detailStore(DS.storeId), ph = st.photos && st.photos.length ? st.photos : st.img ? [st.img] : [];
    closeOverlays(); lastFocus = document.activeElement; overlayKind = "tour";
    const strip = ph.length ? ph.map((p) => `<img src="${p}" alt="" draggable="false" />`).join("") : "";
    overlayRoot.innerHTML = `<div class="vmodal tourmodal" role="dialog" aria-modal="true" aria-label="360° view of ${esc(st.name)}">
      <button type="button" class="vmodal__close" data-action="close-overlay" aria-label="Close 360° view">${icon("close-white.svg", 24)}</button>
      <div class="tourview" id="tourview" tabindex="0" role="img" aria-label="360° view of the ${esc(st.short)} showroom. Drag, or use the left and right arrow keys, to look around.">
        ${ph.length ? `<div class="tourview__strip" id="tourstrip">${strip}${strip}</div>` : phPhoto("ph--dark")}
        <span class="tourview__hint" id="tourhint">${icon("view-360.svg", 18)}Drag to look around</span>
        <button type="button" class="tourview__btn tourview__btn--l" data-action="tour-turn" data-dir="-1" aria-label="Turn left">${caret(-1)}</button>
        <button type="button" class="tourview__btn tourview__btn--r" data-action="tour-turn" data-dir="1" aria-label="Turn right">${caret(1)}</button>
      </div>
      <p class="vmodal__cap">${esc(st.name)} · Sample 360° view made from the store's photos. The store's own 360° tour goes here.</p></div>`;
    document.body.style.overflow = "hidden";
    TOUR.x = 0; TOUR.w = 0;
    const view = $("#tourview"), s = $("#tourstrip");
    const measure = () => { if (s) TOUR.w = s.scrollWidth / 2; };
    const place = () => { if (!s || !TOUR.w) return; TOUR.x = ((TOUR.x % TOUR.w) + TOUR.w) % TOUR.w; s.style.transform = `translateX(${-TOUR.x}px)`; };
    TOUR.place = place;
    $$("img", s || view).forEach((im) => im.addEventListener("load", () => { measure(); place(); }));
    measure(); place();
    const hideHint = () => $("#tourhint")?.classList.add("is-gone");
    view.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; TOUR.drag = { x: e.clientX, start: TOUR.x }; view.setPointerCapture(e.pointerId); view.classList.add("is-dragging"); hideHint(); });
    view.addEventListener("pointermove", (e) => { if (!TOUR.drag) return; measure(); TOUR.x = TOUR.drag.start - (e.clientX - TOUR.drag.x); place(); });
    const end = () => { TOUR.drag = null; view.classList.remove("is-dragging"); };
    view.addEventListener("pointerup", end); view.addEventListener("pointercancel", end);
    view.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); tourTurn(e.key === "ArrowLeft" ? -0.25 : 0.25); } });
    setTimeout(() => view.focus(), 30);
  }
  function tourTurn(dir) {
    const view = $("#tourview"), s = $("#tourstrip"); if (!view || !s) return;
    $("#tourhint")?.classList.add("is-gone");
    TOUR.w = s.scrollWidth / 2; TOUR.x += dir * view.clientWidth * (Math.abs(dir) < 1 ? 1 : 0.5);
    s.classList.add("is-easing"); TOUR.place(); setTimeout(() => s.classList.remove("is-easing"), 320);
  }

  /* ----- Store gallery lightbox (Matt, #1792) ----- */
  let galleryIdx = 0;
  function openGallery(i) {
    const st = detailStore(DS.storeId); if (!st.photos || !st.photos.length) return;
    if (overlayKind !== "gallery") { closeOverlays(); lastFocus = document.activeElement; overlayKind = "gallery"; document.body.style.overflow = "hidden"; }
    galleryIdx = (i + st.photos.length) % st.photos.length;
    const n = st.photos.length, one = n === 1;
    overlayRoot.innerHTML = `<div class="vmodal galmodal" role="dialog" aria-modal="true" aria-label="${esc(st.name)} photos">
      <button type="button" class="vmodal__close" data-action="close-overlay" aria-label="Close photos">${icon("close-white.svg", 24)}</button>
      <div class="galview"><img src="${st.photos[galleryIdx]}" alt="${esc(st.short)} showroom, photo ${galleryIdx + 1} of ${n}" />
        ${one ? "" : `<button type="button" class="tourview__btn tourview__btn--l" data-action="gallery-step" data-dir="-1" aria-label="Previous photo">${caret(-1)}</button><button type="button" class="tourview__btn tourview__btn--r" data-action="gallery-step" data-dir="1" aria-label="Next photo">${caret(1)}</button>`}</div>
      <p class="vmodal__cap" aria-live="polite">${galleryIdx + 1} of ${n}</p></div>`;
    setTimeout(() => (one ? $(".vmodal__close", overlayRoot) : $(".galview [data-dir='1']", overlayRoot))?.focus(), 30);
  }
  function galleryStep(dir) { if (overlayKind === "gallery") { const keep = document.activeElement?.dataset?.dir; openGallery(galleryIdx + dir); if (keep) $(`.galview [data-dir='${keep}']`, overlayRoot)?.focus(); } }

  /* ----- Second navigation, sticky states ----- */
  // The tab bar sticks under the main header (May, 22 Dec 2026). Once it's stuck, desktop also shows the store name and
  // "Book a consultation", as in the earlier design. The tab of the section on screen is blue with an underline.
  const stickyH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sticky-h")) || 0;
  function markTab(id) {
    $$("#tabs .tab").forEach((t) => {
      const on = t.dataset.target === id; if (on === t.classList.contains("is-active")) return;
      t.classList.toggle("is-active", on);
      if (!on) return t.removeAttribute("aria-current");
      t.setAttribute("aria-current", "true");
      const bar = $("#tabs"); bar.scrollTo({ left: t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: "smooth" }); // keep the next tabs in view
    });
  }
  let heroObs;
  function setupSticky() {
    if (heroObs) heroObs.disconnect();
    const ids = ["book", ...TABS.map((t) => t[0])];
    let raf = 0;
    const spy = () => {
      raf = 0;
      const sub = $("#subnav"); if (!sub) return;
      const top = stickyH(), subH = sub.offsetHeight;
      document.documentElement.style.setProperty("--subnav-h", subH + "px");
      const stuck = sub.getBoundingClientRect().top <= top + 1;
      sub.classList.toggle("is-stuck", stuck);
      const cta = $(".subnav__cta", sub); if (cta) cta.tabIndex = stuck && !isMobile() ? 0 : -1;
      let id = null, best = -Infinity; // the section at the top of the screen, under the bar
      for (const k of ids) { if (k === "book" && !isMobile()) continue; const el = document.getElementById(k), t = el ? el.getBoundingClientRect().top : Infinity; if (t <= top + subH + 48 && t > best) { best = t; id = k; } }
      markTab(stuck ? id : null);
      // Sticky right column: under the tab bar, or held at the bottom when it's taller than the screen.
      const side = $(".details__side");
      if (side && !isMobile()) side.style.top = Math.min(top + subH + 16, innerHeight - side.offsetHeight - 16) + "px";
    };
    window.removeEventListener("scroll", window.__ccSpy || (() => {}));
    window.removeEventListener("resize", window.__ccSpy || (() => {}));
    window.__ccSpy = () => { if (!raf) raf = requestAnimationFrame(spy); };
    window.addEventListener("scroll", window.__ccSpy, { passive: true });
    window.addEventListener("resize", window.__ccSpy);
    spy();
    const ctas = $("#hero-ctas"), mcta = $("#mcta");
    if (ctas && mcta) {
      heroObs = new IntersectionObserver(([e]) => { const on = !e.isIntersecting && e.boundingClientRect.top < 0; mcta.classList.toggle("is-on", on); mcta.setAttribute("aria-hidden", String(!on)); $$("a,button", mcta).forEach((b) => (b.tabIndex = on ? 0 : -1)); document.body.classList.toggle("has-mcta", on); });
      heroObs.observe(ctas);
    }
  }

  /* ================= Overlays ================= */
  let lastFocus = null, sheetHooks = null, overlayKind = null;
  function openSheet(inner, labelledby) {
    closeOverlays(); lastFocus = document.activeElement; overlayKind = "sheet";
    overlayRoot.innerHTML = `<div class="scrim" data-action="close-overlay"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="${labelledby}">${inner}</div>`;
    document.body.style.overflow = "hidden";
    setTimeout(() => $(".sheet button, .sheet input", overlayRoot)?.focus(), 30);
  }
  function openHours(anchor) {
    closeOverlays(); lastFocus = anchor; overlayKind = "hours";
    if (isMobile()) {
      overlayRoot.innerHTML = `<div class="scrim" data-action="close-overlay"></div><div class="popover" role="dialog" aria-modal="true" aria-labelledby="hours-title">${hoursHTML(true)}</div>`;
      document.body.style.overflow = "hidden";
    } else {
      const r = anchor.getBoundingClientRect();
      overlayRoot.innerHTML = `<div class="popover" role="dialog" aria-labelledby="hours-title" style="left:${Math.min(r.left + scrollX, innerWidth - 340)}px;top:${r.bottom + scrollY + 8}px">${hoursHTML(true)}</div>`;
    }
    setTimeout(() => $(".popover .popover__close", overlayRoot)?.focus(), 30);
  }
  function openVideo(videoId, caption) {
    closeOverlays(); lastFocus = document.activeElement; overlayKind = "video";
    overlayRoot.innerHTML = `<div class="vmodal" role="dialog" aria-modal="true" aria-label="${esc(caption)}">
      <button type="button" class="vmodal__close" data-action="close-overlay" data-stop="${videoId}" aria-label="Close video">${icon("close-white.svg", 24)}</button>
      <div class="vmodal__player">${(() => { const st = detailStore(DS.storeId); const t = photoAt(st, { tour: 1, whyus: 2, faq: 3 }[videoId] || 1); return t ? `<img src="${t}" alt="" />` : phPhoto("ph--dark"); })()}<span class="playbtn playbtn--xl">${icon("d-play-circle1.svg", 32)}</span>
        <button type="button" class="vmodal__exit" data-action="close-overlay" data-exit="${videoId}" aria-label="Exit full screen">${icon("corners-in.svg", 24)}</button></div>
      <p class="vmodal__cap">${esc(caption)}</p></div>`;
    document.body.style.overflow = "hidden";
    setTimeout(() => $(".vmodal__close", overlayRoot)?.focus(), 30);
  }
  function openChat(context, el) {
    closeOverlays(); overlayKind = "chat";
    const sid = el?.dataset.id; const s = sid ? storeById(sid) : null;
    const msgs = {
      consultation: [["bot", "Hi! I'm the Carpet Court assistant. I can book a free in-home measure and quote. Which suburb are you in?"]],
      "consult-store": [["me", `Book a consultation at ${s?.short}`], ["bot", `Happy to help. I'll book a free consultation with ${s?.name}. What's your name?`]],
      "book-store": (() => { const when = el?.dataset.when || s?.earliest; return [["me", `Book ${when} at ${s?.short}`], ["bot", `Great choice. I've held ${when} at ${s?.name} for 10 minutes. What's your name?`]]; })(),
      "book-panel": (() => { const when = `${WD[new Date(DS.year, DS.month, DS.day).getDay()]} ${DS.day} ${DS.month === 8 ? "Sept" : MONTHS[DS.month].slice(0, 3)}, ${DS.time}`; const st = detailStore(DS.storeId); return [["me", `Book ${when} at ${st.short}`], ["bot", `Lovely. I've held ${when} at ${st.name} for 10 minutes. What's your name?`]]; })(),
      callback: [["me", "Please call me back"], ["bot", "No problem. The store will ring you back today. What's the best number to reach you?"]],
    }[context] || [["bot", "Hi! How can I help?"]];
    overlayRoot.innerHTML = `<div class="chat" role="dialog" aria-label="Carpet Court assistant">
      <div class="chat__head"><span class="chat__avatar" aria-hidden="true">C</span><p class="chat__title">Carpet Court assistant<small>AI chat · placeholder</small></p><button type="button" class="chat__close" data-action="close-overlay" aria-label="Close chat">${icon("close-sml.svg", 24)}</button></div>
      <div class="chat__body">${msgs.map(([who, t]) => `<p class="bubble ${who === "me" ? "bubble--me" : ""}">${esc(t)}</p>`).join("")}</div>
      <p class="chat__note">Prototype: the real AI chat takes over from here. Booking forms aren't part of the store pages.</p>
      <div class="chat__input"><input type="text" placeholder="Type a message…" aria-label="Message" disabled /><button type="button" class="btn btn--primary btn--sm" disabled>Send</button></div></div>`;
    lastFocus = el || null;
    setTimeout(() => $(".chat__close", overlayRoot)?.focus(), 30);
  }
  function closeOverlays(opts = {}) {
    if (!overlayRoot.innerHTML) return;
    const wasMap = overlayKind === "fmap";
    overlayRoot.innerHTML = ""; document.body.style.overflow = ""; sheetHooks = null; overlayKind = null;
    if (wasMap && $("#results")) {
      renderResults();
      if (L.selectedId && !$(`.scard[data-id="${L.selectedId}"]`)) { L.showAll = true; saveL(); renderResults(); } // the store picked on the map may sit below "Show more"
      const card = $(`.scard[data-id="${L.selectedId}"]`);
      if (card) { card.scrollIntoView({ block: "center" }); if (opts.restore !== false) $(".scard__dir", card)?.focus({ preventScroll: true }); }
      return;
    }
    if (opts.restore !== false && lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  function setPlaying(id, on) {
    const p = document.getElementById(`vp-${id}`); if (!p) return;
    p.classList.toggle("is-playing", on);
    $(".vfeature__play", p).hidden = on;
    let pl = $(".vplaying", p);
    if (on && !pl) {
      p.insertAdjacentHTML("beforeend", `<div class="vplaying"><div class="vplaying__row"><button type="button" class="vplaying__pause" data-action="video-pause" data-video="${id}" aria-label="Pause"></button><div class="vplaying__track"><div class="vplaying__fill"></div></div><span>Playing</span></div></div>`);
      const fill = $(".vplaying__fill", p); let w = 0;
      p._timer = setInterval(() => { w = (w + 0.5) % 100; fill.style.width = w + "%"; }, 120);
      $(".vplaying__pause", p).focus();
    } else if (!on && pl) { clearInterval(p._timer); pl.remove(); $(".vfeature__play", p).focus(); }
  }

  function toast(msg, action) {
    const t = $("#toast"); t._act = action ? action.run : null;
    t.innerHTML = esc(msg) + (action ? ` <button type="button" class="toast__act" data-action="toast-act">${esc(action.label)}</button>` : "");
    t.classList.toggle("has-action", !!action); t.classList.add("is-on");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("is-on", "has-action"), action ? 6000 : 2600);
  }
  function scrollToId(id, opts = {}) {
    const el = document.getElementById(id); if (!el) return;
    if (id === "book" && !isMobile()) { // the booking panel sits in the sticky column: scroll to the top of the columns
      const d = $(".details"); window.scrollTo({ top: d.getBoundingClientRect().top + scrollY - stickyH() - ($("#subnav")?.offsetHeight || 0) - 8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      setTimeout(() => ($("#book .day.is-selected") || el).focus({ preventScroll: true }), 400); return;
    }
    el.scrollIntoView({ behavior: opts.instant || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" }); // a deep link from another page lands straight away, no long glide
    el.setAttribute("tabindex", "-1"); setTimeout(() => el.focus({ preventScroll: true }), opts.instant ? 0 : 400);
  }

  /* ================= Events ================= */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-action]");
    // Close popups when clicking elsewhere
    if (openDrop && !e.target.closest(".chip-wrap")) closeDropdown();
    if (!e.target.closest("#searchbox") && !$("#suggest")?.hidden) renderSuggest(false);
    if (overlayKind === "hours" && !isMobile() && !e.target.closest(".popover") && !(a && a.dataset.action === "hours")) closeOverlays({ restore: false });
    if (hdrMenu && !e.target.closest(".hdr-mine")) { hdrMenu = false; renderHeaderStore(); }
    if (drawer && !e.target.closest("#mdrawer, #hdr-burger, #toast")) { e.preventDefault(); openDrawer(false, { focus: false }); return; }
    if (!a) return;
    const act = a.dataset.action;
    switch (act) {
      case "close-promo": $("#promo").hidden = true; try { sessionStorage.setItem("cc-promo-closed", "1"); } catch {} updateHeaderSticky(); break;
      case "toggle-view": e.preventDefault(); location.hash = L.view === "map" ? "#/stores" : "#/stores/map"; break;
      case "clear-q": { leaveLocation(); const i = $("#loc-q"); i.value = ""; L.query = ""; a.hidden = true; i.focus(); suggestIdx = -1; renderSuggest(true); saveL(); break; }
      case "pick": { const v = a.dataset.value; $("#loc-q").value = v; $(".searchbox__clear").hidden = false; renderSuggest(false); runSearch(v); break; }
      case "use-location": e.preventDefault(); useLocation(); break;
      case "drop": openDropdown(a.dataset.key); break;
      case "drop-clear": if (openDrop === "all") draft = { services: [], states: [], weekends: [] }; else draft[openDrop] = []; renderRH(); break;
      case "drop-apply": applyFilters(draft); break;
      case "sort": L.sort = a.dataset.sort; fetchStores(400); break;
      case "open-filter-sheet": openFilterSheet(); break;
      case "sheet-clear": sheetHooks?.clear(); break;
      case "sheet-apply": sheetHooks?.apply(); break;
      case "clear-filters": applyFilters({ services: [], states: [], weekends: [] }); break;
      case "search-another": { window.scrollTo({ top: 0, behavior: "smooth" }); const i = $("#loc-q"); i.value = ""; L.query = ""; i.focus(); renderSuggest(true); break; }
      case "retry": fetchStores(); break;
      case "show-more": L.showAll = true; renderResults(); saveL(); break;
      case "select-store": {
        if (e.target.closest("a,button,.mypill")) break;
        if (!isMobile() && L.view !== "map") { location.hash = `#/store/${a.dataset.id}`; break; } // desktop list: the whole card opens the store page
        L.selectedId = a.dataset.id; renderResults(); renderMap(); saveL(); break;
      }
      case "select-pin": {
        L.selectedId = a.dataset.id; renderMap(); renderResults(); saveL();
        if (!isMobile()) $(`.scard[data-id="${a.dataset.id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        break;
      }
      case "close-ssbar": L.selectedId = null; renderMap(); renderResults(); saveL(); break;
      case "lmap-type": mapState.t = a.dataset.t; renderMap(); break;
      case "lmap-full": { const b = $("#mapbox"); if (document.fullscreenElement) document.exitFullscreen(); else if (b && b.requestFullscreen) b.requestFullscreen(); break; }
      case "zoom": mapState.z = Math.max(1, Math.min(1.6, mapState.z + Number(a.dataset.z) * 0.2)); renderMap(); break;
      case "search-area": mapState.areaLoading = true; mapState.moved = false; renderMap(); setTimeout(() => { mapState.areaLoading = false; L.region = "all"; L.searchedLabel = "this area"; fetchStores(300); }, 900); break;
      case "set-store": e.preventDefault(); setMyStore(a.dataset.id); break;
      case "clear-store": e.preventDefault(); clearMyStore(); break;
      case "hdr-menu": hdrMenu = !hdrMenu; renderHeaderStore(); if (hdrMenu) $("#hdr-menu-d [role=menuitem]")?.focus(); break;
      case "drawer": openDrawer(!drawer); break;
      case "drawer-store": drawerStore = !drawerStore; renderDrawer(); $("#mdrawer .mdcard--mine .mdcard__row")?.focus(); break;
      case "drawer-sub": { const i = Number(a.dataset.i); drawerOpenSubs.has(i) ? drawerOpenSubs.delete(i) : drawerOpenSubs.add(i); renderDrawer(); $(`#mdrawer [data-action="drawer-sub"][data-i="${i}"]`)?.focus(); break; }
      case "toast-act": { const t = $("#toast"), run = t._act; t._act = null; t.classList.remove("is-on", "has-action"); if (run) run(); break; }
      case "hhero": goSlide(slide + Number(a.dataset.dir)); break;
      case "hhero-go": goSlide(Number(a.dataset.i)); break;
      case "open-chat": e.preventDefault(); openChat(a.dataset.context, a); break;
      case "see-map": e.preventDefault(); openStoreMap(a.dataset.id, a); break;
      case "close-overlay": {
        const exitId = a.dataset.exit, stopId = a.dataset.stop;
        closeOverlays();
        if (exitId && document.getElementById(`vp-${exitId}`)) setPlaying(exitId, true);
        if (stopId) setPlaying(stopId, false);
        break;
      }
      case "map-activate": { const g = a.closest(".gmap"); g.classList.add("is-live"); g.querySelector("iframe").focus(); break; }
      case "map-type": { const g = a.closest(".gmap"); g.querySelector("iframe").src = gmapSrc(g.dataset.q, a.dataset.t); g.querySelectorAll(".gmap__type button").forEach((b) => b.setAttribute("aria-pressed", String(b === a))); g.classList.add("is-live"); break; }
      case "map-full": { const g = a.closest(".gmap"); g.classList.add("is-live"); if (document.fullscreenElement) document.exitFullscreen(); else if (g.requestFullscreen) g.requestFullscreen(); break; }
      case "hours": openHours(a); break;
      case "scroll-to": e.preventDefault(); scrollToId(a.dataset.target); break; // the tab bar no longer pins to the top (Matt, #1792)
      case "faq": {
        const item = a.closest(".faq"), open = a.getAttribute("aria-expanded") === "true";
        a.setAttribute("aria-expanded", String(!open)); item.classList.toggle("is-open", !open); $(".faq__a", item).hidden = open; break;
      }
      case "video-play": setPlaying(a.dataset.video, true); break;
      case "video-pause": setPlaying(a.dataset.video, false); break;
      case "open-tour": openTour(); break;
      case "open-gallery": openGallery(Number(a.dataset.i) || 0); break;
      case "gallery-step": galleryStep(Number(a.dataset.dir)); break;
      case "tour-turn": tourTurn(Number(a.dataset.dir)); break;
      case "bmq-again": DS.bmqSent = null; renderBooking(); $("#bmq-name")?.focus(); break;
      case "promo": e.preventDefault(); toast("Prototype: this opens the promotion page."); break;
      case "hero-more": { const on = a.getAttribute("aria-expanded") !== "true"; a.setAttribute("aria-expanded", String(on)); $("#hero-desc").classList.toggle("is-open", on); a.textContent = on ? "Read less" : "Read more"; break; }
      case "video-full": openVideo(a.dataset.video, a.dataset.caption); break;
      case "pick-day": DS.day = Number(a.dataset.day); DS.time = null; renderBooking(); $(`#book .day[data-day="${DS.day}"]`)?.focus(); break;
      case "pick-time": DS.time = a.dataset.time; renderBooking(); $(`#book .slot[data-time="${DS.time}"]`)?.focus(); break;
      case "month": { DS.month = Math.max(8, Math.min(9, DS.month + Number(a.dataset.dir))); DS.day = DS.month === 8 ? 8 : 1; while (!isAvail(DS.year, DS.month, DS.day)) DS.day++; DS.time = null; renderBooking(); break; }
      case "book-continue": if (DS.time) openChat("book-panel", a); break;
      case "toggle-proto": { const p = $("#proto-panel"); p.hidden = !p.hidden; a.setAttribute("aria-expanded", String(!p.hidden)); break; }
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (sheetHooks && t.closest(".sheet")) return sheetHooks.change(t);
    if (t.closest(".dropdown")) {
      if (t.dataset.group === "sort") { L.sort = t.value; openDrop = null; fetchStores(400); return; }
      toggleIn(draft[t.dataset.group], t.value, t.checked);
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "bmq") { e.preventDefault(); submitBmq(e.target); return; }
    if (e.target.id === "md-search") { e.preventDefault(); toast("Product search isn't part of this prototype"); return; }
    if (e.target.id === "loc-form") {
      e.preventDefault();
      const i = $("#loc-q"), items = suggestItems();
      if (suggestIdx >= 0 && items[suggestIdx]) { items[suggestIdx].click(); return; }
      if (!i.value.trim()) { i.focus(); renderSuggest(true); return; }
      renderSuggest(false); runSearch(i.value);
    }
    if (e.target.matches(".ftr__signup")) {
      e.preventDefault();
      const inp = $("#ftr-email"), msg = $(".ftr__signup-msg"), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value);
      msg.classList.toggle("is-error", !ok); msg.textContent = ok ? "Thanks! You're on the list." : "Enter a valid email address, like name@example.com.";
      if (ok) inp.value = "";
    }
  });

  document.addEventListener("input", (e) => {
    const bmq = e.target.closest && e.target.closest("#bmq");
    if (bmq && DS.bmq) { // keep what is typed; an edited field drops its error straight away
      const t = e.target;
      if (t.name === "interests") DS.bmq.interests = $$("input[name=interests]:checked", bmq).map((c) => c.value);
      else if (t.name in DS.bmq) DS.bmq[t.name] = t.value;
      if (DS.bmqErrs && DS.bmqErrs[t.name]) { delete DS.bmqErrs[t.name]; const fld = t.closest(".fld"); fld?.classList.remove("has-error"); fld?.querySelector(".fld__err")?.remove(); t.removeAttribute("aria-invalid"); t.removeAttribute("aria-describedby"); }
      return;
    }
    if (e.target.id === "loc-q") { if (L.loc === "success") e.target.value = e.data || ""; leaveLocation(); L.query = e.target.value; $(".searchbox__clear").hidden = !e.target.value; suggestIdx = -1; renderSuggest(true); saveL(); }
  });
  document.addEventListener("focusin", (e) => {
    if (e.target.id === "loc-q") { if (L.loc === "success") e.target.select(); renderSuggest(true); }
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.id === "loc-q" && !$("#suggest").hidden) {
      const items = suggestItems();
      if (e.key === "ArrowDown" && items.length) { e.preventDefault(); suggestIdx = (suggestIdx + 1) % items.length; renderSuggest(true); }
      else if (e.key === "ArrowUp" && items.length) { e.preventDefault(); suggestIdx = suggestIdx <= 0 ? items.length - 1 : suggestIdx - 1; renderSuggest(true); }
      else if (e.key === "Enter" && suggestIdx >= 0 && items[suggestIdx]) { e.preventDefault(); items[suggestIdx].click(); }
      else if (e.key === "Escape") { e.preventDefault(); renderSuggest(false); }
      else if (e.key === "Tab") renderSuggest(false);
      return;
    }
    if (overlayKind === "gallery" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); galleryStep(e.key === "ArrowLeft" ? -1 : 1); return; }
    if (e.key === "Escape" && drawer) { openDrawer(false); return; }
    if (e.key === "Escape" && hdrMenu) { hdrMenu = false; renderHeaderStore(); $(".hdr-store--mine")?.focus(); return; }
    if (e.key === "Escape") {
      if (overlayKind) { const v = $(".vmodal__close", overlayRoot); if (v) v.click(); else closeOverlays(); }
      else if (openDrop) closeDropdown();
      else if (!$("#proto-panel").hidden) { $("#proto-panel").hidden = true; $(".proto__toggle").setAttribute("aria-expanded", "false"); }
    }
    // Keep focus inside modal dialogs
    if (e.key === "Tab" && (overlayKind === "sheet" || overlayKind === "video" || overlayKind === "tour" || overlayKind === "gallery" || overlayKind === "fmap" || (overlayKind === "hours" && isMobile()))) {
      const f = $$("button:not([disabled]), a[href], input:not([disabled])", overlayRoot).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  // Re-render on breakpoint change so layouts swap cleanly (e.g. rotating a tablet).
  mq.addEventListener("change", () => { closeOverlays({ restore: false }); openDrawer(false, { focus: false }); route(); });

  /* ================= Prototype state jumper ================= */
  $("#proto-panel").addEventListener("click", (e) => {
    const b = e.target.closest("[data-proto]"); if (!b) return;
    const k = b.dataset.proto;
    $("#proto-panel").hidden = true; $(".proto__toggle").setAttribute("aria-expanded", "false");
    const reset = () => { L.query = ""; L.searchedLabel = ""; L.region = "all"; L.status = "ready"; L.loc = "idle"; L.filters = { services: [], states: [], weekends: [] }; L.sort = "rated"; L.selectedId = "south-melbourne"; L.showAll = false; L.origin = null; setDistances(); };
    const toLocator = (view = "list") => { const h = view === "map" ? "#/stores/map" : "#/stores"; if (location.hash !== h) { location.hash = h; return true; } route(); return false; };
    const after = (fn) => setTimeout(fn, 60);
    switch (k) {
      case "home": location.hash = "#/"; break;
      case "locator": reset(); toLocator(); break;
      case "results": reset(); toLocator(); after(() => { $("#loc-q").value = "3205"; runSearch("3205"); }); break;
      case "map": reset(); toLocator("map"); break;
      case "suggest": reset(); toLocator(); after(() => { const i = $("#loc-q"); i.value = "South"; L.query = "South"; $(".searchbox__clear").hidden = false; i.focus(); renderSuggest(true); }); break;
      case "loading": reset(); toLocator(); after(() => { $("#loc-q").value = "3205"; L.query = "3205"; L.status = "loading"; updateLocator(); clearTimeout(fetchTimer); }); break;
      case "noresults": reset(); toLocator(); after(() => { $("#loc-q").value = "Alice Springs"; runSearch("Alice Springs"); }); break;
      case "error": reset(); toLocator(); after(() => { failNext = true; $("#loc-q").value = "3205"; runSearch("3205"); }); break;
      case "loc-success": reset(); toLocator(); after(() => useLocation("success")); break;
      case "loc-blocked": reset(); toLocator(); after(() => useLocation("blocked")); break;
      case "filters": reset(); toLocator(); after(() => { if (isMobile()) openFilterSheet(); else openDropdown("services"); }); break;
      case "details": location.hash = "#/store/south-melbourne"; break;
      case "nocal": location.hash = "#/store/knox"; after(() => scrollToId("book")); break; // a store without an online calendar (Matt, #1792)
      case "tour": location.hash = "#/store/south-melbourne"; after(openTour); break;
      case "gallery": location.hash = "#/store/south-melbourne"; after(() => openGallery(2)); break;
      case "hours": location.hash = "#/store/south-melbourne"; after(() => { const l = $('[data-action="hours"]'); l?.scrollIntoView({ block: "center" }); setTimeout(() => openHours(l), 80); }); break;
      case "video": location.hash = "#/store/south-melbourne"; after(() => openVideo("whyus", "2 minutes with the team")); break;
      case "book": location.hash = "#/store/south-melbourne"; after(() => { DS.day = 10; DS.time = "10:30am"; renderBooking(); scrollToId("book"); }); break;
    }
  });

  /* ================= Sticky header (May, 22 Dec 2026) ================= */
  // Desktop: once the full header has scrolled away, the CC Sticky Nav (Style Guide 38260:5158) slides in; its menu button
  // opens the store link, Room Visualiser and the main menu. Phones: the compact header stays; only the promo strip scrolls away.
  const snav = $("#snav"), snavMore = $("#snav-more"), snavBtn = $("#snav-menu");
  function setSnavOpen(open) {
    if (!snav || snav.classList.contains("is-open") === open) return;
    snav.classList.toggle("is-open", open); snavMore.hidden = !open;
    snavBtn.setAttribute("aria-expanded", String(open)); snavBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    snavBtn.innerHTML = open ? icon("close.svg", 24) : icon("menu.svg", 18, 12);
  }
  function setSnavShown(on) {
    if (!snav || snav.classList.contains("is-on") === on) return;
    snav.classList.toggle("is-on", on); snav.setAttribute("aria-hidden", String(!on)); snav.inert = !on;
    if (!on) setSnavOpen(false);
  }
  function updateHeaderSticky() {
    const root = document.documentElement.style, promo = $("#promo"), ph = promo && !promo.hidden ? promo.offsetHeight : 0;
    if (isMobile()) { root.setProperty("--promo-h", ph + "px"); root.setProperty("--sticky-h", (($(".hdr-mobile") || {}).offsetHeight || 64) + "px"); setSnavShown(false); }
    else { root.setProperty("--sticky-h", "80px"); setSnavShown($("#site-header").getBoundingClientRect().bottom <= 80); }
  }
  window.addEventListener("scroll", updateHeaderSticky, { passive: true });
  window.addEventListener("resize", updateHeaderSticky);
  document.addEventListener("click", (e) => {
    if (e.target.closest("#snav-menu")) { setSnavOpen(!snav.classList.contains("is-open")); return; }
    if (snav && snav.classList.contains("is-open") && (!e.target.closest("#snav") || e.target.closest("#snav-more a"))) setSnavOpen(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && snav && snav.classList.contains("is-open")) { setSnavOpen(false); snavBtn.focus(); } });

  /* ================= Boot ================= */
  try { if (sessionStorage.getItem("cc-promo-closed")) $("#promo").hidden = true; } catch {}
  renderHeaderStore();
  route();
  updateHeaderSticky();
})();
