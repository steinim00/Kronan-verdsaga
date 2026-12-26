// Uppgröfturinn: 4x4 reita mynd er falin í 8x9 reita borði. Talan í reit segir hve margir reitir eru í myndina. Fimm gripir í leik.
(() => {
let u; const D = 8, R = 9, S = 4, SKOFLUR = 12, ALLS = 5;
function byrja(f) {
  u = { f, myndir: GB.myndir(f), nr: 0, stig: 0, spurn: GB.nyjarSidast(Object.values(MILLJON).flatMap((x) => x.split("\n\n").slice(0, 2).join("\n").split("\n"))) }; naesta();
}
function naesta() { u.nr++; Object.assign(u, { x: u.myndir.pop(), d: Math.floor(Math.random() * (D - S + 1)), r: Math.floor(Math.random() * (R - S + 1)), opid: new Set(), skoflur: SKOFLUR, lina: 1, ham: "grafa", bod: "Talan segir hve langt er í myndina." }); u.kostir = GB.kostir(u.x); teikna(); }
const fjarlaegd = (i) => { const d = i % D, r = Math.floor(i / D), a = Math.max(u.d - d, 0, d - u.d - S + 1), b = Math.max(u.r - r, 0, r - u.r - S + 1); return Math.max(a, b); };
function bitur(i) { const [, , skra, w, h] = u.x, m = Math.min(w, h), bw = S * w / m, bh = S * h / m, d = i % D - u.d + (bw - S) / 2, r = Math.floor(i / D) - u.r + (bh - S) / 2; return `<img src="gripir/${skra}.webp" alt="" style="width:${bw * 100}%;height:${bh * 100}%;left:${-d * 100}%;top:${-r * 100}%">`; }
function teikna() {
  const reitur = (i) => { if (!u.opid.has(i)) return `<button data-reitur="${i}" aria-label="Röð ${Math.floor(i / D) + 1}, dálkur ${i % D + 1}"></button>`; const f = fjarlaegd(i); return f ? `<span class="n${Math.min(f, 5)}">${f}</span>` : `<span class="hluti">${bitur(i)}</span>`; };
  const kostir = (l, n) => `<div class="tveir">${l.map((k) => `<button class="svar" data-${n}="${k}">${k}</button>`).join("")}</div>`;
  GB.syna(`<div class="stada"><span>Gripur ${u.nr} af ${ALLS}</span><span>${u.stig} stig</span></div>
${u.ham === "synt" ? `<img class="gripur" src="gripir/${u.x[2]}.webp" alt="${u.x[1]}">` : `<div class="uppgroftur">${Array.from({ length: D * R }, (_, i) => reitur(i)).join("")}</div>`}
<p class="sbod">${u.ham === "synt" ? "" : `<b>${u.skoflur} ${u.skoflur % 10 === 1 && u.skoflur !== 11 ? "skófla" : "skóflur"} eftir.</b> `}${u.bod}</p>
<div class="nedst">${u.ham === "synt" ? `<button class="takki" data-ny>${u.nr < ALLS ? "Næsti gripur" : "Áfram"}</button>` : u.ham === "giska" ? kostir(u.kostir, "kostur") : u.ham === "lina" ? kostir(u.sp.k, "linusvar") : `${u.lina ? `<button class="lina" data-lina>Björgunarlína</button>` : ""}<button class="takki" data-giska>Hvað er þetta?</button>`}</div>`);
}
function grafa(i) {
  if (u.ham !== "grafa" && u.ham !== "giska" || u.opid.has(i) || !u.skoflur) return; u.ham = "grafa"; u.opid.add(i); u.skoflur--; const f = fjarlaegd(i);
  u.bod = f ? (f === 1 ? "Myndin er í næsta reit." : `${f} reitir í myndina.`) : "Þarna er hún!"; if (!u.skoflur) { u.bod = u.lina ? "Notaðu björgunarlínuna eða giskaðu." : "Nú þarftu að giska."; if (!u.lina) u.ham = "giska"; }
  teikna(); GB.segja(u.bod); GB.svid.querySelector(`[data-reitur]`)?.blur();
}
// Björgunarlínan: rétt svar gefur öruggan reit af myndinni og tvær skóflur
function lina() { if (!u.lina) return; const [q, r, ...x] = u.spurn.pop().split("|"); GB.merkja(q); u.lina = 0; u.ham = "lina"; u.sp = { r, k: GB.stokka([r, ...x]) }; u.bod = q; teikna(); GB.segja(q); }
function linusvar(k) {
  const l = Array.from({ length: D * R }, (_, i) => i).filter((i) => !fjarlaegd(i) && !u.opid.has(i)), ok = k === u.sp.r;
  if (ok) { u.skoflur += 2; if (l.length) u.opid.add(GB.stokka(l)[0]); } u.ham = u.skoflur ? "grafa" : "giska"; u.bod = ok ? "Rétt! Þú fékkst bita af myndinni og tvær skóflur." : `Rétt svar var ${u.sp.r}.`; teikna(); GB.segja(u.bod);
}
function giska(k) { const ok = k === u.x[1], s = 50 + u.skoflur * 10; if (ok) u.stig += s; u.ham = "synt"; u.bod = ok ? `<b>Rétt, ${u.x[1]}!</b> +${s} stig` : `<b>Nei, þetta er ${u.x[1]}.</b>`; teikna(); GB.segja(u.bod.replace(/<[^>]+>/g, "")); }
GB.skra("uppgroftur", { nafn: "Uppgröfturinn", litur: "#8a5a2b", flokkar: GB.MYNDFLOKKAR, flokksmynd: GB.myndaflokkur, mynd: `<path d="M72 6 40 38" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M62 2l22 22" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M46 28 58 40Q54 76 8 80 12 34 46 28z" fill="#ffcb1f"/>`, byrja,
  smellur: (d) => { if (d.reitur) grafa(+d.reitur); else if ("lina" in d) lina(); else if (d.linusvar) linusvar(d.linusvar); else if ("giska" in d) { u.ham = "giska"; u.bod = "Rangt svar gefur engin stig. Þú mátt líka grafa meira."; if (!u.skoflur) u.bod = "Rangt svar gefur engin stig."; teikna(); } else if (d.kostur) giska(d.kostur); else if ("ny" in d) { if (u.nr < ALLS) naesta(); else GB.lok("Uppgreftri lokið", u.stig, "stig fyrir fimm gripi.", GB.met("uppgroftur", u.f, u.stig)); } }, get stada() { return u; } });
})();
