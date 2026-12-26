// Pixlateikningar fyrir Skuggabaldur: sviðið, áhorfendurnir, kötturinn, loppan og tunglið. Allt teiknað í kóða, engar myndir.
window.PIXLAR = (() => {
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], dopp = (x, y, v) => v * 16 > BAYER[(y & 3) * 4 + (x & 3)] + 0.5;
const slembi = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const strigi = (b, h) => Object.assign(document.createElement("canvas"), { width: b, height: h });
const dot = (c, l, x, y, b = 1, h = 1) => { c.fillStyle = l; c.fillRect(Math.round(x), Math.round(y), b, h); };
// Útlínur [slóð, litur, breidd línu] verða að pixlum: litur síðasta forms sem nær yfir miðju reitsins
const geymt = {};
function pixla(lykill, b, h, stp, form) {
  if (geymt[lykill]) return geymt[lykill]; const e = strigi(Math.ceil(b / stp), Math.ceil(h / stp)), c = e.getContext("2d"), F = form.map(([d, l, w]) => [new Path2D(d), l, w]);
  for (let y = 0; y < e.height; y++) for (let x = 0; x < e.width; x++) { const px = (x + 0.5) * stp, py = (y + 0.5) * stp; let lit = ""; for (const [p, l, w] of F) { c.lineWidth = w || 1; if (w ? c.isPointInStroke(p, px, py) : c.isPointInPath(p, px, py)) lit = l; } if (lit) dot(c, lit, x, y); }
  return (geymt[lykill] = e.toDataURL());
}
const spor = (x, y, a, b) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${a * 2} 0a${a} ${b} 0 1 0 ${-a * 2} 0z`;
const HAUS = "M36 8 98 74q52-18 104 0L264 8q18 100-12 154-36 66-102 80-66-14-102-80Q18 108 36 8z";
function kottur(s) {
  const a = { 0: 0, 10: 0, 30: 13, 60: 20, 85: 27, 100: 36 }[s], g = s < 30 ? "#8c96a8" : "#d8f23c", H = "#0a0c18", f = [[HAUS, "#e9e2c8", 13], [HAUS, H], ["M52 44l32 36-24 26zM248 44l-32 36 24 26z", "#34406f"]];
  for (const x of [101, 199]) { if (!a) f.push([`M${x - 28} 134h56`, g, 8]); else { f.push([spor(x, 132, 30, a), g]); f.push([s === 100 ? spor(x, 132, 8, 12) : `M${x} ${132 - a}v${a * 2}`, H, s === 100 ? 0 : 9]); f.push([`M${x - 18} ${132 - a * 0.45}h9`, "#fff", 8]); } }
  f.push(...{ 0: [["M126 206v-8h48v8", g, 8]], 10: [["M128 198h44", g, 8]], 30: [["M122 188v8h56v-8", g, 8]], 60: [["M110 182v10h80v-10", g, 8]],
    85: [["M96 178h108v14q-54 34-108 0z", "#fff"], ["M114 176v26M132 176v32M150 176v34M168 176v32M186 176v26", H, 4]],
    100: [["M88 172h124q0 58-62 64-62-6-62-64z", "#c62b4a"], ["M104 172h28l-14 28zM168 172h28l-14 28z", "#fff"], ["M126 222h48", "#ff86a4", 12]] }[s]);
  return pixla("k" + s, 300, 250, 6, f);
}
const loppa = () => pixla("loppa", 132, 180, 4, [["M36 62h60v118h-60z", "#04060e"], [spor(66, 44, 48, 40), "#04060e"], ["M40 62h52v118h-52z", "#2c386b"], ["M40 62h12v118h-12z", "#45549a"], [spor(66, 44, 44, 36), "#2c386b"],
  ...[26, 52, 80, 106].flatMap((x) => [[spor(x, 24, 16, 19), "#04060e"], [spor(x, 24, 12, 15), "#3b498a"], [`M${x - 4} 12h8v-10h-8z`, "#f4ecd0"]]), ["M44 84h22M60 104h24M44 126h20M62 148h22", "#1c2550", 5]]);

// ---- Áhorfendur: hrafnsvartir kettir í hraunbrekkunni, r er hálf breidd höfuðsins
function hofud(c, x, y, r, l, brun) {
  for (let j = 0; j <= r; j++) { const b = Math.round(Math.sqrt(1 - (1 - j / r) ** 2 * 0.86) * r); dot(c, l, x - b, y + j, b * 2 + 1, 1); if (j < 3) dot(c, brun, x - b, y + j, 2, 1); }
  for (const s of [-1, 1]) for (let j = 0; j < r * 0.75; j++) { const b = Math.ceil(j * 0.6); dot(c, l, s < 0 ? x - r : x + r - b, y - r * 0.42 + j, b + 1, 1); }
  dot(c, l, x - r, y + r, r * 2 + 1, r); dot(c, l, x - r - 2, y + r * 1.6, r * 2 + 5, 400);
}
function salur(b, efst, h, radir, sl) {
  const u = []; for (let i = 0; i < radir; i++) { const p = radir > 1 ? i / (radir - 1) : 1, r = Math.round(4 + p * 6), bil = r * 2 + 5, y = efst + (h - efst - r * 1.3) * p; for (let x = (i & 1 ? 0 : -bil / 2) + (b % bil) / 2 - bil; x < b + bil; x += bil) u.push({ x: Math.round(x + sl() * 3), y: Math.round(y + sl() * 3), r, i, p, f: sl() * 9, l: sl() < 0.8 ? "#d8f23c" : "#ffb03a" }); } return u;
}
const LITIR = ["#26326b", "#1f2a5c", "#18214b", "#121939", "#0c1128", "#070a19"];
const litur = (p) => LITIR[Math.round(p * 5)], brun = (p) => LITIR[Math.max(0, Math.round(p * 5) - 2)];
function augu(c, a, op, dy = 0) { const w = Math.max(1, Math.round(a.r / 4)), h = Math.max(1, Math.round(w * op)); for (const s of [-1, 1]) dot(c, a.l, a.x + s * Math.round(a.r * 0.45) - (w >> 1), a.y + dy + Math.round(a.r * 0.75), w, h); }

// ---- Sviðið: norðurljós, fjöll og burstabær yfir brekkunni
function landslag(b, h) {
  const e = strigi(b, h), c = e.getContext("2d"), sl = slembi(77), sj = Math.round(h * 0.56), HIM = ["#0a0f2e", "#111a47", "#1b2862", "#2c3f80", "#4a5f9f"];
  for (let y = 0; y < sj; y++) { const v = (y / sj) * 4, i = Math.min(3, v | 0); dot(c, HIM[i], 0, y, b, 1); for (let x = 0; x < b; x++) if (dopp(x, y, v - i)) dot(c, HIM[i + 1], x, y); }
  for (let i = 0; i < (b * h) / 260; i++) dot(c, sl() < 0.3 ? "#fff6cf" : "#8fa0d8", sl() * b, sl() * sj * 0.7);
  for (const [m, w, k] of [[0.2, 0.05, 0], [0.3, 0.031, 2]]) for (let x = 0; x < b; x++) { const y0 = sj * (m + 0.07 * Math.sin(x * w + k) + 0.04 * Math.sin(x * w * 2.7)), H = sj * (0.2 + 0.07 * Math.sin(x * 0.19 + k)); for (let j = 0; j < H; j++) { const v = (1 - j / H) * 0.85 * (0.7 + 0.3 * Math.sin(x * 0.11 + k)); if (dopp(x, Math.round(y0 - j + H * 0.4), v * (j < 3 ? 0.6 : 1))) dot(c, j > H * 0.55 ? "#7b61d8" : j > H * 0.25 ? "#2f9f96" : "#5be8a0", x, y0 - j + H * 0.4); } }
  const fjall = (gr, hd, l, lj, snj, f) => { let sid = 0; for (let x = 0; x < b; x++) { const t = hd * (0.5 + 0.28 * Math.sin(x * 0.045 + f) + 0.16 * Math.sin(x * 0.12 + f * 2) + 0.05 * Math.sin(x * 0.5)), y = Math.round(gr - t); dot(c, l, x, y, 1, h - y); for (let j = 0; j < t * 0.7; j++) if (y < sid || (y === sid && x & 1) ? dopp(x, y + j, 0.75 - j / t) : false) dot(c, lj, x, y + j); if (snj && t > hd * 0.52) for (let j = 0; j < (t - hd * 0.5) * 0.8; j++) if (dopp(x, y + j, 1.1 - (j / t) * 2.2)) dot(c, y <= sid ? "#dfe6ff" : "#8d9cd3", x, y + j); sid = y; } };
  fjall(sj, h * 0.2, "#222d63", "#36458a", 1, 1.2); fjall(sj + 2, h * 0.07, "#182150", "#222e68", 0, 4);
  dot(c, "#1b3a3f", 0, sj - 2, b, h); for (let y = sj - 2; y < h; y++) for (let x = 0; x < b; x++) { if (dopp(x, y, Math.min(1, (y - sj) / (h * 0.12)))) dot(c, "#121939", x, y); else if (sl() < 0.06) dot(c, "#3c7a5b", x, y); }
  // Burstabær: torfþak, þil og logandi gluggar
  const s = Math.max(9, Math.min(17, Math.round(b / 15))), n = 4, x0 = Math.round(b / 2 - (n * s * 2) / 2);
  for (let i = 0; i < n; i++) { const mx = x0 + i * s * 2 + s, y1 = sj + 5, vh = Math.round(s * 0.9);
    for (let j = 0; j <= s; j++) { dot(c, "#3f7d4f", mx - j, y1 - vh - s + j, j * 2 + 1, 1); if (j > 2) dot(c, j % 3 ? "#6b4326" : "#573419", mx - j + 3, y1 - vh - s + j, Math.max(1, j * 2 - 5), 1); }
    dot(c, "#2b5a3b", mx - s, y1 - vh, s * 2, vh); for (let x = 3; x < s * 2 - 2; x++) dot(c, x % 3 ? "#6b4326" : "#573419", mx - s + x, y1 - vh, 1, vh);
    if (i === 1) { dot(c, "#2a170b", mx - 2, y1 - vh + 1, 5, vh - 1); dot(c, "#ffc65a", mx - 1, y1 - vh + 2, 1, 1); } else { dot(c, "#2a170b", mx - 3, y1 - vh + 1, 7, 6); dot(c, "#ffc65a", mx - 2, y1 - vh + 2, 5, 4); dot(c, "#2a170b", mx, y1 - vh + 2, 1, 4); } }
  return e;
}
const kyrrt = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
let svid, timi = 0, opin = 0;
function setjaSvid() {
  taka(); svid = document.createElement("canvas"); svid.id = "pixsvid"; svid.setAttribute("aria-hidden", "true"); document.body.prepend(svid); let bak, u, c, breidd = 0;
  // Á síma minnkar glugginn þegar lyklaborðið opnast: þá á sviðið að standa kyrrt
  const maela = () => { if (!svid || (innerWidth === breidd && innerHeight <= svid.height * svid.px)) return; breidd = innerWidth; const px = innerWidth > 800 ? 4 : 3; svid.px = px; const b = Math.ceil(innerWidth / px), h = Math.ceil(innerHeight / px), sl = slembi(41); svid.width = b; svid.height = h; svid.style.cssText = `width:${b * px}px;height:${h * px}px`; c = svid.getContext("2d"); bak = landslag(b, h); const k = bak.getContext("2d"); u = salur(b, h * 0.65, h, 6, sl); u.forEach((a) => hofud(k, a.x, a.y, a.r, litur(a.p), brun(a.p))); teikna(0); };
  const teikna = (t) => { c.drawImage(bak, 0, 0); for (const a of u) if (opin || (t + a.f) % 6 > 0.25) { if (u.some((o) => o.i === a.i + 1 && Math.abs(o.x - a.x) < o.r + a.r * 0.5 && o.y - o.r * 0.4 < a.y + a.r)) continue; augu(c, a, 1); } };
  svid.maela = maela; addEventListener("resize", maela); maela(); if (!kyrrt()) { let n = 0; timi = setInterval(() => { if (!document.hidden) teikna((n += 0.125)); }, 125); }
}
function taka() { clearInterval(timi); if (svid) { removeEventListener("resize", svid.maela); svid.remove(); svid = null; } }

// ---- Dómurinn: himinn stigsins og áhorfendur sem sofa við tíu en ærast við hundrað
const HIMNAR = { 0: ["#1d2233", "#2b3247"], 10: ["#4c5563", "#626d7c"], 30: ["#1f4f78", "#2f709f"], 60: ["#432f94", "#6349c4"], 85: ["#a81d58", "#dd3f80"], 100: ["#d8f23c", "#f6ff9f"] };
function domsvid(e, s, lokid) {
  const px = innerWidth > 800 ? 5 : 4, b = Math.ceil(innerWidth / px), h = Math.ceil(innerHeight / px), c = Object.assign(e, { width: b, height: h }).getContext("2d"), [l1, l2] = HIMNAR[s], u = salur(b, h * 0.9, h, 2, slembi(9)), op = { 0: 0, 10: 0, 30: 0.5, 60: 1, 85: 1.3, 100: 1.6 }[s], hopp = { 60: 1, 85: 4, 100: 9 }[s] || 0; let t = 0;
  const bak = strigi(b, h), k = bak.getContext("2d"), himinn = () => { dot(k, l1, 0, 0, b, h); k.fillStyle = l2; for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const dx = x - b / 2, dy = y - h * 0.36; if (lokid && s === 100 ? (((Math.atan2(dy, dx) / Math.PI) * 9 + t * 0.35 + 90) % 1) < 0.5 : dopp(x, y, 0.95 - Math.hypot(dx / b, dy / h) * 1.7)) k.fillRect(x, y, 1, 1); } };
  const teikna = () => { if (!t || (s === 100 && lokid)) himinn(); c.drawImage(bak, 0, 0); for (const a of u) { const dy = lokid && hopp ? -Math.round(Math.abs(Math.sin(t * 7 + a.f * 3)) * hopp) : 0, bl = a.i ? "#04060e" : "#141b3d"; hofud(c, a.x, a.y + dy, a.r, bl, a.i ? "#232d5c" : "#2f3b73"); if (lokid && s === 100 && a.f > 4) for (const m of [-1, 1]) dot(c, bl, a.x + m * (a.r + 1) - 1, a.y + dy - a.r, 3, a.r * 3); if (op) augu(c, a, op, dy); else for (const m of [-1, 1]) dot(c, "#8c96a8", a.x + m * Math.round(a.r * 0.45) - 1, a.y + Math.round(a.r * 0.8), 3, 1); } };
  teikna(); if (lokid && hopp && !kyrrt()) { const id = setInterval(() => { if (!e.isConnected) return clearInterval(id); t += 0.1; teikna(); }, 100); }
}
// Tunglið er klukkan: skugginn sígur yfir það, hlutfall 1 er fullt tungl
function tungl(e, hl) { const c = e.getContext("2d"), n = e.width, r = n / 2 - 0.5; c.clearRect(0, 0, n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = x - r, dy = y - r; if (dx * dx + dy * dy > r * r + 1) continue; const lys = hl > 0 && (dx - 2 * r * hl) ** 2 + dy * dy > r * r; dot(c, lys ? (((x * 7 + y * 5) % 23 < 2 || (dx + 3) ** 2 + (dy - 2) ** 2 < 5) ? "#c9bf98" : "#f4ecd0") : "#26326b", x, y); } }
return { kottur, loppa, setjaSvid, taka, domsvid, tungl };
})();
