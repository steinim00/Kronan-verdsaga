// Tímalínan. Spilin eru lögð í rétta tímaröð á borðið, dregin eða með því að ýta á bil. Ýtt er á spil á borðinu til að snúa því við og lesa meira.
// Heiti og ártöl eru í timalina.js. Teikning og texti hvers spils eru í timalina/ og sótt þegar leikurinn er opnaður fyrst.
(() => {
const { svid, syna, segja, stokka, met, lok, minni, artal, tonn, hljodAf, FLOKKAR } = GB, UTG = "?v=3";
const SKRAR = { "Saga": "saga", "Landafræði": "landafraedi", "Menning": "menning", "Raunvísindi og Náttúrufræði": "raunvisindi", "Íþróttir": "ithrottir", "Ýmislegt": "ymislegt" };
const rolegt = () => matchMedia("(prefers-reduced-motion: reduce)").matches, bida = (ms) => new Promise((r) => setTimeout(r, ms));
const hljod = { leggja: () => tonn(210, 0, 0.09, 0.16, "sine", 120), snua: () => tonn(260, 0, 0.22, 0.05, "triangle", 620), rett: () => [523, 659, 784].forEach((x, i) => tonn(x, 0.3 + i * 0.07, 0.3, 0.08)), rangt: () => tonn(196, 0.3, 0.4, 0.09, "triangle", 120), taka: () => tonn(330, 0, 0.06, 0.05, "sine") };

let safn = null, bakgr, t = null;
async function hlada() {
  if (safn) return; const [teikn, ...l] = await Promise.all(["teikn", ...Object.values(SKRAR)].map((s) => import(`./timalina/${s}.js${UTG}`))); bakgr = teikn.bakgr;
  safn = Object.fromEntries(Object.keys(SKRAR).map((k, i) => { const m = new Map(l[i].default.map((x) => [x[0], x])); return [k, TIMALINA[k].split("\n").map((r, j) => { const [a, x] = r.split("|"), [, b, teikna, s] = m.get(+a); return { id: SKRAR[k] + j, a: +a, x, k, b, teikna, s }; })]; }));
}
// Á borðinu eru teikningarnar kyrrar myndir, svo síminn ráði við mörg spil. Á bakhliðinni er teikningin lifandi.
const svg = (s, stort) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 214" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bakgr(s.b, stort)}${s.teikna()}</svg>`;
const mynd = (s) => (s.mynd ??= "data:image/svg+xml," + encodeURIComponent(svg(s, false).replaceAll("Lilita One,Vollkorn,serif", "Georgia,serif")));
// Mjúk bandstrik í lengstu orðin, svo þau komist fyrir á litlu spili
const SKIPTING = ["Örlygsstaða-bardagi", "heildar-manntalið", "Alþingis-hátíðin", "Októberbyltingin".replace("bylt", "-bylt"), "borgara-stríðið", "keisara-dæmið", "stjórnar-skrá", "Konstantín-ópel", "afstæðis-kenninguna", "sólmiðju-kenninguna", "landreks-kenninguna", "Stjörnustríðs-myndin", "Hafnar-brúin", "Borgarfjarðar-brúin", "Hvalfjarðar-göngin", "Ermarsunds-göngin", "Kárahnjúka-virkjun", "Nóbels-verðlaunin", "Nóbels-verðlaun", "nútímaólympíu-leikarnir", "Vetrarólympíu-leikarnir", "heimsmeistara-mótið", "Þorvaldsens-félagið", "Thorvaldsens-félagið", "Slysavarna-félag", "Alþýðu-sambandi", "Alþýðu-samband", "Karla-landslið", "Einokunar-verslun", "Gleði-leikinn", "gleði-leikinn", "Skaftár-eldar", "jómfrúar-ferðinni", "Kjarna-klofnun", "Montgolfier-bræðra", "Voyager-geimförunum", "Þjóð-leikhúsið", "metsölu-bók", "röntgen-geisla", "heimsmeistarar".replace("meist", "-meist"), "töfra-teninginn", "Berlínar-múrinn", "Frelsis-styttan", "Pétursborg".replace("borg", "-borg"), "Súes-skurðurinn", "Panama-skurðurinn", "Empire State-byggingin"].map((x) => [x.replace("-", ""), x.replace("-", "\u00AD")]);
const skipt = (x) => SKIPTING.reduce((a, [f, t]) => a.replace(f, t), x);
const framhlid = (s, synaAr) => `<span class="tl-fram"><img src="${mynd(s)}" alt="" draggable="false"><span class="tl-heiti">${skipt(s.x)}</span>${synaAr ? `<b class="tl-ar">${artal(s.a)}</b>` : ""}</span>`;
const spil = (s) => `<button class="tl-spil" data-spil="${s.id}" aria-label="${artal(s.a)}: ${s.x}. Lesa meira">${framhlid(s, true)}</button>`;
const bilheiti = (i) => (i === 0 ? `Setja á undan ${artal(t.rod[0].a)}` : i === t.rod.length ? `Setja á eftir ${artal(t.rod[i - 1].a)}` : `Setja milli ${artal(t.rod[i - 1].a)} og ${artal(t.rod[i].a)}`);
const bil = (i) => `<button class="tl-bil" data-bil="${i}" aria-label="${bilheiti(i)}"><i></i></button>`;
const el = (q) => svid.querySelector(q);

async function byrja(f) {
  const min = (t = { f }); if (!safn) syna(`<p class="tl-saeki" role="status">Stokka spilin…</p>`);
  try { await hlada(); } catch { if (t === min) syna(`<div class="lok"><h1>Spilin bárust ekki</h1><p>Athugaðu nettenginguna og reyndu aftur.</p><button class="takki" data-aftur>Reyna aftur</button></div>`); return; }
  if (t !== min) return; const s = stokka(f === "Allt" ? Object.values(safn).flat() : safn[f]);
  Object.assign(t, { rod: [s.pop()], stokkur: s, lif: 3, stig: 0, upptekinn: false }); t.nyja = t.stokkur.pop();
  syna(`<div class="tl"><div class="stada"><span id="tl-stig"></span><button class="tl-hljod" data-hljod aria-label="Hljóð"></button><span class="lif" role="img"></span></div>
<div class="tl-bord"><div class="tl-rod"></div></div><p class="tl-bod" id="tl-bod"></p><div class="tl-hendi"></div></div>`);
  teiknaRod(); teiknaStodu(); hendi(true); bod("Hvar á spilið heima? Dragðu það á línuna eða ýttu á bil."); midja(el(".tl-spil"), false);
}
const bod = (x, h = "") => { const b = el("#tl-bod"); b.textContent = x; b.className = "tl-bod " + h; };
function teiknaStodu() { el("#tl-stig").textContent = `${t.stig} rétt`; const l = el(".lif"); l.setAttribute("aria-label", `${t.lif} líf eftir`); l.innerHTML = [1, 2, 3].map((i) => `<i class="${i > t.lif ? "farid" : ""}"></i>`).join(""); const h = el("[data-hljod]"); h.textContent = hljodAf() ? "Hljóð af" : "Hljóð á"; h.setAttribute("aria-pressed", !hljodAf()); }
function teiknaRod() { el(".tl-rod").innerHTML = bil(0) + t.rod.map((s, i) => spil(s) + bil(i + 1)).join(""); }
function midja(e, mjukt = true) { const b = el(".tl-bord"); if (e) b.scrollTo({ left: e.offsetLeft + e.offsetWidth / 2 - b.clientWidth / 2, behavior: mjukt && !rolegt() ? "smooth" : "auto" }); }
function hendi(gefa) {
  const h = el(".tl-hendi"), eftir = Math.min(2, t.stokkur.length); h.innerHTML = Array.from({ length: eftir }, (_, i) => `<span class="tl-undir u${i}"></span>`).join("") + `<div class="tl-nyja" role="img" aria-label="Spilið þitt: ${t.nyja.x}">${framhlid(t.nyja, false)}</div>`;
  const n = el(".tl-nyja"); draga(n); if (t.stokkur.length) mynd(t.stokkur.at(-1)); if (gefa && !rolegt()) n.animate([{ transform: "translateY(60%) rotate(9deg) scale(.8)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.25,1.4,.45,1)" });
}

/* ---------- Að draga spilið: bilið sem er næst opnast og línan rennur til hliðar við jaðrana ---------- */
function draga(n) {
  let p = null, valid = null, x = 0, y = 0, lykkja = 0;
  const velja = (b) => { if (b === valid) return; valid?.classList.remove("opid"); valid = b; if (b) { b.classList.add("opid"); hljod.taka(); navigator.vibrate?.(6); } };
  const leita = () => { const bord = el(".tl-bord").getBoundingClientRect(); if (y > bord.bottom + 46) return velja(null); let best = null, d = 1e9; for (const b of svid.querySelectorAll(".tl-bil")) { const r = b.getBoundingClientRect(), q = Math.abs(r.left + r.width / 2 - x); if (q < d) { d = q; best = b; } } velja(best); };
  const renna = () => { if (!p?.dregur) return; const b = el(".tl-bord"), r = b.getBoundingClientRect(), v = x < r.left + 56 ? (x - r.left - 56) / 5 : x > r.right - 56 ? (x - r.right + 56) / 5 : 0; if (v && y < r.bottom + 46) { b.scrollLeft += v; leita(); } lykkja = requestAnimationFrame(renna); };
  n.addEventListener("pointerdown", (e) => { if (t.upptekinn || e.button) return; p = { x: e.clientX, y: e.clientY, dregur: false }; try { n.setPointerCapture(e.pointerId); } catch { /* sum tæki leyfa það ekki */ } });
  n.addEventListener("pointermove", (e) => {
    if (!p) return; x = e.clientX; y = e.clientY; const dx = x - p.x, dy = y - p.y; if (!p.dregur) { if (Math.hypot(dx, dy) < 7) return; p.dregur = true; n.classList.add("dregid"); el(".tl").classList.add("dregur"); hljod.taka(); renna(); }
    n.style.transform = `translate(${dx}px,${dy}px) rotate(${Math.max(-8, Math.min(8, dx / 22))}deg) scale(.74)`; leita();
  });
  const sleppa = (haett) => () => {
    if (!p) return; const dro = p.dregur; p = null; cancelAnimationFrame(lykkja); el(".tl")?.classList.remove("dregur"); n.classList.remove("dregid"); const b = valid; valid = null;
    if (!dro) { if (!haett) { bod("Settu spilið fyrst á línuna. Þá geturðu snúið því við."); n.animate([{ transform: "none" }, { transform: "rotate(-4deg) scale(1.03)" }, { transform: "rotate(3deg)" }, { transform: "none" }], 320); } return; }
    if (b && !haett) return setja(+b.dataset.bil); const fra = n.style.transform; n.style.transform = ""; b?.classList.remove("opid"); n.animate([{ transform: fra }, { transform: "none" }], { duration: 320, easing: "cubic-bezier(.25,1.4,.45,1)" });
  };
  n.addEventListener("pointerup", sleppa(false)); n.addEventListener("pointercancel", sleppa(true));
}

/* ---------- Spilið lagt niður: það flýgur á réttan stað, snýst við á leiðinni og sýnir ártalið ---------- */
async function setja(i) {
  if (t.upptekinn) return; const min = t, n = t.nyja, r = t.rod, rett = (i === 0 || r[i - 1].a <= n.a) && (i === r.length || n.a <= r[i].a); t.upptekinn = true;
  if (!rett) { i = r.findIndex((s) => s.a > n.a); if (i < 0) i = r.length; t.lif--; } else t.stig++;
  const fra = el(".tl-nyja").getBoundingClientRect(), adur = new Map([...svid.querySelectorAll(".tl-spil")].map((e) => [e.dataset.spil, e.getBoundingClientRect().left]));
  r.splice(i, 0, n); el(".tl-nyja").style.visibility = "hidden"; teiknaRod(); const e = el(`[data-spil="${n.id}"]`); midja(e, false); e.classList.add(rett ? "rett" : "rangt"); hljod.leggja();
  if (!rolegt()) {
    for (const s of svid.querySelectorAll(".tl-spil")) if (s !== e && adur.has(s.dataset.spil)) { const d = adur.get(s.dataset.spil) - s.getBoundingClientRect().left; if (d) s.animate([{ transform: `translateX(${d}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.3,1.1,.4,1)" }); }
    const til = e.getBoundingClientRect(), a = `translate(${fra.left + fra.width / 2 - til.left - til.width / 2}px,${fra.top + fra.height / 2 - til.top - til.height / 2}px) scale(${fra.width / til.width})`; e.style.zIndex = 5; el(".tl-bord").classList.add("flug"); e.classList.add("an-ars"); hljod.snua();
    setTimeout(() => e.classList.remove("an-ars"), 230); await e.animate([{ transform: `perspective(900px) ${a} rotateY(0deg)` }, { transform: `perspective(900px) translate(0,-14px) scale(1.12) rotateY(90deg)`, offset: 0.5, easing: "ease-out" }, { transform: "perspective(900px) translate(0,-14px) scale(1.12) rotateY(-90deg)", offset: 0.501 }, { transform: "perspective(900px) rotateY(0deg)" }], { duration: 460, easing: "ease-in" }).finished.catch(() => {});
    if (t !== min || !e.isConnected) return; e.style.zIndex = ""; el(".tl-bord").classList.remove("flug");
  }
  rett ? hljod.rett() : hljod.rangt(); navigator.vibrate?.(rett ? 12 : [30, 40, 30]); if (!rett && !rolegt()) e.animate([{}, { transform: "translateX(-7px)" }, { transform: "translateX(7px)" }, { transform: "translateX(-4px)" }, {}], 340);
  teiknaStodu(); const svar = rett ? `Rétt! Það var ${artal(n.a)}` : `Rangt. Það var ${artal(n.a)}`, punktur = svar.endsWith(".") ? "" : ".";
  if (!t.lif || !t.stokkur.length) { bod(svar + punktur, rett ? "gott" : "vont"); await bida(rolegt() ? 700 : 1300); if (t === min) lokin(n); return; }
  t.nyja = t.stokkur.pop(); hendi(true); bod(`${svar}${punktur} Ýttu á spil til að lesa meira.`, rett ? "gott" : "vont"); segja(`${svar}${punktur} Næsta spil: ${t.nyja.x}`); t.upptekinn = false;
}
function lokin(n) {
  const { f, stig, rod, lif } = t, nytt = met("timalina", f, stig), vann = lif > 0;
  lok(vann ? "Þú kláraðir stokkinn!" : "Leik lokið", stig, vann ? "rétt sett í röðina." : `rétt sett í röðina. Síðasta spilið var ${artal(n.a)}${n.a < 0 ? "" : "."}`, nytt);
  const l = el(".lok"); l.classList.add("tl-lok"); l.querySelector("p").insertAdjacentHTML("afterend", `<div class="tl-bord"><div class="tl-rod">${rod.map(spil).join("")}</div></div><p class="tl-lokbod">Ýttu á spil til að lesa meira um atburðinn.</p>`); midja(el(`[data-spil="${n.id}"]`), false);
}

/* ---------- Spilinu snúið við: það stækkar upp í næstum allan skjáinn og bakhliðin segir frá ---------- */
let opid = null;
function opna(e) {
  const s = Object.values(safn).flat().find((x) => x.id === e.dataset.spil); if (!s || opid) return; const lit = FLOKKAR.find((f) => f[0] === s.k)[2], d = document.createElement("div"); d.className = "tl-stort"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", s.x);
  d.innerHTML = `<div class="tl-flett"><div class="tl-hlid tl-a">${framhlid(s, true)}</div><div class="tl-hlid tl-b lifandi" style="--c:${lit}"><div class="tl-mynd">${svg(s, true)}<b class="tl-ar">${artal(s.a)}</b></div><div class="tl-texti"><small>${s.k}</small><h2>${s.x}</h2><p>${s.s}</p></div><button class="tl-loka" aria-label="Loka"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg></button></div></div>`;
  document.body.append(d); const k = d.querySelector(".tl-flett"), afstada = () => { const a = e.getBoundingClientRect(), b = { w: k.offsetWidth, h: k.offsetHeight }; return `translate(${a.left + a.width / 2 - innerWidth / 2}px,${a.top + a.height / 2 - innerHeight / 2}px) scale(${a.width / b.w},${a.height / b.h})`; };
  opid = { d, k, e, afstada }; hljod.snua(); navigator.vibrate?.(8); document.documentElement.classList.add("tl-opid"); e.style.visibility = "hidden";
  if (!rolegt()) { d.animate([{ backgroundColor: "rgb(43 29 21/0)" }, {}], 380); k.animate([{ transform: `${afstada()} rotateY(0deg)` }, { transform: "translate(0,-10px) scale(.9) rotateY(110deg)", offset: 0.6 }, { transform: "rotateY(180deg)" }], { duration: 680, easing: "cubic-bezier(.35,.05,.25,1)" }); }
  d.querySelector(".tl-loka").focus({ preventScroll: true }); d.addEventListener("click", (v) => { if (v.target === d || v.target.closest(".tl-loka")) loka(); });
}
async function loka(strax = false) {
  const o = opid; if (!o || o.lokar) return; o.lokar = true; document.documentElement.classList.remove("tl-opid");
  if (!strax && !rolegt() && o.e.isConnected) { hljod.snua(); o.d.animate([{}, { backgroundColor: "rgb(43 29 21/0)" }], { duration: 420, fill: "forwards" }); await o.k.animate([{ transform: "rotateY(180deg)" }, { transform: `${o.afstada()} rotateY(0deg)` }], { duration: 440, easing: "cubic-bezier(.4,0,.3,1)", fill: "forwards" }).finished.catch(() => {}); }
  o.e.style.visibility = ""; o.d.remove(); opid = null; if (!strax) o.e.focus?.({ preventScroll: true });
}
addEventListener("keydown", (e) => { if (!opid) return; if (e.key === "Escape") loka(); if (e.key === "Tab") { e.preventDefault(); opid.d.querySelector(".tl-loka").focus(); } });

GB.skra("timalina", {
  nafn: "Tímalínan", litur: "#a3271b", mynd: "", byrja,
  smellur(d, b) { if (d.bil) setja(+d.bil); else if (d.spil) { if (!t?.upptekinn) opna(b); } else if ("hljod" in d) { minni.set("hljod:af", hljodAf() ? 0 : 1); teiknaStodu(); hljod.taka(); } },
  haetta() { loka(true); t = null; },
});
})();
