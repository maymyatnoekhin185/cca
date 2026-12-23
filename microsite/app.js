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
    { t: "Hard flooring", img: "assets/img/cat-flooring.webp", has: (s) => HARD.some(h => s.includes(h)), d: () => "Hybrid, timber, laminate and vinyl for busy, sandy homes." },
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
    // About us: the story photos = three of the store's photos that aren't Home's hero or the About hero
    // About us hero: the store's own front photo (May, 17 Dec), the sharpest copy there is (fronts.js); never shown again in Our story
    const F = window.CC_FRONTS || { big: [], same: {} }, sameAsFront = (F.same[id] || []).map(n => photos[n - 1]);
    const front = F.big.includes(id) ? `assets/img/fronts/${id}.jpg` : sameAsFront[0] || storefront || photos[0] || null;
    const rest = photos.filter(p => p !== front && !sameAsFront.includes(p)), others = rest.filter(p => p !== hero);
    const story = [others[2] || (others.length < 3 && rest.includes(hero) ? hero : null), others[0], others[1]].filter(Boolean);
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
      finderSub: areasTotal ? "Free measure and quote in every suburb below. Select your area to see what we offer there and the local groups we support." : "We haven't listed our service areas here yet. Ask us and the team will let you know.",
      communitySub: `From footy jerseys to school fetes, we support the groups that bring ${suburb} and the suburbs around it together.`,
      areasAboutLine: `Meet the ${short} team and visit the showroom.`,
      consultantRole: `Flooring consultant, ${short}`,
      tzLine: `All times are local ${state} time`,
      requestSub: `Send your details and the ${short} team will call you to arrange a time that suits.`,
      workLead: `Projects from homes around ${suburb}. Pick a category, then drag the slider to compare before and after.`, // Matt's line (18 Dec)
      bookLead: `Tell us a little about your project and pick a time that suits. A member of our ${suburb} team will come to your home, measure up and give you a written quote.`,
      followName: `Follow Carpet Court ${short}`,
      ratingCount: rating ? `Based on ${rating[1]} Google reviews` : "See what our customers say on Google",
      areasHeroImg: storefront || photos[5] || photos[0] || null,
      street: street || suburb,
      aboutLead: `A showroom full of samples in ${suburb}, and a team who come to your home to measure, quote and install.`,
      storyRange: ranges.length ? `Our showroom${street ? " at " + street : ""} has ${list(ranges.map(lc))} to see and touch${areasTotal ? `, and our team visits homes in ${areasTotal} suburbs, from ${areas[0]} to ${areas[areas.length - 1]}` : ""}.` : "",
      frontImg: front,
      mosaic: story.length ? [0, 1, 2].map(i => story[i] || null) : [], // no other photos: the row is left out
      stats: [
        rating && { n: rating[0].toFixed(1), star: true, l: `Google rating from ${rating[1]} reviews` },
        areasTotal && { n: areasTotal, l: "Suburbs we come to" },
        ranges.length && { n: ranges.length, l: "Ranges to see in the showroom" },
        daysOpen && { n: daysOpen, l: "Days a week the showroom is open" },
      ].filter(Boolean),
      id, name, short, suburb, phone, hours, lat, lng, services, rating,
      address: `${street ? street + ", " : ""}${suburb} ${state} ${postcode}`,
      hoursShort: hoursShort(hours),
      ccName: `Carpet Court ${short}`,
      welcome: `Welcome to Carpet Court ${short}`,
      heroLead: "Carpet, hard flooring, blinds, curtains and rugs from your local team, with a free measure and quote at your place.",
      welcomeMsg: "Welcome message from the store owner goes here: a short, personal hello that says who runs the store, how long they've been part of the community and what customers can expect when they work with the team.",
      ownerRole: `Owner, Carpet Court ${short}`,
      followSub: `Follow Carpet Court ${short} for new installs, offers and ideas for your home.`,
      heroTitle: `Beautiful floors and windows for ${suburb} homes`,
      heroPlace: suburb,
      intro: x.intro || `${name} offers carpet, hard flooring, curtains, blinds and rugs, with a free measure and quote at your place.`,
      welcomeTitle: "“Thanks for stopping by. We'd love to help with your home.”",
      welcomeVisit: "Whether you're updating a beach house, a rental or the family home, drop into the showroom or book a free visit and we'll bring the samples to you.",
      team: x.team || x.intro || `Drop into the ${short} showroom or book a free visit and we'll bring the samples to you.`,
      areasLine: areasTotal ? `${areasTotal} suburbs, from ${areas[0]} to ${areas[areas.length - 1]}.` : "Check whether we come to your suburb.",
      ratingText: rating ? `${rating[0].toFixed(1)} from ${rating[1]} Google reviews` : "See what our customers say on Google", // 8 stores have no rating on staging
      footTitle: `Visit our ${short} showroom`,
      copyright: `© ${new Date().getFullYear()} ${name} · Part of Carpet Court Australia`,
      heroImg: hero, ownerImg: null, // no owner photos on staging yet: placeholder
      // the photos after the hero first, then the earlier ones (gallery photo 1 or 2 is often the storefront)
      posts: [...photos.slice(photos.indexOf(hero) + 1), ...photos.slice(0, Math.max(0, photos.indexOf(hero)))].slice(0, 6),
    };
  }

  // Opening Hours List (Store Pages component): today's status, every day (today highlighted), note
  const DAY_FULL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const hm = (t) => t.replace(/\s+(am|pm)/i, "$1"); // "9:00 am" -> "9:00am"
  const toMin = (t) => { const m = t.match(/(\d+):(\d+)\s*(am|pm)/i); return m ? (Number(m[1]) % 12 + (/pm/i.test(m[3]) ? 12 : 0)) * 60 + Number(m[2]) : null; };
  function openStatus(hours) {
    const now = new Date(), d = (now.getDay() + 6) % 7, mNow = now.getHours() * 60 + now.getMinutes(), h = hours[d];
    if (h !== "Closed") { const [o, c] = h.split(" - "); if (mNow < toMin(o)) return [false, `Closed now · opens ${hm(o)} today`]; if (mNow < toMin(c)) return [true, `Open now · closes ${hm(c)}`]; }
    for (let k = 1; k <= 7; k++) { const n = hours[(d + k) % 7]; if (n !== "Closed") return [false, `Closed now · opens ${hm(n.split(" - ")[0])} ${k === 1 ? "tomorrow" : DAY_FULL[(d + k) % 7]}`]; }
    return [false, "Closed"];
  }
  function hoursListHTML(st) {
    const today = (new Date().getDay() + 6) % 7, [open, status] = openStatus(st.hours);
    // Days in a row with the same hours share one line, e.g. "Mon – Fri", single days in full (May, 23 Dec); the line with today is in Medium
    const groups = []; st.hours.forEach((h, i) => { const g = groups[groups.length - 1]; if (g && g.h === h) g.to = i; else groups.push({ h, from: i, to: i }); });
    return `<p class="hours__status${open ? "" : " is-closed"}"><span class="hours__dot"></span>${status}</p><div class="hours__days">${groups.map(({ h, from, to }) => `<div class="hours__row${today >= from && today <= to ? " is-today" : ""}"><span>${to > from ? `${DAYS[from]} – ${DAYS[to]}` : DAY_FULL[from]}</span><span${h === "Closed" ? ' class="closed"' : ""}>${h === "Closed" ? "Closed" : esc(h.split(" - ").map(hm).join(" - "))}</span></div>`).join("")}</div><p class="hours__note">Public holiday hours may vary.</p>`;
  }
  const phHTML = (cls) => `<span class="ph ${cls || ""}" role="img" aria-label="Photo coming soon"><svg class="i32"><use href="#i-photo"/></svg></span>`;
  // Team: up to four sit in a row; more than four: arrows and "See all" under the title, and "See all" goes on in rows of four. No names or photos on staging, so everyone has the grey placeholder (no sample portraits: May, 17 Dec); ?team=14 shows a bigger team
  const ROLES = ["Store owner", "Flooring consultant", "Window furnishings", "Installer"];
  function renderTeam(n) {
    $("#team").dataset.n = n;
    setTeamAll(false);
    $("#team").innerHTML = Array.from({ length: n }, (_, i) => `<li class="member"><span class="ph member__ph" role="img" aria-label="Team member photo coming soon"><svg class="i48"><use href="#i-person"/></svg></span><p class="member__n">Team member</p><p class="member__r">${i < 4 ? ROLES[i] : ROLES[1 + (i - 4) % 3]}</p></li>`).join("");
  }

  function setTeamAll(all) {
    const n = Number($("#team").dataset.n), b = $("#team-all");
    $("#team").classList.toggle("is-slide", n > 4 && !all);
    $("#team").classList.toggle("is-all", all);
    $(".team-sect").classList.toggle("is-all", all);
    $("#team").scrollLeft = 0;
    $(".team-sect").classList.toggle("is-more", n > 4);
    $("#team-ctl").hidden = n <= 4; b.setAttribute("aria-expanded", String(all));
    b.textContent = all ? "Show fewer" : `See all ${n} people`;
  }
  $("#team-all").addEventListener("click", e => {
    const all = e.currentTarget.getAttribute("aria-expanded") !== "true", s = $(".team-sect");
    setTeamAll(all); sliders.forEach(u => u());
    if (!all && s.getBoundingClientRect().top < 0) s.scrollIntoView({ block: "start" }); // the page got shorter: stay with the team
  });

  // Sliding rows (reviews, team, partnerships): one control under the row, in the middle: ‹ dots › (the team's sits under its title, with See all). One click moves on by as many cards as fit, and there is one dot per click. It shows only when there is more to see (phones: swipe, dots only)
  const sliders = [];
  function slider(trackSel, navSel) {
    const tr = $(trackSel), box = $(navSel), bs = $$("button", box), dots = $(".dots", box);
    const cards = () => Array.from(tr.children).filter(c => !c.hidden);
    const step = () => { const c = cards(); if (c.length < 2) return tr.clientWidth; const one = c[1].offsetLeft - c[0].offsetLeft; return Math.max(1, Math.floor((tr.clientWidth + 24) / one)) * one; };
    let page = 0, goal = null, rest = 0; // goal: the page a click is on its way to, so quick clicks add up
    const update = () => {
      if (!tr.offsetParent) return;
      const max = tr.scrollWidth - tr.clientWidth;
      box.hidden = max < 4;
      if (box.hidden) return;
      bs[0].disabled = tr.scrollLeft <= 2; bs[1].disabled = tr.scrollLeft >= max - 2;
      const n = Math.ceil((max - 4) / step()) + 1, on = page = tr.scrollLeft >= max - 2 ? n - 1 : Math.min(n - 1, Math.round(tr.scrollLeft / step()));
      if (dots.children.length !== n) dots.innerHTML = "<span></span>".repeat(n);
      Array.from(dots.children).forEach((x, i) => x.classList.toggle("on", i === on));
    };
    bs.forEach(b => b.addEventListener("click", () => {
      goal = Math.max(0, Math.min(dots.children.length - 1, (goal == null ? page : goal) + Number(b.dataset.dir)));
      tr.scrollTo({ left: goal * step(), behavior: "smooth" });
    }));
    ["wheel", "touchstart", "pointerdown"].forEach(v => tr.addEventListener(v, () => { goal = null; }, { passive: true }));
    let raf = 0;
    tr.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); clearTimeout(rest); rest = setTimeout(() => { goal = null; update(); }, 400); }, { passive: true });
    window.addEventListener("resize", update);
    sliders.push(update);
  }
  slider("#reviews", "#reviews-nav"); slider("#team", "#team-nav"); slider("#partners", "#partners-nav");


  let current = null;
  function renderStore(st) {
    if (current === st.id) return;
    current = st.id;
    $$("[data-s]").forEach(el => { const v = st[el.dataset.s]; el.textContent = v == null ? "" : v; });
    // Hero title: the store's place in brand blue
    $(".hero__title").innerHTML = esc(st.heroTitle).replace(esc(st.heroPlace), m => `<span class="hero__place">${m}</span>`);
    $("#hero-media").innerHTML = st.heroImg ? `<img class="hero__img" src="${st.heroImg}" alt="" />` : phHTML("ph--dark hero__img");
    const wm = $("#welcome-media"); wm.setAttribute("role", "img"); wm.setAttribute("aria-label", st.ownerImg ? `The owner of ${st.ccName}` : "Store owner photo coming soon");
    wm.innerHTML = st.ownerImg ? `<img src="${st.ownerImg}" alt="" loading="lazy" />` : `<svg class="i48"><use href="#i-person"/></svg>`;
    $("#cats").innerHTML = CATS.filter(c => c.has(st.services)).map(c => `<li class="cat"><span class="cat__img"><img src="${c.img}" alt="" loading="lazy" /></span><h3 class="cat__t">${c.t}</h3><p class="cat__d">${esc(c.d(st.services))}</p></li>`).join("");
    $("#cats").style.setProperty("--n", $("#cats").children.length || 1);
    const r = st.rating ? Math.round(st.rating[0]) : 0;
    $("#rsum-stars").innerHTML = st.rating ? Array.from({ length: 5 }, (_, i) => `<svg${i < r ? "" : ' class="off"'}><use href="#i-star"/></svg>`).join("") : "";
    $("#rsum-stars").setAttribute("aria-label", st.rating ? `${st.rating[0]} out of 5 stars` : "");
    $("#rsum-score").hidden = !st.rating;
    $("#rsum-score").innerHTML = st.rating ? `${st.rating[0].toFixed(1)}<span class="rsum__of"> / 5</span>` : "";
    // Staging has no Google place ids, so both open the store on Google (new tab), where the reviews and "Write a review" are
    $("#google-link").href = $("#google-review").href = `https://www.google.com/search?q=${encodeURIComponent(st.name + " reviews")}`;
    $("#posts").innerHTML = Array.from({ length: 6 }, (_, i) => st.posts[i]
      ? `<li><a class="post" href="https://www.instagram.com/carpetcourtau/" target="_blank" rel="noopener" aria-label="Open Carpet Court on Instagram"><img src="${st.posts[i]}" alt="" loading="lazy" /><span class="post__hover"><svg class="i32"><use href="#i-instagram"/></svg></span></a></li>`
      : `<li>${phHTML("post")}</li>`).join("");
    // About us
    $("#about-hero-media").innerHTML = st.frontImg ? `<img class="phero__img" src="${st.frontImg}" alt="The front of ${esc(st.name)}" />` : phHTML();
    // The store's photos, then a row of number cards (as the wireframe: number, label, a star beside the rating)
    $("#story-photos").hidden = !st.mosaic.length;
    $("#story-photos").innerHTML = st.mosaic.map(m => m ? `<img src="${m}" alt="" loading="lazy" />` : phHTML()).join("");
    $("#about-stats").innerHTML = st.stats.map(x => `<li class="stat"><p class="stat__n">${esc(x.n)}${x.star ? '<svg aria-hidden="true"><use href="#i-star"/></svg>' : ""}</p><p class="stat__l">${esc(x.l)}</p></li>`).join("");
    $("#about-stats").style.setProperty("--n", st.stats.length || 1);
    $("#about-stats").hidden = !st.stats.length;
    // Visit band map: the store's own pin
    $("#visit-map").innerHTML = `<iframe title="Map of ${esc(st.ccName)}" src="https://maps.google.com/maps?q=${st.lat},${st.lng}&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
    $$("[data-hours]").forEach(el => { el.innerHTML = hoursListHTML(st); });
    $$("[data-tel]").forEach(a => { a.href = `tel:${st.phone.replace(/[^\d+]/g, "")}`; a.setAttribute("aria-label", "Call the store, " + st.phone); });
    ["#ftr-directions", "#about-directions", "#visit-directions"].forEach(sel => { $(sel).href = `https://www.google.com/maps/search/?api=1&query=${st.lat},${st.lng}`; });
    $("#reviews").scrollLeft = 0;
    renderAreas(st);
    renderWork(st);
    renderBooking(st);
  }

  const bookLink = (a, q) => { a.dataset.q = q; if (current) a.href = `#/${current}/book?${q}`; };

  /* ---------- Our work (#2248) ---------- */
  // Sample projects (the wireframe's examples), only for ranges the store sells, set in its real suburbs, until stores send real jobs.
  // Photos are samples too (carpetcourt.com.au and the Design file). There are no real "before" photos, so Before is the same photo, faded (.is-before)
  const PROJECTS = [
    { id: "bedroom-carpet", img: SP + "home/hero-4-windows.webp", cat: "Carpet", t: "Bedroom carpet refresh", rooms: "3 bedrooms and hallway", story: "The customer wanted something soft and quiet for the kids' rooms. They chose a nylon twist pile in a warm grey, and the rooms feel cosier and calmer now." },
    { id: "family-carpet", img: SP + "d-social-tile.png", cat: "Carpet", t: "Family room carpet", rooms: "Living room and stairs", story: "A busy family room that needed a hard-wearing carpet. A loop pile in a mid tone hides everyday wear and runs up the stairs in one piece." },
    { id: "hybrid-open-plan", img: SP + "d-social-tile4.png", cat: "Hybrid", t: "Open-plan hybrid upgrade", rooms: "Kitchen, dining and living", story: "One floor through the whole open-plan area, waterproof for the kitchen and quiet underfoot for the living room." },
    { id: "timber-living", img: SP + "d-social-tile1.png", cat: "Timber", t: "Engineered timber living area", rooms: "Living and dining", story: "Natural oak boards to warm up a bright living and dining room, finished with a matching skirting." },
    { id: "laminate-rental", img: SP + "d-social-tile5.png", cat: "Laminate", t: "Rental-ready laminate", rooms: "Living, hallway and bedrooms", story: "A durable, easy-care floor to get an investment property ready for new tenants quickly." },
    { id: "vinyl-wet", img: SP + "home/cat-flooring.webp", cat: "Vinyl", t: "Laundry and bathroom vinyl", rooms: "Laundry and 2 bathrooms", story: "Water-resistant planks for the wet areas, with a stone look that's easy to keep clean." },
    { id: "blinds-rollers", img: SP + "d-image2.png", cat: "Blinds", t: "Block-out rollers throughout", rooms: "9 windows", story: "Block-out roller blinds for better sleep in the bedrooms and less glare in the living areas." },
    { id: "curtains-sheer", img: SP + "d-image.png", cat: "Curtains", t: "Sheer and block-out curtains", rooms: "Living room and main bedroom", story: "Layered sheers and block-out curtains for privacy by day and darkness at night." },
    { id: "rug-living", img: SP + "d-image1.png", cat: "Rugs", t: "Living room rug styling", rooms: "Lounge room", story: "A large wool-blend rug to anchor the lounge and soften a hard floor." },
  ];
  const WORK_CATS = ["Carpet", "Hybrid", "Timber", "Laminate", "Vinyl", "Blinds", "Curtains", "Rugs"];
  let workList = [], workCat = "all", workSel = null, workStore = null;
  function renderWork(st) {
    workStore = st;
    const sells = (c) => c === "Blinds" || c === "Curtains" ? st.services.includes("Curtains & Blinds") : st.services.includes(c);
    const areas = st.areas.length ? st.areas : [st.suburb];
    workList = PROJECTS.filter(p => sells(p.cat)).map((p, i) => ({ ...p, suburb: areas[(i * 7 + 2) % areas.length] }));
    const cats = WORK_CATS.filter(c => workList.some(p => p.cat === c));
    const nIn = (c) => c === "all" ? workList.length : workList.filter(p => p.cat === c).length;
    $("#work-filters").innerHTML = [["all", "All"], ...cats.map(c => [c, c])].map(([k, l]) => `<button type="button" class="filter" data-cat="${k}" aria-pressed="false">${l}<span class="filter__n" aria-label=", ${nIn(k)} project${nIn(k) === 1 ? "" : "s"}">${nIn(k)}</span></button>`).join("");
    // Same-size cards: the photo is a small before/after (the line follows the pointer only over the photo), the words and the link sit under it
    $("#projects").innerHTML = workList.map(p => `<li class="pcard" data-id="${p.id}" data-cat="${p.cat}"><div class="pcard__pics" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy" draggable="false" /><img class="is-before" src="${p.img}" alt="" loading="lazy" draggable="false" /><span class="pcard__line"><span class="pcard__knob"><svg><use href="#i-caret-left"/></svg><svg><use href="#i-caret-right"/></svg></span></span><span class="compare__tag compare__tag--before">Before</span><span class="compare__tag compare__tag--after">After</span></div><div class="pcard__body"><p class="pcard__cat">${p.cat} · ${esc(p.suburb)}</p><h3 class="pcard__t">${p.t}</h3><p class="pcard__d">${p.rooms}</p><button type="button" class="pcard__go" data-action="show-project" data-id="${p.id}" aria-label="Compare with slider: ${p.t}">Compare with slider<svg class="i20" aria-hidden="true"><use href="#i-arrow-up"/></svg></button><p class="pcard__on"><svg class="i20" aria-hidden="true"><use href="#i-check"/></svg>Showing above</p></div></li>`).join("");
    const hp = workList.find(p => p.id === "hybrid-open-plan") || workList[1] || workList[0];
    $("#whero-go").hidden = $("#whero-pair").hidden = !hp;
    if (hp) {
      $("#whero-go").dataset.id = hp.id;
      $("#whero-pair").innerHTML = `<img class="hero__img" src="${hp.img}" alt="Before and after: ${esc(hp.t.toLowerCase())} (sample photo)" /><img class="hero__img is-before whero__b" src="${hp.img}" alt="" /><span class="whero__line" aria-hidden="true"></span><span class="compare__tag compare__tag--before">Before</span><span class="compare__tag compare__tag--after">After</span>`;
    }
    workCat = "all"; workSel = null;
    setWorkCat("all", null);
  }
  const WORK_FIRST = 12; // projects shown before "Show more": three rows of four (Matt's frame)
  let workAll = false;
  function setWorkCat(cat, projectId, all = false) {
    if (!workStore) return;
    workAll = all;
    if (cat !== "all" && !workList.some(p => p.cat === cat)) cat = "all";
    workCat = cat;
    $$("#work-filters .filter").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    const tiles = $$("#projects .pcard");
    let n = 0;
    tiles.forEach(li => { const fits = cat === "all" || li.dataset.cat === cat; li.hidden = !fits || (++n > WORK_FIRST && !all); });
    $("#proj-count").textContent = n > WORK_FIRST && !all ? `${WORK_FIRST} of ${n} projects` : `${n} project${n === 1 ? "" : "s"}`;
    const more = $("#projects-more");
    more.hidden = n <= WORK_FIRST; more.setAttribute("aria-expanded", String(all));
    more.textContent = all ? "Show fewer" : `Show ${n - WORK_FIRST} more project${n - WORK_FIRST === 1 ? "" : "s"}`;
    // The category bar sits above the slider (Matt, 18 Dec): a category shows its first project there, unless the one showing is already in it
    const inCat = (p) => cat === "all" || p.cat === cat;
    const pick = workList.find(p => p.id === projectId) || workList.find(p => p.id === workSel && inCat(p)) || workList.find(inCat);
    showProject(pick ? pick.id : null, false);
  }
  function showProject(id, scroll) {
    const p = workList.find(x => x.id === id);
    workSel = p ? p.id : null;
    $(".feature").hidden = !p;
    $$("#projects .pcard").forEach(li => li.classList.toggle("is-on", li.dataset.id === workSel));
    if (!p) return;
    $("#proj-tag").textContent = `Featured · ${p.cat}`;
    $("#proj-t").textContent = p.t;
    $("#proj-story").textContent = p.story;
    $("#proj-facts").innerHTML = [["Suburb", p.suburb], ["Rooms", p.rooms], ["Product", "Product name"], ["Completed", "Month 20XX"]].map(([k, v]) => `<div class="fact"><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    bookLink($("#proj-book"), `for=${encodeURIComponent(p.cat)}`);
    [["before", "Before"], ["after", "After"]].forEach(([k, l]) => { const im = $(`.compare__${k}`); im.src = p.img; im.alt = `${l}: ${p.t.toLowerCase()} (sample photo)`; });
    setPos(50);
    const base = location.hash.split("?")[0];
    if (base.endsWith("/work")) history.replaceState(null, "", `${base}?cat=${encodeURIComponent(workCat)}&project=${p.id}`);
    if (scroll) $("#compare").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  // Before/after slider: drag the image, use the arrow keys on the slider, or the three view buttons
  const cmp = $("#compare"), range = $("#compare-range");
  function setPos(v, anim) {
    v = Math.max(0, Math.min(100, Number(v)));
    cmp.classList.toggle("is-anim", !!anim);
    cmp.style.setProperty("--pos", v + "%"); range.value = v;
    // At either end only that photo and its label show
    cmp.classList.toggle("is-before-only", v >= 98); cmp.classList.toggle("is-after-only", v <= 2);
    $$(".compare__btns [data-pos]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.pos) === v)));
  }
  range.addEventListener("input", () => setPos(range.value));
  $(".compare__btns").addEventListener("click", e => { const b = e.target.closest("[data-pos]"); if (b) setPos(b.dataset.pos, true); });
  // Project cards: the line follows the mouse (or a finger dragged sideways) over the photo only; leaving it, the line goes back to the middle. A click on the photo opens the project in the slider
  const projects = $("#projects");
  let downX = null;
  const cardPos = (pics, v) => { pics.style.setProperty("--pos", v + "%"); pics.classList.toggle("is-after-only", v < 22); pics.classList.toggle("is-before-only", v > 78); };
  projects.addEventListener("pointermove", e => { const t = e.target.closest(".pcard__pics"); if (!t) return; const r = t.getBoundingClientRect(); t.classList.add("is-live"); cardPos(t, Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100))); });
  projects.addEventListener("pointerout", e => { const t = e.target.closest(".pcard__pics"); if (t && e.pointerType === "mouse" && !t.contains(e.relatedTarget)) { t.classList.remove("is-live"); cardPos(t, 50); } });
  projects.addEventListener("pointerdown", e => { downX = e.clientX; });
  projects.addEventListener("click", e => { const t = e.target.closest(".pcard__pics"); if (t && (downX === null || Math.abs(e.clientX - downX) < 6)) showProject(t.closest(".pcard").dataset.id, true); });
  $("#work-filters").addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (b) setWorkCat(b.dataset.cat, null); });
  $("#projects-more").addEventListener("click", () => {
    const all = !workAll; setWorkCat(workCat, null, all);
    if (all) { const p = $$("#projects .pcard").filter(li => !li.hidden)[WORK_FIRST]; if (p) $(".pcard__go", p).focus({ preventScroll: true }); } // keyboard goes on with the first new project
    else if ($("#all-projects").getBoundingClientRect().top < 0) $("#all-projects").scrollIntoView({ block: "start" });
  });


  /* ---------- Areas we service (#2247) ---------- */
  // Sample partnerships (the wireframe's examples), placed in the store's real suburbs, until stores send their own
  // Sample photos from Unsplash (free licence), in card order: Kiros Amin, Tlou Manamela, Sebastian Mark, Jason Ng, Srinivas Silwer, Jonathan Borba, Ismael Paramo
  const unsplash = (id, w = 1000) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
  const PARTNERS = [
    { major: true, c: "Sport", t: "Local football club", img: "1777177163385-b4408a941bd3", d: "Jersey sponsor and ground signage for junior and senior teams." },
    { c: "Sport", t: "Junior netball club", img: "1729963421538-31c333335b3c", d: "Player of the match awards every Saturday of the season." },
    { c: "Schools", t: "Primary school fete", img: "1631179234473-f48fedffed9a", d: "Raffle prizes and a library reading nook refit." },
    { c: "Events", t: "Community markets", img: "1757609907613-57c5ad21f12a", d: "Monthly market stall and a kids' activity tent." },
    { c: "Sport", t: "Cricket club", img: "1770681674108-db6428ea7ab5", d: "Training gear and the end-of-season awards night." },
    { c: "Events", t: "Local festival", img: "1757927936686-de42a18234bc", d: "Festival partner with a styled lounge area." },
    { c: "Charity", t: "Local charity", img: "1628717341663-0007b0ee2597", d: "Team volunteer days and donated flooring for a community space." },
  ];
  let areaSel = null, areaStore = null, partnerFilter = "all";
  // Spread the sample partners over different suburbs, also for stores with only a few; the major partner is in the store's own suburb
  const partnerAt = (st, i) => {
    const n = st.areas.length; if (!n || (PARTNERS[i].major && st.areas.includes(st.suburb))) return st.suburb;
    const step = [5, 3, 7].find(k => (n % k ? n : n / k) >= Math.min(n, 7)) || 1;
    return st.areas[(i * step + 3) % n];
  };
  const partnersIn = (st) => PARTNERS.reduce((m, p, i) => { const s = partnerAt(st, i); (m[s] = m[s] || []).push(p); return m; }, {});
  // Regions, as the wireframe ("Tomaree Peninsula"). Staging has no regions, so the example store's are set here by its suburbs' real locations.
  // Other stores, and any suburb missing here, fall under "<Store suburb> and surrounds" until the stores' regions are in the data
  const REGIONS = {
    "south-melbourne": [
      ["Port Phillip", ["Albert Park", "Garden City", "Middle Park", "Port Melbourne", "South Melbourne", "St Kilda", "St Kilda South", "St Kilda West"]],
      ["Melbourne City", ["Docklands", "East Melbourne", "Hotham Hill", "Melbourne", "South Wharf", "Southbank", "St Kilda Road Central", "St Kilda Road Melbourne", "West Melbourne"]],
      ["Prahran and Windsor", ["Prahran", "Prahran East", "Windsor"]],
      ["Footscray, Yarraville and surrounds", ["Brooklyn", "Footscray", "Kingsville", "Maidstone", "Seddon", "Seddon West", "Tottenham", "West Footscray", "Yarraville", "Yarraville West"]],
      ["Williamstown, Newport and surrounds", ["Newport", "South Kingsville", "Spotswood", "Williamstown", "Williamstown North"]],
    ],
  };
  function regionsOf(st) {
    const left = new Set(st.areas), out = (REGIONS[st.id] || []).map(([l, subs]) => [l, st.areas.filter(s => subs.includes(s) && left.delete(s))]);
    if (left.size) out.push([`${st.suburb} and surrounds`, [...left]]);
    // The store's own suburb comes first in its group, as the wireframe; the rest stay A–Z
    return out.filter(([, s]) => s.length).map(([l, s]) => [l, s.includes(st.suburb) ? [st.suburb, ...s.filter(x => x !== st.suburb)] : s]);
  }
  function renderAreas(st) {
    areaStore = st;
    // Two rows of real suburbs moving in opposite directions; each row is doubled so the loop is seamless (the copy is hidden from screen readers and the keyboard)
    const rows = [st.areas.filter((_, i) => i % 2 === 0), st.areas.filter((_, i) => i % 2 === 1)].filter(r => r.length);
    $("#zhero-rows").hidden = !rows.length;
    $("#zhero-rows").innerHTML = rows.map((r, ri) => {
      let set = r; while (set.length < 12) set = set.concat(r);
      const chip = (a, copy) => `<li${copy ? ' aria-hidden="true"' : ""}><button type="button" class="zchip" data-action="pick-suburb" data-suburb="${esc(a)}"${copy ? ' tabindex="-1"' : ""}><svg class="i20"><use href="#i-pin"/></svg>${esc(a)}</button></li>`;
      return `<div class="zrow${ri ? " zrow--rev" : ""}" style="--dur:${set.length * 4}s"><div class="zrow__track"><ul class="zrow__set" role="list">${set.map((a, i) => chip(a, i >= r.length)).join("")}</ul><ul class="zrow__set" role="list" aria-hidden="true">${set.map(a => chip(a, true)).join("")}</ul></div></div>`;
    }).join("");
    const has = st.areas.length > 0;
    $(".finder").classList.toggle("is-empty", !has);
    $("#suburb-none").hidden = has;
    // Suburb pills grouped by region, as the wireframe; an icon and number show how many local partners are there (named in its tooltip, and on the suburb's card)
    const pt = partnersIn(st);
    // Mobile: with more than one region each is a row that opens and closes (the picked suburb's starts open), and a long one shows 12 suburbs, then "Show all". Desktop shows everything
    const groups = regionsOf(st);
    $("#suburbs").innerHTML = groups.map(([label, inG]) => {
      return `<div class="subs__g" role="group" aria-label="${esc(label)}"><p class="subs__h">${groups.length > 1 ? `<button type="button" class="subs__tg" aria-expanded="true">${esc(label)}<span class="subs__n">${inG.length}</span><svg class="i20" aria-hidden="true"><use href="#i-caret-right"/></svg></button>` : esc(label)}</p><ul class="subs__l" role="list">${inG.map(s => { const n = (pt[s] || []).length; return `<li><button type="button" class="chip sub" aria-pressed="false" data-suburb="${esc(s)}">${esc(s)}${n ? `<span class="sub__n" role="img" aria-label="${n} local partner${n === 1 ? "" : "s"}" title="${n} local partner${n === 1 ? "" : "s"}"><svg aria-hidden="true"><use href="#i-handshake"/></svg>${n}</span>` : ""}</button></li>`; }).join("")}</ul>${inG.length > 12 ? `<button type="button" class="link subs__all">Show all ${inG.length} suburbs</button>` : ""}</div>`;
    }).join("");
    $$("#suburbs .subs__g").forEach(g => openRegion(g, false));
    regionsForScreen();
    $("#nominate-suburb").innerHTML = `<option value="">Choose a suburb</option>` + st.areas.map(a => `<option>${esc(a)}</option>`).join("");
    const pick = (i) => partnerAt(st, i);
    const mi = PARTNERS.findIndex(p => p.major), major = PARTNERS[mi];
    $("#major").dataset.c = major.c;
    $("#major-img").src = unsplash(major.img, 1600);
    $("#major-tag").textContent = `Major partner · ${pick(mi)}`;
    $("#major-see").hidden = !has; $("#major-see").dataset.suburb = pick(mi); $("#major-see span").textContent = `See ${pick(mi)} on the service map`;
    $("#partners").innerHTML = PARTNERS.map((p, i) => p.major ? "" : `<li class="partner" data-c="${p.c}"><img class="partner__img" src="${unsplash(p.img)}" alt="Sample photo: ${p.t.toLowerCase()}" loading="lazy" /><span class="partner__cat">${p.c}</span><div class="partner__body"><h3 class="partner__t">${p.t}</h3><p class="partner__d">${p.d}</p><button type="button" class="partner__pin" data-action="pick-suburb" data-suburb="${esc(pick(i))}" aria-label="Show ${esc(pick(i))} on the map"><svg class="i20"><use href="#i-pin"/></svg>${esc(pick(i))}</button></div></li>`).join("");
    const home = st.areas.includes(st.suburb) ? st.suburb : st.areas[0];
    setPartnerFilter("all");
    selectSuburb(home || null, false);
  }
  function openRegion(g, open) {
    const b = $(".subs__tg", g); if (!b) return;
    g.classList.toggle("is-closed", !open); b.setAttribute("aria-expanded", String(open || !mobile.matches));
  }
  // Desktop: every region is open and its name is not a button to tab to
  function regionsForScreen() { $$("#suburbs .subs__tg").forEach(b => { b.disabled = !mobile.matches; b.setAttribute("aria-expanded", String(!mobile.matches || !b.closest(".subs__g").classList.contains("is-closed"))); }); }
  mobile.addEventListener("change", regionsForScreen);
  function selectSuburb(name, scroll) {
    const st = areaStore; if (!st) return;
    if (name && !st.areas.includes(name)) name = null;
    areaSel = name;
    $$("#suburbs .sub").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.suburb === name)));
    const on = name && $$("#suburbs .sub").find(b => b.dataset.suburb === name);
    if (on) { const g = on.closest(".subs__g"); openRegion(g, true); if ($$(".sub", g).indexOf(on) > 11) g.classList.add("is-all"); }
    const card = $("#area-card"); card.hidden = !name; $("#area-map").hidden = !name;
    if (!name) return;
    $("#area-name").textContent = name;
    $("#area-line").textContent = `We visit homes across ${name} with ${st.offerLine}.`;
    const mine = partnersIn(st)[name] || [], box = $("#area-partners");
    box.hidden = !mine.length;
    box.innerHTML = `<p class="area-card__ph">Local partners in ${esc(name)}</p>` + mine.slice(0, 2).map(p => `<div class="lp"><img src="${unsplash(p.img)}" alt="" loading="lazy" /><div><p class="lp__t">${p.t}</p><p class="lp__c">${p.major ? "Major partner · " : ""}${p.c}</p></div></div>`).join("") + (mine.length > 2 ? `<p class="lp__c">and ${mine.length - 2} more below</p>` : "");
    const b = $("#area-book"); b.textContent = `Get a quote in ${name}`; bookLink(b, `suburb=${encodeURIComponent(name)}`);
    const src = `https://maps.google.com/maps?q=${encodeURIComponent(`${name} ${st.state} Australia`)}&z=13&output=embed`;
    const map = $("#area-map");
    if (map.dataset.src !== src) { map.dataset.src = src; map.innerHTML = `<iframe src="${src}" title="Map of ${esc(name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`; }
    // Keep the suburb in the address so a refresh or a shared link opens the same suburb
    const base = location.hash.split("?")[0];
    if (base.endsWith("/areas")) history.replaceState(null, "", `${base}?suburb=${encodeURIComponent(name)}`);
    if (scroll) (mobile.matches ? $(".finder__side") : card).scrollIntoView({ behavior: "smooth", block: mobile.matches ? "start" : "nearest" });
  }
  function setPartnerFilter(f) {
    partnerFilter = f;
    $$("#community-filters .filter").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
    const cards = $$("#partners .partner");
    $("#major").hidden = !(f === "all" || $("#major").dataset.c === f);
    cards.forEach(p => { p.hidden = !(f === "all" || p.dataset.c === f); });
    $("#partners").scrollLeft = 0;
    $("#partners-empty").hidden = cards.some(p => !p.hidden);
    sliders.forEach(u => u());
  }
  $("#suburbs").addEventListener("click", e => {
    const tg = e.target.closest(".subs__tg"), all = e.target.closest(".subs__all");
    if (tg) { const g = tg.closest(".subs__g"); openRegion(g, g.classList.contains("is-closed")); return; }
    if (all) { const g = all.closest(".subs__g"); g.classList.add("is-all"); $$(".sub", g)[12].focus({ preventScroll: true }); return; }
    const b = e.target.closest(".sub"); if (b) selectSuburb(b.dataset.suburb, mobile.matches);
  });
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

  /* ---------- Where would you like to start? (Home, About us, Areas): the page's own card is left out ---------- */
  const START = { home: ["Where would you like to start?", ""], about: ["What's next?", "team"], areas: ["What's next?", "suburb"] };
  function renderStart(page) {
    const p = START[page]; if (!p) return;
    $("#start-t").textContent = p[0];
    $$("#start .next").forEach(n => { n.hidden = n.dataset.next === p[1]; });
  }

  /* ---------- Routing (#/<store-id>/, #/<store-id>/about, /areas, /work) ---------- */
  const PAGES = { "": "home", about: "about", areas: "areas", work: "work", book: "book" };
  const TITLES = { home: "Home", about: "About us", areas: "Areas we service", work: "Our work", book: "Book a measure and quote" };
  let lastPage = null;
  function route() {
    const [path, query = ""] = location.hash.replace(/^#\/?/, "").split("?");
    const [id, key = ""] = path.split("/");
    if (!id) { location.replace(`#/${DEFAULT_STORE}/`); return; }
    const st = storeData(id);
    closeMenu(false);
    document.body.classList.toggle("is-nostore", !st);
    // Prototype: back to the store page that "Full store details" was clicked on (an unknown store goes to the store list)
    $("#back-link").href = st ? `../store-pages/#/store/${st.id}` : "../store-pages/#/stores"; $("#back-link").textContent = st ? "Back to store page" : "Find a store";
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
    // Left the booking page after a booking or request was sent: the next visit starts a new one (a refresh keeps the thank-you)
    if (lastPage === "book" && page !== "book" && bk.done) { bk = fresh(); bkSave(); }
    lastPage = page;
    $$("[data-href]").forEach(a => { a.href = `#/${st.id}/${a.dataset.href === "home" ? "" : a.dataset.href}${a.dataset.q ? "?" + a.dataset.q : ""}`; });
    const view = page;
    document.body.dataset.page = page; // CSS: the footer edge follows the section above it
    $$(".view").forEach(v => { v.hidden = v.dataset.view !== view; });
    // Reviews (Home and About us), Start (not on Our work) and Follow us (every page) are one section each: move them into the open page's slot
    $$("[data-shared]").forEach(sec => { const slot = $(`.view[data-view="${view}"] template[data-slot="${sec.dataset.shared}"]`); if (slot) slot.after(sec); });
    renderStart(page);
    $$("[data-nav]").forEach(a => {
      if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = `${TITLES[page]}: ${st.name}`;
    if (page === "book") openBookPage(new URLSearchParams(query));
    if (page === "work") { const q = new URLSearchParams(query); setWorkCat(q.get("cat") || workCat, q.get("project")); }
    if (page === "about") renderTeam(Math.max(1, Math.min(40, Number(new URLSearchParams(query).get("team")) || 4)));
    if (page === "areas") { const s = new URLSearchParams(query).get("suburb"); selectSuburb(st.areas.includes(s) ? s : areaSel, false); } // again now the page is visible, so the list scrolls to it
    if (route.ran) { window.scrollTo(0, 0); $("#app").focus({ preventScroll: true }); }
    route.ran = true;
    sliders.forEach(u => u());
    // From a start card: go straight to the team or the suburb finder instead of the top of the page
    const to = { team: ".team-sect", finder: "#finder" }[new URLSearchParams(query).get("to")];
    if (to && $(to).offsetParent) $(to).scrollIntoView({ behavior: "instant", block: "start" });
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

  /* ---------- Book a measure and quote (#2245): its own page, as Matt's frame (18 Dec), two tabs at the top of the form card (May, 23 Dec) ----------
     Four numbered steps. Fields are the CC Style Guide Text Input and Select Field (light grey, no border) with a label above.
     What's typed is kept per store for the browser session. Two versions (May, 23 Dec, from the 17 Dec popup screens):
     a store with an online diary books a day and an exact time ("You're booked in"); a store without one takes a request
     and a best time to call ("Thanks, we've got your request"). Days are the store's real open days; times are SAMPLE.
     Nothing is sent. */
  const bookView = $('.view[data-view="book"]');
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const QUOTE_CATS = ["Carpet", "Hybrid", "Timber", "Laminate", "Vinyl", "Blinds", "Curtains and shutters", "Rugs"];
  const PARTS = [["morning", "Morning", "8am to 12pm"], ["afternoon", "Afternoon", "12pm to 4pm"], ["late", "Late afternoon", "4pm to 6pm"]];
  const ROOMS = ["1 room", "2 rooms", "3 rooms", "4 rooms", "5 or more rooms", "Whole home"];
  const PTYPES = ["House", "Townhouse", "Apartment or unit", "Holiday home", "Rental or investment"];
  const WHEN = ["As soon as possible", "In the next month", "In 1 to 3 months", "Just getting ideas"];
  const HOLIDAYS = ["12-25", "12-26", "01-01", "01-26"]; // national public holidays on fixed dates: no visits (the stores' own holiday hours aren't on staging)
  const DAYS_SHOWN = 6, DAY_PAGES = 4; // six open days at a time, about a month ahead
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fromIso = (v) => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
  const dow = (d) => (d.getDay() + 6) % 7;
  const dLong = (v) => { const d = fromIso(v); return `${DAY_FULL[dow(d)]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
  const icon = (id, cls = "i20") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const CALL = ["Any time", ...PARTS.map(([, t, h]) => `${t}, ${h}`)]; // best time to call, for stores without a diary
  const SLOTS = [480, 540, 630, 720, 780, 870, 960]; // sample visit times: 8:00, 9:00, 10:30am, 12:00, 1:00, 2:30, 4:00pm
  const hashStr = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }; // as store-pages/data.js
  const fmtTime = (m) => { const h = Math.floor(m / 60), h12 = ((h + 11) % 12) + 1; return `${h12}:${String(m % 60).padStart(2, "0")}${h < 12 ? "am" : "pm"}`; };
  let bk = null, bkStore = null, dayPage = 0, dayGone = false;
  const fresh = () => ({ v: 6, done: false, want: [], address: "", suburb: "", postcode: "", rooms: ROOMS[0], ptype: PTYPES[0], whenDone: WHEN[0], mode: "book", doneMode: "book", day: null, time: null, callTime: CALL[0], cbDay: "Any day", first: "", last: "", mobile: "", email: "", notes: "", news: false });
  const bkKey = () => "cc-book-" + bkStore.id;
  function bkSave() { try { sessionStorage.setItem(bkKey(), JSON.stringify(bk)); } catch (err) { /* private mode: kept in memory only */ } }
  function bkLoad() { try { bk = JSON.parse(sessionStorage.getItem(bkKey())); } catch (err) { bk = null; } if (!bk || bk.v !== 6) bk = fresh(); }
  function renderBooking(st) {
    bkStore = st; bkLoad();
    $("#bstore-page").href = `../store-pages/#/store/${st.id}`;
    $("#bqantas").hidden = !st.services.includes("Qantas Points");
    // Hero photo: the store's own front (real photos only), else its hero photo, else a grey placeholder
    const img = st.frontImg || st.heroImg;
    $("#book-media").innerHTML = img ? `<img class="hero__img" src="${img}" alt="The front of ${esc(st.name)}" />` : phHTML("hero__img");
    // With an online diary they book a time; without one they send a request and the team calls (same sample flag as Store Details)
    const diary = diaryOn();
    $("#book-t").textContent = diary ? "Book your free measure and quote" : "Request your free measure and quote";
    $("#book-lead").textContent = diary ? st.bookLead : `Tell us a little about your project and the ${st.short} team will call you to arrange a time that suits. They'll come to your home, measure up and give you a written quote.`;
  }
  // Book a measure / Request a call back (May, 23 Dec): tabs switch only the form card; a store without a diary has only the request
  const reqMode = () => !diaryOn() || bk.mode === "request";
  const cbMode = () => diaryOn() && bk.mode === "request"; // the short call back form (stores without a diary keep the longer request)
  // Best day to call: the store's next six open days, whatever its diary says
  function callDays() {
    const out = [], d = new Date(); d.setHours(0, 0, 0, 0);
    for (let k = 1; k <= 30 && out.length < DAYS_SHOWN; k++) { d.setDate(d.getDate() + 1); const h = bkStore.hours[dow(d)]; if (h && h !== "Closed" && !HOLIDAYS.includes(iso(d).slice(5))) out.push(dLong(iso(d))); }
    return ["Any day", ...out];
  }
  function renderTabs() {
    const show = diaryOn() && !bk.done, req = reqMode(), el = $("#bk-tabs");
    el.hidden = !show;
    el.innerHTML = show ? [["book", "Book a measure", "i-ruler"], ["request", "Request a call back", "i-phone"]].map(([m, l, ic]) => { const on = (m === "request") === req; return `<button type="button" class="btab" role="tab" id="bk-tab-${m}" data-mode="${m}" aria-selected="${on}" aria-controls="pane-book" tabindex="${on ? 0 : -1}">${icon(ic)}<span>${l}</span></button>`; }).join("") : "";
    const kind = bk.done ? bk.doneMode : cbMode() ? "callback" : req ? "request" : "book";
    $("#bnext1-t").textContent = kind === "book" ? "You're booked in" : "We call you";
    $("#bnext1-d").textContent = kind === "book" ? "We send a confirmation by SMS and email, and a reminder the day before." : kind === "callback" ? "At the time you picked, to answer your questions and book a visit if you'd like one." : "Usually within one business day, to arrange a day and time.";
  }
  // SAMPLE: about 6 in 7 stores have an online diary, as on Store Details; a store with no opening hours can't
  const hasDiary = () => bkStore.hours.some(h => h && h !== "Closed") && hashStr(bkStore.id) % 7 !== 0;
  const diaryOn = () => hasDiary() && openDays().length > 0; // and at least one free time in the next weeks
  // SAMPLE free times on a day: inside the store's hours, about two in three taken off the list the same way every time
  function timesFor(v) {
    const d = fromIso(v), h = bkStore.hours[dow(d)] || "", [open, close] = h.split("-").map(toMin);
    if (open == null || close == null) return [];
    return SLOTS.filter(t => t >= open && t + 60 <= close && hashStr(bkStore.id + v + t) % 3 !== 0);
  }
  const quoteCats = () => QUOTE_CATS.filter(c => c === "Blinds" || c === "Curtains and shutters" ? bkStore.services.includes("Curtains & Blinds") : bkStore.services.includes(c));
  function openDays() {
    const out = [], d = new Date(); d.setHours(0, 0, 0, 0);
    for (let k = 1; k <= 60 && out.length < DAYS_SHOWN * DAY_PAGES; k++) { d.setDate(d.getDate() + 1); const h = bkStore.hours[dow(d)]; if (h && h !== "Closed" && !HOLIDAYS.includes(iso(d).slice(5)) && timesFor(iso(d)).length) out.push(iso(d)); }
    return out;
  }

  // ----- Pieces of the form: a label above a Style Guide field -----
  const opt = ` <span class="bfield__opt">(optional)</span>`;
  const fieldHTML = (name, label, o = {}) => `<div class="bfield ${o.cls || ""}"><label class="bfield__l" for="bk-${name}">${label}${o.opt ? opt : ""}</label><input class="sg-input" id="bk-${name}" name="${name}" type="${o.type || "text"}"${o.ph ? ` placeholder="${o.ph}"` : ""}${o.ac ? ` autocomplete="${o.ac}"` : ""}${o.im ? ` inputmode="${o.im}"` : ""}${o.list ? ` list="${o.list}"` : ""}${o.max ? ` maxlength="${o.max}"` : ""} value="${esc(bk[name] || "")}" /><p class="bfield__err" id="bk-${name}-err"></p></div>`;
  const selectHTML = (name, label, opts, o = {}) => `<div class="bfield ${o.cls || ""}"><label class="bfield__l" for="bk-${name}">${label}</label><select class="sg-input sg-select" id="bk-${name}" name="${name}">${opts.map(v => `<option${v === bk[name] ? " selected" : ""}>${esc(v)}</option>`).join("")}</select></div>`;
  const stepHd = (n, t, sub, of = 4) => `<legend class="bstep__h"><span class="bstep__n" aria-hidden="true">${n}</span><span><span class="sr">Step ${n} of ${of}: </span>${t}</span></legend>${sub ? `<p class="bstep__sub">${sub}</p>` : ""}`;
  function daysHTML() {
    const all = openDays(), page = all.slice(dayPage * DAYS_SHOWN, dayPage * DAYS_SHOWN + DAYS_SHOWN), last = Math.ceil(all.length / DAYS_SHOWN) - 1;
    return `<div class="bdays" role="group" aria-label="Day">${page.map(v => { const d = fromIso(v), on = bk.day === v; return `<button type="button" class="bday" data-day="${v}" aria-pressed="${on}" aria-label="${dLong(v)}"><span class="bday__w">${DAYS[dow(d)]}</span><span class="bday__d">${d.getDate()}</span><span class="bday__m">${MONTHS[d.getMonth()].slice(0, 3)}</span></button>`; }).join("")}</div>
      <div class="bdays__nav"><button type="button" class="btext" data-daypage="-1"${dayPage <= 0 ? " hidden" : ""}>${icon("i-caret-left")}Earlier days</button><button type="button" class="btext" data-daypage="1"${dayPage >= last ? " hidden" : ""}>Later days${icon("i-caret-right")}</button></div>`;
  }
  function timesHTML() {
    if (!bk.day) return `<p class="btimes__hint">Pick a day to see its free times.</p>`;
    const ts = timesFor(bk.day), groups = [["Morning", ts.filter(t => t < 720)], ["Afternoon", ts.filter(t => t >= 720)]].filter(g => g[1].length);
    return `<div class="btimes" role="group" aria-label="Free times on ${dLong(bk.day)}">${groups.map(([l, list]) => `<div class="btimes__g"><p class="btimes__l">${l}</p><div class="btimes__row">${list.map(t => `<button type="button" class="btime" data-time="${t}" aria-pressed="${bk.time === t}">${fmtTime(t)}</button>`).join("")}</div></div>`).join("")}</div>`;
  }
  // Request a call back (May, 23 Dec): only what the team needs to call back; the home's details are asked on the call or at the visit
  function callbackFormHTML() {
    const tel = bkStore.phone.replace(/[^\d+]/g, "");
    return `<form class="bform" id="bk-form" novalidate>
      <p class="bform__call">Can't wait? Call the ${esc(bkStore.short)} team now on <a href="tel:${tel}">${esc(bkStore.phone)}</a>.</p>
      <fieldset class="bstep" id="bk-want">${stepHd(1, `<span id="bk-want-l">What would you like to talk about?</span>${opt}`, "Pick anything you're thinking about, so the team can be ready.", 3)}
        <div class="bchips" role="group" aria-labelledby="bk-want-l">${quoteCats().map(c => `<button type="button" class="chip bchip" data-chip="want" data-v="${c}" aria-pressed="${bk.want.includes(c)}">${c}</button>`).join("")}</div></fieldset>
      <fieldset class="bstep">${stepHd(2, "Your details", "", 3)}
        <div class="bgrid">${fieldHTML("first", "First name", { ph: "First name", ac: "given-name" })}${fieldHTML("last", "Last name", { ph: "Last name", ac: "family-name" })}${fieldHTML("mobile", "Mobile", { type: "tel", ph: "04XX XXX XXX", ac: "tel", im: "tel" })}${fieldHTML("email", "Email", { type: "email", ph: "you@example.com", ac: "email", opt: true })}
          ${fieldHTML("suburb", "Suburb", { ph: `e.g. ${esc(bkStore.suburb)}`, ac: "address-level2", list: "bk-suburbs" })}${fieldHTML("postcode", "Postcode", { ph: "e.g. 3205", ac: "postal-code", im: "numeric", max: 4 })}</div>
      </fieldset>
      <fieldset class="bstep" id="bk-when">${stepHd(3, "When's best to call?", `The ${esc(bkStore.short)} team will call you then to answer your questions, and book a visit if you'd like one.`, 3)}
        <div class="bgrid">${selectHTML("cbDay", "Best day", callDays())}${selectHTML("callTime", "Best time", CALL)}
          <div class="bfield span2"><label class="bfield__l" for="bk-notes">Anything we should know?${opt}</label><textarea class="sg-input" id="bk-notes" name="notes" rows="3" placeholder="e.g. the look you're after, or questions you have">${esc(bk.notes)}</textarea></div>
        </div>
        <label class="sg-check" for="bk-news"><input id="bk-news" type="checkbox" name="news"${bk.news ? " checked" : ""} /><span>Keep me up to date with Carpet Court offers and inspiration. You can unsubscribe at any time.</span></label>
      </fieldset>
      <div class="bfoot"><p class="bfoot__p">By sending this request you agree to our Privacy Policy. We'll only use your details to call you back.</p><button type="submit" class="btn btn--primary bsend">Request a call back${icon("i-arrow-right")}</button></div>
    </form><datalist id="bk-suburbs">${(bkStore.areas.length ? bkStore.areas : [bkStore.suburb]).map(a => `<option value="${esc(a)}"></option>`).join("")}</datalist>`;
  }
  function bookFormHTML() {
    if (cbMode()) return callbackFormHTML();
    const diary = !reqMode(), tel = bkStore.phone.replace(/[^\d+]/g, "");
    return `<form class="bform" id="bk-form" novalidate>
      <p class="bform__call">Rather talk it through first? Call the ${esc(bkStore.short)} team on <a href="tel:${tel}">${esc(bkStore.phone)}</a>.</p>
      <fieldset class="bstep" id="bk-want">${stepHd(1, `<span id="bk-want-l">What would you like quoted?</span>`, "Choose everything you're thinking about. You can change your mind on the day.")}
        <div class="bchips" role="group" aria-labelledby="bk-want-l">${quoteCats().map(c => `<button type="button" class="chip bchip" data-chip="want" data-v="${c}" aria-pressed="${bk.want.includes(c)}">${c}</button>`).join("")}</div><p class="bfield__err" id="bk-want-err"></p></fieldset>
      <fieldset class="bstep">${stepHd(2, "About your property")}
        <div class="bgrid">
          ${fieldHTML("address", "Street address", { ph: "e.g. 12 Smith Street", ac: "address-line1", cls: "span2" })}
          ${fieldHTML("suburb", "Suburb", { ph: `e.g. ${esc(bkStore.suburb)}`, ac: "address-level2", list: "bk-suburbs" })}${fieldHTML("postcode", "Postcode", { ph: "e.g. 3205", ac: "postal-code", im: "numeric", max: 4 })}
          ${selectHTML("rooms", "Number of rooms", ROOMS)}${selectHTML("ptype", "Property type", PTYPES)}
          ${selectHTML("whenDone", "When do you want it done?", WHEN, { cls: "span2" })}
        </div>
      </fieldset>
      ${diary ? `<fieldset class="bstep" id="bk-when">${stepHd(3, "Pick a day and time", "These are the next days with free times in the store's diary. Each visit takes about an hour.")}
        <div id="bk-days">${daysHTML()}</div><p class="bfield__err" id="bk-day-err">${dayGone ? "The day you picked has passed. Pick another day." : ""}</p>
        <div id="bk-times">${timesHTML()}</div><p class="bfield__err" id="bk-time-err"></p>
      </fieldset>` : `<fieldset class="bstep" id="bk-when">${stepHd(3, "When's best to call?", diaryOn() ? `The ${esc(bkStore.short)} team will call you to talk it through and arrange a day and time.` : `There's no online diary at ${esc(bkStore.short)} yet, so the team will call you to arrange a day and time.`)}
        <div class="bgrid">${selectHTML("callTime", `Best time to call${opt}`, CALL)}</div>
      </fieldset>`}
      <fieldset class="bstep">${stepHd(4, "Your details")}
        <div class="bgrid">${fieldHTML("first", "First name", { ph: "First name", ac: "given-name" })}${fieldHTML("last", "Last name", { ph: "Last name", ac: "family-name" })}${fieldHTML("mobile", "Mobile", { type: "tel", ph: "04XX XXX XXX", ac: "tel", im: "tel" })}${fieldHTML("email", "Email", { type: "email", ph: "you@example.com", ac: "email" })}
          <div class="bfield span2"><label class="bfield__l" for="bk-notes">Anything we should know?${opt}</label><textarea class="sg-input" id="bk-notes" name="notes" rows="3" placeholder="e.g. stairs, pets, access, the look you're after">${esc(bk.notes)}</textarea></div>
        </div>
        <label class="sg-check" for="bk-news"><input id="bk-news" type="checkbox" name="news"${bk.news ? " checked" : ""} /><span>Keep me up to date with Carpet Court offers and inspiration. You can unsubscribe at any time.</span></label>
      </fieldset>
      <div class="bfoot"><p class="bfoot__p">By ${diary ? "booking" : "sending this request"} you agree to our Privacy Policy. We'll only use your details to arrange your measure and quote.</p><button type="submit" class="btn btn--primary bsend">${diary ? "Book my free measure" : "Request my free measure &amp; quote"}${icon("i-arrow-right")}</button></div>
    </form><datalist id="bk-suburbs">${(bkStore.areas.length ? bkStore.areas : [bkStore.suburb]).map(a => `<option value="${esc(a)}"></option>`).join("")}</datalist>`;
  }
  function doneHTML() {
    if (bk.doneMode === "callback") {
      const [part, hrs] = bk.callTime.split(", "), when = [bk.cbDay !== "Any day" && `on ${bk.cbDay}`, hrs && `in the ${part.toLowerCase()} (${hrs})`].filter(Boolean).join(" ");
      const rows = [["Best time to call", `${bk.cbDay} · ${bk.callTime}`], ["Suburb", `${bk.suburb} ${bk.postcode}`], bk.want.length && ["To talk about", list(bk.want)]].filter(Boolean);
      return `<div class="bdone" id="bk-done" tabindex="-1">${icon("i-check-ring", "i48")}<h2 class="bdone__t">Thanks ${esc(bk.first)}, we'll call you soon</h2>
      <p class="bdone__d">The ${esc(bkStore.short)} team will call you on ${esc(bk.mobile)} ${when ? esc(when) : "within one business day"}.${bk.email ? " We'll also send a confirmation by email." : ""}</p>
      <dl class="bdone__l">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      <div class="bacts"><a class="btn btn--primary" href="#/${bkStore.id}/">Back to Home</a><button type="button" class="btn btn--secondary" data-bk="edit">Edit my request</button></div></div>`;
    }
    const booked = bk.doneMode === "book" && !!(bk.day && bk.time != null), where = `${bk.address}, ${bk.suburb} ${bk.postcode}`;
    const rows = [!booked && ["Best time to call", bk.callTime], ["Where", where], bk.want.length && ["To quote", list(bk.want)]].filter(Boolean);
    const dl = `<dl class="bdone__l">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
    const acts = (edit) => `<div class="bacts"><a class="btn btn--primary" href="#/${bkStore.id}/">Back to Home</a><button type="button" class="btn btn--secondary" data-bk="edit">${edit}</button></div>`;
    if (booked) return `<div class="bdone" id="bk-done" tabindex="-1">${icon("i-check-ring", "i48")}<h2 class="bdone__t">You're booked in, ${esc(bk.first)}</h2>
      <p class="bdone__when">${icon("i-calendar")}<span>${dLong(bk.day)}, ${fmtTime(bk.time)}</span></p>
      <p class="bdone__d">Your consultant will visit you in ${esc(bk.suburb)} with samples. We'll send a confirmation by SMS and email, plus a reminder the day before.</p>
      ${dl}${acts("Change my booking")}</div>`;
    return `<div class="bdone" id="bk-done" tabindex="-1">${icon("i-check-ring", "i48")}<h2 class="bdone__t">Thanks ${esc(bk.first)}, we've got your request</h2>
      <p class="bdone__d">The ${esc(bkStore.short)} team will call you on ${esc(bk.mobile)} to arrange a time to visit you in ${esc(bk.suburb)} with samples, usually within one business day. We'll also send a confirmation by email.</p>
      ${dl}${acts("Edit my request")}</div>`;
  }
  const renderPane = () => { $("#pane-book").innerHTML = bk.done ? doneHTML() : bookFormHTML(); renderTabs(); };
  // Arriving on the page: from a project or a suburb that's filled in; a booking that was finished starts again
  function openBookPage(q) {
    if (bk.done && (q.get("for") || q.get("suburb"))) bk = fresh();
    const cat = q.get("for"); if (cat) { const c = quoteCats().find(x => x.toLowerCase().startsWith(cat.toLowerCase())); if (c && !bk.want.includes(c)) bk.want.push(c); }
    const sub = q.get("suburb"); if (sub) bk.suburb = sub;
    if (q.get("tab") === "callback") bk.mode = "request"; // old links to the call back tab
    const all = openDays();
    dayGone = !!bk.day && !all.includes(bk.day) && !bk.done;
    if (dayGone) { bk.day = null; bk.time = null; }
    if (bk.day && bk.time != null && !timesFor(bk.day).includes(bk.time) && !bk.done) bk.time = null;
    if (!bk.done && !callDays().includes(bk.cbDay)) bk.cbDay = "Any day";
    dayPage = bk.day ? Math.floor(all.indexOf(bk.day) / DAYS_SHOWN) : 0;
    bkSave(); renderPane();
    const base = location.hash.split("?")[0]; if (q.toString()) history.replaceState(null, "", base); // the product or suburb is filled in now
  }

  // ----- Checks (only on send; a message goes as soon as it's right) -----
  const RULES = {
    address: v => v ? "" : "Enter your street address",
    suburb: v => v ? "" : "Enter your suburb",
    postcode: v => /^\d{4}$/.test(v) ? "" : "Enter your 4-digit postcode",
    first: v => v ? "" : "Enter your first name",
    last: v => v ? "" : "Enter your last name",
    mobile: v => /^(\+?61|0)4\d{8}$/.test(v.replace(/[\s()-]/g, "")) ? "" : "Enter a 10-digit mobile, e.g. 0412 345 678",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email like name@example.com",
  };
  function showErr(el, msg) {
    const er = $(`#${el.id}-err`); el.closest(".bfield").classList.toggle("is-bad", !!msg); el.setAttribute("aria-invalid", String(!!msg));
    er.textContent = msg; if (msg) el.setAttribute("aria-describedby", er.id); else el.removeAttribute("aria-describedby");
  }
  const groupErr = (id, msg) => { const er = $(`#${id}-err`); if (er) er.textContent = msg; };
  bookView.addEventListener("submit", e => {
    e.preventDefault();
    const form = e.target, bad = [];
    const cb = cbMode();
    if (!cb && quoteCats().length && !bk.want.length) { groupErr("bk-want", "Pick at least one"); bad.push($("[data-chip]", form)); }
    $$("input[id]", form).filter(el => RULES[el.name]).forEach(el => { const v = el.value.trim(), msg = cb && el.name === "email" && !v ? "" : RULES[el.name](v); showErr(el, msg); if (msg) bad.push(el); });
    if ($("#bk-days", form)) { // the day and time sit between the address and the details, so they go in that order
      const at = bad.findIndex(el => ["first", "last", "mobile", "email"].includes(el.name)), add = [];
      if (!bk.day) { groupErr("bk-day", "Pick a day"); add.push($("[data-day]", form)); }
      else if (bk.time == null) { groupErr("bk-time", "Pick a time"); add.push($("[data-time]", form)); }
      bad.splice(at < 0 ? bad.length : at, 0, ...add);
    }
    if (bad.length) { bad[0].focus({ preventScroll: true }); bad[0].scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    bk.done = true; bk.doneMode = cb ? "callback" : reqMode() ? "request" : "book"; dayGone = false; bkSave(); renderPane();
    $("#bk-done").focus({ preventScroll: true });
    $("#bcard").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  bookView.addEventListener("input", e => {
    const el = e.target; if (!el.name || !(el.name in bk)) return;
    bk[el.name] = el.type === "checkbox" ? el.checked : el.value; bkSave();
    if (el.getAttribute("aria-invalid") === "true" && RULES[el.name] && !RULES[el.name](el.value.trim())) showErr(el, "");
  });
  bookView.addEventListener("click", e => {
    const t = e.target;
    const chip = t.closest("[data-chip]"); if (chip) { const v = chip.dataset.v, on = !bk.want.includes(v); bk.want = on ? [...bk.want, v] : bk.want.filter(x => x !== v); chip.setAttribute("aria-pressed", String(on)); bkSave(); if (bk.want.length) groupErr("bk-want", ""); return; }
    const day = t.closest("[data-day]"); if (day) { if (bk.day !== day.dataset.day) bk.time = null; bk.day = day.dataset.day; dayGone = false; bkSave(); $$("[data-day]", bookView).forEach(b => b.setAttribute("aria-pressed", String(b === day))); groupErr("bk-day", ""); $("#bk-times").innerHTML = timesHTML(); return; }
    const tab = t.closest("[data-mode]"); if (tab) { if (bk.mode !== tab.dataset.mode) { bk.mode = tab.dataset.mode; bkSave(); renderPane(); } $(`#bk-tab-${bk.mode}`).focus(); return; }
    const tm = t.closest("[data-time]"); if (tm) { bk.time = Number(tm.dataset.time); bkSave(); $$("[data-time]", bookView).forEach(b => b.setAttribute("aria-pressed", String(b === tm))); groupErr("bk-time", ""); return; }
    const pg = t.closest("[data-daypage]"); if (pg) { dayPage += Number(pg.dataset.daypage); $("#bk-days").innerHTML = daysHTML(); const first = $("[data-day]", bookView); if (first) first.focus(); return; }
    if (t.closest('[data-bk="edit"]')) { bk.done = false; bkSave(); renderPane(); $("[data-chip], input", $("#bk-form")).focus(); }
  });

  document.addEventListener("click", e => {
    const same = e.target.closest("a[href^=\"#/\"]");
    if (same && same.getAttribute("href") === location.hash) { e.preventDefault(); closeMenu(false); window.scrollTo({ top: 0, behavior: "smooth" }); $("#app").focus({ preventScroll: true }); return; }
    const t = e.target.closest("[data-action]");
    if (!t) return;
    if (t.dataset.action === "show-project") { showProject(t.dataset.id, true); range.focus({ preventScroll: true }); }
    if (t.dataset.action === "pick-suburb") { e.preventDefault(); selectSuburb(t.dataset.suburb, false); $("#finder").scrollIntoView({ behavior: "smooth" }); }
    if (t.dataset.action === "to-finder") { e.preventDefault(); $("#finder").scrollIntoView({ behavior: "smooth" }); const on = $('#suburbs .sub[aria-pressed="true"]'); if (on) setTimeout(() => on.focus({ preventScroll: true }), 400); }
  });
  bookView.addEventListener("keydown", e => { // arrow keys move between the two tabs
    const tab = e.target.closest("[data-mode]"); if (!tab || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault(); bk.mode = bk.mode === "request" ? "book" : "request"; bkSave(); renderPane(); $(`#bk-tab-${bk.mode}`).focus();
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    closeMenu(true);
  });

  route();
})();
