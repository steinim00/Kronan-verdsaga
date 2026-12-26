// Uppgröfturinn: mynd er hulin mold. Hver ýting á Grafa tekur einn kubb af handahófi. Því minna sem er grafið, því fleiri stig.
(() => {
let u; const ALLS = 5, D = 5;
const sidur = () => document.getElementById("grafid");
function byrja(f) { u = { f, myndir: GB.myndir(f), nr: 0, stig: 0, spurn: GB.nyjarSidast(Object.values(MILLJON).flatMap((x) => x.split("\n\n").slice(0, 2).join("\n").split("\n"))) }; naesta(); }
function naesta() {
  const x = u.myndir.pop(), hl = Math.max(0.55, Math.min(1.25, x[4] / x[3])), R = Math.max(3, Math.round(D * hl)); u.nr++;
  Object.assign(u, { x, alls: D * R, kubbar: GB.stokka([...Array(D * R).keys()]), lina: 1, ham: "grafa", kostir: GB.kostir(x) });
  GB.syna(`<div class="stada"><span>Gripur ${u.nr} af ${ALLS}</span><span id="ustig">${u.stig} stig</span></div>
<div class="graf" style="width:min(100%, calc(50vh / ${hl}));aspect-ratio:${1 / hl}"><img src="gripir/${x[2]}.webp" alt="" style="object-fit:cover"><div style="grid-template:repeat(${R},1fr)/repeat(${D},1fr)">${Array.from({ length: D * R }, (_, i) => `<i class="m${(i * 7 + (i >> 2)) % 4}"></i>`).join("")}</div></div>
<p class="sbod" id="ubod"></p><div class="grafid" id="grafid"></div>`);
  taka(1); bod("Grafðu þar til þú þekkir myndina."); takkar(); scrollTo(0, 0);
}
const virdi = () => Math.max(10, Math.round(100 * (u.kubbar.length + 1) / u.alls));
const bod = (t) => { document.getElementById("ubod").innerHTML = t; GB.segja(t.replace(/<[^>]+>/g, "")); };
function taka(n) { const k = GB.svid.querySelectorAll(".graf i"); while (n-- && u.kubbar.length) k[u.kubbar.pop()].classList.add("fer"); }
const kostir = (l, n) => `<div class="tveir">${l.map((k) => `<button class="svar" data-${n}="${k}">${k}</button>`).join("")}</div>`;
function takkar() {
  const eftir = u.kubbar.length;
  sidur().innerHTML = u.ham === "synt" ? `<button class="takki" data-ny>${u.nr < ALLS ? "Næsti gripur" : "Áfram"}</button>` : u.ham === "giska" ? kostir(u.kostir, "kostur") + (eftir ? `<button class="lina" data-meira>Grafa meira</button>` : "") : u.ham === "lina" ? kostir(u.sp.k, "linusvar")
    : `<button class="takki" data-grafa>Grafa</button><div class="tveir"><button class="lina" data-giska>Ég veit! ${virdi()} stig</button>${u.lina ? `<button class="lina" data-lina>Björgunarlína</button>` : ""}</div>`;
}
function grafa() { taka(1); bod(u.kubbar.length ? "" : "Allt er komið í ljós."); if (!u.kubbar.length) u.ham = "giska"; takkar(); sidur().querySelector("[data-grafa]")?.focus({ preventScroll: true }); }
// Björgunarlínan: rétt svar fjarlægir fjóra kubba án þess að stigin lækki
function lina() { const [q, r, ...x] = u.spurn.pop().split("|"); GB.merkja(q); u.lina = 0; u.ham = "lina"; u.sp = { r, k: GB.stokka([r, ...x]) }; bod(q); takkar(); }
function linusvar(k) { const ok = k === u.sp.r; if (ok) { const n = Math.min(4, u.kubbar.length); taka(n); u.alls -= n; } u.ham = u.kubbar.length ? "grafa" : "giska"; bod(ok ? "Rétt! Fjórir kubbar fóru og stigin haldast." : `Rétt svar var ${u.sp.r}.`); takkar(); }
function giska(k) {
  const ok = k === u.x[1], s = virdi(); if (ok) u.stig += s; u.ham = "synt"; taka(99); document.getElementById("ustig").textContent = `${u.stig} stig`;
  bod(ok ? `<b>Rétt, ${u.x[1]}!</b> +${s} stig` : `<b>Nei, þetta er ${u.x[1]}.</b>`); takkar();
}
function smellur(d) {
  if ("grafa" in d) grafa(); else if ("giska" in d) { u.ham = "giska"; bod("Rangt svar gefur engin stig."); takkar(); } else if ("meira" in d) { u.ham = "grafa"; bod(""); takkar(); }
  else if ("lina" in d) lina(); else if (d.linusvar) linusvar(d.linusvar); else if (d.kostur) giska(d.kostur);
  else if ("ny" in d) { if (u.nr < ALLS) naesta(); else GB.lok("Uppgreftri lokið", u.stig, "stig af 500 mögulegum.", GB.met("uppgroftur", u.f, u.stig)); }
}
GB.skra("uppgroftur", { nafn: "Uppgröfturinn", litur: "#8a5a2b", flokkar: GB.MYNDFLOKKAR, flokksmynd: GB.myndaflokkur, mynd: `<path d="M72 6 40 38" stroke="#f6e3bd" stroke-width="9" stroke-linecap="round"/><path d="M62 2l22 22" stroke="#f6e3bd" stroke-width="9" stroke-linecap="round"/><path d="M46 28 58 40Q54 76 8 80 12 34 46 28z" fill="#e0a43c"/>`, byrja, smellur, get stada() { return u; } });
})();
