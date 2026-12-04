// Build store-pages/stores.js from the staging extract (stores.json) and the downloaded photos.
import fs from "node:fs";
const [, , jsonPath, imgDir, outPath] = process.argv;
const stores = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
const have = new Set(fs.readdirSync(imgDir).map((f) => f.replace(/\.jpg$/, "")));
const pcState = (pc) => ({ 0: "NT", 2: "NSW", 3: "VIC", 4: "QLD", 5: "SA", 6: "WA", 7: "TAS" }[pc[0]] || "");
const fixPhone = (p) => { const d = p.replace(/\D/g, ""); if (/^1[38]00\d{6}$/.test(d)) return `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}`; if (/^0[2378]\d{8}$/.test(d)) return `(${d.slice(0, 2)}) ${d.slice(2, 6)} ${d.slice(6)}`; if (/^04\d{8}$/.test(d)) return `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}`; return p; };
const rows = stores.map((s) => {
  let state = s.state === "Australia Capital Territory" ? "ACT" : (s.state || pcState(s.postcode || ""));
  if (state === "ACT" || /^26|^29/.test(s.postcode) && state === "NSW") { /* keep as given */ }
  const street = /we come to you/i.test(s.street) ? "" : s.street;
  return [s.id, s.name, street, s.suburb, state, s.postcode, fixPhone(s.phone), s.hours.map((h) => h[1]), +s.lat.toFixed(5), +s.lng.toFixed(5), have.has(s.id) ? 1 : 0, s.url.replace("https://www.carpetcourt.com.au", "")];
});
const header = `// Real Carpet Court stores, taken from staging.carpetcourt.com.au/stores on 4 Dec 2026 (staging matches production).
// [id, name, street, suburb, state, postcode, phone, hours Mon..Sun, lat, lng, has photo (assets/img/stores/<id>.jpg), page on carpetcourt.com.au]
// Regenerate with the scripts noted in UX.md rather than editing by hand.
window.CC_STORES = `;
fs.writeFileSync(outPath, header + "[\n" + rows.map((r) => " " + JSON.stringify(r)).join(",\n") + "\n];\n");
const noImg = rows.filter((r) => !r[10]).map((r) => r[1]);
const noState = rows.filter((r) => !r[4]).map((r) => r[1]);
console.log("rows", rows.length, "no photo", noImg.length, noImg.join("; "), "| no state", noState.join("; "));
console.log("states", Object.entries(rows.reduce((a, r) => ((a[r[4]] = (a[r[4]] || 0) + 1), a), {})).map((e) => e.join(":")).join(" "));
