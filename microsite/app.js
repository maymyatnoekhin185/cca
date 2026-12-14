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
    // Areas we service: the store's real list from staging, A–Z; what it brings to every suburb, from its real ranges
    const offer = [services.includes("Carpet") && "carpet", HARD.some(h => services.includes(h)) && "hard flooring", ...(services.includes("Curtains & Blinds") ? ["blinds", "curtains"] : []), services.includes("Rugs") && "rugs"].filter(Boolean);
    return {
      state, areas: [...areas].sort((a, b) => a.localeCompare(b)), areasTotal,
      offerLine: offer.length ? `samples of ${list(offer)}` : "samples",
      areasTitle: `We come to homes all around ${suburb}`,
      areasLead: areasTotal ? `Free in-home measure and quote in ${areasTotal} suburbs, from ${areas[0]} to ${areas[areas.length - 1]}. Find yours below.` : `Free in-home measure and quote at your place. Ask us whether we come to your suburb.`,
      finderSub: areasTotal ? "Free measure and quote in every suburb below. Search or pick yours to see what we offer there." : "We haven't listed our service areas here yet. Ask us and the team will let you know.",
      communitySub: `From footy jerseys to school fetes, we support the groups that bring ${suburb} and the suburbs around it together.`,
      areasAboutLine: `Meet the ${short} team and visit the showroom.`,
      consultantRole: `Flooring consultant, ${short}`,
      tzLine: `All times are local ${state} time`,
      requestSub: `Send your details and the ${short} team will call you to arrange a time that suits.`,
      workLead: `Projects from homes around ${suburb}. Pick a category, then drag the slider to compare before and after.`,
      areasHeroImg: storefront || photos[5] || photos[0] || null,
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
    renderAreas(st);
    renderWork(st);
    renderBooking(st);
  }

  /* ---------- Our work (#2248) ---------- */
  // Sample projects (the wireframe's examples), only for ranges the store sells, set in its real suburbs, until stores send real jobs
  const PROJECTS = [
    { id: "bedroom-carpet", cat: "Carpet", t: "Bedroom carpet refresh", rooms: "3 bedrooms and hallway", story: "The customer wanted something soft and quiet for the kids' rooms. They chose a nylon twist pile in a warm grey, and the rooms feel cosier and calmer now." },
    { id: "family-carpet", cat: "Carpet", t: "Family room carpet", rooms: "Living room and stairs", story: "A busy family room that needed a hard-wearing carpet. A loop pile in a mid tone hides everyday wear and runs up the stairs in one piece." },
    { id: "hybrid-open-plan", cat: "Hybrid", t: "Open-plan hybrid upgrade", rooms: "Kitchen, dining and living", story: "One floor through the whole open-plan area, waterproof for the kitchen and quiet underfoot for the living room." },
    { id: "timber-living", cat: "Timber", t: "Engineered timber living area", rooms: "Living and dining", story: "Natural oak boards to warm up a bright living and dining room, finished with a matching skirting." },
    { id: "laminate-rental", cat: "Laminate", t: "Rental-ready laminate", rooms: "Living, hallway and bedrooms", story: "A durable, easy-care floor to get an investment property ready for new tenants quickly." },
    { id: "vinyl-wet", cat: "Vinyl", t: "Laundry and bathroom vinyl", rooms: "Laundry and 2 bathrooms", story: "Water-resistant planks for the wet areas, with a stone look that's easy to keep clean." },
    { id: "blinds-rollers", cat: "Blinds", t: "Block-out rollers throughout", rooms: "9 windows", story: "Block-out roller blinds for better sleep in the bedrooms and less glare in the living areas." },
    { id: "curtains-sheer", cat: "Curtains", t: "Sheer and block-out curtains", rooms: "Living room and main bedroom", story: "Layered sheers and block-out curtains for privacy by day and darkness at night." },
    { id: "rug-living", cat: "Rugs", t: "Living room rug styling", rooms: "Lounge room", story: "A large wool-blend rug to anchor the lounge and soften a hard floor." },
  ];
  const WORK_CATS = ["Carpet", "Hybrid", "Timber", "Laminate", "Vinyl", "Blinds", "Curtains", "Rugs"];
  let workList = [], workCat = "all", workSel = null, workStore = null;
  function renderWork(st) {
    workStore = st;
    const sells = (c) => c === "Blinds" || c === "Curtains" ? st.services.includes("Curtains & Blinds") : st.services.includes(c);
    const areas = st.areas.length ? st.areas : [st.suburb];
    workList = PROJECTS.filter(p => sells(p.cat)).map((p, i) => ({ ...p, suburb: areas[(i * 7 + 2) % areas.length] }));
    const cats = WORK_CATS.filter(c => workList.some(p => p.cat === c));
    $("#work-filters").innerHTML = [["all", "All", workList.length], ...cats.map(c => [c, c, workList.filter(p => p.cat === c).length])]
      .map(([k, l, n]) => `<button type="button" class="filter" data-cat="${k}" aria-pressed="false">${l}<span class="filter__n">${n}</span></button>`).join("");
    $("#projects").innerHTML = workList.map(p => `<li class="proj" data-id="${p.id}" data-cat="${p.cat}"><div class="proj__imgs"><span class="ph"><svg class="i32"><use href="#i-photo"/></svg><span class="compare__tag compare__tag--before">Before</span></span><span class="ph"><svg class="i32"><use href="#i-photo"/></svg><span class="compare__tag compare__tag--after">After</span></span></div><div class="proj__body"><p class="overline">${p.cat} · ${esc(p.suburb)}</p><h3 class="h4 proj__t">${p.t}</h3><p class="proj__r">${p.rooms}</p><div class="proj__ft"><button type="button" class="proj__go" data-action="show-project" data-id="${p.id}">Compare with slider<svg class="i20"><use href="#i-arrow-up"/></svg></button><span class="proj__on">Showing above</span><span class="p-14 muted-30">Sample</span></div></div></li>`).join("");
    workCat = "all"; workSel = null;
    setWorkCat("all", null);
  }
  function setWorkCat(cat, projectId) {
    if (!workStore) return;
    if (cat !== "all" && !workList.some(p => p.cat === cat)) cat = "all";
    workCat = cat;
    $$("#work-filters .filter").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    let n = 0;
    $$("#projects .proj").forEach(li => { const ok = cat === "all" || li.dataset.cat === cat; li.hidden = !ok; if (ok) n++; });
    $("#proj-count").textContent = `${n} project${n === 1 ? "" : "s"}`;
    const inCat = workList.filter(p => cat === "all" || p.cat === cat);
    const pick = inCat.find(p => p.id === projectId) || inCat.find(p => p.id === workSel) || inCat[0];
    showProject(pick ? pick.id : null, false);
  }
  function showProject(id, scroll) {
    const p = workList.find(x => x.id === id);
    workSel = p ? p.id : null;
    $(".feature").hidden = !p;
    $$("#projects .proj").forEach(li => li.classList.toggle("is-on", li.dataset.id === workSel));
    if (!p) return;
    $("#proj-tag").textContent = `Featured · ${p.cat} · Sample`;
    $("#proj-t").textContent = p.t;
    $("#proj-story").textContent = p.story;
    $("#proj-facts").innerHTML = [["Suburb", p.suburb], ["Rooms", p.rooms], ["Range", p.cat]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#proj-book").dataset.for = p.cat;
    $(".compare__before").setAttribute("aria-label", `Before photo of the ${p.t.toLowerCase()}, coming soon`);
    $(".compare__after").setAttribute("aria-label", `After photo of the ${p.t.toLowerCase()}, coming soon`);
    setPos(50);
    const base = location.hash.split("?")[0];
    if (base.endsWith("/work")) history.replaceState(null, "", `${base}?cat=${encodeURIComponent(workCat)}&project=${p.id}`);
    if (scroll) $("#compare").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  // Before/after slider: drag the image, use the arrow keys on the slider, or the three view buttons
  const cmp = $("#compare"), range = $("#compare-range");
  function setPos(v) {
    v = Math.max(0, Math.min(100, Number(v)));
    cmp.style.setProperty("--pos", v + "%"); range.value = v;
    $$(".compare__btns .filter").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.pos) === v)));
  }
  range.addEventListener("input", () => setPos(range.value));
  $(".compare__btns").addEventListener("click", e => { const b = e.target.closest("[data-pos]"); if (b) setPos(b.dataset.pos); });
  $("#work-filters").addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (b) setWorkCat(b.dataset.cat, null); });

  /* ---------- Areas we service (#2247) ---------- */
  // Sample partnerships (the wireframe's examples), placed in the store's real suburbs, until stores send their own
  const PARTNERS = [
    { c: "Sport", t: "Local football club", d: "Jersey sponsor and ground signage for junior and senior teams." },
    { c: "Sport", t: "Junior netball club", d: "Player of the match awards every Saturday of the season." },
    { c: "Schools", t: "Primary school fete", d: "Raffle prizes and a library reading nook refit." },
    { c: "Events", t: "Community markets", d: "Monthly market stall and a kids' activity tent." },
    { c: "Sport", t: "Cricket club", d: "Training gear and the end-of-season awards night." },
    { c: "Events", t: "Local festival", d: "Festival partner with a styled lounge area." },
    { c: "Charity", t: "Local charity", d: "Team volunteer days and donated flooring for a community space." },
  ];
  let areaSel = null, areaStore = null, partnerFilter = "all";
  function renderAreas(st) {
    areaStore = st;
    $("#areas-hero-media").innerHTML = st.areasHeroImg ? `<img class="phero__img" src="${st.areasHeroImg}" alt="The ${esc(st.short)} showroom" />` : phHTML("phero__img");
    const has = st.areas.length > 0;
    $(".finder").classList.toggle("is-empty", !has);
    $("#suburb-q").value = "";
    $("#suburbs").innerHTML = st.areas.map(a => `<li><button type="button" class="chip" aria-pressed="false" data-suburb="${esc(a)}">${esc(a)}</button></li>`).join("");
    $("#nominate-suburb").innerHTML = `<option value="">Choose a suburb</option>` + st.areas.map(a => `<option>${esc(a)}</option>`).join("");
    const pick = (i) => st.areas.length ? st.areas[(i * 5 + 3) % st.areas.length] : st.suburb;
    $("#partners").innerHTML = PARTNERS.map((p, i) => `<li class="partner" data-c="${p.c}"><span class="ph partner__ph" role="img" aria-label="Partner photo coming soon"><svg class="i32"><use href="#i-photo"/></svg><span class="tag">${p.c}</span></span><div class="partner__body"><h3 class="h4 partner__t">${p.t}</h3><p class="partner__d">${p.d}</p><div class="partner__ft"><button type="button" class="pin" data-action="pick-suburb" data-suburb="${esc(pick(i))}"><svg class="i16"><use href="#i-pin"/></svg>${esc(pick(i))}</button><span class="p-14 muted-30">Sample</span></div></div></li>`).join("");
    const home = st.areas.includes(st.suburb) ? st.suburb : st.areas[0];
    const f = $("#featured-suburb"); f.hidden = !home; if (home) { f.dataset.suburb = home; f.innerHTML = `See ${esc(home)} on the service map<svg class="i20"><use href="#i-arrow-up"/></svg>`; }
    setPartnerFilter("all");
    filterSuburbs();
    selectSuburb(home || null, false);
  }
  function selectSuburb(name, scroll) {
    const st = areaStore; if (!st) return;
    if (name && !st.areas.includes(name)) name = null;
    areaSel = name;
    $$("#suburbs .chip").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.suburb === name)));
    const card = $("#area-card"); card.hidden = !name;
    if (!name) return;
    $("#area-name").textContent = name;
    $("#area-text").textContent = `We visit homes across ${name} with ${st.offerLine}, and measure and quote for free.`;
    const b = $("#area-book"); b.textContent = `Get a quote in ${name}`; b.dataset.suburb = name;
    const src = `https://maps.google.com/maps?q=${encodeURIComponent(`${name} ${st.state} Australia`)}&z=13&output=embed`;
    const map = $("#area-map");
    if (map.dataset.src !== src) { map.dataset.src = src; map.innerHTML = `<iframe src="${src}" title="Map of ${esc(name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`; }
    // Keep the suburb in the address so a refresh or a shared link opens the same suburb
    const base = location.hash.split("?")[0];
    if (base.endsWith("/areas")) history.replaceState(null, "", `${base}?suburb=${encodeURIComponent(name)}`);
    if (scroll) card.scrollIntoView({ behavior: "smooth", block: mobile.matches ? "start" : "nearest" });
  }
  function filterSuburbs() {
    const st = areaStore; if (!st) return;
    const q = $("#suburb-q").value.trim().toLowerCase();
    let shown = 0;
    $$("#suburbs li").forEach(li => { const ok = !q || li.textContent.toLowerCase().includes(q); li.hidden = !ok; if (ok) shown++; });
    const none = st.areas.length && q && !shown;
    $("#suburb-none").hidden = !(none || !st.areas.length);
    $("#suburb-none-t").textContent = !st.areas.length ? "Ask us whether we come to you" : `We don't list "${$("#suburb-q").value.trim()}" yet`;
    $("#suburb-count").textContent = !st.areas.length ? "" : q ? `${shown} of ${st.areas.length} suburbs match` : `${st.areas.length} suburbs`;
  }
  function setPartnerFilter(f) {
    partnerFilter = f;
    $$("#community-filters .filter").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
    let n = 0; $$("#partners .partner").forEach(p => { const ok = f === "all" || p.dataset.c === f; p.hidden = !ok; if (ok) n++; });
    $("#partners-empty").hidden = n > 0;
  }
  $("#suburb-q").addEventListener("input", filterSuburbs);
  $("#suburb-q").addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const first = $$("#suburbs li").find(li => !li.hidden);
    if (first) selectSuburb(first.textContent, true);
  });
  $("#suburbs").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) selectSuburb(b.dataset.suburb, mobile.matches); });
  $("#community-filters").addEventListener("click", e => { const b = e.target.closest(".filter"); if (b) setPartnerFilter(b.dataset.f); });
  const nom = $("#nominate");
  nom.addEventListener("submit", e => {
    e.preventDefault();
    let firstBad = null;
    $$("input, select", nom).forEach(el => { const bad = !el.checkValidity(); el.closest(".field").classList.toggle("is-bad", bad); el.setAttribute("aria-invalid", String(bad)); if (bad && !firstBad) firstBad = el; });
    if (firstBad) { firstBad.focus(); return; }
    $("#nominate-fields").hidden = true; $("#nominate-done").hidden = false; $("#nominate-done").focus();
  });
  nom.addEventListener("input", e => { const fl = e.target.closest(".field"); if (fl && fl.classList.contains("is-bad") && e.target.checkValidity()) { fl.classList.remove("is-bad"); e.target.setAttribute("aria-invalid", "false"); } });
  $("#nominate-again").addEventListener("click", () => { nom.reset(); $("#nominate-done").hidden = true; $("#nominate-fields").hidden = false; $("input", nom).focus(); });

  /* ---------- Routing (#/<store-id>/, #/<store-id>/about, /areas, /work) ---------- */
  const PAGES = { "": "home", about: "about", areas: "areas", work: "work" };
  const TITLES = { home: "Home", about: "About us", areas: "Areas we service", work: "Our work" };
  function route() {
    const [path, query = ""] = location.hash.replace(/^#\/?/, "").split("?");
    const [id, key = ""] = path.split("/");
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
    const view = page;
    $$(".view").forEach(v => { v.hidden = v.dataset.view !== view; });
    // Reviews and Follow us are shared by Home and About us: move them into the open page's slot
    $$("[data-shared]").forEach(sec => { const slot = $(`.view[data-view="${view}"] template[data-slot="${sec.dataset.shared}"]`); if (slot) slot.after(sec); });
    $$("[data-nav]").forEach(a => {
      if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = `${TITLES[page]}: ${st.name}`;
    if (page === "work") { const q = new URLSearchParams(query); setWorkCat(q.get("cat") || workCat, q.get("project")); }
    if (page === "areas") { const s = new URLSearchParams(query).get("suburb"); if (s && s !== areaSel) selectSuburb(s, false); }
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

  /* ---------- Booking popup (#2249) ---------- */
  // Pick a day, pick a time, your details, booked in. Or request a visit. Answers are kept (per store, for the
  // browser session) if the popup is closed, so nothing typed is lost. Availability is a sample built from the store's real opening hours.
  const modal = $("#book-modal"), book = $(".book", modal);
  let lastFocus = null, bk = null, bkStore = null;
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const FOR_MAP = { "Hard flooring": ["Timber", "Hybrid", "Laminate", "Vinyl"], "Blinds & curtains": ["Blinds", "Curtains"] };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fromIso = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const dow = (d) => (d.getDay() + 6) % 7;
  const mins = (t) => { const m = t.trim().match(/(\d+):(\d+)\s*(am|pm)/i); if (!m) return null; let h = Number(m[1]) % 12; if (/pm/i.test(m[3])) h += 12; return h * 60 + Number(m[2]); };
  const fmt = (m) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "am" : "pm"}`;
  const dayText = (s) => { const d = fromIso(s); return `${DAY_NAMES[dow(d)]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
  const slotText = () => bk.day && bk.time != null ? `${dayText(bk.day)} · ${fmt(bk.time)}` : "";
  function timesFor(d) { // sample free slots inside the store's hours for that weekday
    const h = bkStore.hours[dow(d)];
    if (!h || h === "Closed") return [];
    const [o, c] = h.split(" - ").map(mins);
    return [540, 630, 780, 900, 960].filter((m, i) => m >= o && m <= c - 60 && (d.getDate() + i) % 5 !== 0);
  }
  function window_() { const a = new Date(); a.setHours(0, 0, 0, 0); a.setDate(a.getDate() + 1); const b = new Date(a); b.setDate(b.getDate() + 34); return [a, b]; }
  const freeDay = (d) => { const [a, b] = window_(); return d >= a && d <= b && timesFor(d).length > 0; };
  const fresh = () => ({ v: 1, step: "slot", month: null, day: null, time: null, products: [], form: {} });
  const bkKey = () => "cc-booking-" + (bkStore && bkStore.id);
  function bkSave() { try { sessionStorage.setItem(bkKey(), JSON.stringify(bk)); } catch (err) { /* private mode: keep in memory only */ } }
  function bkLoad() { try { bk = JSON.parse(sessionStorage.getItem(bkKey())); } catch (err) { bk = null; } if (!bk || bk.v !== 1) bk = fresh(); }

  function renderBooking(st) {
    bkStore = st;
    $("#book-modal").dataset.store = st.id;
    const sells = (p) => p === "Blinds" || p === "Curtains" ? st.services.includes("Curtains & Blinds") : st.services.includes(p);
    const prods = WORK_CATS.filter(sells);
    $$("[data-products]", modal).forEach(g => { g.innerHTML = prods.map(p => `<button type="button" class="chip" data-product="${p}" aria-pressed="false">${p}</button>`).join(""); g.closest(".field").hidden = !prods.length; });
    const opts = `<option value="">Choose your suburb</option>${st.areas.map(x => `<option>${esc(x)}</option>`).join("")}<option value="__other">Other suburb</option>`;
    $$("[data-suburbs]", modal).forEach(s => { s.innerHTML = opts; });
    bkLoad();
  }
  function syncForms() {
    $$(".book__form", modal).forEach(f => {
      $$("input, select, textarea", f).forEach(el => { const v = bk.form[el.name]; if (el.type === "checkbox") el.checked = !!v; else el.value = v == null ? (el.tagName === "SELECT" && el.name === "when" ? "Any time" : "") : v; });
      $("[data-other]", f).hidden = bk.form.suburb !== "__other";
    });
    $$("[data-product]", modal).forEach(b => b.setAttribute("aria-pressed", String(bk.products.includes(b.dataset.product))));
    $$("[data-slot-text]", modal).forEach(el => { el.textContent = slotText(); });
  }
  function renderCal() {
    const [a, b] = window_();
    if (!bk.month) { const first = new Date(a); while (first <= b && !freeDay(first)) first.setDate(first.getDate() + 1); bk.month = iso(first).slice(0, 7); }
    const [y, m] = bk.month.split("-").map(Number);
    const start = new Date(y, m - 1, 1), days = new Date(y, m, 0).getDate();
    $("#cal-month").textContent = `${MONTHS[m - 1]} ${y}`;
    $("#cal-prev").disabled = y * 12 + m <= a.getFullYear() * 12 + a.getMonth() + 1;
    $("#cal-next").disabled = y * 12 + m >= b.getFullYear() * 12 + b.getMonth() + 1;
    let html = "<span></span>".repeat(dow(start));
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m - 1, d), free = freeDay(dt), n = free ? timesFor(dt).length : 0, id = iso(dt);
      html += `<button type="button" class="cal__d" data-day="${id}" ${free ? "" : "disabled"} aria-pressed="${bk.day === id}" aria-label="${dayText(id)}, ${free ? `${n} time${n === 1 ? "" : "s"} available` : "not available"}">${d}</button>`;
    }
    $("#cal-grid").innerHTML = html;
  }
  function renderTimes() {
    const list = $("#times-list");
    if (!bk.day || !freeDay(fromIso(bk.day))) { bk.day = null; $("#times-day").textContent = "Pick a day first"; $("#times-n").textContent = "The times for that day show here."; list.innerHTML = ""; return; }
    const t = timesFor(fromIso(bk.day));
    $("#times-day").textContent = dayText(bk.day);
    $("#times-n").textContent = `${t.length} time${t.length === 1 ? "" : "s"} available`;
    const grp = (label, arr) => arr.length ? `<p class="book__g">${label}</p><div class="slots">${arr.map(m => `<button type="button" class="slot" data-time="${m}" aria-pressed="${bk.time === m}">${fmt(m)}</button>`).join("")}</div>` : "";
    list.innerHTML = grp("Morning", t.filter(m => m < 720)) + grp("Afternoon", t.filter(m => m >= 720));
  }
  function go(step, focus = true) {
    if (step === "details" && (!bk.day || bk.time == null)) step = "slot";
    bk.step = step; bkSave();
    $$(".book__step", modal).forEach(s => { s.hidden = s.dataset.step !== step; });
    book.dataset.step = step;
    if (step === "slot") { renderCal(); renderTimes(); }
    syncForms();
    $(".book__main", modal).scrollTop = 0; book.scrollTop = 0;
    if (focus) $(`.book__step[data-step="${step}"] .book__h`, modal).focus({ preventScroll: true });
  }
  function openBook(o = {}) {
    if (!bkStore) return;
    closeMenu(false);
    lastFocus = document.activeElement;
    if (bk.step === "booked" || bk.step === "requested") bk = fresh(); // a finished booking: start a new one
    (FOR_MAP[o.for] || (o.for ? [o.for] : [])).forEach(p => { if (WORK_CATS.includes(p) && !bk.products.includes(p)) bk.products.push(p); });
    if (o.suburb) { if (bkStore.areas.includes(o.suburb)) bk.form.suburb = o.suburb; else { bk.form.suburb = "__other"; bk.form.other = o.suburb; } }
    modal.hidden = false; document.body.style.overflow = "hidden";
    go(o.path === "request" ? "request" : bk.step);
  }
  function closeBook() {
    if (modal.hidden) return;
    if (bk.step === "booked" || bk.step === "requested") { bk = fresh(); bkSave(); }
    modal.hidden = true; document.body.style.overflow = "";
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  modal.addEventListener("click", e => {
    if (e.target === modal) { closeBook(); return; }
    const t = e.target;
    const day = t.closest("[data-day]"); if (day && !day.disabled) { bk.day = day.dataset.day; bk.time = null; bkSave(); renderCal(); renderTimes(); $(`[data-day="${bk.day}"]`, modal).focus(); if (mobile.matches) $("#book-times").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    const time = t.closest("[data-time]"); if (time) { bk.time = Number(time.dataset.time); go("details"); return; }
    const mv = t.closest("#cal-prev, #cal-next"); if (mv) { const [y, m] = bk.month.split("-").map(Number); const d = new Date(y, m - 1 + (mv.id === "cal-next" ? 1 : -1), 1); bk.month = iso(d).slice(0, 7); bkSave(); renderCal(); return; }
    const prod = t.closest("[data-product]"); if (prod) { const p = prod.dataset.product; bk.products = bk.products.includes(p) ? bk.products.filter(x => x !== p) : [...bk.products, p]; bkSave(); syncForms(); return; }
    const nav = t.closest("[data-book-go]"); if (nav) { go(nav.dataset.bookGo); }
  });
  modal.addEventListener("input", e => {
    const el = e.target; if (!el.name || !el.closest(".book__form")) return;
    bk.form[el.name] = el.type === "checkbox" ? el.checked : el.value; bkSave();
    if (el.name === "suburb") $$("[data-other]", modal).forEach(o => { o.hidden = el.value !== "__other"; });
    const fl = el.closest(".field"); if (fl && fl.classList.contains("is-bad") && !fieldError(el)) { fl.classList.remove("is-bad"); el.setAttribute("aria-invalid", "false"); }
  });
  function fieldError(el) {
    const v = el.value.trim();
    if (el.closest("[hidden]")) return "";
    switch (el.name) {
      case "name": return v ? "" : "Enter your full name";
      case "mobile": return !v ? "Enter your mobile number" : /^(\+?61|0)4\d{8}$/.test(v.replace(/[\s()-]/g, "")) ? "" : "Enter a mobile number like 0412 345 678";
      case "email": return !v ? "Enter your email" : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter an email like name@example.com";
      case "street": return v ? "" : "Enter your street address";
      case "suburb": return v ? "" : "Choose your suburb";
      case "other": return v ? "" : "Enter your suburb";
      default: return "";
    }
  }
  function validate(form) {
    let first = null;
    $$("input[name], select[name]", form).forEach(el => {
      const msg = fieldError(el), fl = el.closest(".field"); if (!fl) return;
      fl.classList.toggle("is-bad", !!msg); el.setAttribute("aria-invalid", String(!!msg));
      const err = $(".field__err", fl); if (err) { err.textContent = msg; if (!err.id) err.id = "err-" + Math.random().toString(36).slice(2, 8); el.setAttribute("aria-describedby", err.id); }
      if (msg && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  }
  const suburbName = () => bk.form.suburb === "__other" ? (bk.form.other || "your suburb") : (bk.form.suburb || "your suburb");
  $("#book-form").addEventListener("submit", e => {
    e.preventDefault(); if (!validate(e.target)) return;
    $("#booked-text").textContent = `Your consultant will visit you in ${suburbName()} with samples. We'll send a confirmation by SMS and email, plus a reminder the day before.`;
    go("booked");
  });
  $("#req-form").addEventListener("submit", e => {
    e.preventDefault(); if (!validate(e.target)) return;
    const w = bk.form.when && bk.form.when !== "Any time" ? ` in the ${bk.form.when.toLowerCase()}` : "";
    $("#requested-text").textContent = `The ${bkStore.short} team will call you${w} to arrange a time to visit you in ${suburbName()} with samples. We'll also send a confirmation by email.`;
    go("requested");
  });
  modal.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const f = $$("button, a[href], input, select, textarea", modal).filter(el => !el.disabled && el.offsetParent !== null); const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-action]");
    if (!t) return;
    if (t.dataset.action === "book") { e.preventDefault(); openBook({ for: t.dataset.for, suburb: t.dataset.suburb }); }
    if (t.dataset.action === "close-book") closeBook();
    if (t.dataset.action === "show-project") { showProject(t.dataset.id, true); }
    if (t.dataset.action === "request") { e.preventDefault(); openBook({ path: "request", suburb: $("#suburb-q").value.trim() || undefined }); }
    if (t.dataset.action === "pick-suburb") { e.preventDefault(); selectSuburb(t.dataset.suburb, false); $("#finder").scrollIntoView({ behavior: "smooth" }); }
    if (t.dataset.action === "to-finder") { e.preventDefault(); $("#finder").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#suburb-q").focus({ preventScroll: true }), 400); }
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
