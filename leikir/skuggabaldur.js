// Skuggabaldur: sjö spurningar, eitt svar við hverri og því sjaldgæfara sem svarið er því fleiri stig (10, 30, 60, 85 eða 100).
(() => {
let k, ramma = 0; const FJOLDI = 7;
// Persónur: orðin þurfa að byrja á stofninum. Listar: svarið sjálft, brodda- og bilalaust, ein innsláttarvilla sleppur í löngum orðum
const ord = (t) => " " + t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9þðæ]+/g, " ").trim();
const spurningar = () => [
  ...SKUGGAR.map((p) => ({ id: p.n, q: `Nefndu staðreynd um: ${p.n}`, timi: 40, h: p.h, persona: true, l: p.l, finna: (t) => p.l.filter((f) => f.k.some((l) => l.every((o) => o.some((x) => ord(t).includes(" " + x))))).sort((a, b) => b.s - a.s)[0] })),
  ...SJALDGAEFT.map(([q, listi, d, stig]) => {
    const s = new Map(Object.entries(stig).flatMap(([n, x]) => x.split(",").map((y) => [y, +n]))), l = SPRENGJA.find((x) => x[1] === listi)[2].split(",").map((x) => { const n = x.split("="); return { t: n[0], s: s.get(n[0]) ?? d, a: n.map(GB.einfalda) }; });
    return { id: q, q, timi: 25, l, finna: (t) => { const v = GB.einfalda(t), f = l.find((x) => x.a.includes(v)); if (f || v.length < 7 || /\d/.test(v)) return f; const n = l.filter((x) => x.a.some((a) => GB.einnarVilla(a, v))); return n.length === 1 ? n[0] : undefined; } };
  })];
// Spurningar sem hafa ekki komið nýlega ganga fyrir. Mest tvær persónur í lotu
function velja() {
  let sed = []; try { sed = JSON.parse(localStorage.getItem("leikir:skuggar")) || []; } catch { /* byrjað upp á nýtt */ }
  const r = GB.stokka(spurningar()).sort((a, b) => sed.indexOf(a.id) - sed.indexOf(b.id)), v = []; for (const x of r) if (v.length < FJOLDI && !(x.persona && v.filter((y) => y.persona).length > 1)) v.push(x);
  const id = v.map((x) => x.id); try { localStorage.setItem("leikir:skuggar", JSON.stringify([...sed.filter((x) => !id.includes(x)), ...id])); } catch { /* skiptir ekki máli */ } return GB.stokka(v);
}
const alls = () => k.svor.reduce((a, x) => a + x.s, 0);

// Viðbrögð skuggabaldurs við hverju stigi: augnhæð, munnur, orð
const STIG = [10, 30, 60, 85, 100], VIDBROGD = {
  0: [3, '<path d="M130 202q20-16 40 0" class="ma"/>', "Ekkert svar"],
  10: [3, '<path d="M128 196h44" class="ma"/>', "Þetta vita allir"], 30: [10, '<path d="M122 190q28 14 56 0" class="ma"/>', "Nokkuð þekkt"], 60: [18, '<path d="M114 184q36 28 72 0" class="ma"/>', "Þetta er skrítið"],
  85: [25, '<path d="M100 178q50 46 100 0-50 14-100 0z" fill="#fff"/><path d="M116 183l8 18 8-15zM168 186l8 15 8-18z" fill="#0a0d12"/>', "Stórfurðulegt!"], 100: [33, '<path d="M92 172q58 20 116 0 4 62-58 66-62-4-58-66z" fill="#c62b24"/><path d="M106 177l11 26 12-22zM171 181l12 22 11-26z" fill="#fff"/>', "Algjör skuggabaldur!"] };
const andlit = (s) => { const [a, munnur] = VIDBROGD[s]; return `<svg class="andlit" viewBox="0 0 300 250" aria-hidden="true"><path class="haus" d="M36 8 98 74q52-18 104 0L264 8q18 100-12 154-36 66-102 80-66-14-102-80Q18 108 36 8z"/><path class="eyra" d="M52 44l32 36-24 26zM248 44l-32 36 24 26z"/><g class="glyrnur"><ellipse cx="101" cy="132" rx="29" ry="${a}"/><ellipse cx="199" cy="132" rx="29" ry="${a}"/></g>${a > 9 ? `<path class="haus" d="M101 ${132 - a}q7 ${a} 0 ${a * 2}-7-${a} 0-${a * 2}zM199 ${132 - a}q7 ${a} 0 ${a * 2}-7-${a} 0-${a * 2}z"/>` : ""}<g class="munnur">${munnur}</g></svg>`; };
// Talan klifrar upp þrepin og stoppar á þínu. Tíu er lágt og grátt, hundrað fyllir skjáinn
const HLJOD = {
  0: () => { GB.tonn(130, 0, 1.1, 0.18, 'triangle', 60); },
  threp: (i) => GB.tonn([147, 185, 233, 294, 392][i], 0, 0.22, 0.13, "triangle"),
  10: () => { GB.tonn(150, 0.05, 0.35, 0.16, "triangle", 120); GB.tonn(110, 0.4, 0.9, 0.18, "triangle", 62); }, 30: () => GB.tonn(294, 0, 0.5, 0.1), 60: () => [294, 370].forEach((x, i) => GB.tonn(x, i * 0.12, 0.6, 0.1)),
  85: () => [294, 370, 440, 587].forEach((x, i) => GB.tonn(x, i * 0.1, 0.8, 0.1)),
  100: () => { GB.tonn(220, 0, 1.1, 0.13, "sawtooth", 660); GB.tonn(660, 1.05, 1.3, 0.12, "sawtooth", 300); GB.tonn(49, 0, 1.6, 0.4, "sine", 41); [587, 740, 880, 1175, 1480].forEach((x, i) => GB.tonn(x, 0.15 + i * 0.09, 1.4, 0.08)); },
};
function domur(s, svar, buinn) {
  document.querySelector(".domur")?.remove(); const e = document.createElement("div"), mal = STIG.indexOf(s); e.className = "domur"; e.setAttribute("role", "dialog"); e.setAttribute("aria-label", `${s} stig`); document.body.append(e);
  let i = s === 0 || matchMedia("(prefers-reduced-motion:reduce)").matches ? mal : 0;
  const syna = () => { if (!e.isConnected) return; const n = s === 0 ? 0 : STIG[i], lokid = i === mal; e.dataset.stig = n;
    e.innerHTML = `${lokid && n === 100 ? '<div class="geislar"></div>' : ""}<div class="dominn${lokid ? " lokid" : ""}">${andlit(n)}<strong>${n}</strong>${lokid ? `<h2>${VIDBROGD[n][2]}</h2><p>${svar}</p><button class="takki">${k.svor.length < FJOLDI ? "Næsta spurning" : "Sjá niðurstöðu"}</button>` : ""}</div>`;
    if (!lokid) { HLJOD.threp(i); i++; return setTimeout(syna, 330 + i * 50); }
    HLJOD[n](); if (n === 100) navigator.vibrate?.([60, 40, 60, 40, 220]); GB.segja(`${n} stig. ${VIDBROGD[n][2]} ${svar}`); const b = e.querySelector("button"); b.focus({ preventScroll: true }); b.onclick = () => { e.remove(); buinn(); }; };
  syna();
}

const nott = (tungl) => `<svg class="vera" viewBox="0 0 360 170" aria-hidden="true">${tungl}<path d="M0 170v-34q60-22 128-15t122-4 110 8v45z" fill="#0a0d12"/><path d="M96 134c-34 4-58-12-60-36-1-15 11-24 22-18-8 4-8 14 0 21 8 8 22 8 35-3 16-14 37-19 60-17l17-29 11 17 14-3 14-15 5 28c9 9 11 19 7 26l-19 9c-4 11-7 17-11 23h-14l2-15c-20 6-38 6-54 1l-7 14H104z" fill="#0a0d12"/><g class="augu"><path d="M180 78l12-3-4 8z"/><path d="M200 75l12 1-9 6z"/></g></svg>`;
function byrja() {
  haetta(); k = null; const m = GB.minni.get("skuggabaldur:v3");
  GB.syna(`${nott('<circle cx="262" cy="62" r="44" fill="#e9e2c8"/>')}<div class="kynnt"><h1>Skuggabaldur</h1><p>Sjö spurningar. Nefndu svar sem er rétt en sem fáum dettur í hug. Því sjaldgæfara, því fleiri stig.</p>
<ul class="stigin">${[...STIG].reverse().map((s) => `<li class="l${s}"><b>${s}</b>${VIDBROGD[s][2]}</li>`).join("")}</ul><button class="takki" data-hefja>Byrja</button>${m ? `<p class="met">Metið þitt er ${m} af 700</p>` : ""}</div>`);
}
function hefja() { k = { l: velja(), svor: [] }; naesta(); }
function naesta() {
  if (k.svor.length === FJOLDI) return nidurstada(); const x = (k.x = k.l[k.svor.length]); k.eftir = x.timi;
  GB.syna(`<div class="stada"><span class="punktar" role="img" aria-label="Spurning ${k.svor.length + 1} af ${FJOLDI}">${k.l.map((_, i) => `<i class="${k.svor[i] ? "l" + k.svor[i].s : i === k.svor.length ? "nuna" : ""}"></i>`).join("")}</span><button class="hljodtakki" data-hljodsk>${GB.hljodAf() ? "Hljóð af" : "Hljóð á"}</button><span>${alls()} stig</span></div>
${nott('<defs><clipPath id="tk"><circle cx="262" cy="62" r="44"/></clipPath></defs><circle cx="262" cy="62" r="44" fill="#2b3b4a"/><g clip-path="url(#tk)"><circle id="tungl" cx="262" cy="62" r="44" fill="#e9e2c8"/></g><text id="sek" x="262" y="73" text-anchor="middle"></text>')}
<div class="spurt"><h1>${x.q}</h1><form id="kform" class="sform"><label class="sr" for="ksvar">Svar</label><input id="ksvar" maxlength="140" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="${x.persona ? "Skrifaðu staðreynd" : "Skrifaðu svar"}"><button class="takki">Senda</button></form><p class="sbod" id="kbod"></p><button class="lina" data-sleppa>Sleppa</button></div>`);
  scrollTo(0, 0); const inn = document.getElementById("ksvar"); inn.focus({ preventScroll: true }); document.getElementById("kform").addEventListener("submit", (e) => { e.preventDefault(); svara(inn.value); }); GB.segja(x.q);
  k.t = performance.now(); cancelAnimationFrame(ramma); ramma = requestAnimationFrame(tikk);
}
// Tunglið er klukkan: skugginn sígur yfir það þar til tíminn er búinn
function tikk(t) {
  const e = document.getElementById("tungl"); if (!e || !k) return; const adur = Math.ceil(k.eftir); k.eftir -= Math.min(1, Math.max(0, t - k.t) / 1000); k.t = t; const s = Math.max(0, Math.ceil(k.eftir));
  e.setAttribute("cx", 262 + 88 * (1 - Math.max(0, k.eftir) / k.x.timi)); const n = document.getElementById("sek"); n.textContent = s; n.classList.toggle("naumt", s <= 5); if (s < adur && s <= 5 && s) GB.tonn(196, 0, 0.12, 0.16, "triangle");
  if (k.eftir <= 0) return skila(0, "Tíminn rann út."); ramma = requestAnimationFrame(tikk);
}
function svara(t) {
  if (!t.trim()) return; const f = k.x.finna(t), b = document.getElementById("kbod");
  if (!f) { b.textContent = "Ekki á listanum. Prófaðu annað!"; b.classList.remove("hrist"); void b.offsetWidth; b.classList.add("hrist"); GB.segja(b.textContent); GB.tonn(130, 0, 0.18, 0.12, "triangle", 98); return document.getElementById("ksvar").select(); }
  skila(f.s, f.t);
}
function skila(s, svar) { cancelAnimationFrame(ramma); document.activeElement?.blur(); k.svor.push({ s, svar: s ? svar : "", x: k.x }); domur(s, svar, naesta); }
const TITLAR = [[0, "Hversdagsköttur"], [150, "Næturgestur"], [250, "Skuggavera"], [350, "Furðuskepna"], [450, "Skuggabaldur"]], titill = () => TITLAR.findLast((x) => alls() >= x[0])[1];
const TAKN = { 0: "⬛", 10: "⬜", 30: "🟦", 60: "🟪", 85: "🟥", 100: "🟨" };
function nidurstada() {
  const n = GB.met("skuggabaldur", "v3", alls());
  GB.syna(`${nott(`<circle cx="262" cy="62" r="44" fill="#e9e2c8" opacity="${0.15 + alls() / 700}"/>`)}<div class="kynnt loka"><p>Þú ert</p><h1>${titill()}</h1><div class="tala">${alls()}<small> af 700${n ? ", nýtt met!" : ""}</small></div>
<div class="yfirlit">${k.svor.map((v) => { const b = [...v.x.l].sort((a, c) => c.s - a.s); return `<details><summary><b class="l${v.s}">${v.s}</b><span>${v.x.q}<em>${v.svar || "Ekkert svar"}</em></span></summary><ul>${b.map((f) => `<li class="${f.t === v.svar ? "mitt" : ""}"><b>${f.s}</b>${f.t}</li>`).join("")}</ul>${v.x.h ? `<a class="heimild" href="${v.x.h}" target="_blank" rel="noopener">Lesa meira</a>` : ""}</details>`; }).join("")}</div>
<p class="smatt">Ýttu á spurningu til að sjá öll svörin.</p><button class="takki" data-hefja>Spila aftur</button><button class="lina" data-deila>Deila niðurstöðu</button></div>`); scrollTo(0, 0); GB.segja(`${titill()}. ${alls()} stig af 700`);
}
async function deila(b) {
  const t = `Skuggabaldur: ${titill()}, ${alls()} stig af 700\n${k.svor.map((x) => TAKN[x.s]).join("")}`;
  try { if (navigator.share && matchMedia("(pointer:coarse)").matches) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); b.textContent = "Afritað"; } } catch (e) { if (e.name !== "AbortError") b.textContent = "Náði ekki að deila"; }
}
function haetta() { cancelAnimationFrame(ramma); document.querySelector(".domur")?.remove(); }
GB.skra("skuggabaldur", { nafn: "Skuggabaldur", litur: "#1c2733", flokkar: false, mynd: `<circle cx="60" cy="26" r="20" fill="#e9e2c8"/><path d="M10 84c-6-22 4-38 24-40l8-20 10 12 12 0 10-13 4 24c4 10-2 20-12 24l-4 13z" fill="#07090d"/><path d="M45 45l12 3-6 7zM76 44l-10 4 5 6z" fill="#d8f23c"/>`, byrja, haetta,
  smellur: (d, b) => { if ("hefja" in d) hefja(); else if ("sleppa" in d) skila(0, "Þú slepptir þessari."); else if ("deila" in d) deila(b); else if ("hljodsk" in d) { GB.minni.set("hljod:af", GB.hljodAf() ? 0 : 1); b.textContent = GB.hljodAf() ? "Hljóð af" : "Hljóð á"; } }, get stada() { return k; } });
})();
