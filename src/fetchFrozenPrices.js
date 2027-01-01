// Sækir þau vörunúmer sem Krónan segir að séu með frystu verði
// (https://kronan.is/frysting-voruverds), sækir núverandi verð þeirra og
// ber saman við verð 23. sept. og 2 dögum fyrr. Vistað í
// data/frozen-prices.json.

import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { batchRefresh } from "./batchRefresh.js";

const OUT = new URL("../data/frozen-prices.json", import.meta.url);
const SNAPSHOT_DIR = new URL("../data/snapshots/", import.meta.url);

// Viðmiðsdagur: frá hvaða degi við mælum hækkun, og hversu mörgum dögum
// á undan er horft til að sjá hækkunina rétt fyrir viðmiðsdaginn.
const BASE_DATE = process.env.FROZEN_BASE_DATE || "2026-09-23";
const DAYS_BEFORE = 2;

// Síðasti dagur frystingarinnar eins og hann var þekktur síðast. Krónan hefur
// framlengt einu sinni (úr 31. des. 2026), svo dagsetningin er líka lesin af
// síðunni daglega og sú seinni gildir. Eftir lokadaginn er síðasti þekkti
// vörulistinn geymdur og verð borin saman við verðmyndina frá þeim degi.
export const FREEZE_END = "2027-01-31";

const MONTHS = ["janúar", "febrúar", "mars", "apríl", "maí", "júní", "júlí", "ágúst", "september", "október", "nóvember", "desember"];
// "Verð þeirra hækkar ekki frá 24. september 2026 út janúar 2027" -> "2027-01-31"
export function parseFreezeEnd(html) {
  const re = new RegExp(`hækka[^<]{0,60}?(?:út|til og með (\\d+)\\.) (${MONTHS.join("|")}) (20\\d\\d)`, "g");
  const ends = [...html.matchAll(re)].map(([, day, month, year]) => {
    const m = MONTHS.indexOf(month);
    return new Date(Date.UTC(+year, day ? m : m + 1, day ? +day : 0)).toISOString().slice(0, 10);
  });
  return ends.sort().at(-1) ?? null;
}

function shiftDate(date, days) {
  const d = new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Verð á einingu eins og annars staðar í kerfinu: kg-verð fyrir vigtarvörur.
const unitPrice = (p) => (p.chargedByWeight && p.pricePerKilo != null ? p.pricePerKilo : p.price);

// Síðasta verðmynd á eða fyrir gefinn dag -> Map(sku -> verð)
async function pricesAt(date) {
  const files = (await readdir(SNAPSHOT_DIR)).filter((f) => f.endsWith(".json")).sort();
  const file = [...files].reverse().find((f) => f.slice(0, 10) <= date);
  if (!file) return { date: null, prices: new Map() };
  const snap = JSON.parse(await readFile(new URL(file, SNAPSHOT_DIR), "utf-8"));
  return { date: file.slice(0, 10), prices: new Map(snap.products.map((p) => [p.sku, { price: p.price, kg: p.chargedByWeight ? p.pricePerKilo : null }])) };
}

function change(from, to) {
  if (from == null || to == null) return null;
  return { from, to, amount: to - from, percent: from ? Math.round(((to - from) / from) * 10000) / 100 : null };
}

const PAGE_URL = "https://kronan.is/frysting-voruverds";

// Krónan birtir lista yfir frystar vörur á vefsíðu sinni (API-ið hefur
// ekkert tag/reit fyrir þetta). Hvert vörukort sem ber merkið "Fryst verð!"
// tengir á /vara/<vörunúmer>-<slug>; vörunúmerið er það sama og í API-inu.
export function parseFrozenSkus(html) {
  const parts = html.split(/id="\d+" role="contentinfo"/).slice(1);
  const skus = new Set();
  for (const part of parts) {
    if (!part.includes("Fryst verð!")) continue;
    const m = part.match(/href="\/vara\/(\d+)-/);
    if (m) skus.add(m[1]);
  }
  return [...skus];
}

// Síðan felur líka í sér JSON með "priceAtFreeze" (verðið sem Krónan
// miðar frystinguna við) fyrir hverja vöru: ..."slug":"<sku>-...","src":"...","priceAtFreeze":N
// Fyrir vigtarvörur er það kílóverð, annars verð á einingu.
export function parseFreezePrices(html) {
  const out = new Map();
  const re = /slug\\?":\\?"(\d+)-[^"\\]*\\?",\\?"src\\?":\\?"[^"\\]*\\?",\\?"priceAtFreeze\\?":(\d+)/g;
  for (const m of html.matchAll(re)) out.set(m[1], Number(m[2]));
  return out;
}

async function fetchPage() {
  const res = await fetch(PAGE_URL);
  if (!res.ok) throw new Error(`${PAGE_URL} -> ${res.status}`);
  const html = await res.text();
  return { skus: parseFrozenSkus(html), freezePrices: parseFreezePrices(html), freezeEnd: parseFreezeEnd(html) };
}

async function latestSnapshotProducts() {
  const files = (await readdir(SNAPSHOT_DIR)).filter((f) => f.endsWith(".json")).sort();
  const snap = JSON.parse(await readFile(new URL(files[files.length - 1], SNAPSHOT_DIR), "utf-8"));
  return snap.products;
}

async function readPrev() {
  try {
    return JSON.parse(await readFile(OUT, "utf-8"));
  } catch {
    return null;
  }
}

// Fjöldi daga þar sem verð á miða hækkaði / lækkaði milli verðmynda frá
// viðmiðsdegi (sku -> { rises, falls }).
async function countChanges(skuSet, fromDate) {
  const files = (await readdir(SNAPSHOT_DIR)).filter((f) => f.endsWith(".json") && f.slice(0, 10) >= fromDate).sort();
  const counts = new Map();
  let prev = null;
  for (const f of files) {
    const snap = JSON.parse(await readFile(new URL(f, SNAPSHOT_DIR), "utf-8"));
    const cur = new Map();
    for (const p of snap.products) if (skuSet.has(p.sku)) cur.set(p.sku, p.price);
    if (prev) {
      for (const [sku, price] of cur) {
        const before = prev.get(sku);
        if (before == null || before === price) continue;
        const c = counts.get(sku) ?? { rises: 0, falls: 0 };
        if (price > before) c.rises++; else c.falls++;
        counts.set(sku, c);
      }
    }
    prev = cur;
  }
  return counts;
}

// Vörulistinn: af síðu Krónunnar á meðan frystingin gildir, annars (eða ef
// síðan bregst / skreppur óeðlilega saman) síðasti þekkti listi.
async function resolveList(prev, date) {
  const prevSkus = prev?.skus ?? [...(prev?.products ?? []).map((p) => p.sku), ...(prev?.missingSkus ?? [])];
  const prevFreeze = new Map(
    prev?.freezePrices
      ? Object.entries(prev.freezePrices)
      : (prev?.products ?? []).filter((p) => p.priceAtFreeze != null).map((p) => [p.sku, p.priceAtFreeze])
  );
  const kept = { skus: prevSkus, freezePrices: prevFreeze, freezeEnd: [FREEZE_END, prev?.freezeEnd ?? ""].sort().at(-1) };

  try {
    const page = await fetchPage();
    if (page.freezeEnd > kept.freezeEnd) kept.freezeEnd = page.freezeEnd;
    if (date > kept.freezeEnd && prevSkus.length > 0) {
      console.log(`  Frystingu lauk ${kept.freezeEnd} — nota geymdan lista (${prevSkus.length} vörunúmer).`);
      return kept;
    }
    if (page.skus.length === 0 || page.skus.length < prevSkus.length / 2) {
      throw new Error(`aðeins ${page.skus.length} vörur merktar á síðunni (voru ${prevSkus.length})`);
    }
    console.log(`  ${page.skus.length} vörunúmer merkt "Fryst verð!" á ${PAGE_URL}`);
    return { ...kept, skus: page.skus, freezePrices: new Map([...prevFreeze, ...page.freezePrices]) };
  } catch (err) {
    if (prevSkus.length === 0) throw err;
    console.log(`  Gat ekki lesið lista Krónunnar (${err.message}) — nota geymdan lista.`);
    return kept;
  }
}

// Krónan gefur ekki upp einingu á "priceAtFreeze": hjá vigtarvörum er það
// stundum kílóverð og stundum verð á pakka. Pakkaverð sveiflast með þyngd og
// er ekki samanburðarhæft, svo við berum bara saman þegar talan er
// sannanlega kílóverðið sem við skráðum á viðmiðsdegi.
export function comparableFreezePrice(p, freezePrice, baseKg) {
  if (freezePrice == null) return null;
  if (!p.chargedByWeight) return freezePrice;
  return freezePrice === baseKg ? freezePrice : null;
}

// client má vera null (engin aðgangstóken): þá er nýjasta daglega verðmyndin
// notuð fyrir núverandi verð.
export async function fetchFrozenPrices(client, date) {
  const prev = await readPrev();
  const { skus, freezePrices, freezeEnd } = await resolveList(prev, date);

  let current;
  let missing = [];
  if (client) {
    ({ products: current, missing } = await batchRefresh(client, skus));
  } else {
    const wanted = new Set(skus);
    current = (await latestSnapshotProducts()).filter((p) => wanted.has(p.sku));
    missing = skus.filter((k) => !current.some((p) => p.sku === k));
  }
  if (missing.length) console.log(`  ${missing.length} vörunúmer fundust ekki í API/verðmynd: ${missing.slice(0, 10).join(", ")}${missing.length > 10 ? "…" : ""}`);

  if (current.length === 0) throw new Error("engin verð fengust — held eldri skrá óbreyttri.");

  const firstSeen = new Map((prev?.products ?? []).map((p) => [p.sku, p.frozenSince ?? prev.date]));
  const base = await pricesAt(BASE_DATE);
  const before = await pricesAt(shiftDate(BASE_DATE, -DAYS_BEFORE));

  const ended = date > freezeEnd;
  const end = ended ? await pricesAt(freezeEnd) : null;
  // Sumar vörur á listanum eru ekki í daglegu verðmyndunum. Fyrir þær gildir
  // síðasta verð sem þessi skrá geymdi áður en frystingu lauk.
  const endPrices = !ended ? null : prev?.endPrices
    ?? Object.fromEntries((prev?.products ?? []).map((p) => [p.sku, { price: p.price, kg: p.chargedByWeight ? p.pricePerKilo : null }]));

  const counts = await countChanges(new Set(current.map((p) => p.sku)), BASE_DATE);

  const products = current
    .map((p) => {
      const b = base.prices.get(p.sku);
      const o = before.prices.get(p.sku);
      const e = end?.prices.get(p.sku) ?? endPrices?.[p.sku];
      const freezePrice = comparableFreezePrice(p, freezePrices.get(p.sku), b?.kg);
      return {
        ...p,
        frozenSince: firstSeen.get(p.sku) ?? date,
        priceAtFreeze: freezePrice, // verð við frystingu skv. Krónunni (kg-verð fyrir vigtarvörur; null ef eining er óljós)
        shelfSince: change(b?.price, p.price), // verð á miða
        shelfBefore: change(o?.price, b?.price),
        kgSince: p.chargedByWeight ? change(b?.kg, p.pricePerKilo) : null, // kílóverð (vigtarvörur)
        kgBefore: p.chargedByWeight ? change(o?.kg, b?.kg) : null,
        rises: counts.get(p.sku)?.rises ?? 0, // fjöldi hækkana á verði á miða frá viðmiðsdegi
        falls: counts.get(p.sku)?.falls ?? 0,
        freezeCmp: change(freezePrice, unitPrice(p)), // núverandi (kg)verð vs. verð Krónunnar við frystingu
        // Eftir frystingu: (kíló)verð nú á móti verðinu á lokadegi frystingar
        sinceEnd: e ? change(p.chargedByWeight && e.kg != null ? e.kg : e.price, unitPrice(p)) : null,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, "is"));

  await mkdir(new URL("../data/", import.meta.url), { recursive: true });
  await writeFile(
    OUT,
    JSON.stringify({
      date, source: PAGE_URL, baseDate: base.date, beforeDate: before.date,
      freezeEnd, ended, endDate: end?.date ?? null, ...(endPrices && { endPrices }),
      skus, freezePrices: Object.fromEntries(freezePrices), missingSkus: missing, products,
    }, null, 2)
  );
  console.log(`Vistaði ${products.length} vörunúmer með frystu verði.`);
}

// Bein keyrsla án tóka: node src/fetchFrozenPrices.js
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  await fetchFrozenPrices(null, new Date().toISOString().slice(0, 10));
}
