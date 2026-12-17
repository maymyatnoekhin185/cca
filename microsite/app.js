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
    // About us: the story photos = storefront + two of the store's photos that aren't Home's hero
    const others = photos.filter(p => p !== hero);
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
      workLead: `Projects from homes around ${suburb}. Drag the slider to compare, or pick a category to see more.`,
      areasHeroImg: storefront || photos[5] || photos[0] || null,
      street: street || suburb,
      aboutLead: `A showroom full of samples in ${suburb}, and a team who come to your home to measure, quote and install.`,
      storyRange: ranges.length ? `Our showroom${street ? " at " + street : ""} has ${list(ranges.map(lc))} to see and touch${areasTotal ? `, and our team visits homes in ${areasTotal} suburbs, from ${areas[0]} to ${areas[areas.length - 1]}` : ""}.` : "",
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
    return `<p class="hours__status${open ? "" : " is-closed"}"><span class="hours__dot"></span>${status}</p><div class="hours__days">${st.hours.map((h, i) => `<div class="hours__row${i === today ? " is-today" : ""}"><span>${DAY_FULL[i]}</span><span${h === "Closed" ? ' class="closed"' : ""}>${h === "Closed" ? "Closed" : esc(h.split(" - ").map(hm).join(" - "))}</span></div>`).join("")}</div><p class="hours__note">Public holiday hours may vary.</p>`;
  }
  const phHTML = (cls) => `<span class="ph ${cls || ""}" role="img" aria-label="Photo coming soon"><svg class="i32"><use href="#i-photo"/></svg></span>`;
  // Sample team photo for the About us hero (the wireframe's "the showroom team"): Gustavo Alves on Unsplash, free licence. No store has sent one yet
  const TEAM_PHOTO = "https://images.unsplash.com/photo-1526560244950-1a3c1ace48f9?w=2000&q=75&auto=format";
  // Team: up to four sit in a row; more than four: arrows and "See all" under the title, and "See all" goes on in rows of four. No names or photos on staging, so sample portraits (a person without one gets the grey placeholder); ?team=14 shows a bigger team
  // Sample portraits from Unsplash (free licence), in order: city_hive, podmatch, wocintechchat, smartins20, raystudiosgh, mikenaboa, ofspace, samuelyongbo, sincerelymedia, vic_online, shraddhavida, dannypostma, litoondev, raystudiosgh
  const FACES = ["1694163343379-7ee728b3bef7", "1746813627978-02ecacd2e572", "1573497161161-c3e73707e25c", "1709912760136-3da61d6f1361", "1666867540898-aaa1993ffabc", "1608229338359-6b4c70e07af7", "1681164314348-1cab4b4eb17f", "1728516687003-58347d3412b3", "1678956446924-a574c39ae7af", "1754926981910-ff527608846c", "1551999695-bc520160d575", "1705645930353-0e335311ef20", "1752853280128-c64fdfc8a099", "1666867936058-de34bfd5b320"];
  const ROLES = ["Store owner", "Flooring consultant", "Window furnishings", "Installer"];
  function renderTeam(n) {
    $("#team").dataset.n = n;
    setTeamAll(false);
    $("#team").innerHTML = Array.from({ length: n }, (_, i) => `<li class="member">${FACES[i] ? `<img class="member__ph" src="https://images.unsplash.com/photo-${FACES[i]}?w=560&h=700&fit=crop&crop=faces&q=75&auto=format" alt="Sample photo: ${ROLES[i < 4 ? i : 1 + (i - 4) % 3].toLowerCase()}" loading="lazy" />` : `<span class="ph member__ph" role="img" aria-label="Team member photo coming soon"><svg class="i48"><use href="#i-person"/></svg></span>`}<p class="member__n">Team member</p><p class="member__r">${i < 4 ? ROLES[i] : ROLES[1 + (i - 4) % 3]}</p></li>`).join("");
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
    $("#google-link").href = `https://www.google.com/search?q=${encodeURIComponent(st.name + " reviews")}`;
    $("#posts").innerHTML = Array.from({ length: 6 }, (_, i) => st.posts[i]
      ? `<li><a class="post" href="https://www.instagram.com/carpetcourtau/" target="_blank" rel="noopener" aria-label="Open Carpet Court on Instagram"><img src="${st.posts[i]}" alt="" loading="lazy" /><span class="post__hover"><svg class="i32"><use href="#i-instagram"/></svg></span></a></li>`
      : `<li>${phHTML("post")}</li>`).join("");
    // About us
    $("#about-hero-media").innerHTML = `<img class="phero__img" src="${TEAM_PHOTO}" alt="Sample photo: the showroom team" />`;
    // The store's photos, then a row of number cards (as the wireframe: number, label, a star beside the rating)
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
    $("#work-filters").innerHTML = [["all", "All"], ...cats.map(c => [c, c])].map(([k, l]) => `<button type="button" class="filter" data-cat="${k}" aria-pressed="false">${l}</button>`).join("");
    // Same-size cards: the photo is a small before/after (the line follows the pointer only over the photo), the words and the link sit under it
    $("#projects").innerHTML = workList.map(p => `<li class="pcard" data-id="${p.id}" data-cat="${p.cat}"><div class="pcard__pics" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy" draggable="false" /><img class="is-before" src="${p.img}" alt="" loading="lazy" draggable="false" /><span class="pcard__line"><span class="pcard__knob"><svg><use href="#i-caret-left"/></svg><svg><use href="#i-caret-right"/></svg></span></span><span class="compare__tag compare__tag--before">Before</span><span class="compare__tag compare__tag--after">After</span></div><div class="pcard__body"><p class="pcard__cat">${p.cat} · ${esc(p.suburb)}</p><h3 class="pcard__t">${p.t}</h3><p class="pcard__d">${p.rooms}</p><button type="button" class="pcard__go" data-action="show-project" data-id="${p.id}" aria-label="Compare with slider: ${p.t}">Compare with slider<svg class="i20" aria-hidden="true"><use href="#i-arrow-up"/></svg></button><p class="pcard__on"><svg class="i20" aria-hidden="true"><use href="#i-check"/></svg>Showing above</p></div></li>`).join("");
    const hp = workList.find(p => p.id === "hybrid-open-plan") || workList[1] || workList[0];
    $("#whero-go").hidden = $("#whero-pair").hidden = !hp;
    if (hp) {
      $("#whero-go").dataset.id = hp.id;
      $("#whero-pair").innerHTML = [["after", "After"], ["before", "Before"]].map(([k, l]) => `<span class="whero__${k}"><img${k === "before" ? ' class="is-before"' : ""} src="${hp.img}" alt="${l}: ${esc(hp.t.toLowerCase())} (sample photo)" /><span class="compare__tag compare__tag--${k}">${l}</span></span>`).join("");
    }
    workCat = "all"; workSel = null;
    setWorkCat("all", null);
  }
  const WORK_FIRST = 6; // projects shown before "Show more"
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
    // The big before and after above stays as it is while filtering; it changes only when a project is picked
    const pick = workList.find(p => p.id === projectId) || workList.find(p => p.id === workSel) || workList.find(p => cat === "all" || p.cat === cat);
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
    $("#proj-book").dataset.for = p.cat;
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
    const b = $("#area-book"); b.textContent = `Get a quote in ${name}`; b.dataset.suburb = name;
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
  const PAGES = { "": "home", about: "about", areas: "areas", work: "work" };
  const TITLES = { home: "Home", about: "About us", areas: "Areas we service", work: "Our work" };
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
    $$("[data-href]").forEach(a => { a.href = `#/${st.id}/${a.dataset.href === "home" ? "" : a.dataset.href}${a.dataset.q ? "?" + a.dataset.q : ""}`; });
    const view = page;
    $$(".view").forEach(v => { v.hidden = v.dataset.view !== view; });
    // Reviews (Home and About us), Start (not on Our work) and Follow us (every page) are one section each: move them into the open page's slot
    $$("[data-shared]").forEach(sec => { const slot = $(`.view[data-view="${view}"] template[data-slot="${sec.dataset.shared}"]`); if (slot) slot.after(sec); });
    renderStart(page);
    $$("[data-nav]").forEach(a => {
      if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = `${TITLES[page]}: ${st.name}`;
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

  /* ---------- Booking popup (#2249), as the client's wireframe ---------- */
  // Step 1 pick a day + step 2 pick a time (one screen) -> step 3 your details -> You're booked in. Or: request a visit -> Thanks, we've got your request.
  // Answers are kept per store for the browser session. Days come from the store's real opening hours; which times are free is sample data. Nothing is sent.
  const modal = $("#book-modal"), panel = $("#bpanel"), sheet = $(".bmodal", modal);
  let lastFocus = null, bk = null, bkStore = null;
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const WD3 = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fromIso = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const dow = (d) => (d.getDay() + 6) % 7;
  const fmtT = (m) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")}${m < 720 ? "am" : "pm"}`;
  const dLong = (s) => { const d = fromIso(s); return `${DAY_FULL[dow(d)]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
  function timesFor(d) { // the wireframe's five times, inside the store's hours that day, without the taken ones (sample)
    const h = bkStore.hours[dow(d)]; if (!h || h === "Closed") return [];
    const [o, c] = h.split(" - ").map(toMin);
    return [540, 630, 780, 900, 960].filter((m, i) => m >= o && m <= c - 60 && (d.getDate() + i) % 4 !== 0);
  }
  function bkRange() { const a = new Date(); a.setHours(0, 0, 0, 0); a.setDate(a.getDate() + 1); const b = new Date(a); b.setDate(b.getDate() + 34); return [a, b]; }
  const freeDay = (d) => { const [a, b] = bkRange(); return d >= a && d <= b && timesFor(d).length > 0; };
  function firstFree() { const [a, b] = bkRange(); for (const d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) if (freeDay(d)) return iso(d); return null; }
  const fresh = () => ({ v: 3, step: "times", month: null, day: null, time: null, want: [], name: "", mobile: "", email: "", address: "", suburb: "", other: "", notes: "", news: false, when: "Any time" });
  const bkKey = () => "cc-booking-" + (bkStore && bkStore.id);
  function bkSave() { try { sessionStorage.setItem(bkKey(), JSON.stringify(bk)); } catch (err) { /* private mode: memory only */ } }
  function bkLoad() { try { bk = JSON.parse(sessionStorage.getItem(bkKey())); } catch (err) { bk = null; } if (!bk || bk.v !== 3) bk = fresh(); }
  function renderBooking(st) { bkStore = st; bkLoad(); $("#bside-img").src = `https://images.unsplash.com/photo-${FACES[1]}?w=320&h=400&fit=crop&crop=faces&q=75&auto=format`; }
  const icon = (id, cls = "i20") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  // What the store sells, in the wireframe's order
  const measures = () => WORK_CATS.filter(c => c === "Blinds" || c === "Curtains" ? bkStore.services.includes("Curtains & Blinds") : bkStore.services.includes(c));
  const ELSE = "Another suburb";
  const bkSuburbs = () => bkStore.areas.length ? (bkStore.areas.includes(bkStore.suburb) ? bkStore.areas : [bkStore.suburb, ...bkStore.areas]) : [bkStore.suburb];
  const where = () => bk.suburb === ELSE ? bk.other.trim() || "your suburb" : bk.suburb || bkStore.suburb;
  const opt = `<span class="bfield__opt">(optional)</span>`;
  const head = (over, title, sub) => `<div class="sh">${over}${title ? `<h2 class="sh__t" id="bm-title" tabindex="-1">${title}</h2>` : ""}${sub ? `<p class="sh__sub">${sub}</p>` : ""}</div>`;
  const stepNo = (n, t) => `<p class="sh__over"><span>Step ${n} of 3 ·</span> ${t}</p>`;
  const field = (name, label, ph, type, extra, cls = "") => `<label class="bfield ${cls}"><span class="bfield__l">${label}</span><input name="${name}" type="${type}" placeholder="${ph}" value="${esc(bk[name] || "")}" ${extra} /><span class="bfield__err" id="err-${name}"></span></label>`;
  const pickHTML = (name, label, opts, cls = "") => `<label class="bfield ${cls}"><span class="bfield__l">${label}</span><span class="bselect"><select name="${name}">${opts.map(o => `<option${o === bk[name] ? " selected" : ""}>${esc(o)}</option>`).join("")}</select>${icon("i-caret-right")}</span></label>`;
  const slotHTML = (change) => `<div class="bslot">${icon("i-calendar")}<p class="bslot__t"><span>${dLong(bk.day)}</span><span class="bslot__dot"> · </span><span>${fmtT(bk.time)}</span></p>${change ? `<button type="button" class="bslot__c" data-bk="times">Change</button>` : ""}</div>`;
  function calHTML() {
    const [a, b] = bkRange(); if (!bk.month) bk.month = (bk.day || firstFree() || iso(a)).slice(0, 7);
    const [y, m] = bk.month.split("-").map(Number);
    const prev = y * 12 + m <= a.getFullYear() * 12 + a.getMonth() + 1, next = y * 12 + m >= b.getFullYear() * 12 + b.getMonth() + 1;
    const first = dow(new Date(y, m - 1, 1)), days = new Date(y, m, 0).getDate();
    let cells = `<span class="day" aria-hidden="true"></span>`.repeat(first);
    for (let d = 1; d <= days; d++) { const dt = new Date(y, m - 1, d), id = iso(dt), sel = bk.day === id;
      cells += freeDay(dt) ? `<button type="button" class="day day--avail${sel ? " is-selected" : ""}" data-day="${id}" aria-pressed="${sel}" aria-label="${dLong(id)}${sel ? ", selected" : ""}">${d}</button>` : `<span class="day" aria-label="${dLong(id)}, unavailable">${d}</span>`; }
    return `<div class="cal"><div class="cal__month"><p class="cal__name" aria-live="polite">${MONTHS[m - 1]} ${y}</p>
      <button type="button" class="cal__nav" data-month="-1" aria-label="Previous month" ${prev ? "disabled" : ""}>${icon("i-caret-left")}</button>
      <button type="button" class="cal__nav" data-month="1" aria-label="Next month" ${next ? "disabled" : ""}>${icon("i-caret-right")}</button></div>
      <div class="cal__grid" role="group" aria-label="${MONTHS[m - 1]} ${y}">${WD3.map(w => `<span class="cal__wd" aria-hidden="true">${w}</span>`).join("")}${cells}</div></div>`;
  }
  function timesHTML() {
    if (!bk.day) return `<div class="btimes">${stepNo(2, "Pick a time")}<p class="sh__sub">Pick a day to see its times.</p></div>`;
    const t = timesFor(fromIso(bk.day)), part = (l, x) => x.length ? `<p class="btimes__p">${l}</p><div class="times" role="group" aria-label="${l}">${x.map(m => `<button type="button" class="slot${bk.time === m ? " is-selected" : ""}" data-time="${m}" aria-label="${fmtT(m)}, ${dLong(bk.day)}">${fmtT(m)}</button>`).join("")}</div>` : "";
    return `<div class="btimes" id="btimes" aria-live="polite">${stepNo(2, "Pick a time")}<p class="btimes__d">${dLong(bk.day)}</p><p class="btimes__n">${t.length} time${t.length === 1 ? "" : "s"} available</p>${part("Morning", t.filter(m => m < 720))}${part("Afternoon", t.filter(m => m >= 720))}</div>`;
  }
  function formHTML(visit) { // visit: "Tell us about your project" (no time picked); otherwise step 3
    if (!bk.suburb) bk.suburb = bkStore.suburb;
    return `<form class="bform" id="${visit ? "rq-form" : "bk-form"}" novalidate>
      <div class="bfield" id="f-want"><span class="bfield__l" id="want-l">What would you like measured?</span><div class="bwant" role="group" aria-labelledby="want-l">${measures().map(c => `<button type="button" class="chip" data-want="${c}" aria-pressed="${bk.want.includes(c)}">${c}</button>`).join("")}</div><span class="bfield__err" id="err-want"></span></div>
      <div class="bgrid">
        ${field("name", "Full name", "Your name", "text", 'autocomplete="name"')}${field("mobile", "Mobile", "04XX XXX XXX", "tel", 'autocomplete="tel" inputmode="tel"')}${field("email", "Email", "you@example.com", "email", 'autocomplete="email"')}
        ${field("address", "Street address", "Street address", "text", 'autocomplete="street-address"', visit ? "" : "span2")}${pickHTML("suburb", "Suburb", [...bkSuburbs(), ELSE])}${visit ? pickHTML("when", `Best time to call ${opt}`, ["Any time", "Morning", "Afternoon"]) : ""}
        ${field("other", "Your suburb", "Suburb and postcode", "text", bk.suburb === ELSE ? "" : "disabled", "span3 bother").replace('class="bfield span3 bother"', `class="bfield span3 bother" ${bk.suburb === ELSE ? "" : "hidden"}`)}
      </div>
      <label class="bfield"><span class="bfield__l">Anything we should know? ${opt}</span><textarea name="notes" rows="2" placeholder="${visit ? "Number of rooms, timing, stairs, access notes" : "Number of rooms, stairs, access notes"}">${esc(bk.notes)}</textarea></label>
      <label class="bcheck"><input type="checkbox" name="news"${bk.news ? " checked" : ""} /><span>Keep me updated with offers and news from Carpet Court</span></label>
      <div class="bacts">${visit ? `<button type="submit" class="btn btn--primary">Request my free measure &amp; quote</button>` : `<button type="submit" class="btn btn--primary">Confirm my measure &amp; quote</button><button type="button" class="btext" data-bk="times">Back</button>`}</div>
      ${visit ? `<p class="note">Free and no obligation. See our Privacy Policy.</p>` : ""}</form>`;
  }
  function stepHTML() {
    const s = bk.step;
    if (s === "times") return `<div class="bpick"><div class="bpick__day">${head(stepNo(1, "Pick a day"), "When suits you?", "Choose a day and we'll show you the available times.")}${calHTML()}
        <div class="bpick__foot"><p class="btz">${icon("i-clock")}All times shown in ${esc(bkStore.state)} time</p><p>None of these suit? <button type="button" class="link" data-bk="request">Request a visit</button></p></div></div>${timesHTML()}</div>`;
    if (s === "details") return head(stepNo(3, "Your details"), "") .replace("</div>", '<h2 class="sr" id="bm-title" tabindex="-1">Your details</h2></div>') + slotHTML(true) + formHTML(false);
    if (s === "request") return head(`<p class="sh__over">Request a visit</p>`, "Tell us about your project", `Send your details and the ${esc(bkStore.short)} team will call you to arrange a time that suits.`) + formHTML(true) + (!firstFree() ? "" : `<p class="note">Rather pick a time now? <button type="button" class="link" data-bk="times">See available times</button></p>`);
    if (s === "booked") return `<div class="bdone">${icon("i-check-ring", "i48")}<h2 class="sh__t" id="bm-title" tabindex="-1">You're booked in</h2>${slotHTML(false)}<p class="sh__sub">Your consultant will visit you in ${esc(where())} with samples. We'll send a confirmation by SMS and email, plus a reminder the day before.</p><div class="bacts"><button type="button" class="btn btn--primary" data-action="close-book">Done</button><button type="button" class="btn btn--secondary" data-bk="times">Change booking</button></div></div>`;
    if (s === "sent") return `<div class="bdone">${icon("i-check-ring", "i48")}<h2 class="sh__t" id="bm-title" tabindex="-1">Thanks, we've got your request</h2><p class="sh__sub">The ${esc(bkStore.short)} team will call you to arrange a time to visit you in ${esc(where())} with samples. We'll also send a confirmation by email.</p><div class="bacts"><button type="button" class="btn btn--primary" data-action="close-book">Done</button><button type="button" class="btn btn--secondary" data-bk="request">Edit my request</button></div></div>`;
    return "";
  }
  function go(step, focusSel) {
    if (step === "details" && (!bk.day || bk.time == null)) step = "times";
    if (bk.day && !freeDay(fromIso(bk.day))) { bk.day = bk.time = null; bk.month = null; if (step === "details") step = "times"; } // a day kept from before that has passed
    if (step === "times" && !firstFree()) step = "request"; // no opening hours for this store yet: nothing to pick, so ask for a visit
    if (step === "times" && !bk.day) bk.day = firstFree(); // the first free day is picked, so its times show at once
    bk.step = step; bkSave();
    panel.innerHTML = stepHTML(); sheet.dataset.step = step;
    const f = focusSel ? $(focusSel, panel) : $("#bm-title", panel);
    if (f) f.focus({ preventScroll: true });
    if (!focusSel) { sheet.scrollTop = 0; panel.scrollTop = 0; }
  }
  function openBook(o = {}) {
    if (!bkStore) return;
    closeMenu(false);
    lastFocus = document.activeElement;
    if (bk.step === "booked" || bk.step === "sent") bk = fresh(); // a finished booking: start a new one
    if (o.for) { const c = measures().find(x => x.toLowerCase() === o.for.toLowerCase()); if (c && !bk.want.includes(c)) bk.want.push(c); } // "Get a quote for something similar" on a project
    if (o.suburb && bkSuburbs().includes(o.suburb)) bk.suburb = o.suburb; // "Get a quote in Albert Park"
    modal.hidden = false; document.body.style.overflow = "hidden";
    go(o.path === "request" ? "request" : bk.step === "request" ? "times" : bk.step);
  }
  function closeBook() {
    if (modal.hidden) return;
    if (bk.step === "booked" || bk.step === "sent") { bk = fresh(); bkSave(); }
    modal.hidden = true; document.body.style.overflow = "";
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  modal.addEventListener("click", e => {
    if (e.target === modal) { closeBook(); return; }
    const t = e.target;
    const day = t.closest("[data-day]"); if (day) { bk.day = day.dataset.day; bk.time = null; go("times", `[data-day="${bk.day}"]`); if (mobile.matches) $("#btimes").scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
    const time = t.closest("[data-time]"); if (time) { bk.time = Number(time.dataset.time); go("details"); return; }
    const mv = t.closest("[data-month]"); if (mv && !mv.disabled) { const [y, m] = bk.month.split("-").map(Number); bk.month = iso(new Date(y, m - 1 + Number(mv.dataset.month), 1)).slice(0, 7); go("times", `[data-month="${mv.dataset.month}"]:not([disabled]), [data-month]:not([disabled])`); return; }
    const w = t.closest("[data-want]"); if (w) { const c = w.dataset.want, on = !bk.want.includes(c); bk.want = on ? [...bk.want, c] : bk.want.filter(x => x !== c); w.setAttribute("aria-pressed", String(on)); bkSave(); if (bk.want.length) wantErr(""); return; }
    const nav = t.closest("[data-bk]"); if (nav) go(nav.dataset.bk);
  });
  modal.addEventListener("input", e => {
    const el = e.target; if (!(el.name in bk)) return;
    bk[el.name] = el.type === "checkbox" ? el.checked : el.value; bkSave();
    if (el.name === "suburb") { const o = $(".bother", panel), on = el.value === ELSE; o.hidden = !on; $("input", o).disabled = !on; if (on) $("input", o).focus(); }
    if (el.getAttribute("aria-invalid") === "true" && !bErr(el)) showErr(el, "");
  });
  const bErr = (el) => { const v = el.value.trim();
    if (el.name === "name") return v ? "" : "Enter your full name";
    if (el.name === "mobile") return /^(\+?61|0)4\d{8}$/.test(v.replace(/[\s()-]/g, "")) ? "" : "Enter a 10-digit mobile, e.g. 0412 345 678";
    if (el.name === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email like name@example.com";
    if (el.name === "address") return v ? "" : "Enter your street address";
    if (el.name === "other") return v ? "" : "Enter your suburb";
    return ""; };
  function showErr(el, msg) { el.setAttribute("aria-invalid", String(!!msg)); el.closest(".bfield").classList.toggle("is-bad", !!msg); const er = $(`#err-${el.name}`, panel); er.textContent = msg; if (msg) el.setAttribute("aria-describedby", er.id); else el.removeAttribute("aria-describedby"); }
  function wantErr(msg) { $("#f-want", panel).classList.toggle("is-bad", !!msg); $("#err-want", panel).textContent = msg; }
  modal.addEventListener("submit", e => {
    e.preventDefault();
    let first = null;
    if (measures().length && !bk.want.length) { wantErr("Pick at least one"); first = $("[data-want]", panel); }
    $$(".bgrid input", e.target).filter(el => !el.disabled).forEach(el => { const msg = bErr(el); showErr(el, msg); if (msg && !first) first = el; });
    if (first) { first.focus({ preventScroll: true }); first.closest(".bfield").scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
    go(e.target.id === "bk-form" ? "booked" : "sent");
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
    if (t.dataset.action === "show-project") { showProject(t.dataset.id, true); range.focus({ preventScroll: true }); }
    if (t.dataset.action === "request") { e.preventDefault(); openBook({ path: "request" }); }
    if (t.dataset.action === "pick-suburb") { e.preventDefault(); selectSuburb(t.dataset.suburb, false); $("#finder").scrollIntoView({ behavior: "smooth" }); }
    if (t.dataset.action === "to-finder") { e.preventDefault(); $("#finder").scrollIntoView({ behavior: "smooth" }); const on = $('#suburbs .sub[aria-pressed="true"]'); if (on) setTimeout(() => on.focus({ preventScroll: true }), 400); }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!modal.hidden) closeBook(); else closeMenu(true);
  });

  route();
})();
