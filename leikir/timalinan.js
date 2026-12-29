// Tímalínan. Spilin eru lögð í rétta tímaröð á borðið, dregin eða með því að ýta á bil. Ýtt er á spil til að snúa því við: á borðinu sést allt,
// spilið á hendi segir frá án þess að gefa upp ártalið. Í „Mjög erfitt“ þarf líka að velja rétta dagsetningu.
// Heiti og ártöl eru í timalina.js. Teikning og texti hvers spils eru í timalina/ og sótt þegar leikurinn er opnaður fyrst.
(() => {
const { svid, syna, segja, stokka, met, lok, minni, artal, tonn, hljodAf, FLOKKAR } = GB, UTG = "?v=4";
const SKRAR = { "Saga": "saga", "Landafræði": "landafraedi", "Menning": "menning", "Raunvísindi og Náttúrufræði": "raunvisindi", "Íþróttir": "ithrottir", "Ýmislegt": "ymislegt" };
const rolegt = () => matchMedia("(prefers-reduced-motion: reduce)").matches, bida = (ms) => new Promise((r) => setTimeout(r, ms));
const hljod = { leggja: () => tonn(210, 0, 0.09, 0.16, "sine", 120), snua: () => tonn(260, 0, 0.22, 0.05, "triangle", 620), rett: () => [523, 659, 784].forEach((x, i) => tonn(x, 0.3 + i * 0.07, 0.3, 0.08)), rangt: () => tonn(196, 0.3, 0.4, 0.09, "triangle", 120), taka: () => tonn(330, 0, 0.06, 0.05, "sine") };

const MANUDIR = ["janúar", "febrúar", "mars", "apríl", "maí", "júní", "júlí", "ágúst", "september", "október", "nóvember", "desember"];
const erfitt = () => minni.get("timalina:erfitt") === 1, metflokkur = (f) => (erfitt() ? f + ":erfitt" : f);
const dagur = ([d, m]) => `${d}. ${MANUDIR[m - 1]}`, dags = (s) => `${dagur(s.d)} ${artal(s.a)}`;
// Röðin á borðinu: eftir ártali, og í „Mjög erfitt“ eftir deginum innan ársins
const rod = (s) => s.a + (t?.erfitt ? (s.d[1] * 32 + s.d[0]) / 500 : 0);

let safn = null, bakgr, visbending, t = null, hard = false; // hard lifir áfram á lokaskjánum, þegar t er farið
async function hlada() {
  if (safn) return; const [teikn, dagar, vis, ...l] = await Promise.all(["teikn", "dagar", "visbending", ...Object.values(SKRAR)].map((s) => import(`./timalina/${s}.js${UTG}`))); bakgr = teikn.bakgr; visbending = vis.default;
  safn = Object.fromEntries(Object.keys(SKRAR).map((k, i) => { const m = new Map(l[i].default.map((x) => [x[0], x])); return [k, TIMALINA[k].split("\n").map((r, j) => { const [a, x] = r.split("|"), [, b, teikna, s] = m.get(+a); return { id: SKRAR[k] + j, a: +a, x, k, b, teikna, s, d: dagar.default[SKRAR[k]].get(+a) }; })]; }));
}
// Á borðinu eru teikningarnar kyrrar myndir, svo síminn ráði við mörg spil. Á bakhliðinni er teikningin lifandi.
const svg = (s, stort) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 214" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bakgr(s.b, stort)}${s.teikna()}</svg>`;
const mynd = (s) => (s.mynd ??= "data:image/svg+xml," + encodeURIComponent(svg(s, false).replaceAll("Lilita One,Vollkorn,serif", "Georgia,serif")));
// Mjúk bandstrik í lengstu orðin, svo þau komist fyrir á litlu spili
const SKIPTING = ["Örlygsstaða-bardagi", "heildar-manntalið", "Alþingis-hátíðin", "Októberbyltingin".replace("bylt", "-bylt"), "borgara-stríðið", "keisara-dæmið", "stjórnar-skrá", "Konstantín-ópel", "afstæðis-kenninguna", "sólmiðju-kenninguna", "landreks-kenninguna", "Stjörnustríðs-myndin", "Hafnar-brúin", "Borgarfjarðar-brúin", "Hvalfjarðar-göngin", "Ermarsunds-göngin", "Kárahnjúka-virkjun", "Nóbels-verðlaunin", "Nóbels-verðlaun", "nútímaólympíu-leikarnir", "Vetrarólympíu-leikarnir", "heimsmeistara-mótið", "Þorvaldsens-félagið", "Thorvaldsens-félagið", "Slysavarna-félag", "Alþýðu-sambandi", "Alþýðu-samband", "Karla-landslið", "Einokunar-verslun", "Gleði-leikinn", "gleði-leikinn", "Skaftár-eldar", "jómfrúar-ferðinni", "Kjarna-klofnun", "Montgolfier-bræðra", "Voyager-geimförunum", "Þjóð-leikhúsið", "metsölu-bók", "röntgen-geisla", "heimsmeistarar".replace("meist", "-meist"), "töfra-teninginn", "Berlínar-múrinn", "Frelsis-styttan", "Pétursborg".replace("borg", "-borg"), "Súes-skurðurinn", "Panama-skurðurinn", "Empire State-byggingin"].map((x) => [x.replace("-", ""), x.replace("-", "\u00AD")]);
const skipt = (x) => SKIPTING.reduce((a, [f, t]) => a.replace(f, t), x);
const armerki = (s, hard) => (hard ? `<b class="tl-ar dags"><i>${dagur(s.d)}</i>${artal(s.a)}</b>` : `<b class="tl-ar">${artal(s.a)}</b>`);
const framhlid = (s, synaAr) => `<span class="tl-fram"><img src="${mynd(s)}" alt="" draggable="false"><span class="tl-heiti">${skipt(s.x)}</span>${synaAr ? armerki(s, hard) : ""}</span>`;
const timi = (s) => (hard ? dags(s) : artal(s.a));
const spil = (s) => (s === t?.spurt ? `<div class="tl-spil spurt">${framhlid(s, false)}<b class="tl-ar">?</b></div>` : `<button class="tl-spil" data-spil="${s.id}" aria-label="${timi(s)}: ${s.x}. Lesa meira">${framhlid(s, true)}</button>`);
const bilheiti = (i) => (i === 0 ? `Setja á undan ${timi(t.rod[0])}` : i === t.rod.length ? `Setja á eftir ${timi(t.rod[i - 1])}` : `Setja milli ${timi(t.rod[i - 1])} og ${timi(t.rod[i])}`);
const bil = (i) => `<button class="tl-bil" data-bil="${i}" aria-label="${bilheiti(i)}"><i></i></button>`;
const el = (q) => svid.querySelector(q);

async function byrja(f) {
  const min = (t = { f, erfitt: (hard = erfitt()) }); if (!safn) syna(`<p class="tl-saeki" role="status">Stokka spilin…</p>`);
  try { await hlada(); } catch { if (t === min) syna(`<div class="lok"><h1>Spilin bárust ekki</h1><p>Athugaðu nettenginguna og reyndu aftur.</p><button class="takki" data-aftur>Reyna aftur</button></div>`); return; }
  if (t !== min) return; const s = stokka((f === "Allt" ? Object.values(safn).flat() : safn[f]).filter((x) => !t.erfitt || x.d));
  Object.assign(t, { rod: [s.pop()], stokkur: s, lif: 3, stig: 0, upptekinn: false }); t.nyja = t.stokkur.pop();
  syna(`<div class="tl"><div class="stada"><span id="tl-stig"></span><button class="tl-hljod" data-hljod aria-label="Hljóð"></button><span class="lif" role="img"></span></div>
<div class="tl-bord"><div class="tl-rod"></div></div><p class="tl-bod" id="tl-bod"></p><div class="tl-hendi"></div></div>`);
  teiknaRod(); teiknaStodu(); hendi(true); bod("Dragðu spilið á línuna eða ýttu á bil."); midja(el(".tl-spil"), false);
}
const bod = (x, h = "") => { const b = el("#tl-bod"); b.textContent = x; b.className = "tl-bod " + h; };
function teiknaStodu() { el("#tl-stig").textContent = `${t.stig} rétt`; const l = el(".lif"); l.setAttribute("aria-label", `${t.lif} líf eftir`); l.innerHTML = [1, 2, 3].map((i) => `<i class="${i > t.lif ? "farid" : ""}"></i>`).join(""); const h = el("[data-hljod]"); h.textContent = hljodAf() ? "Hljóð af" : "Hljóð á"; h.setAttribute("aria-pressed", !hljodAf()); }
function teiknaRod() { el(".tl-rod").innerHTML = bil(0) + t.rod.map((s, i) => spil(s) + bil(i + 1)).join(""); }
function midja(e, mjukt = true) { const b = el(".tl-bord"); if (e) b.scrollTo({ left: e.offsetLeft + e.offsetWidth / 2 - b.clientWidth / 2, behavior: mjukt && !rolegt() ? "smooth" : "auto" }); }
function hendi(gefa) {
  const h = el(".tl-hendi"), eftir = Math.min(2, t.stokkur.length); h.innerHTML = Array.from({ length: eftir }, (_, i) => `<span class="tl-undir u${i}"></span>`).join("") + `<div class="tl-nyja" role="button" tabindex="0" data-spil="${t.nyja.id}" aria-label="Spilið þitt: ${t.nyja.x}. Lesa meira">${framhlid(t.nyja, false)}<i class="tl-snu" aria-hidden="true">↻</i></div>`;
  const n = el(".tl-nyja"); draga(n); n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); opna(n, true); } }); if (t.stokkur.length) mynd(t.stokkur.at(-1)); if (gefa && !rolegt()) n.animate([{ transform: "translateY(60%) rotate(9deg) scale(.8)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.25,1.4,.45,1)" });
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
    if (!dro) { if (!haett && !t.upptekinn) opna(n, true); return; }
    if (b && !haett) return setja(+b.dataset.bil); const fra = n.style.transform; n.style.transform = ""; b?.classList.remove("opid"); n.animate([{ transform: fra }, { transform: "none" }], { duration: 320, easing: "cubic-bezier(.25,1.4,.45,1)" });
  };
  n.addEventListener("pointerup", sleppa(false)); n.addEventListener("pointercancel", sleppa(true));
}

/* ---------- Spilið lagt niður: það flýgur á réttan stað, snýst við á leiðinni og sýnir ártalið ---------- */
async function setja(i) {
  if (t.upptekinn) return; const min = t, n = t.nyja, r = t.rod, v = rod(n), rett = (i === 0 || rod(r[i - 1]) <= v) && (i === r.length || v <= rod(r[i])); t.upptekinn = true;
  if (!rett) { i = r.findIndex((s) => rod(s) > v); if (i < 0) i = r.length; t.lif--; } else if (t.erfitt) t.spurt = n; else t.stig++;
  const fra = el(".tl-nyja").getBoundingClientRect(), adur = new Map([...svid.querySelectorAll(".tl-spil")].map((e) => [e.dataset.spil, e.getBoundingClientRect().left]));
  r.splice(i, 0, n); el(".tl-nyja").style.visibility = "hidden"; teiknaRod(); const e = el(".tl-rod").children[2 * i + 1]; midja(e, false); e.classList.add(rett ? "rett" : "rangt"); hljod.leggja();
  if (!rolegt()) {
    for (const s of svid.querySelectorAll(".tl-spil")) if (s !== e && adur.has(s.dataset.spil)) { const d = adur.get(s.dataset.spil) - s.getBoundingClientRect().left; if (d) s.animate([{ transform: `translateX(${d}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.3,1.1,.4,1)" }); }
    const til = e.getBoundingClientRect(), a = `translate(${fra.left + fra.width / 2 - til.left - til.width / 2}px,${fra.top + fra.height / 2 - til.top - til.height / 2}px) scale(${fra.width / til.width})`; e.style.zIndex = 5; el(".tl-bord").classList.add("flug"); e.classList.add("an-ars"); hljod.snua();
    setTimeout(() => e.classList.remove("an-ars"), 230); await e.animate([{ transform: `perspective(900px) ${a} rotateY(0deg)` }, { transform: `perspective(900px) translate(0,-14px) scale(1.12) rotateY(90deg)`, offset: 0.5, easing: "ease-out" }, { transform: "perspective(900px) translate(0,-14px) scale(1.12) rotateY(-90deg)", offset: 0.501 }, { transform: "perspective(900px) rotateY(0deg)" }], { duration: 460, easing: "ease-in" }).finished.catch(() => {});
    if (t !== min || !e.isConnected) return; e.style.zIndex = ""; el(".tl-bord").classList.remove("flug");
  }
  if (t.spurt) return spyrja(n, i);
  svara(n, rett, e, rett ? `Rétt! Það var ${timi(n)}` : `Rangt. Það var ${timi(n)}`);
}
// Það sem gerist eftir svar: hljóð, staðan og næsta spil
async function svara(n, rett, e, svar) {
  const min = t; rett ? hljod.rett() : hljod.rangt(); navigator.vibrate?.(rett ? 12 : [30, 40, 30]); if (!rett && !rolegt()) e.animate([{}, { transform: "translateX(-7px)" }, { transform: "translateX(7px)" }, { transform: "translateX(-4px)" }, {}], 340);
  teiknaStodu(); const punktur = svar.endsWith(".") ? "" : ".";
  if (!t.lif || !t.stokkur.length) { bod(svar + punktur, rett ? "gott" : "vont"); await bida(rolegt() ? 700 : 1300); if (t === min) lokin(n); return; }
  t.nyja = t.stokkur.pop(); hendi(true); bod(svar + punktur, rett ? "gott" : "vont"); segja(`${svar}${punktur} Næsta spil: ${t.nyja.x}`); t.upptekinn = false;
}
// „Mjög erfitt“: staðurinn er réttur en dagsetningin er eftir. Leikmaðurinn slær hana inn sjálfur
function spyrja(n) {
  hljod.taka(); navigator.vibrate?.(10);
  const reitur = (k, heiti, lengd) => `<label>${heiti}<input name="${k}" inputmode="numeric" pattern="[0-9]*" maxlength="${lengd}" autocomplete="off" enterkeyhint="${k === "ar" ? "done" : "next"}"></label>`;
  el(".tl-hendi").innerHTML = `<form class="tl-dags" novalidate>${reitur("d", "Dagur", 2)}${reitur("m", "Mánuður", 2)}${reitur("ar", n.a < 0 ? "Ár f.Kr." : "Ár", 4)}<button>Svara</button></form>`;
  const f = el(".tl-dags"), [d, m, ar] = f.querySelectorAll("input"), min = t;
  // Hoppað áfram um leið og reiturinn er fullur
  d.oninput = () => { if (d.value.length === 2 || +d.value > 3) m.focus(); }; m.oninput = () => { if (m.value.length === 2 || +m.value > 1) ar.focus(); };
  f.onsubmit = (e) => { e.preventDefault(); if (t !== min) return; const autt = [d, m, ar].find((i) => !+i.value); if (autt) { autt.focus(); f.animate([{}, { transform: "translateX(-7px)" }, { transform: "translateX(7px)" }, {}], 260); return; } svaraDags(+d.value, +m.value, +ar.value); };
  bod("Réttur staður! En hvaða dag?", "gott"); segja("Réttur staður. Sláðu inn dagsetninguna."); d.focus({ preventScroll: true });
  if (!rolegt()) f.animate([{ transform: "translateY(30px)", opacity: 0 }, { transform: "none", opacity: 1 }], 260);
}
async function svaraDags(d, m, ar) {
  const n = t?.spurt; if (!n) return; const min = t, rett = d === n.d[0] && m === n.d[1] && ar === Math.abs(n.a); t.spurt = null; rett ? t.stig++ : t.lif--;
  document.activeElement?.blur(); for (const i of svid.querySelectorAll(".tl-dags :is(input,button)")) i.disabled = true; el(".tl-dags").classList.add(rett ? "rett" : "rangt");
  const gamalt = el(".tl-spil.spurt"); gamalt.insertAdjacentHTML("afterend", spil(n)); const e = gamalt.nextElementSibling; gamalt.remove(); e.classList.add(rett ? "rett" : "rangt"); scrollTo(0, 0); midja(e, false);
  bod(rett ? `Rétt! ${dags(n)}` : `Rangt. Það var ${dags(n)}`, rett ? "gott" : "vont");
  await bida(rett ? 800 : 1800); if (t === min) svara(n, rett, e, rett ? `Rétt! ${dags(n)}` : `Rangt. Það var ${dags(n)}`);
}
function lokin(n) {
  const { f, stig, rod, lif } = t, nytt = met("timalina", metflokkur(f), stig), vann = lif > 0;
  lok(vann ? "Þú kláraðir stokkinn!" : "Leik lokið", stig, vann ? "rétt sett í röðina." : `rétt sett í röðina. Síðasta spilið var ${timi(n)}${timi(n).endsWith(".") ? "" : "."}`, nytt);
  const l = el(".lok"); l.classList.add("tl-lok"); l.querySelector("p").insertAdjacentHTML("afterend", `<div class="tl-bord"><div class="tl-rod">${rod.map(spil).join("")}</div></div>`); midja(el(`[data-spil="${n.id}"]`), false);
}

/* ---------- Spilinu snúið við: það stækkar upp í næstum allan skjáinn og bakhliðin segir frá ---------- */
let opid = null;
// falid: spilið á hendi. Þá sést hvorki ártalið né neitt sem kemur upp um það
function opna(e, falid = false) {
  const s = Object.values(safn).flat().find((x) => x.id === e.dataset.spil); if (!s || opid) return; const lit = FLOKKAR.find((f) => f[0] === s.k)[2], d = document.createElement("div"); d.className = "tl-stort"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", s.x);
  d.innerHTML = `<div class="tl-flett"><div class="tl-hlid tl-a">${framhlid(s, !falid)}</div><div class="tl-hlid tl-b lifandi" style="--c:${lit}"><div class="tl-mynd${falid ? " falid" : ""}">${svg(s, true)}${falid ? "" : armerki(s, hard)}</div><div class="tl-texti"><small>${s.k}</small><h2>${s.x}</h2><p>${falid ? visbending(SKRAR[s.k] + s.a, s.s) : s.s}</p></div><button class="tl-loka" aria-label="Loka"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg></button></div></div>`;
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

/* ---------- Upphafsskjárinn: þrjú spil á línu, erfiðleikinn og flokkarnir með myndum ---------- */
const SYNI = { "Allt": null, "Saga": ["Saga", 1492], "Landafræði": ["Landafræði", 1889], "Menning": ["Menning", 1889], "Raunvísindi og Náttúrufræði": ["Raunvísindi og Náttúrufræði", 1969], "Íþróttir": ["Íþróttir", 1972], "Ýmislegt": ["Ýmislegt", 1912] };
const spjald = (k, a) => safn[k].find((s) => s.a === a);
async function valmynd() {
  const min = (t = { valmynd: true }); try { await hlada(); } catch { if (t === min) syna(`<div class="lok"><h1>Spilin bárust ekki</h1><p>Athugaðu nettenginguna og reyndu aftur.</p><button class="takki" data-aftur>Reyna aftur</button></div>`); return; }
  if (t !== min) return;
  const vifta = [["Saga", 1492], ["Menning", 1889], ["Raunvísindi og Náttúrufræði", 1969]].map(([k, a], i) => { const s = spjald(k, a); return `<span class="v${i}"><img src="${mynd(s)}" alt=""><b>${a}</b></span>`; }).join("");
  const flokkur = ([f, , lit]) => { myndir = (f === "Allt" ? Object.keys(SYNI).slice(1, 6) : [f]).map((x) => `<img src="${mynd(spjald(...SYNI[x]))}" alt="">`).join(""), v = minni.get("timalina:" + metflokkur(f)); return `<button class="tl-flokkur${f === "Allt" ? " allt" : ""}" style="--c:${f === "Allt" ? "#2b1d15" : lit}" data-flokkur="${f}">${myndir}<span>${f.replace("Raunvísindi og Náttúrufræði", "Raunvísindi og náttúra")}</span>${v ? `<small>★ ${v}</small>` : ""}</button>`; };
  syna(`<div class="tl-valmynd"><div class="tl-vifta" aria-hidden="true">${vifta}</div><h1>Tímalínan</h1>
<div class="tl-hamur" role="group" aria-label="Erfiðleiki">${["Venjulegt", "Mjög erfitt"].map((n, i) => `<button data-hamur-tl="${i}" aria-pressed="${erfitt() === !!i}">${n}</button>`).join("")}</div>
<p class="tl-regla">${erfitt() ? "Raðaðu og skrifaðu rétta dagsetningu" : "Raðaðu atburðunum í rétta tímaröð"}</p>
<div class="tl-flokkar">${FLOKKAR.map(flokkur).join("")}</div></div>`);
}

GB.skra("timalina", {
  nafn: "Tímalínan", litur: "#a3271b", mynd: "", byrja, valmynd,
  smellur(d, b) {
    if (d.hamurTl) { minni.set("timalina:erfitt", +d.hamurTl); hljod.taka(); valmynd().then(() => svid.querySelector(`[data-hamur-tl="${d.hamurTl}"]`)?.focus({ preventScroll: true })); }
    else if (d.bil) setja(+d.bil); else if (d.spil) { if (!t?.upptekinn || t.spurt) opna(b); } else if ("hljod" in d) { minni.set("hljod:af", hljodAf() ? 0 : 1); teiknaStodu(); hljod.taka(); }
  },
  haetta() { loka(true); t = null; },
});
})();
