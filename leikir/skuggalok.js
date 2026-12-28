// Dómurinn eftir hverja spurningu og niðurstaðan í lok leiks: kúrfan, tölfræði, stigatafla, slóðin, aldirnar, öll svörin og fyrri leikir.
// Allt er geymt í vafranum. Þegar leikurinn fer í gagnagrunn þarf aðeins að skipta um `spil` (sækja) og `vista` (skrifa).
window.SKUGGALOK = (() => {
const LYKILL = "leikir:skuggabaldur7:", STIG = [10, 30, 60, 85, 100], UPPHAF = "2026-12-20", DAGAR = ["sun", "mán", "þri", "mið", "fim", "fös", "lau"];
const HEITI = { 100: "Skuggabaldur", 85: "Furðulegt", 60: "Skrítið", 30: "Þekkt", 10: "Allir vita" };
const VIDBROGD = { 0: "Ekkert svar", 10: "Of augljóst til að vera nefnt", 30: "Þriðja vísbending", 60: "Önnur vísbending", 85: "Seint í fyrstu eða snemma í annarri vísbendingu", 100: "Snemma í fyrstu vísbendingu!" };
// Heimildin aftan við fróðleikinn, þar sem hún hefur verið staðfest
const heimild = (f) => (f?.h ? ` <a class="heimildin" href="${f.h[1]}" target="_blank" rel="noopener">(${f.h[0]})</a>` : "");
const VERUR = { 0: "Mammútur", 10: "Skarabíti", 30: "Ben-Húr", 60: "Ljónið hans Leonardos", 85: "Geimhundur", 100: "Skuggabaldur" };
const saekja = (l, annars) => { try { return JSON.parse(localStorage.getItem(LYKILL + l)) ?? annars; } catch { return annars; } };
const geyma = (l, v) => { try { localStorage.setItem(LYKILL + l, JSON.stringify(v)); } catch { /* geymist þá ekki */ } };
const hreint = (t) => String(t).replace(/[&<>"]/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[s]);
const einfalt = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const el = (id) => document.getElementById(id), vera = (s, fl = "") => `<i class="vera ${fl}" style="background-image:url(${PIXLAR.vera(s)})" aria-hidden="true"></i>`;

// ---- Leikur dagsins: allir fá sömu spurningar sama dag og þær endurtaka sig ekki fyrr en bunkinn er búinn
const idag = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Atlantic/Reykjavik" });
const dagsnr = (d) => Math.round((Date.parse(d) - Date.parse(UPPHAF)) / 864e5), faera = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
function gata(d, spurningar, fjoldi) {
  const nr = dagsnr(d), umferd = Math.max(1, Math.floor(spurningar.length / fjoldi)), reitur = ((nr % umferd) + umferd) % umferd; let s = (Math.floor(nr / umferd) + 1000) * 2654435761 >>> 0;
  const sl = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const l = [...spurningar]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(sl() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l.slice(reitur * fjoldi, (reitur + 1) * fjoldi);
}

// ---- Geymsla. Fyrsta tilraun dagsins telur í tölfræðinni, allar fara á stigatöflu dagsins
const dagar = () => saekja("dagar", {}), spil = (d) => saekja("spil", []).filter((x) => x.d === d);
function vista(k, stig) {
  if (!k.dagur) return; const id = Date.now(), allt = dagar(); k.id = id; k.fyrsta = !allt[k.dagur];
  if (k.fyrsta) { allt[k.dagur] = { id, a: idag(), s: stig, svor: k.svor.map((v) => ({ q: v.x.id, s: v.s, t: v.svar })) }; geyma("dagar", allt); }
  geyma("spil", [...saekja("spil", []), { id, d: k.dagur, s: stig, h: k.svor.filter((v) => v.s === 100).length, n: saekja("nafn", "") }].slice(-500));
}
function tolur() {
  const allt = dagar(), l = Object.values(allt), rettir = Object.keys(allt).filter((d) => allt[d].a === d).sort(); let lengst = 0, nu = 0, sidast = "";
  for (const d of rettir) { nu = sidast && faera(sidast, 1) === d ? nu + 1 : 1; lengst = Math.max(lengst, nu); sidast = d; }
  if (sidast !== idag() && sidast !== faera(idag(), -1)) nu = 0;
  return [["Leikir", l.length], ["Runa", nu], ["Lengsta runa", lengst], ["Besta skor", Math.max(0, ...l.map((x) => x.s))], ["Meðalskor", l.length ? Math.round(l.reduce((a, x) => a + x.s, 0) / l.length) : 0]];
}

// ---- Kúrfan er reiknuð út frá spurningunum sjálfum: svona dreifast stigin ef staðreyndir eru valdar af handahófi
function dreifing(l) {
  let p = [1], m = 0, v = 0;
  for (const x of l) { const n = Array(p.length + 20).fill(0), s = x.l.map((f) => f.s), u = s.reduce((a, b) => a + b, 0) / s.length; m += u; v += s.reduce((a, b) => a + (b - u) ** 2, 0) / s.length; for (const f of s) p.forEach((q, i) => { n[i + f / 5] += q / s.length; }); p = n; }
  return { m, sd: Math.sqrt(v), undir: (n) => p.slice(0, n / 5).reduce((a, b) => a + b, 0) };
}
function kurfa(l, stig) {
  const D = dreifing(l), hamark = l.length * 100, X = (n) => 10 + (n / hamark) * 340, h = (n) => Math.exp(-(((n - D.m) / D.sd) ** 2) / 2), Y = (n) => 118 - h(n) * 100, pk = []; for (let i = 0; i <= 100; i++) pk.push(`${X((i / 100) * hamark).toFixed(1)} ${Y((i / 100) * hamark).toFixed(1)}`);
  const merki = []; for (let i = 0; i <= hamark; i += 100) if (Math.abs(X(i) - X(stig)) > 24) merki.push(`<text x="${X(i)}" y="134">${i}</text>`);
  const pr = Math.min(99, Math.round(D.undir(stig) * 100));
  return `<svg class="kurfa" viewBox="0 0 360 140" role="img" aria-label="Stigin þín, ${stig}, á kúrfu frá 0 upp í ${hamark}"><defs><linearGradient id="kf" x2="0" y2="1"><stop stop-color="#5be8a0" stop-opacity=".5"/><stop offset="1" stop-color="#5be8a0" stop-opacity=".05"/></linearGradient></defs><path d="M10 118L${pk.join("L")}L350 118z" fill="url(#kf)"/><path d="M${pk.join("L")}" fill="none" stroke="#5be8a0" stroke-width="2"/><path d="M10 118h340" stroke="#5a68a8"/><path d="M${X(stig)} 118V${Y(stig)}" stroke="#d8f23c" stroke-width="2"/><rect x="${X(stig) - 4}" y="${Y(stig) - 4}" width="8" height="8" fill="#d8f23c"/>${merki.join("")}<text class="thu" x="${X(stig)}" y="134">ÞÚ</text></svg>
<p class="betra">Hærra en ${pr}% af slembisvörum</p><p class="smatt">Kúrfan sýnir hvernig stigin dreifast ef staðreyndir eru valdar af handahófi.</p>`;
}

// ---- Stigatafla dagsins: allir sem hafa spilað leik dagsins í þessum vafra
function tafla(k) {
  const l = spil(k.dagur).sort((a, b) => b.s - a.s || a.id - b.id); if (!l.length) return ""; const medal = Math.round(l.reduce((a, x) => a + x.s, 0) / l.length);
  return `<div class="tolur thrjar">${[["Leikir", l.length], ["Meðalskor", medal], ["Skuggabaldrar", l.reduce((a, x) => a + x.h, 0)]].map(([n, t]) => `<div><small>${n}</small><b>${t}</b></div>`).join("")}</div>
<div class="tafla"><div class="haus"><span>#</span><span>Leikmaður</span><span>Stig</span></div><ol tabindex="0" aria-label="Stigatafla">${l.map((x) => { const saeti = l.findIndex((y) => y.s === x.s) + 1, eg = x.id === k.id; return `<li class="${eg ? "eg" : saeti < 4 ? "s" + saeti : ""}"><span>${saeti}.</span><span class="${x.n || eg ? "" : "nafnlaus"}">${eg ? (x.n ? hreint(x.n) + " (þú)" : "Þú") : hreint(x.n) || "nafnlaus"}</span><b>${x.s}</b></li>`; }).join("")}</ol></div>`;
}

// ---- Slóðin: því fáránlegra sem svarið er, þeim mun lengra kemst veran
const slod = (k) => `<div class="slod rammi"><div class="km" aria-hidden="true">${STIG.map((s) => `<i class="l${s}" style="left:${s}%"><b>${s}</b></i>`).join("")}</div><ol>${k.svor.map((v) => `<li class="l${v.s}" style="--b:${v.s}%"><span class="sr">${v.x.q}: ${v.s} stig</span><i>${vera(v.s)}</i></li>`).join("")}</ol></div>`;
const aldirnar = (stig) => { const min = ALDIR.nr(stig), L = ALDIR.LISTI; return `<ol class="aldir rammi">${L.map((o, i) => `<li class="${i === min ? "minn" : i < min ? "farin" : "oskod"}"${i === min ? ' aria-current="true"' : ""}><img src="${ALDIR.smamynd(i)}" alt=""><b>${L[i + 1] ? `${o.fra}–${L[i + 1].fra - 5}` : `${o.fra}+`}</b><span><strong>${o.nafn}</strong>${o.lysing}</span></li>`).join("")}</ol>`; };

// ---- Svörin: hver spurning opnast og sýnir allar staðreyndirnar, með síu og leit
function svarid(v, i) {
  const fleiri = v.x.l.filter((f) => f.s > v.s).length, undir = !v.s ? `Hér voru ${v.x.l.length} staðreyndir í boði` : fleiri ? `<b>${fleiri}</b> ${fleiri === 1 ? "svar gefur" : "svör gefa"} fleiri stig` : `<em>Ekkert gefur fleiri stig</em>`;
  return `<details class="svarid rammi l${v.s}" data-nr="${i}"><summary><span class="nr">${i + 1}</span>${vera(v.s)}<span class="mid"><small>${v.x.q}</small><strong>${v.svar || "Ekkert svar"}</strong><small class="undirl">${undir}</small></span><b class="plus">+${v.s}</b></summary><div class="innra"></div></details>`;
}
function opnaSvar(d, k) {
  const v = k.svor[+d.dataset.nr], e = d.querySelector(".innra"); if (e.innerHTML) return; let sia = 0; const l = [...v.x.l].sort((a, b) => b.s - a.s);
  const mitt = l.find((f) => f.t === v.svar);
  e.innerHTML = `${mitt ? `<div class="mittsvar"><h3>${mitt.t}</h3><p>${mitt.n}${heimild(mitt)}</p></div>` : ""}<h3 class="allt-heiti">Öll svörin</h3><div class="siur">${[0, ...[...STIG].reverse()].map((s) => [s, s ? l.filter((f) => f.s === s).length : l.length]).filter((x) => x[1]).map(([s, n]) => `<button type="button" class="${s ? "l" + s : ""}" data-sia="${s}" aria-pressed="${!s}">${s ? HEITI[s] : "Öll"} <span>${n}</span></button>`).join("")}</div><input type="search" placeholder="Leita í svörunum" aria-label="Leita í svörunum" autocomplete="off"><ul tabindex="0" aria-label="Öll svörin"></ul>${v.x.h ? `<a class="heimild" href="${v.x.h}" target="_blank" rel="noopener">Lesa meira</a>` : ""}`;
  const inn = e.querySelector("input"), teikna = () => { const t = einfalt(inn.value.trim()), r = l.filter((f) => (!sia || f.s === sia) && einfalt(f.t).includes(t)); e.querySelector("ul").innerHTML = r.length ? r.map((f) => `<li><details class="l${f.s}${f.t === v.svar ? " mitt" : ""}"${f.s === 100 && f !== mitt ? " open" : ""}><summary>${vera(f.s)}<span>${f.t}</span><b>+${f.s}</b></summary><p>${f.n}${heimild(f)}</p></details></li>`).join("") : `<li class="ekkert">Ekkert svar fannst.</li>`; };
  inn.addEventListener("input", teikna); e.querySelector(".siur").addEventListener("click", (a) => { const b = a.target.closest("button"); if (!b) return; sia = +b.dataset.sia; e.querySelectorAll(".siur button").forEach((x) => x.setAttribute("aria-pressed", x === b)); teikna(); }); teikna();
}

// ---- Fyrri leikir: átta síðustu dagar
function dagatal(valinn) {
  const allt = dagar(), nu = idag();
  return `<div class="dagatal rammi">${[7, 6, 5, 4, 3, 2, 1, 0].map((n) => faera(nu, -n)).filter((d) => dagsnr(d) >= 0).map((d) => { const s = allt[d], v = s ? `${s.s} stig` : d === nu ? "í dag" : "óspilað";
    return `<button type="button" data-dagur="${d}" class="${s ? "spilad" : ""}${d === nu ? " idag" : ""}"${d === valinn ? ' aria-current="date"' : ""}><small>${DAGAR[new Date(d).getUTCDay()]}</small><b>${+d.slice(8)}</b>${s ? `<img class="oldin" src="${ALDIR.smamynd(ALDIR.nr(s.s))}" alt="${ALDIR.LISTI[ALDIR.nr(s.s)].nafn}">` : `<canvas class="nott" width="17" height="17" aria-hidden="true"></canvas>`}<span>${v}</span></button>`; }).join("")}</div>`;
}

const vidbragd = (k) => (k.x?.l.find((f) => f.t === k.svar)?.d ? "Þetta var dæmið" : VIDBROGD[k.s]);
// Dómurinn. Hann birtist um leið og svarið er staðfest: `p` er hversu langt gangan er komin og veran hleypur eftir stikunni á sama hraða
function domur(k, gengur) {
  return `<div class="rammi svarspjald l${k.s}${gengur ? " gengur" : ""}"><div class="efri"><h2 aria-label="${vidbragd(k)}">${gengur ? vidbragd(k).split(" ").map((o, i, l) => `<span>${[...o].map((x, j) => `<i style="animation-delay:${(l.slice(0, i).join("").length + j) * 45}ms">${x}</i>`).join("")}</span>`).join(" ") : vidbragd(k)}</h2><b class="plus">+${gengur ? 0 : k.s}</b></div><div class="stika" aria-hidden="true"><i style="width:${gengur ? 0 : k.s}%"></i>${STIG.map((s) => `<span style="left:${s}%"${!gengur && s <= k.s ? ' class="nad"' : ""}>${s}</span>`).join("")}${vera(k.s, "hleypur")}</div>`;
}
function framvinda(e, k, p) {
  const n = k.s * p, st = e.querySelector(".stika"); if (!st) return; st.style.setProperty("--p", n / 100); st.firstChild.style.width = `${n}%`; e.querySelector(".plus").textContent = `+${Math.round(n)}`;
  st.querySelectorAll("span").forEach((x, i) => { if (STIG[i] <= n + 0.01 && !x.className) { x.className = "nad"; if (p < 1) SKUGGAHLJOD.threp(i); } });
}
// Dómurinn í heild þegar gangan er búin. `sidasta` er síðasta spurning leiksins
function lokadomur(k, stig, sidasta) {
  el("spjaldid").innerHTML = `<div class="fyrsti">${domur(k)}<p class="stadreynd">${k.svar ? `„${k.svar}“` : k.x.q}</p>${k.nanar ? `<p class="nanar">${k.nanar}${heimild(k.x.l.find((f) => f.t === k.svar))}</p>` : ""}</div><div class="afram"><button class="takki stor" data-afram>${sidasta ? "Sjá niðurstöðu" : "Næsta spurning"} <i aria-hidden="true">▶</i></button></div></div>`;
  framvinda(GB.svid, k, 1); scrollTo(0, 0); GB.svid.querySelector("[data-afram]").focus({ preventScroll: true }); GB.segja(`${k.s} stig. ${vidbragd(k)} ${k.svar} ${k.nanar || ""} ${stig} stig alls. ${ALDIR.LISTI[ALDIR.nr(stig)].nafn}.`);
}
function syna(k) {
  const stig = k.svor.reduce((a, v) => a + v.s, 0), n = k.svor.length, o = ALDIR.LISTI[ALDIR.nr(stig)], kafli = (h, x, u = "") => `<section><h2>${h}${u ? `<small> · ${u}</small>` : ""}</h2>${x}</section>`;
  el("spjaldid").innerHTML = `<div class="fyrsti"><div class="rammi efst"><p>Þú komst</p><h2>${o.a}</h2><div class="alls"><strong>${stig}</strong><span>stig af ${n * 100}${k.met ? "<br>Nýtt met!" : ""}</span></div><ol class="sjo">${k.svor.map((v) => `<li class="l${v.s}" title="${v.x.q}">${vera(v.s)}<b>${v.s}</b></li>`).join("")}</ol></div>
<div class="afram"><button class="takki stor" data-nyr>Nýr leikur <i aria-hidden="true">▶</i></button><button class="lina" data-nidur>Sjá öll svörin <i aria-hidden="true">▼</i></button></div></div>
<div class="uppgjor">
${kafli("Svörin", `<p class="smatt">Ýttu á spurningu til að sjá öll svörin.</p><div class="svorin">${k.svor.map(svarid).join("")}</div>`)}
${kurfa(k.svor.map((v) => v.x), stig)}
<div class="deiling"><button class="takki" data-afrita>Afrita niðurstöðu</button>${navigator.share ? `<button class="lina" data-deila>Deila</button>` : ""}</div>
<div class="tolur fimm">${tolur().map(([h, x]) => `<div><small>${h}</small><b>${x}</b></div>`).join("")}</div>
${k.dagur ? kafli("Stigatafla dagsins", `<div id="stigatafla">${tafla(k)}</div>${k.id ? `<form id="nafnform" class="ein"><label class="sr" for="nafnid">Nafnið þitt</label><input id="nafnid" maxlength="20" autocomplete="off" placeholder="Nafnið þitt" value="${hreint(spil(k.dagur).find((x) => x.id === k.id)?.n ?? saekja("nafn", ""))}"><button class="takki">Vista</button></form>` : ""}<p class="smatt">Taflan sýnir þá sem hafa spilað í þessum vafra.</p><button class="lina" data-aftur-dagur="${k.dagur}">Næsti leikmaður</button>`) : ""}
${kafli("Slóðin", slod(k), "lengra er fáránlegra")}
${kafli("Aldirnar", aldirnar(stig, n), "ragnarök eru síðust")}
${kafli("Tilkynna villu", `<form class="abending" data-efni="Villa í Skuggabaldri"><select aria-label="Spurning"><option value="">Veldu spurningu</option>${k.svor.map((v) => `<option>${v.x.q}</option>`).join("")}</select><div class="ein"><input maxlength="300" autocomplete="off" aria-label="Hvað vantar eða er rangt?" placeholder="Hvað vantar eða er rangt?"><button class="takki">Senda</button></div><p role="status"></p></form>`)}
${kafli("Fyrri leikir", dagatal(k.dagur))}
${kafli("Ertu með hugmynd að spurningu?", `<form class="abending" data-efni="Hugmynd fyrir Skuggabaldur"><div class="ein"><input maxlength="300" autocomplete="off" aria-label="Hugmyndin þín" placeholder="Skrifaðu hugmyndina hér"><button class="takki">Senda</button></div><p role="status"></p></form>`)}
<p class="midnaetti">Nýr leikur dagsins á miðnætti.</p></div>`;
  GB.svid.querySelectorAll(".nott").forEach((c) => PIXLAR.tungl(c, 0.45));
  GB.svid.querySelectorAll(".svarid").forEach((d) => d.addEventListener("toggle", () => d.open && opnaSvar(d, k)));
  el("nafnform")?.addEventListener("submit", (e) => { e.preventDefault(); const nafn = el("nafnid").value.trim(); geyma("nafn", nafn); geyma("spil", saekja("spil", []).map((x) => (x.id === k.id ? { ...x, n: nafn } : x))); el("stigatafla").innerHTML = tafla(k); synaMig(); el("nafnid").blur(); GB.segja("Nafnið er vistað"); });
  GB.svid.querySelectorAll(".abending").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault(); abending(f); }));
  synaMig(); scrollTo(0, 0); GB.svid.querySelector("[data-nyr]").focus({ preventScroll: true }); GB.segja(`Leik lokið. Þú komst ${o.a}. ${stig} stig af ${n * 100}`);
}
function synaMig() { const e = GB.svid.querySelector(".tafla .eg"), l = e?.parentElement; if (l) l.scrollTop = e.offsetTop - l.offsetTop - l.clientHeight / 2; }
// Enginn þjónn tekur við ábendingum enn, svo þær fara í deiliglugga símans eða á klemmuspjaldið
async function abending(f) {
  const inn = f.querySelector("input"), val = f.querySelector("select"), bod = f.querySelector("p"), t = inn.value.trim(); if (val && !val.value) return val.focus(); if (!t) return inn.focus();
  const u = await senda(`${f.dataset.efni}${val ? `, ${val.value}` : ""}: ${t}`, true); if (u) { bod.textContent = u === "afritad" ? "Afritað. Límdu þetta í skilaboð til að senda." : "Takk!"; inn.value = ""; } else bod.textContent = "Tókst ekki að senda.";
}
// Skilar því sem gerðist: "deilt", "afritad" eða "" ef hætt var við
async function senda(texti, deila) {
  try { if (deila && navigator.share && matchMedia("(pointer:coarse)").matches) { await navigator.share({ text: texti }); return "deilt"; } await navigator.clipboard.writeText(texti); return "afritad"; } catch { return ""; }
}
return { VIDBROGD, VERUR, vera, domur, framvinda, lokadomur, tolur, idag, gata, vista, dagar, syna, senda, dagsnr };
})();
