// Skuggabaldur: sjö persónur og lönd, ein staðreynd um hvert og því fáránlegri sem hún er því fleiri stig (10, 30, 60, 85 eða 100).
(() => {
let k, ramma = 0; const FJOLDI = 7;
// Hver staðreynd á sín lykilorð. Orð í svarinu þarf að byrja á stofninum, broddar skipta ekki máli
const ord = (t) => " " + t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9þðæ]+/g, " ").trim();
const spurningar = () => SKUGGAR.map((p) => ({ id: p.n, q: p.n, timi: 45, h: p.h, l: p.l, finna: (t) => p.l.filter((f) => f.k.some((l) => l.every((o) => o.some((x) => ord(t).includes(" " + x))))).sort((a, b) => b.s - a.s)[0] }));
// Spurningar sem hafa ekki komið nýlega ganga fyrir.
function velja() {
  let sed = []; try { sed = JSON.parse(localStorage.getItem("leikir:skuggar")) || []; } catch { /* byrjað upp á nýtt */ }
  const r = GB.stokka(spurningar()).sort((a, b) => sed.indexOf(a.id) - sed.indexOf(b.id)), v = r.slice(0, FJOLDI);
  const id = v.map((x) => x.id); try { localStorage.setItem("leikir:skuggar", JSON.stringify([...sed.filter((x) => !id.includes(x)), ...id])); } catch { /* skiptir ekki máli */ } return GB.stokka(v);
}
const alls = () => k.svor.reduce((a, x) => a + x.s, 0);

const STIG = [10, 30, 60, 85, 100], VIDBROGD = { 0: "Ekkert svar", 10: "Þetta vita allir", 30: "Nokkuð þekkt", 60: "Þetta er skrítið", 85: "Stórfurðulegt!", 100: "Algjör skuggabaldur!" };
const andlit = (s) => `<img class="andlit" src="${PIXLAR.kottur(s)}" alt="">`;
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
    e.innerHTML = `<canvas></canvas><div class="dominn${lokid ? " lokid" : ""}">${andlit(n)}<strong>${n}</strong>${lokid ? `<h2>${VIDBROGD[n]}</h2><p>${svar}</p><button class="takki">${k.svor.length < FJOLDI ? "Næsta spurning" : "Sjá niðurstöðu"}</button>` : ""}</div>`; PIXLAR.domsvid(e.querySelector("canvas"), n, lokid);
    if (!lokid) { HLJOD.threp(i); i++; return setTimeout(syna, 330 + i * 50); }
    HLJOD[n](); if (n === 100) navigator.vibrate?.([60, 40, 60, 40, 220]); GB.segja(`${n} stig. ${VIDBROGD[n]} ${svar}`); const b = e.querySelector("button"); b.focus({ preventScroll: true }); b.onclick = () => { e.remove(); buinn(); }; };
  syna();
}

function byrja() {
  haetta(); k = null; PIXLAR.setjaSvid(); const m = GB.minni.get("skuggabaldur:v3");
  GB.syna(`<div class="kynnt rammi"><h1>Skuggabaldur</h1><p>Þú færð sjö persónur og lönd. Nefndu eins fáránlega staðreynd um hvert þeirra og þú getur, en hún verður að vera sönn.</p>
<ul class="stigin">${[...STIG].reverse().map((s) => `<li class="l${s}"><b>${s}</b>${VIDBROGD[s]}</li>`).join("")}</ul><button class="takki" data-hefja>Byrja</button>${m ? `<p class="met">Metið þitt er ${m} af 700</p>` : ""}</div>`);
}
function hefja() { k = { l: velja(), svor: [] }; naesta(); }
function naesta() {
  if (k.svor.length === FJOLDI) return nidurstada(); const x = (k.x = k.l[k.svor.length]); k.eftir = x.timi;
  const nr = k.svor.length + 1;
  GB.syna(`<div class="bio"><div class="hud"><div class="rammi"><small>Stig</small><b>${alls()}</b></div><div class="midja"><span class="punktar" aria-hidden="true">${k.l.map((_, i) => `<i class="${k.svor[i] ? "l" + k.svor[i].s : i === nr - 1 ? "nuna" : ""}"></i>`).join("")}</span><span>${nr} af ${FJOLDI}</span></div><div class="rammi klukka"><canvas id="tungl" width="17" height="17" aria-hidden="true"></canvas><b id="sek"></b></div></div>
<div class="rammi spjald"><p>Nefndu fáránlega staðreynd</p><h1>${x.q}</h1></div>
<div class="uppi" aria-hidden="true"><div class="lyft" id="lyft"><div class="skilti"><b id="ritad">?</b></div><img src="${PIXLAR.loppa()}" alt=""></div></div>
<p class="sbod" id="kbod"></p>
<form id="kform" class="sform"><label class="sr" for="ksvar">Svar</label><input id="ksvar" maxlength="140" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Staðreynd"><button class="takki">Svara</button></form>
<div class="undir"><button data-hljodsk>${GB.hljodAf() ? "Hljóð af" : "Hljóð á"}</button><button data-sleppa>Sleppa</button></div></div>`);
  scrollTo(0, 0); const inn = document.getElementById("ksvar"); inn.focus({ preventScroll: true }); inn.addEventListener("input", skilti); document.getElementById("kform").addEventListener("submit", (e) => { e.preventDefault(); svara(inn.value); }); GB.segja(x.q);
  k.t = performance.now(); cancelAnimationFrame(ramma); ramma = requestAnimationFrame(tikk);
}
// Loppan lyftir skiltinu um leið og eitthvað er skrifað og sýnir svarið
function skilti() { const t = document.getElementById("ksvar").value.trim(), r = document.getElementById("ritad"); r.textContent = t || "?"; document.getElementById("kbod").textContent = ""; r.dataset.l = t.length > 34 ? 3 : t.length > 17 ? 2 : 1; document.getElementById("lyft").classList.toggle("upp", !!t); }
// Tunglið er klukkan: skugginn sígur yfir það þar til tíminn er búinn
function tikk(t) {
  const e = document.getElementById("tungl"); if (!e || !k) return; const adur = Math.ceil(k.eftir); k.eftir -= Math.min(1, Math.max(0, t - k.t) / 1000); k.t = t; const s = Math.max(0, Math.ceil(k.eftir));
  const f = Math.round((Math.max(0, k.eftir) / k.x.timi) * 34) / 34; if (e.f !== f) PIXLAR.tungl(e, (e.f = f)); const n = document.getElementById("sek"); n.textContent = s; n.classList.toggle("naumt", s <= 5); if (s < adur && s <= 5 && s) GB.tonn(196, 0, 0.12, 0.16, "triangle");
  if (k.eftir <= 0) return skila(0, "Tíminn rann út."); ramma = requestAnimationFrame(tikk);
}
function svara(t) {
  if (!t.trim()) return; const f = k.x.finna(t), b = document.getElementById("kbod");
  if (!f) { b.textContent = "Þekki þessa ekki. Prófaðu aðra!"; const l = document.querySelector(".skilti"); l.classList.remove("hrist"); void l.offsetWidth; l.classList.add("hrist"); GB.segja(b.textContent); GB.tonn(130, 0, 0.18, 0.12, "triangle", 98); return document.getElementById("ksvar").select(); }
  skila(f.s, f.t);
}
function skila(s, svar) { cancelAnimationFrame(ramma); document.activeElement?.blur(); k.svor.push({ s, svar: s ? svar : "", x: k.x }); domur(s, svar, naesta); }
const TITLAR = [[0, "Hversdagsköttur"], [150, "Næturgestur"], [250, "Skuggavera"], [350, "Furðuskepna"], [450, "Skuggabaldur"]], titill = () => TITLAR.findLast((x) => alls() >= x[0])[1];
const TAKN = { 0: "⬛", 10: "⬜", 30: "🟦", 60: "🟪", 85: "🟥", 100: "🟨" };
function nidurstada() {
  const n = GB.met("skuggabaldur", "v3", alls());
  GB.syna(`<div class="kynnt loka rammi">${andlit(STIG.findLast((x) => alls() >= x * 4.5) || 10)}<p>Þú ert</p><h1>${titill()}</h1><div class="tala">${alls()}<small> af 700${n ? ", nýtt met!" : ""}</small></div>
<div class="yfirlit">${k.svor.map((v) => { const b = [...v.x.l].sort((a, c) => c.s - a.s); return `<details><summary><b class="l${v.s}">${v.s}</b><span>${v.x.q}<em>${v.svar || "Ekkert svar"}</em></span></summary><ul>${b.map((f) => `<li class="${f.t === v.svar ? "mitt" : ""}"><b>${f.s}</b>${f.t}</li>`).join("")}</ul>${v.x.h ? `<a class="heimild" href="${v.x.h}" target="_blank" rel="noopener">Lesa meira</a>` : ""}</details>`; }).join("")}</div>
<p class="smatt">Ýttu á nafn til að sjá allar staðreyndirnar.</p><button class="takki" data-hefja>Spila aftur</button><button class="lina" data-deila>Deila niðurstöðu</button></div>`); scrollTo(0, 0); GB.segja(`${titill()}. ${alls()} stig af 700`);
}
async function deila(b) {
  const t = `Skuggabaldur: ${titill()}, ${alls()} stig af 700\n${k.svor.map((x) => TAKN[x.s]).join("")}`;
  try { if (navigator.share && matchMedia("(pointer:coarse)").matches) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); b.textContent = "Afritað"; } } catch (e) { if (e.name !== "AbortError") b.textContent = "Náði ekki að deila"; }
}
function haetta() { cancelAnimationFrame(ramma); document.querySelector(".domur")?.remove(); PIXLAR.taka(); }
// Sviðið fyllir það sem lyklaborðið skilur eftir
const haed = () => { const h = window.visualViewport?.height || innerHeight, e = document.documentElement; e.style.setProperty("--vh", `${h}px`); e.classList.toggle("lagt", h < 600); };
haed(); window.visualViewport?.addEventListener("resize", () => { haed(); if (document.querySelector(".bio")) scrollTo(0, 0); });
GB.skra("skuggabaldur", { nafn: "Skuggabaldur", litur: "#1b2862", flokkar: false, mynd: `<image href="${PIXLAR.kottur(100)}" x="-4" y="4" width="96" height="80" style="image-rendering:pixelated"/>`, byrja, haetta,
  smellur: (d, b) => { if ("hefja" in d) hefja(); else if ("sleppa" in d) skila(0, "Þú slepptir þessari."); else if ("deila" in d) deila(b); else if ("hljodsk" in d) { GB.minni.set("hljod:af", GB.hljodAf() ? 0 : 1); b.textContent = GB.hljodAf() ? "Hljóð af" : "Hljóð á"; } }, get stada() { return k; } });
})();
