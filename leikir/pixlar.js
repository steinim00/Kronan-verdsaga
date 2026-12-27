// Pixlateikningar fyrir Skuggabaldur: verurnar, kötturinn á forsíðunni og tunglið, og tólin sem aldir.js teiknar með. Allt teiknað í kóða, engar myndir.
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

const kyrrt = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
// ---- Verurnar: hvert stigaþrep á sína. Tveir rammar hlið við hlið í einni mynd, 52x36 hvor, fæturnir á línu 34 og horft til hægri
const VERUR = {
  0: () => [["M-16 0q-2-3 3-4h20q7-1 7-9l4 0q2 13-9 13z", "#8c96a8"], [spor(-3, -10, 10, 9), "#6a5a74"], [spor(-3, -10, 6, 5.500), "#8d7a98"], [spor(-3, -10, 2.500, 2), "#4a3d54"], ["M16-12v-5M12-12v-4", "#8c96a8", 1], ["M8-7h4", "#0a0c18", 1]],
  10: (f) => [[f ? "M-3-6l-4 6M4-6l4 6" : "M-1-6v6M3-6v6", "#ffb03a", 2], ["M-13-14l-8-9 5 1 0-5 9 9z", "#7a4020"], ["M-13-12q-1-6 7-6q7 0 10-9l7 0q2 9-2 15q-4 7-12 7q-9 0-10-7z", "#d08a4a"], ["M-9-14q7-4 12 1q-4 6-10 4z", "#a5662e"], ["M4-26l1-5 2 2 2-3 2 3 1 4z", "#d8352a"], ["M12-24l6 2-6 3z", "#ffd23a"], ["M9-19q3 3 1 6l-2-2z", "#d8352a"], ["M8-24h2v2h-2z", "#0a0c18"]],
  30: (f) => [[f ? "M-5-3l-3 3h4M4-3l4 3h3" : "M-2-3v3h4M3-3v3h4", "#ff7a1c", 2], ["M-9-3q-6-14 1-21q3-9 10-8q9 1 8 10q2 14-6 19z", "#2b3046"], ["M-1-3q8-1 9-11q0-7-5-8q-6 7-4 19z", "#f4f4f4"], [spor(5, -25, 5, 4.500), "#f4f4f4"], ["M9-29q9 1 9 7q-4 3-9 1z", "#ff7a1c"], ["M9-29q3 0 4 1v6q-2 1-4 1z", "#4f9fd0"], ["M14-27v5", "#ffe27a", 1], ["M4-27h3v2h-3z", "#0a0c18"], [f ? "M-7-18q-9-2-11 4q8 3 12 0z" : "M-7-18q-6 7-3 13q5-3 6-9z", "#4a5270"]],
  60: (f) => [[f ? "M-12-12l-6 11M-8-12l4 11M4-12l-3 11M8-12l7 10" : "M-12-12v11M-8-12l2 11M4-12v11M9-12l-1 11", "#8793b5", 3], [f ? "M-20-1h4M-7-1h4M-4-1h4M12-2h4" : "M-15-1h4M-9-1h4M1-1h4M5-1h4", "#3fae8a", 2], ["M-15-20q12-4 22 0l1 9q-12 3-23 1z", "#8793b5"], ["M4-19l6-13 7 1 7 7-3 4-7-2-4 10z", "#8793b5"], ["M11-31l1-4 2 4z", "#8793b5"], ["M3-19q0-9 7-14l2 3q-5 5-4 13z", "#2f9f7a"], [f ? "M-15-20q-9 0-11 9l4-1q1-5 7-5z" : "M-15-20q-8 3-7 14l4-1q-1-7 3-9z", "#2f9f7a"], ["M15-28h3v2h-3z", "#d8f23c"], ["M-9-17h9", "#a9b3cf", 2]],
  85: (f) => [[f ? "M-25 0q1-9 7-9q6 0 7 9h-4q0-4-3-4q-3 0-3 4z" : "M-25 0q1-13 7-13q6 0 7 13h-4q0-8-3-8q-3 0-3 8z", "#2f9f86"], [f ? "M-12 0q1-17 9-17q8 0 9 17h-5q-1-11-4-11q-4 0-4 11z" : "M-12 0q1-12 9-12q8 0 9 12h-5q-1-6-4-6q-4 0-4 6z", "#37b395"], ["M5 0q-1-26 9-30q9-2 11 5l-3 4-7 0q-5 5-4 21z", "#3fc9a5"], [f ? "M-20-9l2-4 2 4zM-5-17l2-4 2 4z" : "M-20-13l2-4 2 4zM-5-12l2-4 2 4z", "#ff5c98"], ["M8-22l-5-3 6-1zM11-28l-3-5 6 2z", "#ff5c98"], ["M17-28h3v3h-3z", "#ffe27a"], ["M18-28h1v3h-1z", "#0a0c18"], ["M23-22l4 1-2 1 2 2", "#ff5c98", 1], ["M-26 0q3-2 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0", "#8fe9ff", 1]],
  100: (f) => [[f ? "M-11-10l-8 9M-7-10l-2 9M7-10l3 9M11-11l9 8" : "M-11-10l3 9M-7-10l5 8M7-10l-4 9M11-11l-1 10", "#241d42", 3], ["M-14-19q13-5 27-1l1 9q-14 5-28 1z", "#2f2656"], [f ? "M-13-18q-12 1-12-8q5 4 8 1q4-3 7 5z" : "M-13-18q-13-3-9-14q3 6 7 6q5 1 5 7z", "#2f2656"], [f ? "M-25-26q4 5 6 4l-1 3q-4 0-5-7z" : "M-22-32q2 6 5 6l-2 3q-4-2-3-9z", "#d8f23c"], ["M3-13q-3-9 4-12l0-7 5 5h4l5-5 0 8q3 8-4 11q-7 3-14 0z", "#2f2656"], ["M8-22h4v3h-4zM15-22h4v3h-4z", "#d8f23c"], ["M10-22h1v3h-1zM16-22h1v3h-1z", "#0a0c18"], ["M8-16h10l-1 2h-8z", "#fff"], ["M-9-20l2-4 2 3 2-4 2 4 2-4 2 4", "#7b61d8", 1]],
};
const UTLINA = { 30: "#8fa6d8", 100: "#d8f23c" }, myndir = {};
function vera(s) {
  return (myndir[s] ??= (() => { const e = strigi(104, 36), c = e.getContext("2d"), t = strigi(1, 1).getContext("2d");
    for (const f of [0, 1]) { const F = VERUR[s](f).map(([d, l, w]) => [new Path2D(d), l, w]), R = {}; for (let y = 0; y < 36; y++) for (let x = 1; x < 51; x++) for (const [q, l, w] of F) { t.lineWidth = w || 1; if (w ? t.isPointInStroke(q, x - 25.500, y - 34.500) : t.isPointInPath(q, x - 25.500, y - 34.500)) R[x + "," + y] = l; }
      if (UTLINA[s]) for (const k in R) { const [x, y] = k.split(",").map(Number); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!R[`${x + a},${y + b}`]) dot(c, UTLINA[s], f * 52 + x + a, y + b); } for (const k in R) { const [x, y] = k.split(",").map(Number); dot(c, R[k], f * 52 + x, y); } }
    return e.toDataURL(); })());
}
// Tunglið er klukkan: skugginn sígur yfir það, hlutfall 1 er fullt tungl
function tungl(e, hl) { const c = e.getContext("2d"), n = e.width, r = n / 2 - 0.5; c.clearRect(0, 0, n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = x - r, dy = y - r; if (dx * dx + dy * dy > r * r + 1) continue; const lys = hl > 0 && (dx - 2 * r * hl) ** 2 + dy * dy > r * r; dot(c, lys ? (((x * 7 + y * 5) % 23 < 2 || (dx + 3) ** 2 + (dy - 2) ** 2 < 5) ? "#c9bf98" : "#f4ecd0") : "#26326b", x, y); } }
return { tol: { dot, strigi, dopp, slembi, spor, kyrrt, BAYER }, kottur, vera, tungl };
})();
