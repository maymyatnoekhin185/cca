// Parse staging.carpetcourt.com.au/stores (saved as stores.html) into a clean store list.
import fs from "node:fs";
const html = fs.readFileSync(process.argv[2], "utf8");
const dec = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const strip = (s) => dec(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

// 1. jsonLocations: id, name, lat, lng, image
const k = html.indexOf("jsonLocations:");
const start = html.indexOf("{", k);
let depth = 0, i = start, inStr = false, esc = false;
for (; i < html.length; i++) { const c = html[i]; if (inStr) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inStr = false; continue; } if (c === '"') inStr = true; else if (c === "{") depth++; else if (c === "}") { depth--; if (!depth) break; } }
const json = JSON.parse(html.slice(start, i + 1));
const geo = {};
for (const it of json.items) {
  const img = (it.popup_html.match(/<img[^>]+src="([^"]+)"/) || [])[1] || null;
  geo[it.id] = { lat: +it.lat, lng: +it.lng, img: img && img.replace(/\\\//g, "/"), name: it.name };
}

// 2. list cards: address, hours, phone, details link
const STATE = { "Victoria": "VIC", "New South Wales": "NSW", "Queensland": "QLD", "South Australia": "SA", "Western Australia": "WA", "Tasmania": "TAS", "Australian Capital Territory": "ACT", "Northern Territory": "NT" };
const cards = {};
const re = /<div class="amlocator-store-desc"[^>]*data-amid="(\d+)">([\s\S]*?)(?=<div class="amlocator-store-desc"|<\/main>|$)/g;
let m;
while ((m = re.exec(html))) {
  const id = +m[1]; if (cards[id]) continue;
  const b = m[2];
  const loc = (b.match(/<div class="amlocator-store-information-location">([\s\S]*?)<\/div>\s*(?:<div|$)/) || [])[1] || "";
  const title = strip((loc.match(/<div class="amlocator-title">([\s\S]*?)<\/div>/) || [])[1] || "");
  const spans = [...loc.replace(/<div class="amlocator-title">[\s\S]*?<\/div>/, "").matchAll(/<span>([\s\S]*?)<\/span>/g)].map((x) => strip(x[1]).replace(/,\s*$/, "")).filter(Boolean);
  const hours = [...b.matchAll(/<span class="amlocator-cell -day">([^<]+)<\/span>\s*<span class="amlocator-cell -time">([\s\S]*?)<\/span>/g)].map((x) => [strip(x[1]), strip(x[2])]);
  const phone = strip((b.match(/href="tel:[^"]*"[^>]*>([\s\S]*?)<\/a>/) || [])[1] || "");
  const url = (b.match(/href="([^"]+)"[^>]*>\s*More details/) || [])[1] || "";
  cards[id] = { title, spans, hours: hours.slice(0, 7), phone, url };
}

// 3. merge
const slug = (s) => s.toLowerCase().replace(/carpet court/g, "").replace(/[()']/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const used = new Set();
const out = [];
for (const it of json.items) {
  const g = geo[it.id], c = cards[it.id] || {};
  const spans = c.spans || [];
  // last span = "State 1234" (e.g. "Victoria 3205"); the one before is the suburb; the rest is the street.
  let stateLine = spans[spans.length - 1] || "", suburb = spans[spans.length - 2] || "", street = spans.slice(0, -2).join(", ");
  let sm = stateLine.match(/^(.*?)\s*(\d{4})$/);
  // some stores have everything in one span ("192 Old Geelong Road Hoppers Crossing Victoria 3029")
  if (spans.length === 1) {
    const one = spans[0]; const mm = one.match(/^(.*?)\s+(Victoria|New South Wales|Queensland|South Australia|Western Australia|Tasmania|Australian Capital Territory|Northern Territory)\s+(\d{4})$/);
    if (mm) { street = mm[1]; suburb = ""; stateLine = `${mm[2]} ${mm[3]}`; sm = stateLine.match(/^(.*?)\s*(\d{4})$/); }
  }
  const stateName = sm ? sm[1].trim() : ""; const postcode = sm ? sm[2] : "";
  const name = g.name.trim();
  let id = slug(name) || `store-${it.id}`; if (used.has(id)) id = `${id}-${it.id}`; used.add(id);
  out.push({ srcId: it.id, id, name, title: c.title, street, suburb, state: STATE[stateName] || stateName, postcode, phone: c.phone, hours: c.hours, lat: g.lat, lng: g.lng, img: g.img, url: c.url ? "https://www.carpetcourt.com.au" + c.url : "" });
}
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
const bad = out.filter((s) => !s.state || !s.postcode || !s.hours.length || !s.phone || !s.img);
console.log("stores", out.length, "cards", Object.keys(cards).length, "incomplete", bad.length);
for (const b of bad.slice(0, 12)) console.log(" -", b.name, "|", b.street, "|", b.suburb, "|", b.state, b.postcode, "| hours", b.hours.length, "| phone", b.phone, "| img", !!b.img);
console.log(JSON.stringify(out.slice(0, 2), null, 1));
