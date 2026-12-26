// Múrbrjóturinn: undir múrsteinunum er mynd. Því færri steina sem þú brýtur áður en þú þekkir hana, því fleiri stig.
(() => {
let m, ramma = 0; const D = 7, R = 9, W = 360, H = 500, MH = 290, BW = W / D, BH = MH / R, LITIR = ["#ff2e63", "#ff7a1a", "#ffe600", "#38f26b", "#19e3ff", "#4d7bff", "#c04dff", "#ff4dd2", "#ff2e63"];
function byrja(f) { m = { f, myndir: GB.myndir(f), stig: 0, lif: 3, bord: 0 }; naesta(); }
function naesta() {
  if (!m.myndir.length) m.myndir = GB.myndir(m.f);
  const x = m.myndir.pop(), i = new Image(); i.src = `gripir/${x[2]}.webp`; m.bord++;
  Object.assign(m, { x, i, steinar: Array(D * R).fill(1), sp: W / 2, ham: "bida" }); bolti(); teiknaSidu();
}
const bolti = () => { m.b = { x: m.sp, y: H - 62, dx: 0, dy: 0 }; m.ham = "bida"; };
const eftir = () => m.steinar.reduce((a, b) => a + b, 0);
function teiknaSidu() {
  GB.syna(`<div class="stada"><span id="mstig">${m.stig} stig</span><span class="lif" id="mlif"></span></div><canvas id="mur" class="leikflotur" role="img" aria-label="Múrbrjótur. Dragðu fingurinn til hliðar til að færa spaðann."></canvas><div id="mnedri" class="nedst"></div>`);
  const c = document.getElementById("mur"), h = Math.min(devicePixelRatio || 1, 2); c.width = W * h; c.height = H * h; m.c = c.getContext("2d"); m.c.scale(h, h);
  const faera = (e) => { const r = c.getBoundingClientRect(); m.sp = Math.max(46, Math.min(W - 46, (e.clientX - r.left) / r.width * W)); if (m.ham === "bida") m.b.x = m.sp; };
  c.onpointerdown = (e) => { c.setPointerCapture(e.pointerId); faera(e); skjota(); }; c.onpointermove = (e) => { if (e.pointerType === "mouse" || e.buttons) faera(e); };
  nedri(); lif(); cancelAnimationFrame(ramma); m.t = performance.now(); ramma = requestAnimationFrame(tikk);
}
const lif = () => { const e = document.getElementById("mlif"); e.innerHTML = [1, 2, 3].map((i) => `<i class="${i > m.lif ? "farid" : ""}"></i>`).join(""); };
const nedri = () => { document.getElementById("mnedri").innerHTML = `<button class="takki" data-veit>Ég þekki myndina</button>`; };
function skjota() { if (m.ham !== "bida") return; const a = (Math.random() - 0.5) * 0.9, v = hradi(); m.b.dx = Math.sin(a) * v; m.b.dy = -Math.cos(a) * v; m.ham = "leikur"; }
const hradi = () => Math.min(620, 460 + m.bord * 18);
function tikk(t) {
  if (!document.getElementById("mur")) return; let dt = Math.min(0.04, (t - m.t) / 1000); m.t = t;
  if (m.takki) { m.sp = Math.max(46, Math.min(W - 46, m.sp + m.takki * 480 * dt)); if (m.ham === "bida") m.b.x = m.sp; }
  if (m.ham === "leikur") for (let i = 0; i < 5 && m.ham === "leikur"; i++) skref(dt / 5);
  teikna(); if (m.ham !== "synt") ramma = requestAnimationFrame(tikk);
}
function brjota(x, y) { const d = Math.floor(x / BW), r = Math.floor(y / BH); if (d < 0 || d >= D || r < 0 || r >= R || !m.steinar[r * D + d]) return false; m.steinar[r * D + d] = 0; return true; }
function skref(dt) {
  const b = m.b, r = 8;
  b.x += b.dx * dt; if (b.x < r) { b.x = r; b.dx = Math.abs(b.dx); } else if (b.x > W - r) { b.x = W - r; b.dx = -Math.abs(b.dx); } else if (brjota(b.x + Math.sign(b.dx) * r, b.y)) b.dx *= -1;
  b.y += b.dy * dt; if (b.y < r) { b.y = r; b.dy = Math.abs(b.dy); } else if (brjota(b.x, b.y + Math.sign(b.dy) * r)) b.dy *= -1;
  if (b.dy > 0 && b.y > H - 58 && b.y < H - 40 && Math.abs(b.x - m.sp) < 52) { const a = (b.x - m.sp) / 52 * 1.05, v = hradi(); b.dx = Math.sin(a) * v; b.dy = -Math.cos(a) * v; }
  if (b.y > H + 12) { m.lif--; lif(); if (!m.lif) return buid(); bolti(); }
  if (!eftir()) spyrja();
}
function mynd(c) { const { width: w, height: h } = m.i; if (!w) return; const k = Math.max(W / w, MH / h), sw = W / k, sh = MH / k; c.drawImage(m.i, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, W, MH); }
function teikna() {
  const c = m.c; c.fillStyle = "#05050d"; c.fillRect(0, 0, W, H); mynd(c);
  m.steinar.forEach((s, i) => { if (!s) return; const x = i % D * BW, y = Math.floor(i / D) * BH; c.fillStyle = "#05050d"; c.fillRect(x, y, BW + 0.5, BH + 0.5); c.fillStyle = LITIR[Math.floor(i / D)]; c.fillRect(x + 2, y + 2, BW - 4, BH - 4); c.fillStyle = "rgb(255 255 255/.55)"; c.fillRect(x + 2, y + 2, BW - 4, 4); c.fillStyle = "rgb(0 0 0/.35)"; c.fillRect(x + 2, y + BH - 6, BW - 4, 4); });
  c.fillStyle = "#19e3ff"; c.fillRect(m.sp - 44, H - 50, 88, 14); c.fillStyle = "#fff"; c.fillRect(m.sp - 44, H - 50, 88, 4); c.fillRect(m.b.x - 7, m.b.y - 7, 14, 14);
  if (m.ham === "bida") { c.fillStyle = "#fff"; c.font = '600 24px "Pixelify Sans",monospace'; c.textAlign = "center"; c.fillText("Ýttu til að skjóta", W / 2, H - 110); }
}
function spyrja() { m.adur = m.ham; m.ham = "spurt"; m.kostir ??= GB.kostir(m.x); document.getElementById("mnedri").innerHTML = `<div class="tveir">${m.kostir.map((k) => `<button class="svar" data-kostur="${k}">${k}</button>`).join("")}</div>`; document.getElementById("mnedri").scrollIntoView({ block: "nearest" }); }
function svara(k) {
  const n = eftir(); if (m.ham !== "spurt") return;
  if (k === m.x[1]) { const s = 20 + n * 2; m.stig += s; m.steinar.fill(0); m.b.y = H + 99; m.ham = "synt"; m.kostir = null; document.getElementById("mstig").textContent = `${m.stig} stig`; document.getElementById("mnedri").innerHTML = `<p class="sbod">Rétt, ${k}! +${s} stig</p><button class="takki" data-ny>Næsta mynd</button>`; GB.segja(`Rétt, ${s} stig`); return; }
  m.lif--; lif(); GB.segja("Rangt"); m.kostir = m.kostir.filter((x) => x !== k); if (!m.lif || !n) return m.lif ? spyrja2() : buid(); m.ham = m.adur; nedri();
}
const spyrja2 = () => { m.ham = "leikur"; spyrja(); };
function buid() { haetta(); m.ham = "buid"; const n = GB.met("murbrjotur", m.f, m.stig), x = m.x; setTimeout(() => { GB.lok("Leik lokið", m.stig, `stig. Myndin var: ${x[1]}.`, n); GB.svid.querySelector(".tala").insertAdjacentHTML("beforebegin", `<img class="lokamynd" src="gripir/${x[2]}.webp" alt="">`); }, 0); m.kostir = null; }
function haetta() { cancelAnimationFrame(ramma); if (m) m.takki = 0; }
const virkt = () => m && document.getElementById("mur");
addEventListener("keydown", (e) => { if (!virkt()) return; const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { m.takki = k; e.preventDefault(); } else if (e.key === "ArrowUp" || (e.key === " " && e.target.tagName !== "BUTTON")) { skjota(); e.preventDefault(); } });
addEventListener("keyup", (e) => { if (virkt() && /Arrow(Left|Right)/.test(e.key)) m.takki = 0; });
GB.skra("murbrjotur", { nafn: "Múrbrjóturinn", litur: "#2350d8", flokkar: GB.MYNDFLOKKAR, flokksmynd: GB.myndaflokkur, mynd: `<g fill="#fff"><rect x="4" y="6" width="24" height="13" rx="3"/><rect x="32" y="6" width="24" height="13" rx="3"/><rect x="60" y="6" width="24" height="13" rx="3"/><rect x="4" y="23" width="24" height="13" rx="3"/><rect x="60" y="23" width="24" height="13" rx="3"/></g><circle cx="46" cy="48" r="8" fill="#ffcb1f"/><rect x="20" y="72" width="48" height="11" rx="5.500" fill="#fff"/>`, byrja, haetta, smellur: (d) => { if ("veit" in d) spyrja(); else if (d.kostur) svara(d.kostur); else if ("ny" in d) naesta(); }, get stada() { return m; } });
})();
