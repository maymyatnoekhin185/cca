// Prototype data. Stores are real (stores.js, from staging). Ratings, services and booking times are sample content.
window.CC_DATA = (() => {
  const SERVICES = [
    { id: "measure", label: "In-home measure" },
    { id: "install", label: "Installation" },
    { id: "blinds", label: "Blinds & curtains" },
    { id: "trade", label: "Trade" },
    { id: "commercial", label: "Commercial" },
  ];
  const STATES = ["NSW", "VIC", "QLD", "SA", "WA", "TAS", "ACT", "NT"];
  const WEEKENDS = [
    { id: "sat", label: "Open Saturday" },
    { id: "sun", label: "Open Sunday" },
  ];
  const SORTS = [
    { id: "rated", label: "Top rated", short: "Top rated" },
    { id: "nearest", label: "Nearest", short: "Nearest" },
    { id: "soonest", label: "Soonest available", short: "Soonest" },
  ];

  // Real stores from stores.js (staging.carpetcourt.com.au/stores). Name, address, phone, hours, location and photo are real.
  // Staging has no ratings, services or booking data, so those stay SAMPLE values, generated the same way every time from the store id.
  const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const shortTime = (t) => t.replace(":00", "").replace(/\s?(am|pm)/i, "$1"); // "5:00 pm" -> "5pm", "5:30 pm" -> "5:30pm"
  const todayIdx = (new Date().getDay() + 6) % 7; // Monday = 0
  const openLabel = (hours) => {
    const t = hours[todayIdx];
    if (t && t !== "Closed") return `Open till ${shortTime(t.split(" - ")[1] || t)}`;
    for (let k = 1; k <= 7; k++) { const n = hours[(todayIdx + k) % 7]; if (n && n !== "Closed") return `Closed · opens ${shortTime(n.split(" - ")[0])}${k === 1 ? " tomorrow" : " " + DAYS[(todayIdx + k) % 7].slice(0, 3)}`; }
    return "Closed";
  };
  // Sample booking times live in the prototype's calendar week (Mon 7 Sept 2026).
  const TIMES = [["9:00am", 540], ["10:30am", 630], ["1:00pm", 780], ["2:30pm", 870]];
  const slotLabel = (d) => `${DAYS[d % 7].slice(0, 3)} ${7 + d} Sept`;
  const sampleSlots = (h, hours) => {
    const out = []; let d = 3 + (h % 5), ti = (h >>> 3) % 4;
    while (out.length < 3 && d < 30) {
      if (hours[d % 7] !== "Closed") { out.push([d, TIMES[ti]]); ti++; if (ti >= TIMES.length) { ti = 0; d++; } }
      else { d++; ti = 0; }
    }
    return out;
  };
  const STORES = window.CC_STORES.map(([id, name, street, suburb, state, postcode, phone, hours, lat, lng, photo, url]) => {
    const h = hash(id), slots = sampleSlots(h, hours), first = slots[0];
    const s = {
      id, name, short: name.replace(/\s*Carpet Court\s*/i, " ").replace(/\s+/g, " ").trim() || name,
      address: street ? `${street}, ${suburb}` : suburb, shortAddress: street ? `${street}, ${suburb}` : suburb,
      suburb: `${suburb} ${state} ${postcode}`.trim(), state, postcode, phone,
      hours: DAYS.map((d, i) => [d, hours[i] || "Closed"]), open: openLabel(hours),
      sat: !!hours[5] && hours[5] !== "Closed", sun: !!hours[6] && hours[6] !== "Closed",
      geo: [lat, lng], km: 0, img: photo ? `assets/img/stores/${id}.jpg` : (window.CC_DETAILS && window.CC_DETAILS[id] && window.CC_DETAILS[id].photos ? `assets/img/gallery/${id}-1.jpg` : null), url: url ? `https://www.carpetcourt.com.au${url}` : "",
      // SAMPLE (not on staging):
      rating: Math.round((4.3 + (h % 7) / 10) * 10) / 10, reviews: 15 + ((h >>> 5) % 220),
      services: ["measure", ...(h % 5 ? ["install"] : []), ...(h & 4 ? ["blinds"] : []), ...(h & 8 ? ["trade"] : []), ...(h & 16 ? ["commercial"] : [])],
      calendar: !!first && h % 7 !== 0, // a store with no opening hours on staging can only be called
      earliest: first ? `${slotLabel(first[0])}, ${first[1][0]}` : "", slot: first ? first[0] * 1440 + first[1][1] : 99999,
      slots: slots.map(([d, t]) => [slotLabel(d), t[0]]),
    };
    s.bookable = s.calendar && !s.status;
    return s;
  });

  // Where the prototype pretends the visitor is before they search (Melbourne CBD), so the first list shows real stores nearby.
  const ORIGIN = { lat: -37.8136, lng: 144.9631, label: "Melbourne" };

  // The Store Details design is for South Melbourne (now also a real store in STORES).
  const DETAIL_ONLY = { id: "south-melbourne", name: "South Melbourne Carpet Court", short: "South Melbourne", address: "216 York St, South Melbourne VIC 3205", phone: "(03) 9699 1066" };

  // Searchable places: every store's suburb and postcode (with the store's location), plus the capital cities.
  const EXTRA = [["Melbourne", "VIC", "3000", -37.8136, 144.9631], ["Sydney", "NSW", "2000", -33.8688, 151.2093], ["Parramatta", "NSW", "2150", -33.815, 151.0011], ["Brisbane", "QLD", "4000", -27.4698, 153.0251], ["Perth", "WA", "6000", -31.9523, 115.8613], ["Adelaide", "SA", "5000", -34.9285, 138.6007], ["Hobart", "TAS", "7000", -42.8821, 147.3272], ["Canberra", "ACT", "2601", -35.2809, 149.13], ["Darwin", "NT", "0800", -12.4634, 130.8456], ["Alice Springs", "NT", "0870", -23.698, 133.8807], ["Broome", "WA", "6725", -17.9614, 122.2359]];
  const seen = new Set(); const SUBURBS = [];
  const addPlace = (name, state, postcode, lat, lng) => { const k = `${name}|${postcode}`.toLowerCase(); if (!name || seen.has(k)) return; seen.add(k); SUBURBS.push({ name, rest: `${state} ${postcode}`, postcode, state, geo: [lat, lng] }); };
  window.CC_STORES.forEach(([, , , suburb, state, postcode, , , lat, lng]) => addPlace(suburb, state, postcode, lat, lng));
  EXTRA.forEach((p) => addPlace(...p));
  SUBURBS.sort((a, b) => a.name.localeCompare(b.name));

  const RECENT_SEED = [
    { label: "South Melbourne", rest: "VIC 3205" },
    { label: "Parramatta", rest: "NSW 2150" },
  ];

  const FAQS = [
    { q: "How long does an in-home measure take?", a: "Most domestic appointments take 30 to 45 minutes. One of the team will measure all areas with you, bring samples to the house, and send the quote the same afternoon." },
    { q: "Do you move furniture and lift the old floor?", a: "Yes. Our fitting team moves standard furniture and lifts and removes the old floor covering, so you don't have to. Pianos, aquariums and heavy safes need a specialist." },
    { q: "What does the installation warranty cover?", a: "Our own fitters' workmanship is covered for the life of the floor in your home, on top of the manufacturer's product warranty. Keep your invoice as proof of purchase." },
    { q: "Can I take samples home?", a: "Of course. Borrow up to five samples for a week, no appointment needed. Seeing them in your own light is the best way to choose." },
  ];

  const HOURS = [
    ["Monday", "9:00am - 5:00pm"], ["Tuesday", "9:00am - 5:00pm"], ["Wednesday", "9:00am - 5:00pm"],
    ["Thursday", "9:00am - 5:00pm"], ["Friday", "9:00am - 4:00pm"], ["Saturday", "9:00am - 12:00pm"], ["Sunday", "Closed"],
  ];

  return { SERVICES, STATES, WEEKENDS, SORTS, STORES, ORIGIN, DETAIL_ONLY, SUBURBS, RECENT_SEED, FAQS, HOURS };
})();
