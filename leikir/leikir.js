(() => {
const svid = document.getElementById("svid"), rodd = document.getElementById("rodd");
const FLOKKAR = [["Allt", "allt", "#1d1a16"], ["Saga", "saga", "#c62b24"], ["Landafræði", "landafraedi", "#2350d8"], ["Menning", "menning", "#7a2f9e"], ["Raunvísindi og Náttúrufræði", "raunvisindi", "#0b7a4c"], ["Íþróttir", "ithrottir", "#c4500a"], ["Ýmislegt", "ymislegt", "#d22f6c"]];
const HEITI = { timalina: "Tímalínan", milljon: "Milljónin" };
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
function forsida() {
  syna(`<h1>Veldu leik</h1>
<button class="leikur" data-leikur="timalina" style="background:#2350d8"><svg viewBox="0 0 86 86" aria-hidden="true"><path d="M14 4v78" stroke="#ffcb1f" stroke-width="8" stroke-linecap="round"/><g fill="#fff"><rect x="28" y="4" width="56" height="20" rx="6"/><rect x="28" y="62" width="56" height="20" rx="6"/></g><rect x="24" y="32" width="58" height="22" rx="6" fill="#ffcb1f" transform="rotate(-7 53 43)"/></svg><span><h2>Tímalínan</h2>Settu atburði í rétta röð. Þú mátt klikka þrisvar.</span></button>
<button class="leikur" data-leikur="milljon" style="background:#7a2f9e"><svg viewBox="0 0 86 86" aria-hidden="true"><g fill="#fff"><rect x="4" y="60" width="18" height="22" rx="4"/><rect x="25" y="44" width="18" height="38" rx="4"/><rect x="46" y="28" width="18" height="54" rx="4"/></g><rect x="67" y="6" width="18" height="76" rx="4" fill="#ffcb1f"/></svg><span><h2>Milljónin</h2>15 spurningar sem þyngjast og þrjár hjálparleiðir.</span></button>`);
}
function velja(leikur) {
  const m = (f) => { const v = minni.get(leikur + ":" + f); return v ? `Met: ${leikur === "milljon" ? kr(v) : v}` : ""; };
  syna(`<h1>${HEITI[leikur]}</h1><div class="flokkar">${FLOKKAR.map(([f, mynd, c]) => `<button class="flokkur${f === "Allt" ? " allt" : ""}" style="--c:${c}" data-flokkur="${f}"><img src="myndir/${mynd}.svg" alt=""><span>${f}</span><small>${m(f)}</small></button>`).join("")}</div>`);
}
const lok = (fyrirsogn, tala, texti, nytt) => { syna(`<div class="lok"><h1>${fyrirsogn}</h1><div class="tala">${tala}</div><p>${texti}${nytt ? " Nýtt met!" : ""}</p><button class="takki" data-aftur>Spila aftur</button><button class="lina" data-flokkaval>Velja annan flokk</button></div>`); segja(`${fyrirsogn} ${tala} ${texti}`); scrollTo(0, 0); };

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
const UPPH = [1000, 2000, 3000, 5000, 10000, 20000, 30000, 50000, 75000, 100000, 150000, 250000, 400000, 600000, 1000000], ORYGGI = [5, 10];
let m;
function byrjaMilljon(f) {
  const sott = [0, 1, 2].map((e) => nyjarSidast(flokkar(MILLJON, f).flatMap((k) => MILLJON[k].split("\n\n")[e].split("\n"))));
  m = { f, sott, nr: 0, hjalp: { helm: 1, skipta: 1, lid: 1 } }; naestaSpurning(); scrollTo(0, 0);
}
function naestaSpurning() { const [q, ...s] = m.sott[Math.floor(m.nr / 5)].pop().split("|"); Object.assign(m, { q, rett: s[0], svor: stokka(s), ut: [], valid: null, stada: "", lid: "", ny: true }); merkja(q); teiknaMilljon(); segja(q); }
const tryggt = () => { const o = ORYGGI.filter((x) => x <= m.nr).pop(); return o ? UPPH[o - 1] : 0; };
function teiknaMilljon() {
  const h = (k, n) => `<button data-hjalp="${k}" ${m.hjalp[k] && !m.stada ? "" : "disabled"}>${n}</button>`;
  syna(`<div class="stada"><span>Spurning ${m.nr + 1} af 15</span><span class="upphaed">${kr(UPPH[m.nr])}</span></div>
<div class="threp" aria-hidden="true">${UPPH.map((_, i) => `<i class="${i < m.nr ? "b" : i === m.nr ? "n" : ""}${ORYGGI.includes(i + 1) ? " o" : ""}"></i>`).join("")}</div>
<div class="spurn${m.ny ? " ny" : ""}"><h2>${m.q}</h2></div>
<div class="svor">${m.svor.map((s, i) => `<button class="svar${m.ut.includes(s) ? " ut" : ""}${m.stada && s === m.rett ? " rett" : m.stada && s === m.valid ? " rangt" : ""}" data-svar="${i}" aria-pressed="${s === m.valid}" ${m.stada ? "disabled" : ""}><b>${"ABCD"[i]}</b>${s}</button>`).join("")}</div>
${m.lid ? `<div class="lid">${m.lid}</div>` : ""}
<div class="hjalp">${h("helm", "50:50")}${h("lid", "Spyrja liðið")}${h("skipta", "Ný spurning")}</div>
<div class="nedst">${m.stada ? `<button class="takki" data-afram>${m.stada === "rett" && m.nr < 14 ? "Næsta spurning" : "Áfram"}</button>` : m.valid ? `<button class="takki" data-laesa>Læsa svari</button>` : m.nr ? `<button class="lina" data-haetta>Hætta með ${kr(UPPH[m.nr - 1])}</button>` : ""}</div>`); m.ny = false;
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
function laesa() { m.stada = m.valid === m.rett ? "rett" : "rangt"; teiknaMilljon(); segja(m.stada === "rett" ? "Rétt!" : `Rangt. Rétt svar er ${m.rett}.`); svid.querySelector("[data-afram]").focus({ preventScroll: true }); }
function afram() {
  if (m.stada === "rett") { if (m.nr < 14) { m.nr++; naestaSpurning(); return scrollTo(0, 0); } return lok("Milljónin er þín!", kr(1000000), "Þú svaraðir öllum 15 spurningunum rétt.", met("milljon", m.f, 1000000)); }
  const v = tryggt(); lok("Leik lokið", kr(v), `Rétt svar var ${m.rett}.`, met("milljon", m.f, v));
}

// ---- Leiðir og smellir. Slóðin er #leikur eða #leikur/flokkur svo bakkhnappur símans virki
const leid = () => decodeURIComponent(location.hash.slice(1)).split("/");
function opna() {
  const [l, f] = leid(); document.title = HEITI[l] || "Leikir"; scrollTo(0, 0);
  if (!HEITI[l]) forsida(); else if (!FLOKKAR.some((x) => x[0] === f)) velja(l); else (l === "timalina" ? byrjaTimalinu : byrjaMilljon)(f);
}
addEventListener("hashchange", opna);
document.getElementById("merki").onclick = () => { location.hash = ""; };
svid.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset, [l] = leid();
  if (d.leikur) location.hash = d.leikur;
  else if (d.flokkur) location.hash = `${l}/${encodeURIComponent(d.flokkur)}`;
  else if ("aftur" in d) opna();
  else if ("flokkaval" in d) location.hash = l;
  else if (d.bil) setja(+d.bil);
  else if (d.svar) { m.valid = m.svor[+d.svar]; teiknaMilljon(); svid.querySelector("[data-laesa]").scrollIntoView({ block: "nearest" }); svid.querySelector(`[data-svar="${d.svar}"]`).focus({ preventScroll: true }); }
  else if (d.hjalp) hjalpa(d.hjalp);
  else if ("laesa" in d) laesa();
  else if ("afram" in d) afram();
  else if ("haetta" in d) { const v = UPPH[m.nr - 1]; lok("Vel spilað", kr(v), `Rétt svar við síðustu spurningunni var ${m.rett}.`, met("milljon", m.f, v)); }
});
opna();
})();
