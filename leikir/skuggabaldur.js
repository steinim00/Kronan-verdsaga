// Skuggabaldur: persóna birtist og þú nefnir eins fáránlega staðreynd um hana og þú getur. Þrjár tilraunir, besta svarið telur.
(() => {
let k; const TILRAUNIR = 3;
const einfalda = (t) => " " + t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9þðæ]+/g, " ").trim();
const passar = (t, f) => f.k.some((l) => l.every((o) => o.some((x) => t.includes(" " + x)))); // orðin þurfa að byrja á stofninum
function byrja() { k = { bunki: GB.stokka(SKUGGAR), nr: 0, stig: 0 }; naesta(); }
function naesta() { k.x = k.bunki.pop(); k.nr++; Object.assign(k, { nefnt: [], buid: false, bod: "" }); teikna(); scrollTo(0, 0); }
const best = () => Math.max(0, ...k.nefnt.map((f) => f.s)), eftir = () => TILRAUNIR - k.nefnt.length;
const vera = () => `<svg class="vera" style="--l:${k.buid ? 5 : best() / 20}" viewBox="0 0 360 170" aria-hidden="true"><circle class="tungl" cx="262" cy="62" r="44"/><path d="M0 170v-34q60-22 128-15t122-4 110 8v45z" fill="#0a0d12"/><path d="M96 134c-34 4-58-12-60-36-1-15 11-24 22-18-8 4-8 14 0 21 8 8 22 8 35-3 16-14 37-19 60-17l17-29 11 17 14-3 14-15 5 28c9 9 11 19 7 26l-19 9c-4 11-7 17-11 23h-14l2-15c-20 6-38 6-54 1l-7 14H104z" fill="#0a0d12"/><g class="augu"><path d="M180 78l12-3-4 8z"/><path d="M200 75l12 1-9 6z"/></g></svg>`;
const lina = (f, c = "") => `<li class="${c}"><b>${f.s}</b><span>${f.t}</span></li>`;
function teikna() {
  const allar = [...k.x.l].sort((a, b) => b.s - a.s);
  GB.syna(`<div class="stada"><span>Persóna ${k.nr} af ${SKUGGAR.length}</span><span>${k.stig} stig</span></div>${vera()}
<h1 class="svarid">${k.x.n}<small>${k.buid ? `Þú fékkst ${best()} stig` : k.nefnt.length ? `${eftir()} ${eftir() === 1 ? "tilraun" : "tilraunir"} eftir` : "Nefndu eins fáránlega staðreynd og þú getur"}</small></h1>
${k.buid ? `<div class="nedst"><button class="takki" data-ny>${k.bunki.length ? "Næsta persóna" : "Áfram"}</button></div><ol class="visur allar">${allar.map((f) => lina(f, k.nefnt.includes(f) ? "nefnt" : "")).join("")}</ol><a class="heimild" href="${k.x.h}" target="_blank" rel="noopener">Lesa meira</a>`
    : `<ol class="visur">${k.nefnt.map((f, i) => lina(f, i === k.nefnt.length - 1 ? "nu" : "")).join("")}</ol><form id="kform"><label class="sr" for="ksvar">Staðreynd um ${k.x.n}</label><textarea id="ksvar" rows="2" maxlength="140" autocomplete="off" enterkeyhint="send" placeholder="Skrifaðu staðreynd, til dæmis eina setningu"></textarea><button class="takki">Senda</button></form>
<p class="sbod" id="kbod">${k.bod}</p>${k.nefnt.length ? `<div class="nedst"><button class="lina" data-haetta>Hætta með ${best()} stig</button></div>` : `<div class="nedst"><button class="lina" data-haetta>Ég veit ekkert, næsta</button></div>`}`}`);
  const f = document.getElementById("kform"); if (!f) return; const t = document.getElementById("ksvar");
  f.addEventListener("submit", (e) => { e.preventDefault(); svara(t.value); }); t.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); svara(t.value); } });
}
function svara(texti) {
  const t = einfalda(texti), bod = (b) => { document.getElementById("kbod").textContent = b; GB.segja(b); }; if (t.length < 3) return bod("Skrifaðu staðreynd fyrst.");
  const hittir = k.x.l.filter((f) => passar(t, f)).sort((a, b) => b.s - a.s), f = hittir.find((x) => !k.nefnt.includes(x));
  if (!f) return bod(hittir.length ? "Þú ert þegar með þessa. Prófaðu aðra." : "Þessi er ekki á listanum. Hún kostar ekki tilraun, prófaðu að orða hana öðruvísi eða nefna aðra.");
  k.nefnt.push(f); k.bod = ""; GB.segja(`${f.s} stig. ${f.t}`); if (!eftir() || f.s === 100) return ljuka(); teikna(); document.getElementById("ksvar").focus({ preventScroll: true });
}
function ljuka() { k.buid = true; k.stig += best(); teikna(); scrollTo(0, 0); }
GB.skra("skuggabaldur", { nafn: "Skuggabaldur", litur: "#1c2733", flokkar: false, mynd: `<circle cx="60" cy="26" r="20" fill="#e9e2c8"/><path d="M10 84c-6-22 4-38 24-40l8-20 10 12 12 0 10-13 4 24c4 10-2 20-12 24l-4 13z" fill="#07090d"/><path d="M45 45l12 3-6 7zM76 44l-10 4 5 6z" fill="#d8f23c"/>`, byrja,
  smellur: (d) => { if ("haetta" in d) ljuka(); else if ("ny" in d) { if (k.bunki.length) naesta(); else GB.lok("Allir búnir", k.stig, `stig af ${SKUGGAR.length * 100} mögulegum.`, GB.met("skuggabaldur", "v2", k.stig)); } }, get stada() { return k; } });
})();
