// Parse each staging store page (details/<id>.html) into about text, services, gallery, FAQs and service areas.
import fs from "node:fs";
const [, , dir, outPath] = process.argv;
const dec = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#039;|&apos;|&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;/g, '"').replace(/&ndash;/g, "–").replace(/&mdash;/g, "—").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const text = (s) => dec(s.replace(/\r/g, "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, " ")).replace(/[ \t]+/g, " ").replace(/ ([:,.;!?])/g, "$1").replace(/ *\n */g, "\n").trim();
const panel = (h, id) => { let i = h.indexOf(`id="${id}"`); if (i < 0) return ""; i = h.indexOf(">", i) + 1; const j = h.indexOf("<details", i); return h.slice(i, j > 0 ? j : i + 200000).replace(/<style[\s\S]*?<\/style>/gi, ""); };
const out = {};
for (const f of fs.readdirSync(dir)) {
  const id = f.replace(/\.html$/, ""); const h = fs.readFileSync(`${dir}/${f}`, "utf8");
  const about = panel(h, "about-us");
  const paras = [...about.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => text(m[1])).filter((t) => t.length > 40);
  const services = [...panel(h, "services-available").matchAll(/<span class="amlocator-value[^"]*">([\s\S]*?)<\/span>/g)].map((m) => text(m[1])).filter(Boolean);
  const gallery = [...new Set([...panel(h, "image-gallery").matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]))];
  // FAQs: each <h3> question, then everything up to the next <h3>
  const fq = panel(h, "faqs"); const faqs = [];
  const parts = fq.split(/<h3[^>]*>/).slice(1);
  for (const p of parts) {
    const [qh, ...rest] = p.split(/<\/h3>/); const body = rest.join("");
    const q = text(qh); if (!q) continue;
    const a = text(body.replace(/<li[^>]*>/gi, "\n• ").replace(/<\/p>/gi, "\n")).replace(/\n{2,}/g, "\n").trim();
    faqs.push([q, a]);
  }
  const areasRaw = text(panel(h, "areas-we-service").replace(/<\/p>/gi, "\n"));
  const areas = [...new Set(areasRaw.split("\n").map((l) => l.trim()).filter((l) => /,\s*[A-Z]{2,3},?\s*\d{4}$/.test(l)).map((l) => l.split(",")[0].trim()))];
  out[id] = { intro: paras[0] || "", team: paras[1] || "", services, gallery, faqs, areas };
}
fs.writeFileSync(outPath, JSON.stringify(out));
const ids = Object.keys(out);
const stat = (k, fn) => { const v = ids.map((i) => fn(out[i])); return `${k}: min ${Math.min(...v)} max ${Math.max(...v)} zero ${v.filter((x) => !x).length}`; };
console.log(ids.length, "stores");
console.log(stat("intro chars", (s) => s.intro.length));
console.log(stat("services", (s) => s.services.length));
console.log(stat("gallery", (s) => s.gallery.length), "| total", ids.reduce((a, i) => a + out[i].gallery.length, 0));
console.log(stat("faqs", (s) => s.faqs.length));
console.log(stat("areas", (s) => s.areas.length));
const sm = out["south-melbourne"]; console.log(JSON.stringify({ ...sm, faqs: sm.faqs.slice(0, 2), areas: sm.areas.slice(0, 8), gallery: sm.gallery.slice(0, 2) }, null, 1).slice(0, 2500));
console.log("all services:", [...new Set(ids.flatMap((i) => out[i].services))].join(" | "));
