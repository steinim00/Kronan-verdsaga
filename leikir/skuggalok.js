// Niðurstaða Skuggabaldurs, sem birtist undir kortinu: skipting stiganna, tölfræði, stigatafla, aldirnar, öll svörin og fyrri leikir.
// Allt er geymt í vafranum. Þegar leikurinn fer í gagnagrunn þarf aðeins að skipta um `spil` (sækja) og `vista` (skrifa).
window.SKUGGALOK = (() => {
const LYKILL = "leikir:skuggabaldur1:", STIG = [10, 30, 60, 85, 100], UPPHAF = "2026-12-20", DAGAR = ["sun", "mán", "þri", "mið", "fim", "fös", "lau"];
const HEITI = { 100: "Skuggabaldur", 85: "Furðulegt", 60: "Skrítið", 30: "Þekkt", 10: "Allir vita" };
const VIDBROGD = { 0: "Ekkert svar", 10: "Þetta vita allir", 30: "Nokkuð þekkt", 60: "Þetta er skrítið", 85: "Stórfurðulegt!", 100: "Algjör skuggabaldur!" };
const saekja = (l, annars) => { try { return JSON.parse(localStorage.getItem(LYKILL + l)) ?? annars; } catch { return annars; } };
const geyma = (l, v) => { try { localStorage.setItem(LYKILL + l, JSON.stringify(v)); } catch { /* geymist þá ekki */ } };
const hreint = (t) => String(t).replace(/[&<>"]/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[s]);
const einfalt = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const el = (id) => document.getElementById(id), vera = (s, fl = "") => `<i class="vera ${fl}" style="background-image:url(${PIXLAR.vera(s)})" aria-hidden="true"></i>`;

// ---- Leikur dagsins: allir fá sömu spurningu sama dag og hún endurtekur sig ekki fyrr en bunkinn er búinn
const idag = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Atlantic/Reykjavik" });
const dagsnr = (d) => Math.round((Date.parse(d) - Date.parse(UPPHAF)) / 864e5), faera = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
function gata(d, spurningar) {
  const nr = dagsnr(d), n = spurningar.length, reitur = ((nr % n) + n) % n; let s = (Math.floor(nr / n) + 1000) * 2654435761 >>> 0;
  const sl = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const l = [...spurningar]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(sl() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l[reitur];
}

// ---- Geymsla. Fyrsta tilraun dagsins telur í tölfræðinni, allar fara á stigatöflu dagsins
const dagar = () => saekja("dagar", {}), spil = (d) => saekja("spil", []).filter((x) => x.d === d);
function vista(k) {
  if (!k.dagur) return; const id = Date.now(), allt = dagar(); k.id = id; k.fyrsta = !allt[k.dagur];
  if (k.fyrsta) { allt[k.dagur] = { id, a: idag(), q: k.x.id, s: k.s, t: k.svar }; geyma("dagar", allt); }
  geyma("spil", [...saekja("spil", []), { id, d: k.dagur, s: k.s, n: saekja("nafn", "") }].slice(-500));
}
function tolur() {
  const allt = dagar(), l = Object.values(allt), rettir = Object.keys(allt).filter((d) => allt[d].a === d).sort(); let lengst = 0, nu = 0, sidast = "";
  for (const d of rettir) { nu = sidast && faera(sidast, 1) === d ? nu + 1 : 1; lengst = Math.max(lengst, nu); sidast = d; }
  if (sidast !== idag() && sidast !== faera(idag(), -1)) nu = 0;
  return [["Leikir", l.length], ["Runa", nu], ["Lengsta runa", lengst], ["Besta skor", Math.max(0, ...l.map((x) => x.s))], ["Meðalskor", l.length ? Math.round(l.reduce((a, x) => a + x.s, 0) / l.length) : 0]];
}

// ---- Hvernig svörin við spurningunni skiptast á stigin og hvar þitt lendir
function skipting(k) {
  const n = k.x.l.length, fj = STIG.map((s) => k.x.l.filter((f) => f.s === s).length), mest = Math.max(...fj), undir = k.x.l.filter((f) => f.s < k.s).length;
  return `<svg class="kurfa" viewBox="0 0 360 140" role="img" aria-label="${STIG.map((s, i) => `${s} stig: ${fj[i]} svör`).join(", ")}">${STIG.map((s, i) => { const h = Math.max(3, (fj[i] / mest) * 84), x = 14 + i * 68, eg = s === k.s; return `<rect class="l${s}" x="${x}" y="${112 - h}" width="60" height="${h}" fill="var(--k)" opacity="${eg ? 1 : 0.4}"/><text x="${x + 30}" y="${106 - h}"${eg ? ' class="thu"' : ""}>${eg ? "ÞÚ" : fj[i]}</text><text x="${x + 30}" y="130"${eg ? ' class="thu"' : ""}>${s}</text>`; }).join("")}<path d="M10 112.500h340" stroke="#5a68a8"/></svg>
<p class="betra">${undir ? `Fáránlegra en ${Math.round((undir / n) * 100)}% svaranna` : k.s ? "Neðsta þrepið, þetta vita allir" : "Ekkert svar í þetta sinn"}</p><p class="smatt">Súlurnar sýna hvernig svörin ${n} skiptast á stigin.</p>`;
}

// ---- Stigatafla dagsins: allir sem hafa spilað leik dagsins í þessum vafra
function tafla(k) {
  const l = spil(k.dagur).sort((a, b) => b.s - a.s || a.id - b.id); if (!l.length) return ""; const medal = Math.round(l.reduce((a, x) => a + x.s, 0) / l.length);
  return `<div class="tolur thrjar">${[["Leikir", l.length], ["Meðalskor", medal], ["Skuggabaldrar", l.filter((x) => x.s === 100).length]].map(([n, t]) => `<div><small>${n}</small><b>${t}</b></div>`).join("")}</div>
<div class="tafla"><div class="haus"><span>#</span><span>Leikmaður</span><span>Stig</span></div><ol tabindex="0" aria-label="Stigatafla">${l.map((x) => { const saeti = l.findIndex((y) => y.s === x.s) + 1, eg = x.id === k.id; return `<li class="${eg ? "eg" : saeti < 4 ? "s" + saeti : ""}"><span>${saeti}.</span><span class="${x.n || eg ? "" : "nafnlaus"}">${eg ? (x.n ? hreint(x.n) + " (þú)" : "Þú") : hreint(x.n) || "nafnlaus"}</span><b>${x.s}</b></li>`; }).join("")}</ol></div>`;
}

// ---- Hvert stig kemur þér
const aldirnar = (k) => `<ol class="aldir rammi">${[0, ...STIG].map((s) => { const i = ALDIR.nr(s), o = ALDIR.LISTI[i]; return `<li class="${s === k.s ? "minn" : s < k.s ? "farin" : "oskod"}"${s === k.s ? ' aria-current="true"' : ""}><img src="${ALDIR.smamynd(i)}" alt=""><b>${s}</b><span><strong>${o.nafn}</strong>${o.lysing}</span></li>`; }).join("")}</ol>`;

// ---- Öll svörin við spurningunni, með síu og leit. Ýtt er á svar til að lesa meira
function ollSvorin(e, k) {
  let sia = 0; const l = [...k.x.l].sort((a, b) => b.s - a.s);
  e.innerHTML = `<div class="siur">${[0, ...[...STIG].reverse()].map((s) => [s, s ? l.filter((f) => f.s === s).length : l.length]).filter((x) => x[1]).map(([s, n]) => `<button type="button" class="${s ? "l" + s : ""}" data-sia="${s}" aria-pressed="${!s}">${s ? HEITI[s] : "Öll"} <span>${n}</span></button>`).join("")}</div><input type="search" placeholder="Leita í svörunum" aria-label="Leita í svörunum" autocomplete="off"><ul tabindex="0" aria-label="Öll svörin"></ul>${k.x.h ? `<a class="heimild" href="${k.x.h}" target="_blank" rel="noopener">Lesa meira</a>` : ""}`;
  const inn = e.querySelector("input"), teikna = () => { const t = einfalt(inn.value.trim()), r = l.filter((f) => (!sia || f.s === sia) && einfalt(f.t).includes(t)); e.querySelector("ul").innerHTML = r.length ? r.map((f) => `<li><details class="l${f.s}${f.t === k.svar ? " mitt" : ""}"${f.s === 100 && f.t !== k.svar ? " open" : ""}><summary>${vera(f.s)}<span>${f.t}</span><b>+${f.s}</b></summary><p>${f.n}</p></details></li>`).join("") : `<li class="ekkert">Ekkert svar fannst.</li>`; };
  inn.addEventListener("input", teikna); e.querySelector(".siur").addEventListener("click", (a) => { const b = a.target.closest("button"); if (!b) return; sia = +b.dataset.sia; e.querySelectorAll(".siur button").forEach((x) => x.setAttribute("aria-pressed", x === b)); teikna(); }); teikna();
}

// ---- Fyrri leikir: átta síðustu dagar
function dagatal(valinn) {
  const allt = dagar(), nu = idag();
  return `<div class="dagatal rammi">${[7, 6, 5, 4, 3, 2, 1, 0].map((n) => faera(nu, -n)).filter((d) => dagsnr(d) >= 0).map((d) => { const s = allt[d], v = s ? `${s.s} stig` : d === nu ? "í dag" : "óspilað";
    return `<button type="button" data-dagur="${d}" class="${s ? "spilad" : ""}${d === nu ? " idag" : ""}"${d === valinn ? ' aria-current="date"' : ""}><small>${DAGAR[new Date(d).getUTCDay()]}</small><b>${+d.slice(8)}</b>${s ? `<img class="oldin" src="${ALDIR.smamynd(ALDIR.nr(s.s))}" alt="${ALDIR.LISTI[ALDIR.nr(s.s)].nafn}">` : `<canvas class="nott" width="17" height="17" aria-hidden="true"></canvas>`}<span>${v}</span></button>`; }).join("")}</div>`;
}

const slumpkort = () => `<div class="slump">${vera(100)}<div><h2>Halda áfram</h2><p>Eins margar spurningar og þú vilt</p></div><button class="lina" data-slump>Spila</button></div>`;
// Dómurinn. Hann birtist um leið og svarið er staðfest: `p` er hversu langt gangan er komin og veran hleypur eftir stikunni á sama hraða
function domur(k, gengur) {
  return `<div class="rammi svarspjald l${k.s}${gengur ? " gengur" : ""}"><div class="efri"><h2 aria-label="${VIDBROGD[k.s]}">${gengur ? VIDBROGD[k.s].split(" ").map((o, i, l) => `<span>${[...o].map((x, j) => `<i style="animation-delay:${(l.slice(0, i).join("").length + j) * 45}ms">${x}</i>`).join("")}</span>`).join(" ") : VIDBROGD[k.s]}</h2><b class="plus">+${gengur ? 0 : k.s}</b></div><div class="stika" aria-hidden="true"><i style="width:${gengur ? 0 : k.s}%"></i>${STIG.map((s) => `<span style="left:${s}%"${!gengur && s <= k.s ? ' class="nad"' : ""}>${s}</span>`).join("")}${vera(k.s, "hleypur")}</div>`;
}
function framvinda(e, k, p) {
  const n = k.s * p, st = e.querySelector(".stika"); if (!st) return; st.style.setProperty("--p", n / 100); st.firstChild.style.width = `${n}%`; e.querySelector(".plus").textContent = `+${Math.round(n)}`;
  st.querySelectorAll("span").forEach((x, i) => { if (STIG[i] <= n + 0.01 && !x.className) { x.className = "nad"; if (p < 1) GB.tonn(294 * 1.19 ** i, 0, 0.25, 0.08); } });
}
function syna(k) {
  const o = ALDIR.LISTI[ALDIR.nr(k.s)], kafli = (h, x) => `<section><h2>${h}</h2>${x}</section>`;
  el("spjaldid").innerHTML = `<div class="fyrsti">${domur(k)}<p class="stadreynd">${k.svar ? `„${k.svar}“` : k.x.q}</p><p class="komst">Þú komst ${o.a}</p>${k.nanar ? `<p class="nanar">${k.nanar}</p>` : ""}</div>
<div class="afram">${k.lota?.n > 1 ? `<p>${k.lota.n} spurningar í röð, ${k.lota.stig} stig alls</p>` : ""}<button class="takki stor" data-slump>Næsta spurning <i aria-hidden="true">▶</i></button><button class="lina" data-nidur>Sjá öll svörin <i aria-hidden="true">▼</i></button></div></div>
<div class="uppgjor"><div class="deiling"><button class="takki" data-afrita>Afrita niðurstöðu</button>${navigator.share ? `<button class="lina" data-deila>Deila</button>` : ""}</div>
${kafli(`Öll svörin <small>· ${k.x.q}</small>`, `<p class="smatt">Ýttu á svar til að lesa meira um það.</p><div class="innra rammi" id="ollsvorin"></div>`)}
<div>${skipting(k)}</div>
<div class="tolur fimm">${tolur().map(([h, x]) => `<div><small>${h}</small><b>${x}</b></div>`).join("")}</div>
${slumpkort()}
${k.dagur ? kafli("Stigatafla dagsins", `<div id="stigatafla">${tafla(k)}</div>${k.id ? `<form id="nafnform" class="ein"><label class="sr" for="nafnid">Nafnið þitt</label><input id="nafnid" maxlength="20" autocomplete="off" placeholder="Nafnið þitt" value="${hreint(spil(k.dagur).find((x) => x.id === k.id)?.n ?? saekja("nafn", ""))}"><button class="takki">Vista</button></form>` : ""}<p class="smatt">Taflan sýnir þá sem hafa spilað í þessum vafra.</p><button class="lina" data-aftur-dagur="${k.dagur}">Næsti leikmaður</button>`) : ""}
${kafli("Aldirnar", aldirnar(k))}
${kafli("Tilkynna villu", `<form class="abending" data-efni="Villa í Skuggabaldri, ${k.x.q}"><div class="ein"><input maxlength="300" autocomplete="off" aria-label="Hvað vantar eða er rangt?" placeholder="Hvað vantar eða er rangt?"><button class="takki">Senda</button></div><p role="status"></p></form>`)}
${kafli("Fyrri leikir", dagatal(k.dagur))}
${kafli("Ertu með hugmynd að spurningu?", `<form class="abending" data-efni="Hugmynd fyrir Skuggabaldur"><div class="ein"><input maxlength="300" autocomplete="off" aria-label="Hugmyndin þín" placeholder="Skrifaðu hugmyndina hér"><button class="takki">Senda</button></div><p role="status"></p></form>`)}
<p class="midnaetti">Nýr leikur dagsins á miðnætti.</p></div>`;
  GB.svid.querySelectorAll(".nott").forEach((c) => PIXLAR.tungl(c, 0.45));
  ollSvorin(el("ollsvorin"), k);
  el("nafnform")?.addEventListener("submit", (e) => { e.preventDefault(); const nafn = el("nafnid").value.trim(); geyma("nafn", nafn); geyma("spil", saekja("spil", []).map((x) => (x.id === k.id ? { ...x, n: nafn } : x))); el("stigatafla").innerHTML = tafla(k); synaMig(); el("nafnid").blur(); GB.segja("Nafnið er vistað"); });
  GB.svid.querySelectorAll(".abending").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault(); abending(f); }));
  framvinda(GB.svid, k, 1);
  synaMig(); scrollTo(0, 0); GB.svid.querySelector(".fyrsti [data-slump]").focus({ preventScroll: true }); GB.segja(`${k.s} stig. ${VIDBROGD[k.s]} ${k.svar} ${k.nanar || ""} Þú komst ${o.a}. Næsta spurning?`);
}
function synaMig() { const e = GB.svid.querySelector(".tafla .eg"), l = e?.parentElement; if (l) l.scrollTop = e.offsetTop - l.offsetTop - l.clientHeight / 2; }
// Enginn þjónn tekur við ábendingum enn, svo þær fara í deiliglugga símans eða á klemmuspjaldið
async function abending(f) {
  const inn = f.querySelector("input"), bod = f.querySelector("p"), t = inn.value.trim(); if (!t) return inn.focus();
  const u = await senda(`${f.dataset.efni}: ${t}`, true); if (u) { bod.textContent = u === "afritad" ? "Afritað. Límdu þetta í skilaboð til að senda." : "Takk!"; inn.value = ""; } else bod.textContent = "Tókst ekki að senda.";
}
// Skilar því sem gerðist: "deilt", "afritad" eða "" ef hætt var við
async function senda(texti, deila) {
  try { if (deila && navigator.share && matchMedia("(pointer:coarse)").matches) { await navigator.share({ text: texti }); return "deilt"; } await navigator.clipboard.writeText(texti); return "afritad"; } catch { return ""; }
}
return { VIDBROGD, vera, domur, framvinda, tolur, idag, gata, vista, dagar, syna, senda, dagsnr, slumpkort };
})();
