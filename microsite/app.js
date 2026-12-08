/* Carpet Court micro site prototype: one micro site per store, filled from the store's real staging data
   (../store-pages/stores.js + details.js, ratings.js). Routing, mobile menu, reviews carousel, booking placeholder. */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const mobile = window.matchMedia("(max-width: 1023px)");
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Store data ---------- */
  const DEFAULT_STORE = "south-melbourne"; // example store until the entry points are designed
  const SP = "../store-pages/assets/img/";
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const shortTime = (t) => t.replace(":00", "").replace(/\s?(am|pm)/i, "$1"); // "5:00 pm" -> "5pm"
  const shortRange = (h) => h === "Closed" ? "closed" : h.split(" - ").map(shortTime).join("–");
  function hoursShort(week) { // "Mon–Fri 9am–5pm · Sat 10am–3pm · Sun closed"
    const out = [];
    for (let i = 0; i < 7;) { let j = i; while (j + 1 < 7 && week[j + 1] === week[i]) j++; out.push(`${DAYS[i]}${j > i ? "–" + DAYS[j] : ""} ${shortRange(week[i])}`); i = j + 1; }
    return out.join(" · ");
  }
  const list = (a) => a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;
  const CATS = [ // the four Carpet Court categories, shown when the store offers them (images: carpetcourt.com.au home page)
    { t: "Carpet", img: "assets/img/cat-carpet.webp", has: (s) => s.includes("Carpet"), d: () => "Soft, warm and quiet underfoot for bedrooms and living areas." },
    { t: "Hard flooring", img: "assets/img/cat-flooring.webp", has: (s) => HARD.some(h => s.includes(h)), d: (s) => { const h = HARD.filter(x => s.includes(x)); return `${list(h.map((x, i) => i ? x.toLowerCase() : x))} for every room.`; } },
    { t: "Blinds & curtains", img: "assets/img/cat-curtains.webp", has: (s) => s.includes("Curtains & Blinds"), d: () => "Rollers, sheers and block-out to control light and privacy." },
    { t: "Rugs", img: "assets/img/cat-rugs.webp", has: (s) => s.includes("Rugs"), d: () => "The finishing touch for any room." },
  ];
  const HARD = ["Timber", "Hybrid", "Laminate", "Vinyl"];
  const IN_CATS = ["Carpet", "Curtains & Blinds", "Rugs", ...HARD];

  function storeData(id) {
    const row = (window.CC_STORES || []).find(r => r[0] === id);
    if (!row) return null;
    const [, name, street, suburb, state, postcode, phone, hours, lat, lng, hasPhoto] = row;
    const x = (window.CC_DETAILS || {})[id] || {};
    const photos = Array.from({ length: x.photos || 0 }, (_, i) => `${SP}gallery/${id}-${i + 1}.jpg`);
    const storefront = hasPhoto ? `${SP}stores/${id}.jpg` : null;
    const hero = photos[2] || photos[1] || photos[0] || storefront;
    const short = name.replace(/\s*Carpet Court\s*/i, " ").replace(/\s+/g, " ").trim() || name;
    const services = x.services || [];
    const rating = (window.CC_RATINGS || {})[id];
    const areas = x.areas || [], areasTotal = x.areasTotal || 0;
    // About us: a different photo from Home's hero; the story mosaic = storefront + two more of the store's photos
    const aboutHero = photos[4] || photos[3] || photos[0] || storefront;
    const others = photos.filter(p => p !== aboutHero && p !== hero);
    const ranges = services.filter(v => v !== "Qantas Points");
    const lc = (v) => v.toLowerCase();
    const daysOpen = hours.filter(h => h !== "Closed").length;
    return {
      street: street || suburb,
      aboutLead: `A showroom full of samples in ${suburb}, and a team who come to your home to measure, quote and install.`,
      storyRange: ranges.length ? `Our showroom${street ? " at " + street : ""} has ${list(ranges.map(lc))} to see and touch${areasTotal ? `, and our team visits homes in ${areasTotal} suburbs, from ${areas[0]} to ${areas[areas.length - 1]}` : ""}.` : "",
      aboutHeroImg: aboutHero,
      mosaic: [storefront || others[1] || null, others[0] || null, others[2] || others[3] || null],
      stats: [
        rating && { n: rating[0].toFixed(1), star: true, l: `Google rating from ${rating[1]} reviews` },
        areasTotal && { n: areasTotal, l: "Suburbs we come to" },
        ranges.length && { n: ranges.length, l: "Ranges to see in the showroom" },
        daysOpen && { n: daysOpen, l: "Days a week the showroom is open" },
      ].filter(Boolean),
      id, name, short, suburb, phone, hours, lat, lng, services, rating,
      address: `${street ? street + ", " : ""}${suburb} ${state} ${postcode}`,
      hoursShort: hoursShort(hours),
      welcome: `Welcome to ${name}`,
      heroTitle: `Beautiful floors and windows for ${suburb} homes`,
      intro: x.intro || `${name} offers carpet, hard flooring, curtains, blinds and rugs, with a free measure and quote at your place.`,
      welcomeTitle: "“Thanks for stopping by. We'd love to help with your home.”",
      welcomeVisit: `Drop into the showroom${street ? " at " + street : ` in ${suburb}`} or book a free visit and we'll bring the samples to you.`,
      team: x.team || x.intro || `Drop into the ${short} showroom or book a free visit and we'll bring the samples to you.`,
      areasLine: areasTotal ? `${areasTotal} suburbs, including ${list(areas.slice(0, 2))}.` : "Check whether we come to your suburb.",
      ratingText: rating ? `${rating[0].toFixed(1)} from ${rating[1]} Google reviews` : "See what our customers say on Google", // 8 stores have no rating on staging
      footTitle: `Visit our ${short} showroom`,
      copyright: `© ${new Date().getFullYear()} ${name} · Part of Carpet Court Australia`,
      heroImg: hero, ownerImg: null, // no owner photos on staging yet: placeholder
      // the photos after the hero first, then the earlier ones (gallery photo 1 or 2 is often the storefront)
      posts: [...photos.slice(photos.indexOf(hero) + 1), ...photos.slice(0, Math.max(0, photos.indexOf(hero)))].slice(0, 6),
    };
  }

  const phHTML = (cls) => `<span class="ph ${cls || ""}" role="img" aria-label="Photo coming soon"><svg class="i32"><use href="#i-photo"/></svg></span>`;
  let current = null;
  function renderStore(st) {
    if (current === st.id) return;
    current = st.id;
    $$("[data-s]").forEach(el => { const v = st[el.dataset.s]; el.textContent = v == null ? "" : v; });
    $("#hero-media").innerHTML = st.heroImg ? `<img class="hero__img" src="${st.heroImg}" alt="" />` : phHTML("ph--dark hero__img");
    $("#welcome-media").innerHTML = st.ownerImg ? `<img class="welcome__img" src="${st.ownerImg}" alt="The owner of ${esc(st.name)}" loading="lazy" />` : `<span class="ph welcome__img" role="img" aria-label="Store owner photo coming soon"><svg class="i48"><use href="#i-person"/></svg></span>`;
    $("#cats").innerHTML = CATS.filter(c => c.has(st.services)).map(c => `<li><button type="button" class="cat" data-action="book" data-for="${c.t}"><span class="cat__img"><img src="${c.img}" alt="" loading="lazy" /></span><span class="cat__body"><span class="h3">${c.t}</span><span class="cat__d">${esc(c.d(st.services))}</span><span class="cat__go">Get a quote<svg class="i20"><use href="#i-arrow-right"/></svg></span></span></button></li>`).join("");
    $("#cats").style.setProperty("--n", $("#cats").children.length || 1);
    const extra = st.services.filter(s => !IN_CATS.includes(s));
    $("#cats-more").hidden = !extra.length;
    $("#cats-more").innerHTML = extra.length ? `<b>Also at this store:</b> ${esc(extra.join(" · "))}` : "";
    const r = st.rating ? Math.round(st.rating[0]) : 0;
    $("#rsum-stars").innerHTML = st.rating ? Array.from({ length: 5 }, (_, i) => `<svg${i < r ? "" : ' class="off"'}><use href="#i-star"/></svg>`).join("") : "";
    $("#rsum-stars").setAttribute("aria-label", st.rating ? `${st.rating[0]} out of 5 stars` : "");
    $("#google-link").href = `https://www.google.com/search?q=${encodeURIComponent(st.name + " reviews")}`;
    $("#posts").innerHTML = Array.from({ length: 6 }, (_, i) => st.posts[i]
      ? `<li><a class="post" href="https://www.instagram.com/carpetcourtau/" target="_blank" rel="noopener" aria-label="Open Carpet Court on Instagram"><img src="${st.posts[i]}" alt="" loading="lazy" /><span class="post__hover"><svg class="i32"><use href="#i-instagram"/></svg></span></a></li>`
      : `<li>${phHTML("post")}</li>`).join("");
    // About us
    $("#about-hero-media").innerHTML = st.aboutHeroImg ? `<img class="phero__img" src="${st.aboutHeroImg}" alt="Inside the ${esc(st.short)} showroom" />` : phHTML("phero__img");
    $("#story-mosaic").innerHTML = st.mosaic.map((m, i) => m ? `<img class="mosaic__${i}" src="${m}" alt="" loading="lazy" />` : phHTML(`mosaic__${i}`)).join("");
    $("#about-stats").innerHTML = st.stats.map(x => `<li class="stat"><p class="stat__n">${esc(x.n)}${x.star ? '<svg class="stat__star"><use href="#i-star"/></svg>' : ""}</p><p class="stat__l">${esc(x.l)}</p></li>`).join("");
    $("#about-stats").style.setProperty("--n", st.stats.length || 1);
    $("#about-stats").parentElement.hidden = !st.stats.length;
    const today = (new Date().getDay() + 6) % 7;
    // grouped rows (Mon–Fri / Sat / Sun), the group with today marked, plus an open / closed status
    const groups = []; for (let i = 0; i < 7;) { let k = i; while (k + 1 < 7 && st.hours[k + 1] === st.hours[i]) k++; groups.push([i, k]); i = k + 1; }
    const hoursHTML = groups.map(([a, b]) => `<div${today >= a && today <= b ? ' class="is-today"' : ""}><dt>${DAYS[a]}${b > a ? "–" + DAYS[b] : ""}</dt><dd>${st.hours[a] === "Closed" ? "Closed" : esc(shortRange(st.hours[a]))}</dd></div>`).join("");
    $$("[data-hours]").forEach(el => { el.innerHTML = hoursHTML; });
    const t = st.hours[today];
    const status = t === "Closed" ? (() => { for (let k = 1; k <= 7; k++) { const n = st.hours[(today + k) % 7]; if (n !== "Closed") return `Closed today · opens ${shortTime(n.split(" - ")[0])} ${k === 1 ? "tomorrow" : DAYS[(today + k) % 7]}`; } return "Closed today"; })() : `Open today · until ${shortTime(t.split(" - ")[1] || "")}`;
    $$("[data-status]").forEach(el => { el.classList.toggle("is-closed", t === "Closed"); el.textContent = status; });
    $$("[data-tel]").forEach(a => { a.href = `tel:${st.phone.replace(/[^\d+]/g, "")}`; });
    ["#ftr-directions", "#about-directions", "#visit-directions"].forEach(sel => { $(sel).href = `https://www.google.com/maps/search/?api=1&query=${st.lat},${st.lng}`; });
    $("#reviews").scrollLeft = 0;
  }

  /* ---------- Routing (#/<store-id>/, #/<store-id>/about, /areas, /work) ---------- */
  const PAGES = { "": "home", about: "about", areas: "areas", work: "work" };
  const TITLES = { home: "Home", about: "About us", areas: "Areas we service", work: "Our work" };
  function route() {
    const [id, key = ""] = location.hash.replace(/^#\/?/, "").split("?")[0].split("/");
    if (!id) { location.replace(`#/${DEFAULT_STORE}/`); return; }
    const st = storeData(id);
    closeMenu(false);
    document.body.classList.toggle("is-nostore", !st);
    if (!st) {
      current = null;
      $$("[data-s]").forEach(el => { el.textContent = ""; });
      $$(".view").forEach(v => { v.hidden = v.dataset.view !== "nostore"; });
      $("#nostore-id").textContent = `There's no store called "${id}". Check the address, or open the example store.`;
      document.title = "Store not found: Carpet Court";
      return;
    }
    renderStore(st);
    const page = PAGES[key] || "home";
    $$("[data-href]").forEach(a => { a.href = `#/${st.id}/${a.dataset.href === "home" ? "" : a.dataset.href}`; });
    const view = page === "home" || page === "about" ? page : "soon";
    $$(".view").forEach(v => { v.hidden = v.dataset.view !== view; });
    // Reviews and Follow us are shared by Home and About us: move them into the open page's slot
    $$("[data-shared]").forEach(sec => { const slot = $(`.view[data-view="${view}"] template[data-slot="${sec.dataset.shared}"]`); if (slot) slot.after(sec); });
    $$("[data-nav]").forEach(a => {
      if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = `${TITLES[page]}: ${st.name}`;
    if (route.ran) { window.scrollTo(0, 0); $("#app").focus({ preventScroll: true }); }
    route.ran = true;
    updateCarousel();
  }
  window.addEventListener("hashchange", route);

  /* ---------- Mobile menu ---------- */
  const hdr = $("#ms-hdr"), menu = $("#ms-menu"), menuBtn = $("#ms-menu-btn"), scrim = $("#ms-scrim");
  function openMenu() {
    menu.hidden = false; scrim.hidden = false; hdr.classList.add("is-open");
    menuBtn.setAttribute("aria-expanded", "true"); menuBtn.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }
  function closeMenu(focusBtn) {
    if (menu.hidden) return;
    menu.hidden = true; scrim.hidden = true; hdr.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
    if (focusBtn) menuBtn.focus();
  }
  menuBtn.addEventListener("click", () => (menu.hidden ? openMenu() : closeMenu(true)));
  scrim.addEventListener("click", () => closeMenu(true));
  mobile.addEventListener("change", e => { if (!e.matches) closeMenu(false); });

  /* ---------- Booking placeholder ---------- */
  const modal = $("#book-modal");
  let lastFocus = null;
  function openBook() {
    closeMenu(false);
    lastFocus = document.activeElement;
    modal.hidden = false; document.body.style.overflow = "hidden";
    $(".modal__close", modal).focus();
  }
  function closeBook() {
    modal.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener("click", e => { if (e.target === modal) closeBook(); });
  modal.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const f = $$("button, a[href]", modal); const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-action]");
    if (!t) return;
    if (t.dataset.action === "book") { e.preventDefault(); const f = $("#book-for"); f.hidden = !t.dataset.for; f.textContent = t.dataset.for ? `Quote for: ${t.dataset.for}` : ""; openBook(); }
    if (t.dataset.action === "close-book") closeBook();
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!modal.hidden) closeBook(); else closeMenu(true);
  });

  /* ---------- Reviews carousel (arrows + dots; swipe on touch) ---------- */
  const track = $("#reviews"), dots = $("#reviews-dots");
  const btns = $$("[data-carousel-btns='reviews'] .round-btn");
  function pages() {
    const card = track.firstElementChild; if (!card) return 1;
    const step = card.getBoundingClientRect().width + 24;
    const visible = Math.max(1, Math.round((track.clientWidth + 24) / step));
    return Math.max(1, track.children.length - visible + 1);
  }
  function updateCarousel() {
    if (!track || !track.offsetParent) return;
    const max = track.scrollWidth - track.clientWidth;
    btns[0].disabled = track.scrollLeft <= 2;
    btns[1].disabled = track.scrollLeft >= max - 2;
    const n = pages();
    if (dots.children.length !== n) dots.innerHTML = "<span></span>".repeat(n);
    const i = max > 0 ? Math.round((track.scrollLeft / max) * (n - 1)) : 0;
    Array.from(dots.children).forEach((d, k) => d.classList.toggle("on", k === i));
    dots.style.visibility = n > 1 ? "visible" : "hidden";
  }
  btns.forEach(b => b.addEventListener("click", () => {
    const card = track.children[1] || track.firstElementChild;
    track.scrollBy({ left: Number(b.dataset.dir) * (card.getBoundingClientRect().width + 24), behavior: "smooth" });
  }));
  let raf = 0;
  track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(updateCarousel); }, { passive: true });
  window.addEventListener("resize", updateCarousel);

  route();
})();
