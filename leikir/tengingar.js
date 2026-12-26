// Tengingar: 16 orð, fjórir hópar, fjórar villur leyfðar. Þrautirnar koma í röð og leikurinn man hvaða þrautir eru búnar.
(() => {
let t; const THRAUTIR = TENGINGAR.split("\n\n").map((p) => p.split("\n").map((l) => { const [h, o] = l.split(": "); return { h, o: o.split(", ") }; }));
const LITIR = ["#ffcb1f", "#8fd4ff", "#ffa98f", "#d9b3f0"];
function byrja() {
  const nr = GB.minni.get("tengingar:nr") % THRAUTIR.length, hopar = THRAUTIR[nr];
  t = { nr, hopar, eftir: GB.stokka(hopar.flatMap((h) => h.o)), valin: [], fundnir: [], lif: 4, reynt: new Set(), bod: "Finndu fjögur orð sem eiga saman." }; teikna();
}
function teikna(hrista) {
  GB.syna(`<div class="stada"><span>Þraut ${t.nr + 1} af ${THRAUTIR.length}</span><span class="lif" role="img" aria-label="${t.lif} villur eftir">${[1, 2, 3, 4].map((i) => `<i class="${i > t.lif ? "farid" : ""}"></i>`).join("")}</span></div>
<p class="sbod">${t.bod}</p>
<div class="hopar">${t.fundnir.map((h) => `<div class="hopur" style="background:${LITIR[t.hopar.indexOf(h)]}"><b>${h.h}</b>${h.o.join(", ")}</div>`).join("")}</div>
<div class="ordin${hrista ? " hrista" : ""}">${t.eftir.map((o) => `<button data-ord="${o}" aria-pressed="${t.valin.includes(o)}" style="font-size:${o.split(/[ ]/).some((x) => x.length > 10) ? 12 : o.split(" ").some((x) => x.length > 8) ? 13 : o.length > 8 ? 14 : 16}px">${o.replace("Suðurskauts", "Suðurskauts&shy;")}</button>`).join("")}</div>
<div class="nedst">${t.buid ? `<button class="takki" data-klara>Áfram</button>` : `<button class="lina" data-rugla>Stokka</button><button class="takki" data-athuga>${t.valin.length === 4 ? "Athuga" : `Velja ${4 - t.valin.length} í viðbót`}</button>`}</div>`);
}
function athuga() {
  if (t.valin.length !== 4) return; const lykill = [...t.valin].sort().join(); if (t.reynt.has(lykill)) { t.bod = "Þú hefur prófað þessi fjögur áður."; return teikna(); } t.reynt.add(lykill);
  const mest = Math.max(...t.hopar.map((h) => h.o.filter((o) => t.valin.includes(o)).length));
  if (mest === 4) { const h = t.hopar.find((x) => x.o.includes(t.valin[0])); t.fundnir.push(h); t.eftir = t.eftir.filter((o) => !h.o.includes(o)); t.valin = []; t.bod = `Rétt! ${h.h}.`; if (t.fundnir.length === 4) t.buid = "sigur"; }
  else { t.lif--; t.bod = mest === 3 ? "Næstum, eitt orð er rangt." : "Nei, þessi eiga ekki saman."; if (!t.lif) { t.buid = "tap"; t.bod = "Villurnar eru búnar. Svona voru hóparnir."; t.fundnir.push(...t.hopar.filter((h) => !t.fundnir.includes(h))); t.eftir = []; t.valin = []; } }
  teikna(mest < 4 && !t.buid); GB.segja(t.bod);
}
function smellur(d) {
  if (d.ord) { const i = t.valin.indexOf(d.ord); if (i >= 0) t.valin.splice(i, 1); else if (t.valin.length < 4) t.valin.push(d.ord); teikna(); GB.svid.querySelector(`[data-ord="${CSS.escape(d.ord)}"]`).focus({ preventScroll: true }); }
  else if ("rugla" in d) { t.eftir = GB.stokka(t.eftir); teikna(); } else if ("athuga" in d) athuga();
  else if ("klara" in d) { GB.minni.set("tengingar:nr", t.nr + 1); const v = 4 - t.lif; GB.lok(t.buid === "sigur" ? (v ? "Þrautin leyst!" : "Fullkomið!") : "Þessi var erfið", `${t.buid === "sigur" ? 4 : t.reynt.size - 4} af 4`, `hópar fundnir${t.buid === "sigur" ? ` með ${v} ${v === 1 ? "villu" : "villum"}` : ""}.`); GB.svid.querySelector("[data-aftur]").textContent = "Næsta þraut"; }
}
GB.skra("tengingar", { nafn: "Tengingar", litur: "#0b7a4c", flokkar: false, mynd: [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((d) => `<rect x="${3 + d * 21}" y="${3 + r * 21}" width="18" height="18" rx="4" fill="${[5, 6, 9, 15].includes(r * 4 + d) ? "#ffcb1f" : "#fff"}"/>`).join("")).join(""), byrja, smellur, get stada() { return t; } });
})();
