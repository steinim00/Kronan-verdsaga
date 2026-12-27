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
// ---- Verurnar: hvert stigaþrep á sína, frá öldinni þar sem gangan endar. Tveir rammar hlið við hlið í einni mynd, 52x36 hvor, fæturnir á línu 34 og horft til hægri
const VERUR = {
  // Steinöld: mammútur
  0: (f) => [[f ? "M-13-9l-3 8M-6-9l3 8M5-9l-2 8M11-9l3 8" : "M-12-9v8M-6-9v8M5-9v8M11-9v8", "#3f2718", 5], ["M-19-8q-3-15 10-19q7-2 11 0q3-7 10-6q9 1 8 11q0 8-6 11v4q-16 4-33-1z", "#7a5034"], ["M-19-9h32", "#4a2e1d", 3], ["M17-19q6 7 3 17q-1 2-3 1", "#7a5034", 4], ["M14-13q5 9 11 1", "#f4ecd0", 3], ["M12-25h3v3h-3z", "#0a0c18"], ["M5-26q-5 5-1 11", "#4a2e1d", 2], ["M8-33q5-4 9 1l-2 3h-6z", "#4a2e1d"]],
  // Bronsöld: skarabítur sem veltir sólinni á undan sér
  10: (f) => [[f ? "M-16-5l-6 5M-9-4l-1 4M-2-5l6 4M-2-10l8-2" : "M-16-5l-2 5M-9-4l-5 4M-2-5l3 5M-2-10l8 2", "#1f6f78", 2], ["M-22-5q0-14 13-14q10 0 12 12q-3 5-12 5q-11 0-13-3z", "#2f9fb0"], ["M-8-19q3 8 1 17", "#1f6f78", 2], ["M-18-11q4-5 9-5", "#8fe9ff", 2], ["M0-14q8 0 7 7l-5 2z", "#1f6f78"], ["M3-11h2v2h-2z", "#ffe27a"], [spor(15, -11, 10.500, 10.500), "#e2952a"], [spor(15, -11, 8, 8), "#ffc83a"], [f ? "M15-17v12M9-11h12" : "M11-15l8 8M19-15l-8 8", "#fff0a8", 2]],
  // Rómartímabilið: Ben-Húr á hervagninum með fjóra jarpa hesta, eins og í skáldsögu Lew Wallace frá 1880
  30: (f) => { const hestur = (x, y, l, d, g) => [[g ? `M${x} ${y - 9}l-6 8M${x + 4} ${y - 9}l4 8M${x + 10} ${y - 9}l-4 8M${x + 13} ${y - 9}l6 7` : `M${x} ${y - 9}l2 8M${x + 4} ${y - 9}l-4 8M${x + 10} ${y - 9}l4 8M${x + 13} ${y - 9}l-3 8`, d, 2], [`M${x - 2} ${y - 15}q7-4 15 0l1 7q-8 3-17 0z`, l], [`M${x + 9} ${y - 13}l4-11 4 0 5 5-2 3-4-1-2 7z`, l], [`M${x + 9} ${y - 15}q1-7 4-10l1 1q-3 5-2 10z`, d], [`M${x + 15} ${y - 22}h2v2h-2z`, "#0a0c18"]];
    return [...hestur(4, -5, "#6b4026", "#3a2214", !f), ...hestur(3, -3.500, "#7d4c2e", "#452818", f), ...hestur(1, -1.500, "#8f5936", "#4f2f1c", !f), ...hestur(-1, 0, "#a56a42", "#5b3822", f), ["M-9-9l10-3", "#e2b23a", 2], ["M-18-16v-10q3-2 7 0l1 10z", "#f4f4f4"], ["M-18-19h7v2h-7z", "#3f7fc4"], ["M-12-24l6 3", "#d9a06e", 3], ["M-6-22l14 2M-6-21l13 6", "#e8dcc2", 1], ["M-18-33h7v7h-7z", "#d9a06e"], ["M-19-35h8v3h-8zM-19-33h2v6h-2z", "#2a1a12"], ["M-14-28h4v3h-4z", "#2a1a12"], ["M-19-32h8v1h-8z", "#e2b23a"], ["M-13-31h2v2h-2z", "#0a0c18"], [f ? "M-18-25q-6 0-8 5l1 5q4-1 7-3z" : "M-18-25q-5 3-6 9l3 2q2-1 3-4z", "#c62b2b"], ["M-23-6v-11q8 2 14-3v14z", "#b5332a"], ["M-23-17q8 2 14-3v3q-6 5-14 3z", "#e2b23a"], ["M-18-12l1.500-2 1.500 2-1.500 2z", "#ffe27a"], [spor(-15, -5.500, 5.500, 5.500), "#e2b23a"], [spor(-15, -5.500, 3.500, 3.500), "#3f2718"], [f ? "M-15-10v9M-19.500-5.500h9" : "M-18-9l6 7M-12-9l-6 7", "#e2b23a", 1]]; },
  // Endurreisn: vélrænt ljón Leonardos
  60: (f) => [[f ? "M-12-11l-6 10M-7-11l3 10M5-11l-4 10M10-11l7 9" : "M-12-11v10M-6-11v10M5-11v10M10-11v10", "#8a5a2a", 3], ["M-15-20h25v10h-25z", "#c98a3a"], ["M-15-20h25v2h-25z", "#ecc06a"], [f ? "M-15-19q-9 0-8-9" : "M-15-19q-8-2-9 5", "#8a5a2a", 2], [f ? spor(-23, -29, 3, 3) : spor(-24, -12, 3, 3), "#a5482a"], [spor(12, -21, 10, 11), "#a5482a"], [f ? "M12-34v26M0-21h24" : "M4-30l16 18M20-30l-16 18", "#7a2f1c", 3], [spor(14, -21, 6.500, 7), "#ecc06a"], ["M19-20h5v4h-5z", "#ecc06a"], ["M22-21h2v2h-2z", "#3a2216"], ["M15-24h3v3h-3z", "#0a0c18"], [spor(-3, -15, 4.500, 4.500), "#5b3a20"], [f ? "M-3-20v10M-8-15h10" : "M-6.500-18.500l7 7M.500-18.500l-7 7", "#ffe27a", 1], [spor(-10, -14, 2.500, 2.500), "#ffe27a"]],
  // Geimöld: hundur í geimbúningi
  85: (f) => [[f ? "M-13-8l-5 7M-8-8l3 7M2-8l-3 7M7-8l5 6" : "M-12-8v7M-7-8v7M2-8v7M7-8v7", "#dfe6f2", 4], [f ? "M-18-1h5M-6-1h5M-3-1h5M10-2h5" : "M-14-1h5M-9-1h5M0-1h5M5-1h5", "#ff5c98", 2], ["M-16-18q12-3 24 0v10h-24z", "#eef1f7"], ["M-12-24h13v7h-13z", "#8b97b0"], ["M-10-22h3v3h-3z", "#ff5c98"], ["M-5-22h4v3h-4z", "#8fe9ff"], [f ? "M-16-16q-6-1-6-8" : "M-16-16q-7 1-8-4", "#eef1f7", 3], ["M-14-12h20", "#c62b2b", 1], [spor(13, -21, 11.500, 11.500), "#8fe9ff"], [spor(13, -21, 10, 10), "#1d3a66"], ["M6-18q0-9 7-9q6 0 7 5l3 1v4q-6 4-13 3z", "#c98a4a"], ["M7-26l0-4 5 3zM14-27l3-3 1 5z", "#7a4a26"], ["M14-24h2v3h-2z", "#0a0c18"], ["M21-21h2v2h-2z", "#0a0c18"], ["M7-27q3-3 6-3", "#fff", 1]],
  // Ragnarök: skuggabaldurinn sjálfur með logandi skott
  100: (f) => [[f ? "M-11-10l-8 9M-7-10l-2 9M7-10l3 9M11-11l9 8" : "M-11-10l3 9M-7-10l5 8M7-10l-4 9M11-11l-1 10", "#241d42", 3], ["M-14-19q13-5 27-1l1 9q-14 5-28 1z", "#2f2656"], [f ? "M-13-18q-12 1-12-8q5 4 8 1q4-3 7 5z" : "M-13-18q-13-3-9-14q3 6 7 6q5 1 5 7z", "#2f2656"], [f ? "M-20-19q-7-2-5-13q2 5 4 4q0-4 2-6q4 8 3 13z" : "M-17-23q-8-1-7-11q2 3 4 3q0-3 2-4q5 7 5 11z", "#ff7a1c"], [f ? "M-20-21q-3-3-1-7q4 3 3 7z" : "M-18-24q-3-2-1-6q4 3 4 6z", "#ffe27a"], ["M3-13q-3-9 4-12l0-7 5 5h4l5-5 0 8q3 8-4 11q-7 3-14 0z", "#2f2656"], ["M8-22h4v3h-4zM15-22h4v3h-4z", "#d8f23c"], ["M10-22h1v3h-1zM16-22h1v3h-1z", "#0a0c18"], ["M8-16h10l-1 2h-8z", "#fff"], ["M-9-20l2-4 2 3 2-4 2 4 2-4 2 4", "#7b61d8", 1]],
};
const UTLINA = { 100: "#d8f23c" }, myndir = {};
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
