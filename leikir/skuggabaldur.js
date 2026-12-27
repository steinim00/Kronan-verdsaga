// Skuggabaldur: sjö persónur, lönd og borgir í hverjum leik og ein staðreynd um hvert. Því fáránlegri sem hún er því fleiri stig (10, 30, 60, 85 eða 100)
// og öll stigin leggjast í eina langa ferð í gegnum aldirnar. Leikur dagsins er sá sami hjá öllum og svo má spila eins marga leiki og maður vill.
(() => {
// L er leikurinn (spurningar og svör), k er spurningin sem er í gangi
let L, k, ramma = 0; const LOK = SKUGGALOK, FJOLDI = 7, alls = () => L.svor.reduce((a, v) => a + v.s, 0);
// Hver staðreynd á sín lykilorð. Orð í svarinu þarf að byrja á stofninum, broddar og íslenskir stafir skipta ekki máli
const ord = (t) => " " + t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ð/g, "d").replace(/þ/g, "th").replace(/æ/g, "ae").replace(/[^a-z0-9]+/g, " ").trim();
const spurningar = () => SKUGGAR.map((p) => ({ id: p.n, q: p.n, timi: 45, h: p.h, l: p.l }));
// Fjöldi innsláttarvillna milli tveggja orða (víxlaðir stafir telja sem ein)
function villur(a, b) {
  const m = [...Array(a.length + 1)].map((_, i) => [i]); for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) m[i][j] = Math.min(m[i][j], m[i - 2][j - 2] + 1); }
  return m[a.length][b.length];
}
// Orð sem segja ekkert ein og sér: smáorð (vega ekkert) og algengar sagnir og lýsingarorð (nægja ekki til að þekkja staðreynd)
const FYLLI = new Set("hann hans hana hun hafa hafdi hefur var voru vard verid vera their theim theirra thar thad thessi sem med fyrir eftir ekki eins mjog land landid sinn sina sinu sinni sin ser sig margir mikid mikil gera gerdi einu einn eina eitt var saga segir sagt yfir undir allt alltaf allir bara upp nidur fra til um og ad en er i a af vid thegar kom for fekk thvi hja nema nokkur eitthvad ara thaer thau sidan their neitt hennar het heitir heiti gekk the and of was not".split(" "));
const ALMENN = "atti,eiga,bjo,buid,vann,vinn,drakk,drekk,bord,samdi,safnad,stal,stol,staerst,stor,litil,fyrst,heims,heimi,fann,fund,laerd,spil,hannad,hvit,svart,raud,blatt,elskad,hatad,sigld,keyrd,kenn,talad,taladi,skrif,faed,sof,svaf,fing,met,metid,goð,god,bannad,ut,inn,dreng,folk,skip,hus,borg,skrit,skryt,veit,dansi".split(",").map((x) => ord(x).trim());
const almennt = (w) => ALMENN.some((x) => w.startsWith(x) && w.length <= x.length + 4);
// Fellur orð að stofni? 1 = já, 0.7 = líklega innsláttarvilla. Stuttir stofnar taka ekki við löngum samsettum orðum (páf er ekki páfagaukur)
const einfalt = (x) => x.replace(/(.)\1/g, "$1"), stafir = (x) => [...x].sort().join("");
const fellur = (w, x) => {
  if (w.length <= x.length + (x.length < 4 ? 4 : x.length < 5 ? 5 : 12)) { if (w.startsWith(x)) return 1; if (x.length > 4 && (einfalt(w).startsWith(einfalt(x)) || stafir(w.slice(0, x.length)) === stafir(x))) return 0.8; }
  return x.length > 5 && w[0] === x[0] && w.length <= x.length + (x.length > 7 ? 12 : 4) && [-1, 0, 1].some((d) => w.length >= x.length + d && villur(w.slice(0, x.length + d), x) <= (x.length > 7 ? 2 : 1)) ? 0.7 : 0;
};
// Tillaga: staðreyndin sem passar best. Lykilorð þurfa að passa og líka drjúgur hluti af því sem var skrifað, svo bull fái ekki stig
function tillaga(t) {
  const o = ord(t).trim(), w = o.split(" ").filter(Boolean), heiti = ord(k.x.q).trim().split(" "), efni = w.filter((x) => (x.length > 2 || /\d/.test(x)) && !FYLLI.has(x) && !heiti.some((h) => h.length > 3 && x.slice(0, 5) === h.slice(0, 5))), sertaek = efni.filter((x) => !almennt(x)); if (o.length < 2) return null; let best = null;
  for (const f of k.x.l) {
    const heil = ord(f.t).trim(); if (heil === o) return f; const naerri = o.length > 7 && Math.abs(heil.length - o.length) < 5 && villur(o, heil) <= Math.min(4, o.length / 7);
    const G = f.k.map((l) => l.map((u) => u.map((x) => ord(x).trim()))), stofnar = G.flat(2), texti = ord(f.t).trim().split(" ").filter((x) => x.length > 2 && !FYLLI.has(x));
    const stig = (x) => x.includes(" ") ? ((" " + o).includes(" " + x) ? 1 : 0) : Math.max(0, ...w.map((y) => fellur(y, x))), lykill = Math.max(0, ...G.map((l) => Math.min(...l.map((u) => Math.max(...u.map(stig))))));
    const vaegi = (x) => Math.max(0, ...stofnar.map((y) => (y.includes(" ") ? ((" " + o).includes(" " + y) && y.split(" ").some((z) => x.startsWith(z)) ? 1 : 0) : fellur(x, y))), ...texti.map((y) => (x === y || (y.length > 4 && x.length > 4 && x.slice(0, 5) === y.slice(0, 5)) || (y.length === 4 && x.length < 8 && x.slice(0, 4) === y) ? 0.9 : x.length > 5 && x[0] === y[0] && Math.abs(x.length - y.length) < 3 && villur(x, y) <= (x.length > 8 ? 2 : 1) ? 0.8 : 0)));
    const grunnur = sertaek.length ? sertaek : efni, V = grunnur.map(vaegi), hluti = V.length ? V.reduce((a, b) => a + b, 0) / V.length : lykill, hitt = V.filter((v) => v > 0).length, allt = efni.length ? efni.map(vaegi).reduce((a, b) => a + b, 0) / efni.length : lykill;
    const gilt = naerri || lykill ? hluti >= (sertaek.length ? 0.33 : 0.7) : hitt >= 2 && hluti >= 0.6 && sertaek.length; if (!gilt) continue;
    const n = (naerri ? 2 : 0) + lykill + 0.8 * allt + 0.4 * (hitt / Math.max(3, texti.length)) + f.s / 2000; if (!best || n > best.n) best = { n, f };
  }
  return best?.f || null;
}
// Spurningar sem hafa ekki komið nýlega ganga fyrir.
const sedar = () => { try { return JSON.parse(localStorage.getItem("leikir:skuggar")) || []; } catch { return []; } };
const velja = () => { const s = sedar(); return GB.stokka(GB.stokka(spurningar()).sort((a, b) => s.indexOf(a.id) - s.indexOf(b.id)).slice(0, FJOLDI)); };
function merkja(id) { try { localStorage.setItem("leikir:skuggar", JSON.stringify([...sedar().filter((x) => x !== id), id])); } catch { /* þá getur hún komið aftur */ } }

// Sýnissvar í leiðbeiningunum. París er ekki meðal spurninganna, svo ekkert er gefið upp
const DAEMI = { 100: "Fílar úr dýragarðinum voru étnir í umsátrinu 1870", 85: "Svikahrappur seldi Eiffelturninn", 60: "Bein milljóna manna eru undir borginni", 30: "Mona Lísa hangir þar", 10: "Eiffelturninn er þar" };
// Auðvelt dæmi með hverri spurningu: stysta tíu stiga svarið
const daemi = (x) => x.l.filter((f) => f.s === 10).sort((a, b) => a.t.length - b.t.length)[0].t;
const STIG = [10, 30, 60, 85, 100], runa = () => LOK.tolur()[1][1];
// Tíu er lágt og dauft, hundrað er fagnaðarlæti
const HLJOD = {
  0: () => { GB.tonn(130, 0, 1.1, 0.18, 'triangle', 60); },
  10: () => { GB.tonn(150, 0.05, 0.35, 0.16, "triangle", 120); GB.tonn(110, 0.4, 0.9, 0.18, "triangle", 62); }, 30: () => GB.tonn(294, 0, 0.5, 0.1), 60: () => [294, 370].forEach((x, i) => GB.tonn(x, i * 0.12, 0.6, 0.1)),
  85: () => [294, 370, 440, 587].forEach((x, i) => GB.tonn(x, i * 0.1, 0.8, 0.1)),
  100: () => { GB.tonn(220, 0, 1.1, 0.13, "sawtooth", 660); GB.tonn(660, 1.05, 1.3, 0.12, "sawtooth", 300); GB.tonn(49, 0, 1.6, 0.4, "sine", 41); [587, 740, 880, 1175, 1480].forEach((x, i) => GB.tonn(x, 0.15 + i * 0.09, 1.4, 0.08)); },
};
// Einn skjár allan leikinn: landslagið fyllir hann, spurningin er efst og reiturinn neðst
function skjar() {
  GB.syna(`<div class="bio"><div class="hud"><div class="rammi"><small>Tími</small><b id="artal"></b></div><div class="midja"><span class="punktar" aria-hidden="true"></span><span id="hvar"></span></div><div class="rammi"><small>Stig</small><b id="stigin">0</b></div></div>
<p class="oldnafn" aria-hidden="true"></p><div class="bola" aria-hidden="true"></div><div id="spjaldid"></div></div>`);
  ALDIR.svid.opna((i, hl, p) => { const a = document.getElementById("artal"); if (!a || !L) return; a.textContent = ALDIR.ar(i, hl).replace("Árið ", ""); const ferd = document.querySelector("[data-hamur=ferd]"); document.getElementById("stigin").textContent = Math.round(alls() - (ferd ? k.s * (1 - p) : 0)); if (ferd) LOK.framvinda(GB.svid, k, p); const t = document.querySelector(".bola em"); if (t) t.textContent = ALDIR.ar(i, hl); }); scrollTo(0, 0);
}
function punktar(nr = -1) { document.querySelector(".punktar").innerHTML = L.l.map((_, i) => `<i class="${L.svor[i] ? "l" + L.svor[i].s : i === nr ? "nuna" : ""}"></i>`).join(""); document.getElementById("hvar").textContent = nr < 0 ? (L.dagur ? `Leikur #${LOK.dagsnr(L.dagur) + 1}` : "Aukaleikur") : `${nr + 1} af ${L.l.length}`; }
const hamur = (h) => { document.querySelector(".bio").dataset.hamur = h; stilla(); };
// Myndin færist upp þegar lyklaborðið þarf plássið, svo ferðalangurinn sjáist alltaf
function stilla() { ALDIR.svid.hlidra(document.querySelector("[data-hamur=spurn] .botn")?.getBoundingClientRect().top || 0); }

function byrja() {
  haetta(); k = L = null; ALDIR.svid.opna(); ALDIR.svid.setja(0); ALDIR.svid.hlidra(0); const d = LOK.idag(), buid = LOK.dagar()[d];
  GB.syna(`<div class="bio" data-hamur="byrjun"><div class="titill"><h1>Skuggabaldur</h1><p>Sjö spurningar á dag</p><p>Því fáránlegra svar, því lengra kemstu í gegnum aldirnar.</p><p class="gult">Kemstu alla leið í ragnarök?</p></div>
<div class="botn"><details class="hvernig"><summary>Hvernig á að spila</summary><div class="rammi"><p>Þú færð sjö persónur, lönd eða borgir og 45 sekúndur fyrir hvert. Nefndu eins fáránlega staðreynd og þú getur, en hún verður að vera sönn. Ef leikurinn kannast við svarið stingur hann upp á staðreynd og þú staðfestir með því að svara aftur. Stigin safnast saman í eina ferð og það þarf 550 af 700 til að ná í ragnarök.</p><h3>Dæmi: París</h3><ul class="stigin">${[...STIG].reverse().map((s) => `<li class="l${s}"><b>${s}</b>${LOK.vera(s)}<span>„${DAEMI[s]}“<small>${LOK.VIDBROGD[s]} · ${LOK.VERUR[s]}</small></span></li>`).join("")}</ul></div></details>
${buid ? `<button class="takki stor" data-nyr>Nýr leikur <i aria-hidden="true">▶</i></button><button class="lina" data-dagur="${d}">Sjá niðurstöðu dagsins</button>` : `<button class="takki stor" data-dagur="${d}">Byrja <i aria-hidden="true">▶</i></button>`}<p class="undirmal">Leikur #${LOK.dagsnr(d) + 1} · Runa ${runa()}</p></div></div>`);
}
function hefja(l, dagur) { L = { l, svor: [], dagur }; k = null; skjar(); ALDIR.svid.setja(0); spyrja(); }
const leikaDag = (d) => hefja(LOK.gata(d, spurningar(), FJOLDI), d);
// Dagur sem er búinn sýnir niðurstöðuna aftur, annars hefst leikurinn
function opnaDag(d) {
  const g = LOK.dagar()[d], allar = spurningar(), svor = (g?.svor || []).map((v) => { const x = allar.find((x) => x.id === v.q); return x && { x, s: v.s, svar: v.t }; }).filter(Boolean); if (!svor.length) return leikaDag(d);
  L = { l: svor.map((v) => v.x), svor, dagur: d, id: g.id }; k = null; skjar(); ALDIR.svid.setja(alls()); hamur("lok"); punktar(); LOK.syna(L);
}
const afram = () => { if (L.svor.length < L.l.length) return spyrja(); LOK.vista(L, alls()); if (L.dagur && L.fyrsta) L.met = GB.met("skuggabaldur", "v7", alls()); hamur("lok"); punktar(); LOK.syna(L); };
function spyrja() {
  document.querySelector(".bio").classList.remove("fagna"); const nr = L.svor.length, x = L.l[nr]; k = { x, eftir: x.timi, tillaga: null }; merkja(x.id); punktar(nr);
  document.getElementById("spjaldid").innerHTML = `<div class="rammi spjald"><p>Nefndu fáránlega staðreynd</p><h1>${x.q}</h1><small>t.d. „${daemi(x)}“ gefur 10 stig<i>því fáránlegra, því lengra ▶</i></small></div>
<div class="botn"><p class="sbod" id="kbod" role="status"></p><form id="kform" class="sform"><canvas id="tungl" width="17" height="17" aria-hidden="true"></canvas><b id="sek"></b><label class="sr" for="ksvar">Svar</label><input id="ksvar" maxlength="140" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="takki">Svara</button></form><div class="timi" aria-hidden="true"><i></i></div>
<div class="undir"><button data-hljodsk>${GB.hljodAf() ? "Hljóð af" : "Hljóð á"}</button><button data-sleppa>Sleppa</button></div></div>`;
  hamur("spurn"); scrollTo(0, 0); const inn = document.getElementById("ksvar"); inn.focus({ preventScroll: true });
  inn.addEventListener("input", () => { k.tillaga = null; bod(""); }); document.getElementById("kform").addEventListener("submit", (e) => { e.preventDefault(); svara(inn.value); }); GB.segja(`Nefndu fáránlega staðreynd: ${x.q}`);
  k.t = performance.now(); cancelAnimationFrame(ramma); ramma = requestAnimationFrame(tikk);
}
const bod = (h) => { document.getElementById("kbod").innerHTML = h; stilla(); };
const samthykkja = () => { const f = k.tillaga; if (f) skila(f.s, f.t, f.n); };
// Tunglið er klukkan: skugginn sígur yfir það þar til tíminn er búinn
function tikk(t) {
  const e = document.getElementById("tungl"); if (!e || !k) return; const adur = Math.ceil(k.eftir); k.eftir -= Math.min(1, Math.max(0, t - k.t) / 1000); k.t = t; const s = Math.max(0, Math.ceil(k.eftir));
  const f = Math.round((Math.max(0, k.eftir) / k.x.timi) * 34) / 34; if (e.f !== f) PIXLAR.tungl(e, (e.f = f)); const n = document.getElementById("sek"); n.textContent = s; n.classList.toggle("naumt", s <= 5); document.querySelector(".timi i").style.width = `${(Math.max(0, k.eftir) / k.x.timi) * 100}%`; if (s < adur && s <= 5 && s) GB.tonn(196, 0, 0.12, 0.16, "triangle");
  if (k.eftir <= 0) return k.tillaga ? samthykkja() : skila(0, "Tíminn rann út."); ramma = requestAnimationFrame(tikk);
}
// Enter sendir svarið. Ef leikurinn kannast við það kemur rétt orðuð tillaga í reitinn og annað enter staðfestir hana
function svara(t) {
  if (!t.trim()) return; if (k.tillaga) return samthykkja(); const inn = document.getElementById("ksvar"), f = tillaga(t);
  if (f) { k.tillaga = f; if (ord(f.t) === ord(t)) return samthykkja(); inn.value = f.t; inn.setSelectionRange(0, 0); inn.scrollLeft = 0; bod(`Áttirðu við <b>„${f.t}“</b>? Ýttu aftur á ${matchMedia("(pointer:coarse)").matches ? "Svara" : "enter"} til að staðfesta.`); return GB.tonn(440, 0, 0.18, 0.08); }
  bod("Þekki þessa ekki. Prófaðu aðra!"); inn.classList.remove("hrist"); void inn.offsetWidth; inn.classList.add("hrist"); GB.tonn(130, 0, 0.18, 0.12, "triangle", 98); inn.select();
}
// Svarið fylgir ferðalangnum á göngunni og dómurinn birtist þegar komið er á áfangastað
function skila(s, svar, nanar = "") {
  cancelAnimationFrame(ramma); document.activeElement?.blur(); Object.assign(k, { s, svar: s ? svar : "", nanar }); const adur = alls(); L.svor.push(k); punktar(L.svor.length - 1); const nu = k, stig = alls(), nadi = ALDIR.nr(adur) < ALDIR.LISTI.length - 1 && ALDIR.nr(stig) === ALDIR.LISTI.length - 1, b = document.querySelector(".bola"), o = document.querySelector(".oldnafn"); document.getElementById("spjaldid").innerHTML = s ? `${LOK.domur(k, true)}</div>` : ""; hamur("ferd"); scrollTo(0, 0);
  if (s) { b.className = `bola l${s}`; b.innerHTML = `<i></i><i></i><i></i><span>„${svar}“</span><em></em>`; HLJOD[s](); if (s === 100) { navigator.vibrate?.([60, 40, 60, 40, 220]); const e = document.querySelector(".bio"); e.classList.remove("fagna"); void e.offsetWidth; e.classList.add("fagna"); } }
  const lok = () => { if (k !== nu || !b.isConnected) return; hamur("domur"); LOK.lokadomur(k, stig, L.svor.length === L.l.length); if (s) GB.tonn(588, 0, 0.6, 0.1); else HLJOD[0](); };
  ALDIR.svid.ganga(stig, () => {
    if (k !== nu || !b.isConnected) return; b.innerHTML = o.innerHTML = ""; if (!nadi) return lok();
    hamur("ulfur"); GB.tonn(46, 0, 1.7, 0.4, "sawtooth", 74); GB.tonn(69, 0.3, 1.4, 0.18, "sawtooth", 104); ALDIR.svid.gleypa(lok, () => { GB.tonn(150, 0, 0.16, 0.5, "square", 40); GB.tonn(38, 0.05, 1.5, 0.45, "sine", 28); navigator.vibrate?.([140, 60, 260]); });
  }, (i) => { GB.tonn(196 * 1.122 ** i, 0, 0.5, 0.09); const y = (document.querySelector(".svarspjald")?.getBoundingClientRect().bottom || 0) + 16, efst = b.querySelector("span")?.getBoundingClientRect().top || 0; o.style.top = `${y - document.querySelector(".bio").getBoundingClientRect().top}px`; o.innerHTML = efst - y > 60 ? `<span>${ALDIR.LISTI[i].nafn}</span>` : ""; });
}
const TAKN = { 0: "⬛", 10: "⬜", 30: "🟦", 60: "🟪", 85: "🟥", 100: "🟨" };
async function deila(b, glugga) {
  const heiti = b.textContent, u = await LOK.senda(`Skuggabaldur ${L.dagur ? `#${LOK.dagsnr(L.dagur) + 1}` : "aukaleikur"}: ${alls()} stig af ${L.svor.length * 100}, komst ${ALDIR.LISTI[ALDIR.nr(alls())].a}\n${L.svor.map((v) => TAKN[v.s]).join("")}`, glugga);
  if (u === "deilt" || (!u && glugga)) return; b.textContent = u ? "Afritað" : "Náði ekki að afrita"; setTimeout(() => { if (b.isConnected) b.textContent = heiti; }, 2000);
}
function haetta() { cancelAnimationFrame(ramma); ALDIR.svid.loka(); }
// Ýtt á skjáinn eða enter á meðan gengið er: beint á áfangastað
const flyta = (e) => { if (document.querySelector("[data-hamur=ferd],[data-hamur=ulfur]") && (e.type === "pointerdown" || e.key === "Enter" || e.key === " ")) { if (!e.repeat) ALDIR.svid.sleppa(); e.preventDefault(); } };
addEventListener("pointerdown", flyta); addEventListener("keydown", flyta);
// Sviðið fyllir það sem lyklaborðið skilur eftir
const haed = () => { const h = window.visualViewport?.height || innerHeight, e = document.documentElement; e.style.setProperty("--vh", `${h}px`); e.classList.toggle("lagt", h < 600); };
haed(); window.visualViewport?.addEventListener("resize", () => { haed(); if (document.querySelector("[data-hamur=spurn]")) { scrollTo(0, 0); stilla(); } });
GB.skra("skuggabaldur", { nafn: "Skuggabaldur", litur: "#1b2862", flokkar: false, mynd: `<image href="${PIXLAR.kottur(100)}" x="-4" y="4" width="96" height="80" style="image-rendering:pixelated"/>`, byrja, haetta,
  smellur: (d, b) => { if (d.dagur) opnaDag(d.dagur); else if (d.afturDagur) leikaDag(d.afturDagur); else if ("nyr" in d) hefja(velja()); else if ("afram" in d) afram(); else if ("afrita" in d) deila(b); else if ("nidur" in d) document.querySelector(".uppgjor").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); else if ("sleppa" in d) skila(0, "Þú slepptir þessari."); else if ("deila" in d) deila(b, true); else if ("hljodsk" in d) { GB.minni.set("hljod:af", GB.hljodAf() ? 0 : 1); b.textContent = GB.hljodAf() ? "Hljóð af" : "Hljóð á"; } }, get stada() { return k; }, get leikur() { return L; } });
})();
