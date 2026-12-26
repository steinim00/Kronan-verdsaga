(() => {
const svid = document.getElementById("svid"), rodd = document.getElementById("rodd");
const FLOKKAR = [["Allt", "allt", "#1d1a16"], ["Saga", "saga", "#c62b24"], ["Landafræði", "landafraedi", "#2350d8"], ["Menning", "menning", "#7a2f9e"], ["Raunvísindi og Náttúrufræði", "raunvisindi", "#0b7a4c"], ["Íþróttir", "ithrottir", "#c4500a"], ["Ýmislegt", "ymislegt", "#d22f6c"]];
// Nýir leikir skrá sig hér: GB.skra(id, { nafn, litur, mynd, flokkar, byrja, smellur, haetta })
const LEIKIR = {};
const HEITI = { timalina: "Tímalínan", milljon: "Milljónin", haerra: "Hærra eða lægra" };
const minni = { get: (k) => { try { return +localStorage.getItem("leikir:" + k) || 0; } catch { return 0; } }, set: (k, v) => { try { localStorage.setItem("leikir:" + k, v); } catch { /* metið geymist þá ekki */ } } };
const stokka = (l) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const kr = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ".") + " kr.";
const artal = (a) => (a < 0 ? -a + " f.Kr." : String(a));
const segja = (t) => { rodd.textContent = ""; requestAnimationFrame(() => (rodd.textContent = t)); };
const syna = (h) => { svid.innerHTML = h; };
// Spurningar sem hafa komið áður fara neðst í bunkann, þær elstu þó fyrst. Tekið er aftast af bunkanum.
const sed = () => { try { return JSON.parse(localStorage.getItem("leikir:sed")) || []; } catch { return []; } };
const merkja = (q) => { try { localStorage.setItem("leikir:sed", JSON.stringify([...sed().filter((x) => x !== q), q])); } catch { /* þá getur hún endurtekið sig */ } };
const nyjarSidast = (l) => { const s = new Map(sed().map((q, i) => [q, i])), n = (x) => s.get(x.split("|")[0]) ?? -1; return stokka(l).sort((a, b) => n(b) - n(a)); };
const met = (leikur, f, v) => { const k = leikur + ":" + f, g = minni.get(k); if (v > g) minni.set(k, v); return v > g; };
const flokkar = (gogn, f) => (f === "Allt" ? Object.keys(gogn) : [f]);

// ---- Valmynd
const IKON = {
  timalina: ["#2350d8", `<path d="M14 4v78" stroke="#ffcb1f" stroke-width="8" stroke-linecap="round"/><g fill="#fff"><rect x="28" y="4" width="56" height="20" rx="6"/><rect x="28" y="62" width="56" height="20" rx="6"/></g><rect x="24" y="32" width="58" height="22" rx="6" fill="#ffcb1f" transform="rotate(-7 53 43)"/>`],
  milljon: ["#7a2f9e", `<g fill="#fff"><rect x="4" y="60" width="18" height="22" rx="4"/><rect x="25" y="44" width="18" height="38" rx="4"/><rect x="46" y="28" width="18" height="54" rx="4"/></g><rect x="67" y="6" width="18" height="76" rx="4" fill="#ffcb1f"/>`],
  haerra: ["#c4500a", `<path d="M24 80V34H8L32 4l24 30H40v46z" fill="#ffcb1f"/><path d="M54 6v46H40l22 30 22-30H70V6z" fill="#fff"/>`],
};
function forsida() {
  const allir = [...Object.keys(IKON).map((k) => [k, ...IKON[k]]), ...Object.entries(LEIKIR).map(([k, l]) => [k, l.litur, l.mynd])];
  syna(`<h1>Veldu leik</h1><div class="flokkar leikjasafn">${allir.map(([k, c, i]) => `<button class="flokkur" style="--c:${c}" data-leikur="${k}" data-l="${k}"><svg viewBox="0 0 88 88" width="78" height="78" aria-hidden="true">${i}</svg><span>${HEITI[k]}</span></button>`).join("")}</div>`);
}
function velja(leikur) {
  const sersnid = LEIKIR[leikur]?.flokkar, listi = sersnid ? sersnid.map((f) => [f, null, f === "Allt" ? "#1d1a16" : LEIKIR[leikur].litur]) : FLOKKAR;
  const m = (f) => { const v = minni.get(leikur + ":" + f); return v ? `Met: ${leikur === "milljon" ? kr(v) : v}` : ""; };
  syna(`<h1>${HEITI[leikur]}</h1><div class="flokkar">${listi.map(([f, mynd, c]) => `<button class="flokkur${f === "Allt" ? " allt" : ""}" style="--c:${c}" data-flokkur="${f}">${mynd ? `<img src="myndir/${mynd}.svg" alt="">` : f === "Allt" ? `<img src="myndir/allt.svg" alt="">` : LEIKIR[leikur].flokksmynd(f)}<span>${f}</span><small>${m(f)}</small></button>`).join("")}</div>`);
}
const lok = (fyrirsogn, tala, texti, nytt) => { const [l] = leid(); LEIKIR[l]?.haetta?.(); ljos(""); syna(`<div class="lok"><h1>${fyrirsogn}</h1><div class="tala">${tala}</div><p>${texti}${nytt ? " Nýtt met!" : ""}</p><button class="takki" data-aftur>Spila aftur</button><button class="lina" data-flokkaval>${LEIKIR[l]?.flokkar === false ? "Allir leikir" : "Velja annan flokk"}</button></div>`); segja(`${fyrirsogn} ${tala} ${texti}`); scrollTo(0, 0); };

// ---- Tímalínan
let t;
function byrjaTimalinu(f) {
  const oll = flokkar(TIMALINA, f).flatMap((k) => TIMALINA[k].split("\n").map((l) => { const [a, x] = l.split("|"); return { a: +a, x, k }; }));
  const s = stokka(oll); t = { f, rod: [s.pop()], stokkur: s, lif: 3, stig: 0, sidast: null, skilabod: "Kom þetta á undan eða eftir?" };
  t.nyja = t.stokkur.pop(); teiknaTimalinu(); scrollTo(0, 0);
}
function teiknaTimalinu() {
  const bil = (i) => `<li><button class="bil" data-bil="${i}" aria-label="${i === 0 ? `Setja á undan ${artal(t.rod[0].a)}` : i === t.rod.length ? `Setja á eftir ${artal(t.rod[i - 1].a)}` : `Setja milli ${artal(t.rod[i - 1].a)} og ${artal(t.rod[i].a)}`}">Setja hér</button></li>`;
  syna(`<div class="hendi"><div class="stada"><span>${t.stig} rétt</span><span class="lif" role="img" aria-label="${t.lif} líf eftir">${[1, 2, 3].map((i) => `<i class="${i > t.lif ? "farid" : ""}"></i>`).join("")}</span></div>
<div class="nyja"><h2>${t.nyja.x}</h2><p>${t.skilabod}</p></div></div>
<ol class="rod">${bil(0)}${t.rod.map((s, i) => `<li><div class="spilid ${s === t.sidast ? (t.rett ? "rett" : "rangt") : ""}"><b>${artal(s.a)}</b><span>${s.x}${t.f === "Allt" ? `<small>${s.k}</small>` : ""}</span></div></li>${bil(i + 1)}`).join("")}</ol>`);
}
function setja(i) {
  const n = t.nyja, r = t.rod; t.rett = (i === 0 || r[i - 1].a <= n.a) && (i === r.length || n.a <= r[i].a);
  if (!t.rett) { i = r.findIndex((s) => s.a > n.a); if (i < 0) i = r.length; t.lif--; } else t.stig++;
  r.splice(i, 0, n); t.sidast = n; t.skilabod = t.rett ? `Rétt! Síðasta spil var ${artal(n.a)}` : `Rangt. Síðasta spil var ${artal(n.a)}`;
  if (!t.lif) { const m = met("timalina", t.f, t.stig); return lok("Leik lokið", t.stig, `rétt sett í röðina. Síðasta spilið, „${n.x}“, var ${artal(n.a)}${n.a < 0 ? "" : "."}`, m); }
  if (!t.stokkur.length) { const m = met("timalina", t.f, t.stig); return lok("Þú kláraðir stokkinn!", t.stig, "rétt sett í röðina.", m); }
  t.nyja = t.stokkur.pop(); teiknaTimalinu(); segja(`${t.skilabod}. Næst: ${t.nyja.x}`);
  svid.querySelector(".rett,.rangt").scrollIntoView({ block: "center" });
}

// ---- Milljónin
// Sigurvegarinn velur verðlaun, þó ekki peninga. „Nefndin“ er grín: óskin er hvorki send né geymd
const PENINGAR = /pening|mill?jon|mill?jar[ðd]|\bmill?(a|u|ur|jar[ðd].*)?\b|\bmilla?r?\b|\bkron(a|u|ur|um)\b|\bkr\b|\bkall(inn|ar|a)?\b|cash|money|monn?[iy]|\bevr(a|u|ur|um)\b|\beuro|dollar|\bpund\b|se[ðd]l|\baur|\bfe\b|storfe|fjarmagn|\blaun\b|bitcoin|rafmynt|million|þusund|\d{3}/;
function verdlaun() {
  const p = svid.querySelector(".lok p"), e = document.createElement("form"); e.className = "verdlaun"; e.noValidate = true;
  e.innerHTML = `<label for="osk">Vel gert! Hvað viltu í verðlaun?</label><div><input id="osk" maxlength="80" autocomplete="off" enterkeyhint="send" aria-describedby="oskbod"><button class="takki">Senda</button></div><p id="oskbod" role="alert"></p>`; p.after(e);
  e.addEventListener("submit", (a) => {
    a.preventDefault(); const i = e.querySelector("input"), b = e.querySelector("#oskbod"), t = i.value.trim(); if (!t) return i.focus();
    if (PENINGAR.test(t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/(\d)[. ](?=\d)/g, "$1"))) { b.textContent = "Villa! Peningar eru ekki í boði. Reyndu aftur."; e.classList.remove("villa"); void e.offsetWidth; e.classList.add("villa"); tonn(120, 0, 0.45, 0.2, "sawtooth", 80); return i.select(); }
    const s = document.createElement("p"); s.className = "nefnd"; s.setAttribute("role", "status"); s.textContent = `Ósk þín um verðlaun, „${t}“, hefur verið send til nefndar.`; e.replaceWith(s); [523, 659, 784].forEach((x, n) => tonn(x, n * 0.12, 0.5, 0.1));
  });
}
const UPPH = [1000, 2000, 3000, 5000, 10000, 20000, 30000, 50000, 75000, 100000, 150000, 250000, 400000, 600000, 1000000], ORYGGI = [5, 10];
let m;
function byrjaMilljon(f) {
  const sott = [0, 1, 2].map((e) => nyjarSidast(flokkar(MILLJON, f).flatMap((k) => MILLJON[k].split("\n\n")[e].split("\n"))));
  m = { f, sott, nr: 0, hjalp: { helm: 1, skipta: 1, lid: 1 } }; naestaSpurning(); scrollTo(0, 0);
}
function naestaSpurning() { const [q, ...s] = m.sott[Math.floor(m.nr / 5)].pop().split("|"); Object.assign(m, { q, rett: s[0], svor: stokka(s), ut: [], valid: null, stada: "", lid: "", ny: true }); merkja(q); teiknaMilljon(); segja(q); }
const tryggt = () => { const o = ORYGGI.filter((x) => x <= m.nr).pop(); return o ? UPPH[o - 1] : 0; };
function teiknaMilljon() {
  ljos(m.stada);
  const h = (k, n) => `<button data-hjalp="${k}" ${m.hjalp[k] && !m.stada ? "" : "disabled"}>${n}</button>`;
  syna(`<div class="stada"><span>Spurning ${m.nr + 1} af 15</span><button class="hljodtakki" data-hljod aria-pressed="${!hljodAf()}">${hljodAf() ? "Hljóð af" : "Hljóð á"}</button><span class="upphaed">${kr(UPPH[m.nr])}</span></div>
<div class="threp" aria-hidden="true">${UPPH.map((_, i) => `<i class="${i < m.nr ? "b" : i === m.nr ? "n" : ""}${ORYGGI.includes(i + 1) ? " o" : ""}"></i>`).join("")}</div>
<div class="salur" aria-hidden="true"></div>
<div class="spurn${m.ny ? " ny" : ""}"><h2>${m.q}</h2></div>
<div class="svor">${m.svor.map((s, i) => `<button class="svar${m.ut.includes(s) ? " ut" : ""}${m.stada === "laest" ? (s === m.valid ? " laest" : "") : m.stada && s === m.rett ? " rett" : m.stada && s === m.valid ? " rangt" : ""}" data-svar="${i}" aria-pressed="${s === m.valid}" ${m.stada ? "disabled" : ""}><b>${"ABCD"[i]}</b>${s}</button>`).join("")}</div>
${m.lid ? `<div class="lid">${m.lid}</div>` : ""}
<div class="hjalp">${h("helm", "50:50")}${h("lid", "Spyrja liðið")}${h("skipta", "Ný spurning")}</div>
<div class="nedst">${m.stada === "laest" ? "" : m.stada ? `<button class="takki" data-afram>Áfram</button>` : m.valid ? `<button class="takki" data-laesa>Læsa svari</button>` : ""}</div>`); m.ny = false;
}
function hjalpa(k) {
  if (!m.hjalp[k] || m.stada) return; m.hjalp[k] = 0;
  if (k === "skipta") return naestaSpurning();
  const eftir = () => m.svor.filter((s) => !m.ut.includes(s));
  if (k === "helm") { m.ut = stokka(m.svor.filter((s) => s !== m.rett)).slice(0, 2); if (m.ut.includes(m.valid)) m.valid = null; m.lid = ""; segja("Eftir standa " + eftir().join(" og ")); }
  // Liðið er tilbúningur: hver liðsmaður hefur rétt fyrir sér með líkum sem lækka eftir því sem spurningarnar þyngjast
  if (k === "lid") { const p = [0.9, 0.7, 0.5][Math.floor(m.nr / 5)], rong = eftir().filter((s) => s !== m.rett); m.lid = ["Fyrsti", "Annar", "Þriðji"].map((n) => `${n} liðsmaður segir <b>${Math.random() < p ? m.rett : stokka(rong)[0]}</b>.`).join("<br>"); segja(m.lid.replace(/<[^>]+>/g, " ")); }
  teiknaMilljon();
}
// Hljóðin eru búin til í vafranum, engar hljóðskrár. Stillingin geymist í símanum.
let hljomur; const hljodAf = () => minni.get("hljod:af") === 1;
function tonn(tidni, byrjun, lengd, styrkur = 0.12, tegund = "triangle", endar = tidni) {
  if (hljodAf()) return; try { hljomur ??= new AudioContext(); hljomur.resume(); const o = hljomur.createOscillator(), g = hljomur.createGain(), t0 = hljomur.currentTime + byrjun;
    o.type = tegund; o.frequency.setValueAtTime(tidni, t0); o.frequency.exponentialRampToValueAtTime(endar, t0 + lengd); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(styrkur, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + lengd); o.connect(g).connect(hljomur.destination); o.start(t0); o.stop(t0 + lengd + 0.05); } catch { /* leikurinn gengur án hljóðs */ }
}
const HLJOD = {
  laest: () => { for (let i = 0; i < 4; i++) { tonn(62, i * 0.42, 0.16, 0.5, "sine", 44); tonn(58, i * 0.42 + 0.15, 0.14, 0.35, "sine", 42); } tonn(147, 0, 1.7, 0.05, "sawtooth", 165); },
  rett: () => [392, 494, 587, 784].forEach((x, i) => tonn(x, i * 0.09, 0.5)), rangt: () => { tonn(196, 0, 0.5, 0.14, "sawtooth", 110); tonn(139, 0.05, 0.9, 0.16, "sawtooth", 62); },
  threp: () => [523, 659, 784, 1047].forEach((x, i) => tonn(x, i * 0.13, i === 3 ? 1.1 : 0.3, 0.1)),
};
const ljos = (x) => { document.documentElement.dataset.s = x; };
// Eins og í sjónvarpssal: svarið læsist, spennan bíður í augnablik og svo kemur rétta svarið í ljós
function laesa() {
  m.stada = "laest"; HLJOD.laest(); teiknaMilljon(); segja("Svarið er læst."); const nu = m, q = m.q;
  setTimeout(() => { if (m !== nu || m.q !== q || !svid.querySelector(".svor")) return; m.stada = m.valid === m.rett ? "rett" : "rangt"; HLJOD[m.stada](); teiknaMilljon(); segja(m.stada === "rett" ? "Rétt!" : `Rangt. Rétt svar er ${m.rett}.`); svid.querySelector("[data-afram]").focus({ preventScroll: true }); }, 1600);
}
function stigi() {
  ljos(""); if (ORYGGI.includes(m.nr + 1)) HLJOD.threp();
  syna(`<h1 class="stigaheiti">${kr(UPPH[m.nr])}</h1><ol class="stigi">${UPPH.map((u, i) => `<li class="${i === m.nr ? "her" : i < m.nr ? "buid" : ""}${ORYGGI.includes(i + 1) ? " oruggt" : ""}"><span>${i + 1}</span>${kr(u)}</li>`).reverse().join("")}</ol><div class="nedst"><button class="takki" data-naesta>Næsta spurning</button></div>`);
  segja(`Þú ert með ${kr(UPPH[m.nr])}`); scrollTo(0, 0); svid.querySelector("[data-naesta]").focus({ preventScroll: true });
}
function afram() {
  if (m.stada === "rett") { if (m.nr < 14) return stigi(); lok("Milljónin er þín!", kr(1000000), "Þú svaraðir öllum 15 spurningunum rétt.", met("milljon", m.f, 1000000)); return verdlaun(); }
  const v = tryggt(); lok("Leik lokið", kr(v), `Rétt svar var ${m.rett}.`, met("milljon", m.f, v));
}

// ---- Hærra eða lægra. Fimm umferðir í hverju setti, svo er skipt um efni
let h;
const tala = (v, e) => (/ár$/.test(e) ? artal(v) : String(v).replace(".", ",").replace(/\B(?=(\d{3})+$)/g, "."));
const olik = (s, a, b) => a.v !== b.v && Math.abs(a.v - b.v) >= s.g * Math.max(Math.abs(a.v), Math.abs(b.v));
function byrjaHaerra(f) { h = { f, stig: 0, sett: [], stada: "" }; nyttSett(); teiknaHaerra(); scrollTo(0, 0); segja(`${h.s.q} ${h.a.x}: ${tala(h.a.v, h.s.e)}. ${h.b.x}?`); }
function nyttSett() {
  if (!h.sett.length) { h.sett = stokka(HAERRA.filter((s) => h.f === "Allt" || s.f === h.f)); if (h.sett.length > 1 && h.sett.at(-1) === h.s) h.sett.reverse(); }
  h.s = h.sett.pop(); h.eftir = 5; h.bunki = stokka(h.s.l.split("\n").map((l) => { const [x, v] = l.split("|"); return { x, v: +v }; })); h.a = h.bunki.pop(); naestaPar();
}
// Næsta spil þarf að vera nógu ólíkt því sem fyrir er, svo ekki sé deilt um hvort er hærra
function naestaPar() { const i = h.bunki.findLastIndex((b) => olik(h.s, h.a, b)); if (i < 0 || !h.eftir) return nyttSett(); h.eftir--; h.b = h.bunki.splice(i, 1)[0]; h.ny = true; }
function teiknaHaerra() {
  const s = h.s, lit = FLOKKAR.find((x) => x[0] === s.f)[2], gildi = (k) => `<div class="gildi">${tala(k.v, s.e)}</div><small>${s.e}</small>`;
  syna(`<div class="stada"><span>${h.stig} í röð</span><span>${s.f}</span></div><h1 class="hvort">${s.q}</h1>
<div class="par" style="--c:${lit}"><div class="hlid"><h2>${h.a.x}</h2>${gildi(h.a)}</div>
<div class="hlid nedri ${h.stada}${h.ny ? " ny" : ""}"><h2>${h.b.x}</h2>${h.stada ? gildi(h.b) : `<div class="valid2"><button class="takki" data-gisk="1"><i aria-hidden="true">▲</i> ${s.m}</button><button class="takki" data-gisk="-1"><i aria-hidden="true">▼</i> ${s.n}</button></div>`}</div></div>
${h.stada === "rangt" ? `<div class="nedst"><button class="takki" data-ljuka>Áfram</button></div>` : ""}`); h.ny = false;
}
function giska(d) {
  if (h.stada) return; h.stada = Math.sign(h.b.v - h.a.v) === d ? "rett" : "rangt"; teiknaHaerra(); const g = tala(h.b.v, h.s.e);
  if (h.stada === "rangt") { segja(`Rangt. ${h.b.x}: ${g}.`); const k = svid.querySelector("[data-ljuka]"); k.focus({ preventScroll: true }); return k.scrollIntoView({ block: "nearest" }); }
  h.stig++; svid.querySelector(".stada span").textContent = `${h.stig} í röð`; const nu = h;
  setTimeout(() => { if (h !== nu || leid()[0] !== "haerra" || !svid.querySelector(".hlid")) return; h.stada = ""; h.a = h.b; naestaPar(); teiknaHaerra(); segja(`Rétt, ${g}. ${h.s.q} ${h.a.x}: ${tala(h.a.v, h.s.e)}. ${h.b.x}?`); }, 1300);
}

// ---- Leiðir og smellir. Slóðin er #leikur eða #leikur/flokkur svo bakkhnappur símans virki
const leid = () => decodeURIComponent(location.hash.slice(1)).split("/");
function opna() {
  const [l, f] = leid(), n = LEIKIR[l]; document.title = HEITI[l] || "Leikir"; scrollTo(0, 0); Object.values(LEIKIR).forEach((x) => x.haetta?.());
  document.documentElement.dataset.l = HEITI[l] ? l : ""; ljos(""); document.querySelector("meta[name=theme-color]").content = getComputedStyle(document.documentElement).backgroundColor;
  if (!HEITI[l]) return forsida(); if (n?.flokkar === false) return n.byrja();
  if (!(n?.flokkar || FLOKKAR.map((x) => x[0])).includes(f)) return velja(l);
  (n ? n.byrja : { timalina: byrjaTimalinu, milljon: byrjaMilljon, haerra: byrjaHaerra }[l])(f);
}
addEventListener("hashchange", opna);
document.getElementById("merki").onclick = () => { location.hash = ""; };
svid.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset, [l] = leid();
  if (d.leikur) location.hash = d.leikur;
  else if (d.flokkur) location.hash = `${l}/${encodeURIComponent(d.flokkur)}`;
  else if ("aftur" in d) opna();
  else if ("flokkaval" in d) location.hash = LEIKIR[l]?.flokkar === false ? "" : l;
  else if (LEIKIR[l]) LEIKIR[l].smellur?.(d, b);
  else if (d.bil) setja(+d.bil);
  else if (d.svar) { m.valid = m.svor[+d.svar]; teiknaMilljon(); svid.querySelector("[data-laesa]").scrollIntoView({ block: "nearest" }); svid.querySelector(`[data-svar="${d.svar}"]`).focus({ preventScroll: true }); }
  else if (d.hjalp) hjalpa(d.hjalp);
  else if ("hljod" in d) { minni.set("hljod:af", hljodAf() ? 0 : 1); teiknaMilljon(); }
  else if (d.gisk) giska(+d.gisk);
  else if ("ljuka" in d) lok("Leik lokið", h.stig, `í röð. ${h.b.x}: ${tala(h.b.v, h.s.e)} ${/ár$/.test(h.s.e) ? "" : h.s.e}`.trim() + ".", met("haerra", h.f, h.stig));
  else if ("laesa" in d) laesa();
  else if ("naesta" in d) { m.nr++; naestaSpurning(); scrollTo(0, 0); }
  else if ("afram" in d) afram();
});
window.GB = { leikir: LEIKIR, tonn, hljodAf, svid, syna, segja, stokka, met, lok, minni, artal, FLOKKAR, nyjarSidast, merkja, skra: (k, l) => { LEIKIR[k] = l; HEITI[k] = l.nafn; } };
// Fjórir kostir fyrir mynd: rétta heitið og þrjú önnur úr sama flokki
GB.kostir = (m) => stokka([m[1], ...stokka(MYNDIR.filter((x) => x[0] === m[0] && x[1] !== m[1])).slice(0, 3).map((x) => x[1])]);
GB.myndir = (f) => stokka(MYNDIR.filter((x) => f === "Allt" || x[0] === f));
GB.MYNDFLOKKAR = ["Allt", "Listaverk", "Mannvirki", "Dýr", "Sögufólk", "Skip"];
GB.myndaflokkur = (f) => { const m = MYNDIR.find((x) => x[0] === f); return `<img class="ljosmynd" src="gripir/${m[2]}.webp" alt="">`; };
document.addEventListener("DOMContentLoaded", opna);
})();
