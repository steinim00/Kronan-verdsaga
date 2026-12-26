// Skuggabaldur: fáránlegasta staðreyndin fyrst. Ein ágiskun á hverja vísbendingu, röng ágiskun kallar fram þá næstu.
(() => {
let k; const STIG = [100, 85, 60, 30, 10];
function byrja() { k = { bunki: GB.stokka(SKUGGAR), nr: 0, stig: 0 }; naesta(); }
function naesta() { k.x = k.bunki.pop(); k.nr++; k.v = 0; k.buid = false; k.bod = "Hver er persónan?"; teikna(); scrollTo(0, 0); }
const vera = () => `<svg class="vera" style="--l:${k.buid ? 5 : k.v}" viewBox="0 0 360 170" aria-hidden="true"><circle class="tungl" cx="262" cy="62" r="44"/><path d="M0 170v-34q60-22 128-15t122-4 110 8v45z" fill="#0a0d12"/><path d="M96 134c-34 4-58-12-60-36-1-15 11-24 22-18-8 4-8 14 0 21 8 8 22 8 35-3 16-14 37-19 60-17l17-29 11 17 14-3 14-15 5 28c9 9 11 19 7 26l-19 9c-4 11-7 17-11 23h-14l2-15c-20 6-38 6-54 1l-7 14H104z" fill="#0a0d12"/><g class="augu"><path d="M180 78l12-3-4 8z"/><path d="M200 75l12 1-9 6z"/></g></svg>`;
function teikna() {
  const v = k.x.v;
  GB.syna(`<div class="stada"><span>Persóna ${k.nr} af ${SKUGGAR.length}</span><span>${k.stig} stig</span></div>${vera()}
${k.buid ? `<h1 class="svarid">${k.x.n}<small>${k.bod}</small></h1>` : ""}
<ol class="visur">${v.map((x, i) => i > k.v && !k.buid ? "" : `<li class="${i === k.v && !k.buid ? "nu" : ""}"><b>${STIG[i]}</b><span>${x}</span></li>`).join("")}</ol>
${k.buid ? "" : `<p class="sbod">${k.bod}</p>`}
${k.buid ? `<a class="heimild" href="${k.x.h}" target="_blank" rel="noopener">Lesa meira</a><div class="nedst"><button class="takki" data-ny>${k.bunki.length ? "Næsta persóna" : "Áfram"}</button></div>`
    : `<form id="kform" class="sform"><label class="sr" for="ksvar">Svar</label><input id="ksvar" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Skrifaðu nafnið"><button class="takki">Giska</button></form><div class="nedst"><button class="lina" data-meira>${k.v < 4 ? `Næsta vísbending, ${STIG[k.v + 1]} stig` : "Gefast upp"}</button></div>`}`);
  document.getElementById("kform")?.addEventListener("submit", (e) => { e.preventDefault(); giska(document.getElementById("ksvar").value); });
  if (!k.buid && k.v) svid().querySelector(".nu").scrollIntoView({ block: "nearest" });
}
const svid = () => GB.svid;
function giska(t) {
  const a = GB.einfalda(t); if (!a || k.buid) return;
  if ([k.x.n, ...k.x.s].map(GB.einfalda).some((n) => n === a || (a.length > 4 && GB.einnarVilla(n, a)))) { const s = STIG[k.v]; k.stig += s; k.bod = `Rétt! +${s} stig`; k.buid = true; teikna(); scrollTo(0, 0); return GB.segja(`Rétt, ${k.x.n}. ${s} stig`); }
  afram(`Ekki „${t.trim().replace(/[<>&]/g, "")}“.`);
}
function afram(b) {
  if (k.v < 4) { k.v++; k.bod = b ? `${b} Hér er næsta vísbending.` : "Hver er persónan?"; teikna(); GB.segja(`${b} ${k.x.v[k.v]}`); }
  else { k.buid = true; k.bod = `${b} Engin stig í þetta sinn.`.trim(); teikna(); scrollTo(0, 0); GB.segja(`Þetta var ${k.x.n}`); }
}
GB.skra("skuggabaldur", { nafn: "Skuggabaldur", litur: "#1c2733", flokkar: false, mynd: `<circle cx="60" cy="26" r="20" fill="#e9e2c8"/><path d="M10 84c-6-22 4-38 24-40l8-20 10 12 12 0 10-13 4 24c4 10-2 20-12 24l-4 13z" fill="#07090d"/><path d="M45 45l12 3-6 7zM76 44l-10 4 5 6z" fill="#d8f23c"/>`, byrja,
  smellur: (d) => { if ("meira" in d) afram(""); else if ("ny" in d) { if (k.bunki.length) naesta(); else GB.lok("Allir fundnir", k.stig, `stig af ${SKUGGAR.length * 100} mögulegum.`, GB.met("skuggabaldur", "Allt", k.stig)); } }, get stada() { return k; } });
})();
