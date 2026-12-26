// Hlauparinn: hlaup í gegnum söguna á tveimur brautum. Færðu þig frá hindrunum, stökktu yfir grindur og veldu hliðið með rétta svarinu.
(() => {
let h, ramma = 0; const W = 360, H = 470, SJ = 120, JORD = 400;
const OLD = [["Steinöld", "#8fd4ff", "#b98a4e", "#7a5a30", "steinn"], ["Fornöld", "#ffd98a", "#e0b45c", "#b5852f", "sula"], ["Víkingaöld", "#a9c8d8", "#4f8f5a", "#2f6b3c", "runa"], ["Miðaldir", "#c9b8e0", "#6f8f4a", "#46602b", "turn"], ["Endurreisn", "#ffc9a8", "#c98f5a", "#8f5a2f", "kupull"], ["Iðnöld", "#b8b2a8", "#6b655c", "#45413a", "reykur"], ["Geimöld", "#10193a", "#8a8fa6", "#5b607a", "flaug"]];
function byrja(f) {
  const n = f === "Allt" ? Object.keys(MILLJON) : [f], bunkar = [0, 1, 2].map((e) => GB.nyjarSidast(n.flatMap((k) => MILLJON[k].split("\n\n")[e].split("\n"))).filter((l) => { const x = l.split("|"); return x[0].length < 78 && x.slice(1).every((y) => y.length < 23); }));
  h = { f, bunkar, m: 0, lif: 3, braut: -1, x: -1, y: 0, vy: 0, hlutir: [], skraut: [], hlid: 0, hv: 17, bid: 1.2, eftir: 4, varid: 0, skref: 0 };
  for (let z = 6; z < 90; z += 9) h.skraut.push({ z, s: h.skraut.length % 2 ? 1 : -1 });
  GB.syna(`<div class="stada"><span id="hm">0 m</span><b id="hold">Steinöld</b><span class="lif" id="hlif"></span></div><div class="hspurn" id="hspurn"><p>Ýttu til vinstri eða hægri til að skipta um braut. Strjúktu upp til að stökkva.</p></div><canvas id="hlaup" class="leikflotur" role="img" aria-label="Hlauparinn. Vinstri og hægri til að skipta um braut, upp til að stökkva."></canvas>`);
  const c = document.getElementById("hlaup"), k = Math.min(devicePixelRatio || 1, 2); c.width = W * k; c.height = H * k; h.c = c.getContext("2d"); h.c.scale(k, k);
  // Fingurhreyfing: strok ræður ef það er nógu langt, annars hvorum megin var ýtt
  let p = null; c.onpointerdown = (e) => { p = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); };
  c.onpointermove = (e) => { if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (dy < -28 && -dy > Math.abs(dx)) { stokk(); p = null; } else if (Math.abs(dx) > 28) { h.braut = Math.sign(dx); p = null; } };
  c.onpointerup = () => { if (!p) return; const r = c.getBoundingClientRect(); h.braut = p[0] < r.left + r.width / 2 ? -1 : 1; p = null; };
  lif(); h.t = performance.now(); cancelAnimationFrame(ramma); ramma = requestAnimationFrame(tikk);
}
const lif = () => { document.getElementById("hlif").innerHTML = [1, 2, 3].map((i) => `<i class="${i > h.lif ? "farid" : ""}"></i>`).join(""); };
const stokk = () => { if (!h.y) { h.vy = 5.4; h.y = 0.001; } };
const old = () => OLD[Math.floor(h.hlid / 2) % OLD.length];
function naestHlutur() {
  if (h.eftir-- > 0) { h.hlutir.push(Math.random() < 0.38 ? { z: 62, g: "grind" } : { z: 62, g: "hindrun", b: Math.random() < 0.5 ? -1 : 1 }); h.bid = Math.max(0.75, 1.25 - h.hlid * 0.03); return; }
  const e = h.hlid < 3 ? 0 : h.hlid < 8 ? 1 : 2, l = h.bunkar[e].length ? h.bunkar[e] : h.bunkar.find((x) => x.length); if (!l) { h.eftir = 5; return; }
  const [q, rett, ...rong] = l.pop().split("|"), r = Math.random() < 0.5 ? -1 : 1, rangt = GB.stokka(rong)[0]; GB.merkja(q);
  h.hlutir.push({ z: h.hv * 5.5, g: "hlid", r, rett }); h.bid = 6.3; h.eftir = 4 + Math.min(4, Math.floor(h.hlid / 2));
  document.getElementById("hspurn").innerHTML = `<p>${q}</p><div class="tveir"><span>${r < 0 ? rett : rangt}</span><span>${r < 0 ? rangt : rett}</span></div>`; GB.segja(`${q} Vinstri: ${r < 0 ? rett : rangt}. Hægri: ${r < 0 ? rangt : rett}.`);
}
function meidast(t) { if (h.varid > 0) return; h.lif--; h.varid = 1.4; lif(); if (!h.lif) { h.dautt = t; } }
function tikk(t) {
  if (!document.getElementById("hlaup")) return; const dt = Math.min(0.04, (t - h.t) / 1000); h.t = t; h.m += h.hv * dt * 0.6; h.skref += dt * h.hv * 0.75; h.varid = Math.max(0, h.varid - dt);
  h.x += Math.max(-dt * 9, Math.min(dt * 9, h.braut - h.x)); if (h.y) { h.y += h.vy * dt; h.vy -= 15 * dt; if (h.y <= 0) h.y = h.vy = 0; }
  if ((h.bid -= dt) <= 0) naestHlutur();
  for (const s of h.skraut) if ((s.z -= h.hv * dt) < -3) s.z += 90;
  for (const o of h.hlutir) { o.z -= h.hv * dt; if (o.z > 0 || o.b0) continue; o.b0 = true;
    if (o.g === "hindrun" && Math.sign(h.x || h.braut) === o.b) meidast("Þú rakst á hindrun."); else if (o.g === "grind" && h.y < 0.28) meidast("Þú rakst á grind.");
    else if (o.g === "hlid") { const ok = Math.sign(h.x || h.braut) === o.r; h.hlid++; h.hv = Math.min(27, h.hv + 0.7); document.getElementById("hspurn").innerHTML = `<p class="${ok ? "gott" : ""}">${ok ? "Rétt!" : "Rangt, rétt svar var"} ${o.rett}${ok ? "" : "."}</p>`; document.getElementById("hold").textContent = old()[0]; GB.segja(ok ? "Rétt" : `Rangt, ${o.rett}`); if (!ok) { h.varid = 0; meidast(`Rétt svar var ${o.rett}.`); } } }
  h.hlutir = h.hlutir.filter((o) => o.z > -4); document.getElementById("hm").textContent = `${Math.floor(h.m)} m`; teikna();
  if (h.dautt) { const v = Math.floor(h.m), n = GB.met("hlauparinn", h.f, v); return GB.lok("Leik lokið", `${v} m`, `Þú komst í gegnum ${h.hlid} hlið og endaðir á tímabilinu ${old()[0]}. ${h.dautt}`, n); }
  ramma = requestAnimationFrame(tikk);
}
const k = (z) => 1 / (1 + Math.max(z, -2.5) * 0.11), py = (z) => SJ + (JORD - SJ) * k(z), px = (x, z) => W / 2 + x * 74 * k(z);
function teikna() {
  const c = h.c, [, himinn, jord, vegur, skraut] = old(), rett = (x, y, w, hh, l) => { c.fillStyle = l; c.fillRect(x, y, w, hh); }, hring = (x, y, r, l) => { c.fillStyle = l; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }, flot = (l, ...p) => { c.fillStyle = l; c.beginPath(); p.forEach(([x, y]) => c.lineTo(x, y)); c.fill(); };
  rett(0, 0, W, SJ, himinn); hring(282, 48, 22, skraut === "flaug" ? "#ece6d8" : "#ffcb1f"); if (skraut === "flaug") for (let i = 0; i < 24; i++) rett(i * 47 % W, i * 31 % 112, 2, 2, "#fff");
  rett(0, SJ, W, H - SJ, jord); flot(vegur, [px(-2.1, 200), py(200)], [px(2.1, 200), py(200)], [px(2.1, -2.5), H], [px(-2.1, -2.5), H]);
  for (let i = 0; i < 12; i++) { const z = ((i * 8 - h.m / 0.6) % 96 + 96) % 96; flot("rgb(255 255 255/.55)", [px(-0.04, z + 3), py(z + 3)], [px(0.04, z + 3), py(z + 3)], [px(0.04, z), py(z)], [px(-0.04, z), py(z)]); }
  const allt = [...h.skraut.map((s) => ({ ...s, g: "skraut" })), ...h.hlutir].sort((a, b) => b.z - a.z);
  const madur = () => { if (h.varid && Math.floor(h.varid * 10) % 2) return; const x = px(h.x, 0), y = JORD - h.y * 95, s = Math.sin(h.skref) * (h.y ? 0.4 : 1); c.fillStyle = "rgb(0 0 0/.3)"; c.beginPath(); c.ellipse(x, JORD + 3, 22 - h.y * 6, 6, 0, 0, 7); c.fill();
    c.lineCap = c.lineJoin = "round"; const lina = (l, w, ...p) => { c.strokeStyle = l; c.lineWidth = w; c.beginPath(); p.forEach(([a, b]) => c.lineTo(x + a, y + b)); c.stroke(); };
    lina("#1d1a16", 9, [-6, -30], [-7, -14 + s * 7], [-8, -2 - Math.max(0, s) * 12]); lina("#1d1a16", 9, [6, -30], [7, -14 - s * 7], [8, -2 - Math.max(0, -s) * 12]); lina("#f0c49a", 7, [-14, -56], [-20, -42 - s * 6]); lina("#f0c49a", 7, [14, -56], [20, -42 + s * 6]); c.fillStyle = "#c62b24"; c.beginPath(); c.roundRect(x - 15, y - 64, 30, 38, 9); c.fill(); hring(x, y - 76, 13, "#5a3a1c"); rett(x - 13, y - 78, 26, 5, "#ffcb1f"); };
  let buinn = false;
  for (const o of allt) { if (o.z < 0 && !buinn) { madur(); buinn = true; } const s = k(o.z), y = py(o.z);
    if (o.g === "skraut") { const x = px(o.s * 3.3, o.z); if (skraut === "steinn") flot("#6d4a24", [x - 40 * s, y], [x - 18 * s, y - 62 * s], [x + 14 * s, y - 74 * s], [x + 42 * s, y]); else if (skraut === "sula") { rett(x - 14 * s, y - 120 * s, 28 * s, 120 * s, "#fff"); rett(x - 22 * s, y - 130 * s, 44 * s, 12 * s, "#ece6d8"); rett(x - 20 * s, y - 9 * s, 40 * s, 9 * s, "#ece6d8"); } else if (skraut === "runa") { c.fillStyle = "#6f757c"; c.beginPath(); c.roundRect(x - 24 * s, y - 92 * s, 48 * s, 92 * s, [24 * s, 24 * s, 0, 0]); c.fill(); rett(x - 3 * s, y - 72 * s, 5 * s, 52 * s, "#c62b24"); rett(x, y - 62 * s, 14 * s, 5 * s, "#c62b24"); } else if (skraut === "turn") { rett(x - 26 * s, y - 118 * s, 52 * s, 118 * s, "#8b8f98"); for (let i = -1; i < 2; i++) rett(x + (i * 20 - 7) * s, y - 132 * s, 14 * s, 16 * s, "#8b8f98"); rett(x - 6 * s, y - 84 * s, 12 * s, 24 * s, "#1d1a16"); } else if (skraut === "kupull") { rett(x - 32 * s, y - 70 * s, 64 * s, 70 * s, "#ece6d8"); c.fillStyle = "#c4500a"; c.beginPath(); c.arc(x, y - 70 * s, 32 * s, Math.PI, 0); c.fill(); rett(x - 3 * s, y - 118 * s, 6 * s, 18 * s, "#ece6d8"); } else if (skraut === "reykur") { rett(x - 13 * s, y - 128 * s, 26 * s, 128 * s, "#8a3b22"); hring(x + 8 * s, y - 146 * s, 17 * s, "#ddd8cf"); hring(x + 28 * s, y - 164 * s, 22 * s, "#ddd8cf"); } else { flot("#c62b24", [x - 28 * s, y], [x, y - 44 * s], [x + 28 * s, y]); c.fillStyle = "#fff"; c.beginPath(); c.ellipse(x, y - 66 * s, 17 * s, 58 * s, 0, 0, 7); c.fill(); hring(x, y - 80 * s, 8 * s, "#2350d8"); } }
    else if (o.g === "hindrun") { const x = px(o.b, o.z); rett(x - 40 * s, y - 66 * s, 80 * s, 66 * s, "#1d1a16"); rett(x - 35 * s, y - 61 * s, 70 * s, 56 * s, "#c62b24"); c.strokeStyle = "#fff"; c.lineWidth = 9 * s; c.beginPath(); c.moveTo(x - 20 * s, y - 48 * s); c.lineTo(x + 20 * s, y - 18 * s); c.moveTo(x + 20 * s, y - 48 * s); c.lineTo(x - 20 * s, y - 18 * s); c.stroke(); }
    else if (o.g === "grind") { const a = px(-2, o.z), b = px(2, o.z); rett(a, y - 26 * s, b - a, 11 * s, "#ffcb1f"); for (const x of [-2, -0.7, 0.7, 2]) rett(px(x, o.z) - 4 * s, y - 26 * s, 8 * s, 26 * s, "#1d1a16"); }
    else for (const b of [-1, 1]) { const x = px(b, o.z), l = b < 0 ? "#2350d8" : "#d22f6c"; rett(x - 66 * s, y - 150 * s, 13 * s, 150 * s, l); rett(x + 53 * s, y - 150 * s, 13 * s, 150 * s, l); rett(x - 66 * s, y - 168 * s, 132 * s, 34 * s, l); flot("#fff", [x + b * 16 * s, y - 151 * s], [x - b * 10 * s, y - 162 * s], [x - b * 10 * s, y - 140 * s]); }
  }
  if (!buinn) madur();
}
addEventListener("keydown", (e) => { if (!h || !document.getElementById("hlaup")) return; if (e.key === "ArrowLeft") h.braut = -1; else if (e.key === "ArrowRight") h.braut = 1; else if (e.key === "ArrowUp" || e.key === " ") stokk(); else return; e.preventDefault(); });
GB.skra("hlauparinn", { nafn: "Hlauparinn", litur: "#c4500a", mynd: `<circle cx="54" cy="14" r="10" fill="#ffcb1f"/><path d="M48 30 34 52l18 10-6 22M34 52 20 72H6M46 32 26 34l-8 12M50 34l12 12 14-6" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`, byrja, haetta: () => cancelAnimationFrame(ramma), get stada() { return h; } });
})();
