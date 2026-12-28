// Ferðin í gegnum aldirnar: níu tímabil frá steinöld að ragnarökum. Séð frá hlið: ferðalangurinn gengur til hægri og landslagið rennur fram hjá í fastri stærð.
window.ALDIR = (() => {
const { dot, strigi, dopp, slembi, spor, kyrrt, BAYER } = PIXLAR.tol;
// fra er samanlagður stigafjöldi sem þarf af 700, ar er fyrsta og síðasta ár tímabilsins, him er himinninn frá efsta lit að sjóndeildarhring
const LISTI = [
  { fra: 0, nafn: "Steinöld", a: "á steinöld", ar: [-10000, -3300], lysing: "Eldurinn er nýjung og mammútur í matinn.", him: ["#140d28", "#38193f", "#6d2c48", "#aa4f40", "#e08a4a"], jord: ["#3c2a1c", "#1d1410", "#6b4a2a"], fjoll: ["#4a2440", "#6d3548"], stj: 1 },
  { fra: 75, nafn: "Bronsöld", a: "á bronsöld", ar: [-3300, -1200], lysing: "Pýramídar rísa og verkamenn fá bjór í laun.", him: ["#123a72", "#22609c", "#4f92bd", "#94bfc6", "#f0d9a0"], jord: ["#b98a45", "#6e4c22", "#e0b768"], fjoll: ["#b08a62", "#cda878"] },
  { fra: 150, nafn: "Járnöld", a: "á járnöld", ar: [-1200, -500], lysing: "Járnið bítur og heimspekingar ganga á sandölum.", him: ["#1c3f63", "#3a7196", "#74a9b8", "#b9d2c2", "#f3e6bd"], jord: ["#6f8a45", "#46592a", "#a9bd62"], fjoll: ["#6d8a86", "#8ea79c"] },
  { fra: 225, nafn: "Rómartímabilið", a: "á rómartímabilið", ar: [-500, 476], lysing: "Allir vegir liggja til Rómar, líka þessi.", him: ["#3b2a5a", "#7a4668", "#bd6d62", "#e8a468", "#fbdc9c"], jord: ["#a8925a", "#6b5a34", "#cdb878"], fjoll: ["#7a5668", "#97707a"] },
  { fra: 300, nafn: "Víkingaöld", a: "á víkingaöld", ar: [793, 1066], lysing: "Langskipin sigla og nágrannarnir fela silfrið.", him: ["#0a0f2e", "#111a47", "#1b2862", "#2c3f80", "#4a5f9f"], jord: ["#24504a", "#16302f", "#4a8a66"], fjoll: ["#222d63", "#36458a"], snjor: 1, stj: 1, ljos: 1 },
  { fra: 375, nafn: "Endurreisn", a: "á endurreisnartímann", ar: [1400, 1600], lysing: "Hvelfingar, málverk og vélar sem enginn þorir að prófa.", him: ["#2a1f4e", "#5a3a70", "#a25a7a", "#dc8c76", "#f7cf90"], jord: ["#4f6b34", "#22301c", "#8aa24a"], fjoll: ["#6a4a72", "#875c7c"] },
  { fra: 425, nafn: "Iðnbylting", a: "í iðnbyltinguna", ar: [1760, 1900], lysing: "Gufan knýr allt og enginn sér til sólar.", him: ["#1d1a18", "#38302a", "#5c4a3a", "#86694a", "#ba935c"], jord: ["#3a332c", "#171412", "#5e5346"], fjoll: ["#3f362f", "#53473c"] },
  { fra: 475, nafn: "Geimöld", a: "á geimöld", ar: [1957, 2026], lysing: "Tunglið er innan seilingar. Mundu eftir hjálminum.", him: ["#02030c", "#060a1e", "#0c1638", "#16275e", "#294a8c"], jord: ["#5f6b84", "#262d40", "#8b97b0"], fjoll: ["#2a3557", "#3b4a72"], stj: 1 },
  { fra: 550, nafn: "Ragnarök", a: "í ragnarök", ar: null, lysing: "Fenrisúlfur gleypir tunglið. Lengra kemst enginn.", him: ["#12030a", "#3a0a14", "#7a1818", "#c03c1c", "#f58a24"], jord: ["#2a0c0a", "#0e0405", "#ff6a1c"], fjoll: ["#22070c", "#4a1012"] },
];
const SIDAST = LISTI.length - 1, nr = (stig) => LISTI.findLastIndex((o) => stig >= o.fra);
// Ártalið á leiðinni: i er öldin og hl hversu langt er komið inn í hana
function ar(i, hl) { const o = LISTI[i]; if (!o.ar) return "Heimsendir"; const v = o.ar[0] + (o.ar[1] - o.ar[0]) * hl; return v < 0 ? `${String(Math.round(-v / 100) * 100).replace(/\B(?=(\d{3})+$)/g, ".")} f.Kr.` : `Árið ${Math.round(v)}`; }

// ---- Kennileitin. Hver lína er [slóð, litur, breidd línu], núllpunkturinn er á miðri jörðinni og upp er mínus
const bil = (d, ...x) => x.map((v) => d.replace("X", v)).join("");
const KENNI = [
  [[bil("MX 0v-18h7v18z", -38, -20), "#6d6560"], [bil("MX 0v-18h2v18z", -38, -20), "#8f857c"], ["M-43-17l3-7h29l4 6v3h-36z", "#9a9087"], ["M-43-17h36v3h-36z", "#57504c"], ["M-6 0l3-3h11l3 3z", "#2a170e"], ["M-3-2q1-10 5-15q6 7 5 15z", "#ff8a2a"], ["M0-2q0-6 2-9q4 4 3 9z", "#ffe27a"],
    ["M16 0v-12h5v12zM25 0v-9h4v9zM34 0v-10h5v10z", "#3f2718"], ["M14-8q-1-15 12-17q5-9 13-3q7 4 6 12v8z", "#6b4630"], ["M15-8h28", "#3f2718", 3], ["M43-17q6 5 4 15", "#6b4630", 4], ["M40-12q5 6 10 0", "#f4ecd0", 2], ["M39-21h2v2h-2z", "#fff"], ["M31-22q-4 5 0 10", "#4a2e1d", 2]],
  [["M-20 0l27-42 27 42z", "#d6a856"], ["M7-42l27 42h-18z", "#94692f"], ["M-3-26h14M-8-18h22M-13-10h31M-17-4h38", "#b98a42", 1], ["M22 0l12-19 12 19z", "#c79a4e"], ["M34-19l12 19h-8z", "#86602a"], ["M-30 0v-30l3-5 3 5v30z", "#cfa66a"], ["M-26 0v-33l2 3v30z", "#94692f"], ["M-28-26v3M-28-20v4M-28-12v3", "#5e4420", 1], ["M-41 0q3-12 1-23", "#6b4326", 2], ["M-40-23q-7-5-10 2M-40-23q-3-8-9-6M-40-23q3-8 8-5M-40-23q7-4 9 3", "#3f7d4f", 2]],
  [["M-47 0v-3h52v3z", "#cfc6b0"], ["M-45-3v-2h48v2z", "#f1ead6"], ["M-43-5v-20h44v20z", "#5e4b3c"], [bil("MX-5v-20h5v20z", -43, -33, -23, -13, -4), "#f4efe0"], [bil("MX-5v-20h1v20z", -39, -29, -19, -9, 0), "#c4b99f"], ["M-46-25h50v-4h-50z", "#dcd3bd"], ["M-49-29l28-13 28 13z", "#f1ead6"], ["M-37-30l16-8 16 8z", "#3f6b8a"], ["M14 0v-11h30v11z", "#a88a5e"], ["M9-10l20-22 20 22z", "#8a6a34"], ["M29-32l20 22h-9z", "#6b4f24"], ["M25 0v-8h8v8z", "#3a2216"], ["M12-16h33M18-22h22", "#a5823f", 1]],
  [["M-46 0v-44h50v9h16v10h14v10h10v15z", "#dcc391"], ["M4-35v-9h-4v9zM20-25v-10h-4v10zM34-15v-10h-4v10zM44 0v-15h-4v15z", "#a88a5a"], ["M-46-15h90M-46-29h66M-46-43h50", "#b39460", 2], [bil("MX 0v-8q3-5 6 0v8z", -43, -34, -25, -16, -7, 2, 11, 20, 29), "#5a4030"], [bil("MX-17v-6q3-5 6 0v6z", -43, -34, -25, -16, -7, 2, 11, 20), "#5a4030"], [bil("MX-31v-6q3-4 6 0v6z", -43, -34, -25, -16, -7, 4), "#5a4030"], ["M-48 0h94v2h-94z", "#8f7a4e"], [bil("MX-44v-8", -40, -20, 0), "#6b4326", 1], [bil("MX-52h7v4h-7z", -40, -20, 0), "#b5332a"]],
  [["M-56 3q14-7 28-4t28 0 28 0 28 0q4 4-6 6h-100q-10-2-6-5z", "#1d4a63"], ["M0-6v-41", "#4a2d18", 2], ["M-19-44h38q4 13 0 26h-38q-4-13 0-26z", "#ece2cc"], [bil("MX-44h6v26h-6z", -13, -1, 11), "#b5332a"], ["M-19-44h38v2h-38z", "#4a2d18"], ["M-36-22q2 13 11 16h46q9-3 12-20h4q0 21-12 26h-52q-12-6-12-22z", "#7a4826"], ["M-30-8q6 4 14 4h32q8 0 12-5", "#4f2c14", 1], ["M33-24q0-9 5-11l8 4-6 2q-2 3-3 8z", "#9a6733"], ["M-35-22q-5-5 0-8q4 0 3 4", "#9a6733", 2], ...[-18, -9, 0, 9, 18].map((x, i) => [spor(x, -8, 4, 4), i & 1 ? "#e2b23a" : "#b5332a"]), ...[-18, -9, 0, 9, 18].map((x) => [spor(x, -8, 1.4, 1.4), "#f4ecd0"]), ["M-44 0q6 3 12 0t12 0 12 0 12 0 12 0 12 0 12 0", "#8fc3cf", 1]],
  [["M-14 0v-17h40v17z", "#e8dcc2"], ["M-17-17h46l-5-6h-36z", "#b5563c"], ["M-6-23h24v-6h-24z", "#dccfb2"], ["M-9-29q1-18 15-19q14 1 15 19z", "#c2552f"], ["M13-46q7 4 8 17h-6z", "#97401f"], ["M6-48v19M-2-30q1-13 8-18M14-30q-1-13-8-18", "#f1e6cd", 1], ["M4-47v-6h5v6zM3-53h7l-3-5z", "#f1e6cd"], ["M-37 0v-40h13v40z", "#e8dcc2"], ["M-28 0v-40h4v40z", "#c4b492"], ["M-39-40h17l-8-9z", "#b5563c"], ["M-34-36h3v7h-3zM-34-24h3v6h-3z", "#4a3448"], ["M3 0v-9q3-4 6 0v9z", "#4a3448"], [bil("MX-13h3v5h-3z", -9, -3, 13, 20), "#4a3448"], ["M33 0q-4-13 2-24q6 11 2 24z", "#2f5a3c"], ["M41 0q-3-10 2-18q5 8 2 18z", "#24482f"]],
  [[spor(29, -47, 4, 3), "#5c5148"], [spor(23, -53, 7, 4), "#6e6156"], [spor(12, -57, 9, 4), "#7e7064"], [spor(39, -41, 4, 3), "#5c5148"], [spor(45, -47, 6, 4), "#6e6156"], ["M25 0v-43h7v43zM36 0v-35h6v35z", "#8a4636"], ["M30 0v-43h2v43zM40 0v-35h2v35z", "#5c2c22"], ["M24-43h9v3h-9zM35-35h8v3h-8z", "#3a1d17"], ["M-42 0v-18h62v18z", "#7a3d2f"], ["M-42-18l12-9v9l13-9v9l12-9v9l13-9v9l12-9v9z", "#4a2620"], [bil("MX-25l0 6-7 0z", -31, -18, -6, 7, 19), "#8fa9ad"], [bil("MX-13h6v6h-6z", -38, -28, -18, -8), "#ffc65a"], [bil("MX-13h1v6h-1z", -35, -25, -15, -5), "#4a2620"], ["M5 0v-12h10v12z", "#2a1512"], ["M7 0v-7h6v7z", "#ff8a2a"], ["M-42-3h45", "#5c2c22", 1]],
  [[spor(-28, -44, 10, 10), "#e7e4d6"], [spor(-31, -47, 2.5, 2.5), "#c2beac"], [spor(-24, -41, 3, 3), "#c2beac"], [spor(-30, -39, 1.6, 1.6), "#c2beac"], ["M-16 0v-3h44v3z", "#46536e"], ["M16-3v-44M23-3v-44", "#c2412f", 2], ["M16-3l7-7-7-7 7-7-7-7 7-7-7-7", "#8a2c22", 1], ["M6-32h12M6-14h12", "#8b97b0", 2], ["M-6-5v-29q0-11 6-17q6 6 6 17v29z", "#f4f4f4"], ["M2-49q4 6 4 15v29h-4z", "#bcc4d4"], ["M-6-20h12v3h-12zM-2-46h4l-2-5z", "#c62b2b"], [spor(0, -30, 2.4, 2.4), "#3f7fc4"], ["M-6-14l-6 9v3h6zM6-14l6 9v3h-6z", "#c62b2b"], ["M-3-5h6v2h-6z", "#33384a"], ["M-45 0q0-13 13-13q13 0 13 13z", "#c9d3e6"], ["M-32-13v13M-41-8h18", "#7f8ba6", 1], ["M34 0v-6h8v6z", "#c9d3e6"], ["M38-6v-5M33-14q5 6 10 0z", "#c9d3e6", 1]],
  [[spor(11, -38, 11, 11), "#c9bf98"], [spor(11, -38, 10, 10), "#f4ecd0"], ["M-34 0q7-9 5-20q-9-5-14-14q10 3 14 8q0-11-5-18q8 5 9 15q4-10 13-14q-3 10-10 18q0 13 8 25z", "#160707"], ...[[-42, -33], [-33, -43], [-13, -39], [-24, -30]].flatMap(([x, y]) => [[`M${x - 5} ${y + 3}q0-8 5-12q6 6 5 12z`, "#ff7a1c"], [`M${x - 2} ${y + 3}q0-4 2-7q3 4 2 7z`, "#ffe27a"]]),
    ["M60 2V-24l-6-4 1-6-6-2 1-6-4-2-3-11-6 6-5-9-3 9q-11 0-22 5l-3 5 4 2 20 0 5 4q-5 8-17 8l-7 0-1 4q12 7 24 2q5 8 3 19z", "#0a0406"], ["M44-40l3 6-1 5 5 4 0 6", "#2f1012", 1], ["M10-36l2 6 2-6zM17-36l1.500 5 1.500-5zM12-22l1.500-5 1.500 5zM18-22l1.500-4 1.500 4z", "#fff"], ["M31-43h4v3h-4z", "#ff3b1f"], ["M-46 0q4-7 6 0q3-9 6 0zM-10 0q3-8 6 0q3-11 7 0zM20 0q3-7 6 0z", "#ff7a1c"]],
];
const syni = strigi(1, 1).getContext("2d"), teiknad = {};
function kenni(c, i, cx, gr, z) {
  const t = (teiknad[i] ??= (() => { const F = KENNI[i].map(([d, l, w]) => [new Path2D(d), l, w]), ut = []; for (let y = -62; y < 8; y++) for (let x = -60; x < 60; x++) { let lit = ""; for (const [p, l, w] of F) { syni.lineWidth = w || 1; if (w ? syni.isPointInStroke(p, x + 0.5, y + 0.5) : syni.isPointInPath(p, x + 0.5, y + 0.5)) lit = l; } if (lit) ut.push([x, y, lit]); } return ut; })());
  for (const [x, y, l] of t) dot(c, l, cx + x * z, gr + y * z, z, z);
}
// Fenrisúlfur. Munnvikið er í (18, 0) og miðja ginsins í núllpunkti; kjálkinn snýst um munnvikið, op er 0 (lokað) til 1 (galopið)
const HAUS = [["M-38-7Q-37-16-27-19Q-13-22-2-30L6-57Q14-49 18-42Q24-51 32-56Q35-43 33-34Q48-24 56-2L84 130L0 130Q20 70 21 34Q24 16 20 4L14-4Q-14 2-38-7z", "#0b0508"], ["M8-31l4-18q5 5 7 12z", "#4a1216"], ["M32-33q15 10 21 30M56 14l9 40M46 22l6 44M34 30l1 50M62 60l6 40", "#3a1216", 2], ["M-36-13q3-5 9-5l-2 6z", "#2a1216"], ["M10-22l12-3-3 6q-5 2-9-3z", "#ff3b1f"], ["M16-23h2v4h-2z", "#ffe27a"], ["M-33-6l3 10 4-9zM-24-4l2 6 4-5zM-15-2l2 6 4-5zM-6 0l2 6 4-4zM3 2l2 5 4-4z", "#fff"]];
const KJALKI = [["M26-4Q24 13 10 15Q-10 19-30 15Q-37 13-38 7Q-28 9-22 7L14-1z", "#0b0508"], ["M-26 8Q-8 10 14 1L12-2L-20 6z", "#a8243a"], ["M-34 8l3-9 4 8zM-23 8l2-6 4 5zM-13 7l2-6 4 5zM-3 5l2-5 4 4z", "#fff"]];
const ulfar = {};
function ulfur(op) {
  const k = Math.round(op * 6); return (ulfar[k] ??= (() => { const e = strigi(170, 200), c = e.getContext("2d"), snua = (l, v) => { const m = new DOMMatrix().translate(18, 0).rotate(v).translate(-18, 0); return l.map(([d, lit, w]) => { const p = new Path2D(); p.addPath(new Path2D(d), m); return [p, lit, w]; }); }, F = [...snua(KJALKI, -(k / 6) * 43), ...snua(HAUS, (k / 6) * 19)];
    for (let y = -70; y < 130; y++) for (let x = -50; x < 120; x++) { let lit = ""; for (const [p, l, w] of F) { syni.lineWidth = w || 1; if (w ? syni.isPointInStroke(p, x + 0.5, y + 0.5) : syni.isPointInPath(p, x + 0.5, y + 0.5)) lit = l; } if (lit) dot(c, lit, x + 50, y + 70); } return e; })());
}

// ---- Himinn tímabils niður að jörð, og fjöllin sér svo þau geti runnið hægar en jörðin
function himinn(c, b, sj, i) {
  const o = LISTI[i], sl = slembi(77 + i * 13);
  for (let y = 0; y < sj; y++) { const v = (y / sj) * 4, k = Math.min(3, v | 0); dot(c, o.him[k], 0, y, b, 1); for (let x = 0; x < b; x++) if (dopp(x, y, v - k)) dot(c, o.him[k + 1], x, y); }
  if (o.stj) for (let k = 0; k < (b * sj) / 170; k++) dot(c, sl() < 0.3 ? "#fff6cf" : "#8fa0d8", sl() * b, sl() * sj * 0.7);
  if (o.ljos) for (const [m, w, k] of [[0.42, 0.05, 0], [0.55, 0.031, 2]]) for (let x = 0; x < b; x++) { const y0 = sj * (m + 0.07 * Math.sin(x * w + k) + 0.04 * Math.sin(x * w * 2.7)), H = sj * (0.2 + 0.07 * Math.sin(x * 0.19 + k)); for (let j = 0; j < H; j++) { const v = (1 - j / H) * 0.85 * (0.7 + 0.3 * Math.sin(x * 0.11 + k)); if (dopp(x, Math.round(y0 - j + H * 0.4), v * (j < 3 ? 0.6 : 1))) dot(c, j > H * 0.55 ? "#7b61d8" : j > H * 0.25 ? "#2f9f96" : "#5be8a0", x, y0 - j + H * 0.4); } }
}
function fjoll(c, b, sj, i) {
  const o = LISTI[i], hd = Math.min(56, sj * 0.4), f = 1.2 + i; let sid = 0;
  for (let x = 0; x < b; x++) { const t = hd * (0.5 + 0.28 * Math.sin(x * 0.045 + f) + 0.16 * Math.sin(x * 0.12 + f * 2) + 0.05 * Math.sin(x * 0.5)), y = Math.round(sj - t); dot(c, o.fjoll[0], x, y, 1, sj - y); for (let j = 0; j < t * 0.7; j++) if ((y < sid || (y === sid && x & 1)) && dopp(x, y + j, 0.75 - j / t)) dot(c, o.fjoll[1], x, y + j); if (o.snjor && t > hd * 0.52) for (let j = 0; j < (t - hd * 0.5) * 0.8; j++) if (dopp(x, y + j, 1.1 - (j / t) * 2.2)) dot(c, y <= sid ? "#dfe6ff" : "#8d9cd3", x, y + j); sid = y; }
}
// Smámynd fyrir listann og dagatalið
const smatt = {}, smamynd = (i) => (smatt[i] ??= (() => { const e = strigi(100, 72), c = e.getContext("2d"), o = LISTI[i], sl = slembi(5 + i); himinn(c, 100, 60, i); fjoll(c, 100, 60, i); dot(c, o.jord[0], 0, 60, 100, 12); for (let y = 60; y < 72; y++) for (let x = 0; x < 100; x++) if (dopp(x, y, (y - 60) / 16)) dot(c, o.jord[1], x, y); else if (sl() < 0.06) dot(c, o.jord[2], x, y); kenni(c, i, 50, 64, 1); return e.toDataURL(); })());

// ---- Smáhlutir meðfram veginum, fjórir á hverri öld, og sá síðasti í röðinni er smár og endurtekinn (gróður, fé, brak)
const TRE = (a, b) => [["M0 0v-10", "#3a2618", 3], ["M-12-8l12-20 12 20z", a], ["M-9-17l9-18 9 18z", b]], SYPRUS = [["M0 0v-6", "#3a2618", 3], ["M0-4q-8-14 0-36q8 22 0 36z", "#2f5a3c"], ["M1-5q6-14 0-32z", "#24482f"]];
const KIND = (l) => [[spor(0, -6, 7, 4), l], ["M-4-3v3M4-3v3", "#1c1a22", 1], ["M6-9h4v4h-4z", "#1c1a22"]], GRAS = (l) => [["M-5 0l-2-5M-1 0v-7M3 0l2-5M8 0l1-3", l, 1]];
const HLUTIR = [
  [[["M-11 0q1-11 10-12q11 1 12 12z", "#6d6560"], ["M-5-8q5-4 9 1", "#9a9087", 2]], TRE("#2f4a34", "#3d5f40"),
    [["M-20 0q0-20 14-22q18-5 26 9q3 6 2 13z", "#57504c"], ["M-14-15q8-8 22-3", "#7d746d", 2], ["M-8 0q0-13 9-13q9 0 9 13z", "#1a100c"], ["M-3 0q1-5 4-7q4 3 4 7z", "#ff8a2a"], ["M-18-6h3M-17-8v4", "#c2552f", 1]],
    [["M-13 0q3-20 13-26q10 6 13 26z", "#8a6242"], ["M-13 0q3-20 13-26M0-26q10 6 13 26", "#e8dcc2", 2], ["M-4 0q0-10 4-12q4 2 4 12z", "#2a170e"], ["M-8-10h5M4-14h5", "#5b3a20", 1]], GRAS("#7a8a3a")],
  [[["M0 0q4-16 0-32", "#6b4326", 3], ["M0-32q-10-6-14 3M0-32q-5-10-12-8M0-32q5-10 12-7M0-32q10-6 14 4", "#3f7d4f", 3]], [["M-7 0q-5-9 1-16h12q6 7 1 16z", "#b5683a"], ["M-6-16h12v-3h-12z", "#8a4a26"], ["M-8-9h16", "#e2b23a", 1]],
    [["M-10 0v-9M-4 0v-9M6 0v-9M12 0v-9", "#8a5a30", 2], ["M-13-8q0-7 6-7q3-8 6-1q3 1 5-1q5-1 8 3l1 6z", "#b07a42"], ["M13-10q6 0 5-12h5v3h-3q1 12-7 13z", "#b07a42"], ["M-4-16h7v4h-7z", "#b5332a"]],
    [["M-22 0v-14h16v-6h12v6h16v14z", "#e0bd7c"], ["M-22-14h16v-2h-16zM-6-20h12v-2h-12zM6-14h16v-2h-16z", "#b98a42"], ["M-3 0v-9h6v9z", "#4a2e1d"], ["M-16-9h3v3h-3zM13-9h3v3h-3z", "#4a2e1d"]], [["M-3 0v-12M1 0v-15M5 0v-10", "#4f8a4a", 1], ["M-4-13h2v2h-2zM0-16h2v2h-2zM4-11h2v2h-2z", "#a8743a"]]],
  [[["M0 0q-3-9 1-16", "#5e4a34", 4], [spor(-6, -22, 9, 8), "#6d8a52"], [spor(6, -25, 9, 8), "#7f9c60"]], [["M-9 0q1-8 8-9q9 1 10 9z", "#8c9088"], ["M0-6v-24", "#6b4326", 2], ["M-3-28l3-9 3 9z", "#aab4c2"]],
    [["M-16 0v-10h32v10z", "#9a8560"], ["M-22-9l22-20 22 20z", "#a5823f"], ["M-14-14h28M-8-21h16", "#7a5f2c", 1], ["M-4 0v-8h8v8z", "#3a2216"], [spor(26, -5, 4, 5), "#b5683a"]],
    [["M-14 0l3-3h22l3 3z", "#cfc6b0"], ["M-8-3v-14h16v14z", "#f1ead6"], ["M-10-17h20v-3h-20z", "#dcd3bd"], ["M-4-20l1-9-2-6h10l-2 6 1 9h-3l-1-6-1 6z", "#b98a4a"], [spor(0, -38, 3, 3), "#b98a4a"], ["M4-34l6-7M-4-34l-5 5", "#b98a4a", 2], [spor(11, -42, 3, 3), "#8a6230"]], KIND("#f1ead6")],
  [[["M-7 0v-3h14v3z", "#cfc6b0"], ["M-5-3v-28h10v28z", "#f1ead6"], ["M2-3v-28h1v28zM-2-3v-28h1v28z", "#c4b99f"], ["M-8-31h16v-4h-16z", "#dcd3bd"]], SYPRUS,
    [["M-24 0v-34h48v34z", "#e2d3ac"], ["M-24-34h48v-4h-48zM-24-26h48v-2h-48z", "#b39a64"], ["M-8 0v-15q8-9 16 0v15z", "#5a4030"], ["M-20 0v-10q4-5 7 0v10zM13 0v-10q4-5 7 0v10z", "#5a4030"], ["M-6-38h12v-7h-12z", "#c98a3a"]],
    [["M0 0v-34", "#6b4326", 2], ["M-7-33h14v13h-14z", "#b5332a"], ["M-7-20l3 3 4-3 4 3 3-3z", "#8a2219"], ["M-5-37l5 3 5-3-5-2z", "#e2b23a"], ["M-3-28h6M0-31v6", "#e2b23a", 1], ["M-12 0q2-12 9-12v12z", "#c2412f"]], [["M0 0v-9", "#5e4a34", 2], [spor(0, -9, 5, 4), "#6d8a42"], ["M-2-7h2v2h-2zM2-6h2v2h-2z", "#6a2f6a"]]],
  [[["M-8 0v-20q1-10 8-11q9 2 8 12v19z", "#7d8790"], ["M-4-4v-15q4-8 8 0v14", "#c2412f", 1]], TRE("#22443a", "#3a6a58"),
    [["M-26 0q0-14 8-20h36q8 6 8 20z", "#3f6a4a"], ["M-26 0q0-14 8-20h36q8 6 8 20", "#5c8f5f", 2], ["M-16 0v-12h12v12z", "#6b4326"], ["M-12 0v-9h5v9z", "#22130c"], ["M4-10h7v5h-7z", "#ffc65a"], ["M-18-20l-3-6M18-20l3-6", "#6b4326", 2]],
    [["M-14 0v-22M14 0v-22M-17-20h34", "#6b4326", 2], ["M-10-19v9M-5-19v9M0-19v9M5-19v9M10-19v9", "#c9b48a", 2], ["M-10-10v-2M0-10v-2M10-10v-2", "#8a7650", 2]], KIND("#dfe6ff")],
  [SYPRUS, [["M-11 0v-14h22v14z", "#e8dcc2"], ["M-14-13l14-11 14 11z", "#b5332a"], ["M-4 0v-9h8v9z", "#4a3448"]],
    [["M-8 0l6-24M8 0l-6-24M0 0v-22", "#6b4326", 2], ["M-9-26h18v14h-18z", "#c98a3a"], ["M-7-24h14v10h-14z", "#7fa0a8"], [spor(0, -20, 2.5, 3), "#eebd94"], ["M-4-14q4-5 8 0z", "#2a1f3a"]],
    [["M-20 0v-22h40v22z", "#dccfb2"], ["M-22-22h44v-3h-44z", "#b5563c"], ["M-16 0v-12q4-5 8 0v12zM-4 0v-12q4-5 8 0v12zM8 0v-12q4-5 8 0v12z", "#5a3a50"], ["M-14-20h3v3h-3zM-2-20h3v3h-3zM10-20h3v3h-3z", "#5a3a50"], ["M20-25v-10h9l-3 3 3 3h-9", "#b5332a"]], [["M-4 0v-5M1 0v-7M6 0v-4", "#3f6a34", 1], ["M-5-7h3v3h-3zM5-6h3v3h-3z", "#d8506a"], ["M0-9h3v3h-3z", "#f4d06a"]]],
  [[["M0 0v-32", "#100d0a", 2], ["M-4-30h8l1-8h-10z", "#ffc65a"], ["M-6-38h12l-6-5z", "#100d0a"]], [["M-9 0v-10h10v10zM1 0v-8h9v8zM-5-10v-9h9v9z", "#7a5636"], ["M-9-5h10M1-4h9M-5-15h9", "#4a3220", 1]],
    [["M-54-2h106", "#5c5148", 2], ["M-24-6v-12h22v-10h14v22z", "#2a2320"], ["M-27-28h17v-2h-17z", "#8a4636"], ["M-24-28v-0h12v12h-12z", "#3a302b"], ["M-21-25h7v6h-7z", "#ffc65a"], ["M4-28v-9h6v9z", "#100d0a"], ["M12-6h6l3 4h-9z", "#8a4636"], [spor(-18, -5, 4, 4), "#8a4636"], [spor(-7, -5, 4, 4), "#8a4636"], [spor(6, -5, 5, 5), "#8a4636"], ["M-52-5v-10h22v10z", "#4a3a30"], ["M-50-15q10-6 18 0z", "#15100d"], [spor(-46, -4, 3, 3), "#8a4636"], [spor(-36, -4, 3, 3), "#8a4636"], ["M-30-6h6", "#8a4636", 1]],
    [["M-24 0v-24h16v24zM-8 0v-28h16v28zM8 0v-24h16v24z", "#6e3a2e"], ["M-26-24l10-8 9 8zM-10-28l10-8 10 8zM6-24l10-8 10 8z", "#33201c"], ["M-20-18h4v5h-4zM-4-21h4v5h-4zM12-18h4v5h-4zM2-12h4v5h-4z", "#ffc65a"], ["M-18 0v-8h5v8zM-3 0v-8h5v8zM13 0v-8h5v8z", "#1d1210"]], [["M-8-4h16M-6 0v-7M0 0v-7M6 0v-7", "#241d19", 1]]],
  [[["M-12 0q2-8 11-9q11 1 13 9z", "#7c88a2"], ["M-6-5q5-3 10 0", "#aab4c8", 2]], [["M0 0v-20", "#aab4c8", 2], ["M-10-24q10 10 20 0z", "#dfe6f2"], ["M0-22v-8", "#c62b2b", 1]],
    [["M-14-6h26v-6h-26z", "#dfe6f2"], ["M-14-12h12v-2h-12z", "#e2a93a"], ["M8-12v-9M4-21h9v4h-9z", "#aab4c8", 2], [spor(-10, -4, 4, 4), "#33384a"], [spor(0, -4, 4, 4), "#33384a"], [spor(10, -4, 4, 4), "#33384a"], ["M-12-20h9v5h-9z", "#3f7fc4"]],
    [["M-20 0q0-18 20-18q20 0 20 18z", "#9fd0e0"], ["M-20 0q0-18 20-18q20 0 20 18M0-18v18M-10-15q-4 8-4 15M10-15q4 8 4 15", "#dfe6f2", 1], ["M-9 0v-6M-5 0v-9M4 0v-7M9 0v-5", "#3f9a5a", 2], ["M20 0v-8h9v8z", "#8b97b0"]], [["M-6 0q6-3 12 0z", "#3b4560"], ["M-6 0h12", "#aab4c8", 1]]],
  [[["M-6 0l2-16 8 2 3 14z", "#1a0a08"], ["M-6-13q0-12 6-18q7 9 5 19z", "#ff7a1c"], ["M-2-13q0-7 2-10q4 5 2 10z", "#ffe27a"]], [["M0 0v-22", "#aab4c2", 3], ["M-6-20h12", "#e2b23a", 2], ["M0-20v-7", "#6b4326", 2]],
    [["M-18 0v-26l5 4 3-8 5 6 4-5 2 9 6-4v24z", "#1a0c0c"], ["M-10 0v-10q4-5 7 0v10z", "#ff5a1c"], ["M-13-16h3v4h-3zM1-17h3v4h-3z", "#ff8a2a"]],
    [["M-30-2q16 6 58-2l6-14q-4 8-16 9h-30q-14 0-18-8z", "#120709"], ["M-6-9v-26M-14-32h17l-3 12h-11z", "#2a1012", 1], ["M-14-32h17l-3 6 2 6h-13z", "#3a1216"], ["M34-18q1-7 6-7l-3 4z", "#ff7a1c"]], [["M-3 0q-1-6 3-6q4 0 3 6z", "#d8cdb8"], ["M-2-4h1v2h-1zM1-4h1v2h-1z", "#1a0a08"]]],
];
// Hvað stendur hvar, talið frá upphafi tímabilsins: [staður, hlutur]. Fyrsti og síðasti spölurinn er auður svo tímabilin renni ekki saman
const RADAD = [[44, 1], [92, 0], [146, 2], [206, 3], [244, 1], [372, 3], [406, 0], [440, 1]], KENNISTADUR = 312, SMATT = [66, 80, 118, 174, 190, 226, 262, 360, 390, 424, 456];
// Form verða að litlum striga með fótinn neðst í miðjunni
const strigar = {};
function hlutur(lykill, form) {
  return (strigar[lykill] ??= (() => { const e = strigi(120, 72), c = e.getContext("2d"), F = form.map(([d, l, w]) => [new Path2D(d), l, w]); for (let y = -64; y < 8; y++) for (let x = -60; x < 60; x++) { let lit = ""; for (const [p, l, w] of F) { syni.lineWidth = w || 1; if (w ? syni.isPointInStroke(p, x + 0.5, y + 0.5) : syni.isPointInPath(p, x + 0.5, y + 0.5)) lit = l; } if (lit) dot(c, lit, x + 60, y + 64); } return e; })());
}

// ---- Ferðalangurinn: sami maður en ný föt á hverri öld. Skref 0 stendur, 1 og 2 ganga
const FOT = [
  { s: "#8a5a30", b: "#5b3a20", h: [["#3a2216", 3, 3, 6, 2], ["#3a2216", 2, 4, 2, 6], ["#6b4326", 9, 8, 2, 7], ["#6b4326", 9, 6, 3, 3], ["#5b3a20", 4, 11, 1, 1], ["#5b3a20", 7, 10, 1, 1]] },
  { s: "#d9a06e", b: "#f1ead6", h: [["#1a1210", 3, 3, 6, 2], ["#e2b23a", 3, 5, 5, 1], ["#e2b23a", 4, 9, 4, 1], ["#f1ead6", 3, 13, 6, 3], ["#6b4326", 10, 5, 1, 14], ["#c98a3a", 9, 2, 3, 3]] },
  { s: "#f1ead6", b: "#e0d5b8", h: [["#3f7d4f", 3, 4, 6, 1], ["#b5332a", 3, 9, 2, 6], ["#b5332a", 5, 13, 4, 1]] },
  { s: "#8f9aa8", b: "#eebd94", h: [["#b5332a", 2, 9, 2, 9], ["#6d7888", 4, 11, 5, 1], ["#8a2219", 3, 13, 6, 3], ["#aab4c2", 3, 3, 6, 2], ["#aab4c2", 3, 5, 1, 3], ["#d8352a", 2, 0, 7, 2], ["#d8352a", 1, 1, 2, 3], ["#6b4326", 10, 2, 1, 17], ["#dfe6ff", 10, 0, 1, 3]] },
  { s: "#3f6b8a", b: "#4a2d18", h: [["#aab4c2", 4, 2, 4, 1], ["#aab4c2", 3, 3, 6, 2], ["#c98a3a", 5, 8, 3, 2], ["#b5332a", 1, 9, 5, 5], ["#f4ecd0", 3, 11, 1, 1]] },
  { s: "#8a2f5a", b: "#d8a63a", h: [["#b5332a", 2, 2, 6, 3], ["#f4ecd0", 1, 0, 1, 4], ["#f4ecd0", 4, 9, 4, 1], ["#d8a63a", 3, 14, 6, 1]] },
  { s: "#2a3350", b: "#4a4038", h: [["#0e0e14", 4, 0, 4, 4], ["#0e0e14", 3, 4, 6, 1], ["#b5332a", 4, 3, 4, 1], ["#f4ecd0", 7, 9, 1, 3], ["#6b4326", 10, 10, 1, 9]] },
  { s: "#eef1f7", b: "#cfd6e4", h: [["#aab4c8", 1, 9, 2, 6], ["#eef1f7", 3, 2, 7, 7], ["#e2a93a", 5, 4, 5, 3], ["#c62b2b", 4, 11, 2, 1]] },
  { s: "#6a1f1f", b: "#1f1416", h: [["#e2b23a", 4, 2, 4, 1], ["#e2b23a", 3, 3, 6, 2], ["#c98a3a", 5, 8, 3, 2], ["#7a1010", 1, 9, 2, 8], ["#ffe27a", 10, 4, 1, 8], ["#ff7a1c", 11, 3, 1, 6], ["#c98a3a", 9, 12, 3, 1]] },
];
const madur = {};
function ferdalangur(i, skref) {
  return (madur[i + "-" + skref] ??= (() => { const F = FOT[i], L = [["#5a3a24", 3, 4, 5, 2], ["#5a3a24", 3, 5, 1, 3], ["#eebd94", 4, 5, 4, 4], ["#1a1210", 7, 6, 1, 1], [F.s, 3, 9, 6, 6], ...[[[F.b, 4, 15, 2, 4], [F.b, 7, 15, 2, 4]], [[F.b, 2, 15, 3, 3], [F.b, 8, 15, 2, 4]], [[F.b, 5, 15, 3, 4]]][skref], ...F.h, ["#eebd94", 7, 12, 2, 2]];
    const e = strigi(14, 21), c = e.getContext("2d"); for (const [dx, dy] of [[0, 1], [2, 1], [1, 0], [1, 2]]) for (const [, x, y, b, h] of L) dot(c, "#04060e", x + dx, y + dy, b, h); for (const [l, x, y, b, h] of L) dot(c, l, x + 1, y + 1, b, h); return e; })());
}

// ---- Sviðið. Hver öld er B punktar á breidd, ferðalangurinn stendur kyrr á skjánum og jörðin rennur undir honum
const B = 520, ST = 84, UPPI = 66, MILLI = 130, tala = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, "."), byrjar = (i) => { const a = LISTI[i].ar?.[0]; return a == null ? "Heimsendir" : a < 0 ? `${tala(-a)} f.Kr.` : `${a}`; };
// Staður á veginum fyrir samanlögð stig. Hver öld byrjar við skiltið sitt
const stadur = (stig) => { const i = nr(stig), til = i < SIDAST ? LISTI[i + 1].fra : 700, hl = Math.min(1, (stig - LISTI[i].fra) / (til - LISTI[i].fra)), fra = i ? 16 : ST; return i * B + fra + hl * ((i < SIDAST ? B : 330) - fra); }, oldvid = (x) => Math.max(0, Math.min(SIDAST, Math.floor(x / B)));
let e, um, skilti, c, W, H, GY, FX, P, cam = ST, ferd = null, ulf = null, gleypt = false, verk = 0, sidast = 0, lifs = 0, buid = false, skref = () => {}, loft = {}, land, milli, ulfbuinn, breidd = 0, haed = 0;
function maela() {
  if (!e || innerWidth < 50 || innerHeight < 50 || (innerWidth === breidd && innerHeight <= haed)) return; breidd = innerWidth; haed = innerHeight; const breitt = innerWidth > 700; P = breitt ? 4 : 3; W = Math.ceil(innerWidth / P); H = Math.ceil((innerHeight + 260) / P); GY = Math.round((innerHeight * (breitt ? 0.73 : 0.75)) / P); FX = Math.round(W * (breitt ? 0.42 : 0.3));
  e.width = W; e.height = H; e.style.width = W * P + "px"; e.style.height = H * P + "px"; c = e.getContext("2d"); loft = {}; land = null; const s = document.documentElement.style; s.setProperty("--fx", FX * P + "px"); s.setProperty("--fy", GY * P + "px"); skilti.innerHTML = LISTI.map((o, i) => `<span style="left:${(i * B + 4) * P}px">${i ? `<b>${o.nafn}</b>` : ""}<small>${byrjar(i)}</small></span>`).join(""); teikna(0);
}
const himna = (i) => (loft[i] ??= (() => { const h = strigi(W, GY), f = strigi(W + 140, GY); himinn(h.getContext("2d"), W, GY, i); fjoll(f.getContext("2d"), W + 140, GY, i); return [h, f]; })());
// Baksviðið: skuggamynd á bak við veginn, ólík á hverri öld. Fallið gefur hæðina í hverjum dálki og hvort þar sé op (bogar, gluggar)
const tind = (x, br, ha) => ha * (1 - Math.abs(((x % br) + br) % br - br / 2) / (br / 2)), hol = (x, br) => ((x % br) + br) % br;
const BAK = [
  (x) => [Math.max(6 + 3 * Math.sin(x * 0.09), tind(x, 17, 22 + 6 * Math.sin(x / 17 | 0)), tind(x + 7, 11, 13))], // skógur
  (x) => [Math.max(5 + 4 * Math.sin(x * 0.03), hol(x, 170) < 84 ? tind(hol(x, 170), 84, 34) : 0, hol(x + 60, 170) < 44 ? tind(hol(x + 60, 170), 44, 18) : 0)], // sandöldur og pýramídar í fjarska
  (x) => { const h = 9 + 6 * Math.sin(x * 0.035) + 3 * Math.sin(x * 0.11), q = hol(x, 150); return q > 90 && q < 130 ? [Math.max(h, 22 + (Math.abs(q - 110) < 18 ? 4 - Math.abs(q - 110) / 5 : 0)), hol(q, 6) < 3 ? [10, 21] : 0] : [h + (hol(x, 13) < 6 ? 2 : 0)]; }, // hæðir með hofi
  (x) => { const q = hol(x, 18) - 9, b = Math.sqrt(Math.max(0, 49 - q * q)), r = hol(x, 9) - 4.5; return [32, [0, 12 + b], [24, 24 + Math.sqrt(Math.max(0, 9 - r * r))]]; }, // vatnsveita
  (x) => { const q = hol(x, 120); return [Math.max(5, tind(x, 15, 17 + 5 * Math.sin((x / 15 | 0) * 2)) * (q < 70 ? 1 : 0), q > 76 && q < 112 ? 13 - Math.abs(q - 94) / 6 : 0)]; }, // greni og langhús
  (x) => { const q = hol(x, 140), t = x / 9 | 0; return [q > 50 && q < 80 ? 20 + Math.sqrt(Math.max(0, 225 - (q - 65) ** 2)) : q > 104 && q < 111 ? 36 : 12 + 5 * Math.sin(t * 2.3) + tind(x, 9, 4), hol(x, 9) === 4 ? [6, 9] : 0]; }, // borg með hvelfingu
  (x) => { const q = hol(x, 90), t = x / 22 | 0; return [q > 10 && q < 16 ? 44 : q > 26 && q < 31 ? 36 : 14 + 4 * Math.sin(t * 1.7) + hol(x, 11) * 0.6, hol(x, 7) > 3 ? [6, 9] : 0]; }, // verksmiðjur
  (x) => { const q = hol(x, 130); return [q > 40 && q < 84 ? 4 + Math.sqrt(Math.max(0, 484 - (q - 62) ** 2)) * 0.8 : q === 104 ? 34 : 5 + 4 * Math.abs(Math.sin(x * 0.05)) + 2 * Math.sin(x * 0.17)]; }, // gígbarmar, hvelfing og mastur
  (x) => { const t = x / 8 | 0, h = Math.sin(t * 12.9) * 0.5 + 0.5; return [6 + h * h * (hol(x, B) > 250 && hol(x, B) < 380 ? 6 : 22) + (hol(x, 8) * (Math.sin(t * 5) > 0 ? 1 : -1)) * 0.8, hol(x, 8) > 2 && hol(x, 8) < 5 && h > 0.5 ? [10, 14] : 0]; }, // rústir
];
const tolur = (l) => [1, 3, 5].map((k) => parseInt(l.slice(k, k + 2), 16)), blandlitur = (a, b, v) => { const A = tolur(a), D = tolur(b); return A.map((x, k) => Math.round(x + (D[k] - x) * v)); };
// Jörðin, baksviðið, kennileitin og smáhlutirnir í einni langri ræmu, með W punkta aukalega sitt hvorum megin
function landid() {
  if (land) return land; const L = B * LISTI.length + W * 2, hd = H - GY; land = strigi(L, UPPI + hd); const g = land.getContext("2d"), sl = slembi(311), m = g.createImageData(L, UPPI + hd), D = m.data;
  const px = (l, x, y) => { const q = (y * L + x) * 4; D[q] = l[0]; D[q + 1] = l[1]; D[q + 2] = l[2]; D[q + 3] = 255; }, J = LISTI.map((o) => o.jord.map(tolur)), K = LISTI.map((o, i) => blandlitur(o.fjoll[0], o.jord[1], i === 5 ? 0.12 : 0.5)), Lj = LISTI.map((o) => blandlitur(o.fjoll[1], o.jord[0], 0.4)), dimmt = tolur("#05070f");
  for (let x = 0; x < L; x++) {
    const wx = x - W, i = oldvid(wx), inn = wx - i * B, naer = Math.min(i ? inn : 99, i < SIDAST ? B - inn : 99), rof = Math.max(0, Math.min(1, (naer - 8) / 34)); // baksviðið lækkar niður í ekkert við aldamótin
    const [ha, ...op] = BAK[i](wx), h = Math.round(ha * rof); for (let y = 1; y <= h; y++) if (!op.some((o) => o && y >= o[0] && y <= o[1])) px(y > h - 2 && dopp(x, y, 0.5) ? Lj[i] : K[i], x, UPPI - y);
    for (let y = 0; y < hd; y++) { const o = J[i && wx > 0 && inn < 40 && !dopp(x, y, 0.5 + inn / 80) ? i - 1 : i < SIDAST && B - inn < 40 && !dopp(x, y, 0.5 + (B - inn) / 80) ? i + 1 : i]; px(y < 2 ? o[2] : dopp(x, y, (y - 5) / 9) ? (dopp(x, y, (y - 14) / 26) ? dimmt : o[1]) : sl() < 0.07 ? o[2] : o[0], x, UPPI + y); }
  }
  g.putImageData(m, 0, 0);
  LISTI.forEach((_, i) => { const x = W + i * B, setja = (m, dx) => g.drawImage(m, x + dx - 60, UPPI - 62), hl = (dx, k) => setja(hlutur(`h${i}-${k}`, HLUTIR[i][k]), dx), sidast = i === SIDAST;
    SMATT.forEach((dx) => hl(dx + ((dx * 7 + i * 5) % 9) - 4, 4)); RADAD.forEach(([dx, k]) => (i || dx > 100 || dx < 60) && hl(dx, k)); if (!sidast) return setja(hlutur("k" + i, KENNI[i]), KENNISTADUR);
    setja(hlutur("askur", KENNI[i].filter(([, l]) => !["#c9bf98", "#f4ecd0", "#0a0406", "#2f1012", "#fff", "#ff3b1f"].includes(l))), KENNISTADUR); for (const [dx, k] of [[24, 0], [70, 3], [128, 0]]) setja(hlutur(`h${i}-${k}`, HLUTIR[i][k]), B + dx); });
  return land;
}
const blanda = {}; // Bayer-net til að leysa einn himin upp í annan
function net(v) { const k = Math.round(v * 16); return (blanda[k] ??= (() => { const m = strigi(4, 4), g = m.getContext("2d"); for (let q = 0; q < 16; q++) if (k > BAYER[q]) dot(g, "#000", q & 3, q >> 2); return m; })()); }
function bakgrunnur(g, i) { const [h, f] = himna(i); g.drawImage(h, 0, 0); g.drawImage(f, -Math.round(Math.max(0, Math.min(140, (cam - i * B + MILLI) * 0.215))), 0); }
// ---- Lífið á sviðinu: eldar flökta, reykur stígur, stjörnur tindra, fuglar og ský líða hjá, líka á meðan beðið er eftir svari
const slemba = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
function reykur(x, y, t, litur, ha, fj = 6) { for (let n = 0; n < fj; n++) { const p = (t / 3600 + n / fj) % 1, r = 1 + p * 4, cx = Math.round(x + Math.sin(p * 5 + n) * 2 + p * 9), cy = Math.round(y - p * ha); for (let b = -Math.ceil(r); b <= r; b++) for (let a = -Math.ceil(r); a <= r; a++) if (a * a + b * b <= r * r && dopp((cx + a) & 63, (cy + b) & 63, 0.85 * (1 - p))) dot(c, litur, cx + a, cy + b); } }
function logi(x, y, t, st = 1) {
  const f = Math.floor(t / 110); for (let a = -3; a <= 3; a++) { const ha = Math.round((7 - Math.abs(a) * 1.7 + slemba(f + a * 7) * 5) * st); dot(c, "#ff7a1c", x + a, y - ha, 1, ha); if (Math.abs(a) < 3) dot(c, "#ffc65a", x + a, y - Math.round(ha * 0.6), 1, Math.round(ha * 0.6)); if (Math.abs(a) < 2) dot(c, "#fff0b0", x + a, y - Math.round(ha * 0.3), 1, Math.round(ha * 0.3)); }
  for (let n = 0; n < 4; n++) { const p = (t / 1700 + n / 4) % 1, l = Math.floor(t / 1700 + n / 4); dot(c, p < 0.5 ? "#ffe27a" : "#ff8a2a", x + (slemba(l * 5 + n) - 0.5) * (6 + p * 12), y - 10 * st - p * 26); }
}
const fuglar = (t, litur, n, h) => { for (let k = 0; k < n; k++) { const p = (t / (21000 + k * 2600) + k * 0.13) % 1.4, x = Math.round(p * (W + 20) - 12), y = Math.round(GY * (h + k * 0.035) + Math.sin(t / 900 + k * 2) * 3), v = Math.floor(t / 190 + k) & 1; if (x > W + 4) continue; dot(c, litur, x, y); for (const s of [-1, 1]) { dot(c, litur, x + s, y - (v ? 1 : 0)); dot(c, litur, x + s * 2, y - (v ? 2 : -1)); } } };
const sky = (t, litur, n) => { for (let k = 0; k < n; k++) { const br = 26 + slemba(k + 3) * 26, x = ((t / (170 + k * 50) + slemba(k + 9) * (W + 90)) % (W + 90)) - 70, y = GY * (0.1 + slemba(k + 5) * 0.2); for (let b = 0; b < 7; b++) for (let a = 0; a < br; a++) { const q = 1 - Math.hypot((a - br / 2) / (br / 2), (b - 4) / (3 + 2 * Math.sin(a * 0.4 + k))); if (q > 0 && dopp((Math.floor(x) + a) & 63, Math.round(y + b) & 63, q * 0.9)) dot(c, litur, Math.floor(x) + a, Math.round(y + b)); } } };
function lif(i, x0, t, blandast) {
  const o = LISTI[i];
  if (blandast < 0.3) {
    if (o.stj) for (let k = 0; k < 26; k++) { const b = Math.sin(t / (380 + slemba(k) * 700) + k * 2.1); if (b > 0.35) { const x = Math.floor(slemba(k + 40) * W), y = Math.floor(slemba(k + 80) * GY * 0.5); dot(c, "#fff6cf", x, y); if (b > 0.88 && k % 3 === 0) for (const [a, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) dot(c, "#8fa0d8", x + a, y + d); } }
    if (i === 0 || i === 7) { const l = Math.floor(t / 7000), p = (t % 7000) / 500; if (p < 1) for (let q = 0; q < 9; q++) dot(c, q < 3 ? "#ffffff" : "#8fa0d8", slemba(l) * W * 0.7 + p * 46 - q, GY * (0.06 + slemba(l + 7) * 0.2) + (p * 46 - q) * 0.45); }
    if (i === 1 || i === 2 || i === 3 || i === 5) { sky(t, i === 3 ? "#ffd9a8" : "#eef3ff", 3); fuglar(t, "#1a2036", i === 5 ? 5 : 3, 0.3); }
    if (i === 6) fuglar(t, "#15111c", 4, 0.28);
    if (i === 7) { const x = (t / 60) % (W + 60) - 10; dot(c, "#dfe6ff", x, GY * 0.16 + x * 0.05, 2, 1); if (Math.floor(t / 400) & 1) dot(c, "#ff5c5c", x + 2, GY * 0.16 + x * 0.05); }
    if (o.ljos) for (let x = 0; x < W; x++) { const m = Math.sin(x * 0.045 - t / 2600) * 0.6 + Math.sin(x * 0.019 + t / 3900) * 0.4; if (m < 0.05) continue; const y = Math.round(GY * 0.3 + 7 * Math.sin(x * 0.06 + t / 3000) + 4 * Math.sin(x * 0.021 - t / 4700)), ha = 13 + Math.round(6 * Math.sin(x * 0.4 + t / 700)); for (let j = 0; j < ha; j++) if (dopp(x & 63, (y - j) & 63, m * (1 - j / ha))) dot(c, j < 4 ? "#8affc9" : "#2fae9a", x, y - j); }
  }
  if (i === SIDAST || i + 1 === SIDAST) { const ma = i === SIDAST ? 26 : Math.round(blandast * 26); for (let k = 0; k < ma; k++) { const p = (t / (5200 + slemba(k) * 4200) + slemba(k + 20)) % 1, x = slemba(k + 60) * W + Math.sin(p * 6 + k) * 9; dot(c, k % 3 ? "#ff7a1c" : "#ffe27a", x, GY - p * GY * 0.8, 1, k % 4 ? 1 : 2); } }
  for (let k = Math.max(0, i - 1); k <= Math.min(SIDAST, i + 2); k++) {
    const x = k * B - x0; if (x > W + 60 || x < -B - 60) continue;
    if (k === 0) { reykur(x + 315, GY - 20, t, "#8f857c", 44); logi(x + 314, GY - 2, t); logi(x + 147, GY - 2, t, 0.45); }
    if (k === 4) for (let q = 0; q < 14; q++) if (Math.sin(t / 420 + q * 1.9) > 0.45) dot(c, "#9fd6ea", x + 260 + q * 8 + Math.round(slemba(q) * 5), GY + 1 + (q % 3), 3, 1);
    if (k === 6) { reykur(x + 340, GY - 44, t, "#3b3440", 58, 8); reykur(x + 351, GY - 36, t + 900, "#4a4350", 50, 7); reykur(x + 153, GY - 38, t + 400, "#b9aea2", 34, 5); for (const d of [92, 406]) if (slemba(Math.floor(t / 130) + d) > 0.16) for (let b = -9; b <= 9; b++) for (let a = -9; a <= 9; a++) if (a * a + b * b < 81 && dopp((a + 32) & 63, (b + 32) & 63, 0.34 * (1 - Math.hypot(a, b) / 9))) dot(c, "#ffd98a", x + d + a, GY - 34 + b); }
    if (k === 7 && Math.floor(t / 600) & 1) { for (const d of [44, 244, 440]) { dot(c, "#ff5c5c", x + d - 1, GY - 32, 3, 3); dot(c, "#ffd0d0", x + d, GY - 31); } }
    if (k === SIDAST) for (const d of [92, 406]) logi(x + d, GY - 13, t, 1.5);
  }
}
function teikna(t) {
  if (!c) return; const i = oldvid(cam), til = Math.min(SIDAST, i + 1), v = i < SIDAST ? Math.max(0, Math.min(1, (cam - til * B + MILLI) / MILLI)) : 0; bakgrunnur(c, i);
  if (v > 0) { milli ??= strigi(1, 1); if (milli.width !== W || milli.height !== GY) { milli.width = W; milli.height = GY; } const m = milli.getContext("2d"); m.globalCompositeOperation = "source-over"; m.clearRect(0, 0, W, GY); bakgrunnur(m, til); m.globalCompositeOperation = "destination-in"; m.fillStyle = m.createPattern(net(v), "repeat"); m.fillRect(0, 0, W, GY); c.drawImage(milli, 0, 0); }
  if (i === SIDAST || (v > 0 && til === SIDAST)) ragnarok(i === SIDAST ? 1 : v);
  const x0 = Math.round(cam) - FX; c.drawImage(landid(), -x0 - W, GY - UPPI);
  for (let k = Math.max(1, i - 1); k <= Math.min(SIDAST, i + 2); k++) { const x = k * B - x0; if (x < -80 || x > W) continue; for (let y = GY - 64; y < GY; y += 4) dot(c, "#f4ecd0", x, y, 1, 2); }
  skilti.style.transform = `translateX(${-x0 * P}px)`;
  for (let x = Math.ceil(x0 / 40) * 40; x < x0 + W; x += 40) { const k = x / B, old = x >= 0 && Number.isInteger(k) && k <= SIDAST; dot(c, old ? "#f4ecd0" : "#8d9cd3", x - x0, GY + 9, 1, old ? 6 : 3); }
  if (!kyrrt()) lif(i, x0, t || sidast, v);
  const f = ferd ? 1 + (Math.floor(t / 115) & 1) : 0; c.drawImage(ferdalangur(i, f), FX - 7, GY - 20 - (f === 2 ? 1 : 0)); if (!f && t % 3700 < 140) dot(c, "#eebd94", FX + 1, GY - 13); if (t && !ferd && !buid) return; skref(i, Math.min(1, i ? (cam - i * B) / B : Math.max(0, cam - ST) / (B - ST)), ferd ? Math.min(1, (cam - ferd.fra) / (ferd.til - ferd.fra)) : 1);
}
// Tunglið hangir á himni þar til úlfurinn nær því. ulf er tíminn (ms) frá því hann birtist, gleypt er lokastaðan
const ULF = { kominn: 1250, glefs: 1750, lok: 3300 };
function ragnarok(syn) {
  const tx = Math.round(W * 0.64), ty = GY - (P === 4 ? 72 : 78), t = ulf ?? (gleypt ? ULF.lok : -1), eftir = Math.max(0, Math.min(1, (t - ULF.glefs) / 700));
  if (eftir > 0) { c.fillStyle = c.createPattern(net(eftir * 0.6), "repeat"); c.fillRect(0, 0, W, GY); }
  if (t < ULF.glefs) { const s = t > ULF.kominn - 300 ? Math.round(Math.sin(t / 22)) : 0; c.globalAlpha = syn; for (let y = -14; y <= 14; y++) for (let x = -14; x <= 14; x++) { const q = x * x + y * y; if (q <= 196) dot(c, q > 160 ? "#c9bf98" : (x + 5) ** 2 + (y + 3) ** 2 < 12 || (x - 5) ** 2 + (y - 5) ** 2 < 8 || (x - 4) ** 2 + (y + 7) ** 2 < 5 ? "#d6cba2" : "#f4ecd0", tx + x + s, ty + y); } c.globalAlpha = 1; }
  if (t < 0) return; const inn = Math.min(1, t / ULF.kominn), hl = 1 - (1 - inn) ** 3, sn = Math.max(0, Math.min(1, (t - ULF.glefs + 130) / 130)), op = sn > 0 ? 1 - sn : Math.max(0, Math.min(1, (t - 350) / 800)), x = tx + Math.round((1 - hl) * (W - tx + 55)) - Math.round(sn * 5), y = ty + Math.round((1 - hl) * 46) - 4 + (sn > 0 && t < ULF.glefs + 180 ? Math.round(Math.sin(t / 14) * 2) : 0);
  c.drawImage(ulfur(op), x - 50, y - 70);
  // Brotin sem hrökkva af tunglinu og birtan sem rennur niður kokið
  const b = t - ULF.glefs; if (b > 0 && b < 900) for (let q = 0; q < 16; q++) { const a = q * 2.4, l = (b / 900) * (22 + (q % 5) * 8); if (b < 900 - (q % 4) * 120) dot(c, q & 1 ? "#f4ecd0" : "#ffe27a", tx - 12 + Math.cos(a) * l, ty + Math.sin(a) * l * 0.8 + (b / 900) ** 2 * 26, 2, 2); }
  if (b > 200 && b < 1400) { const g = (b - 200) / 1200, gx = x + 22 + g * 24, gy = y + 4 + g * 62; for (let yy = -8; yy <= 8; yy++) for (let xx = -8; xx <= 8; xx++) { const f = 1 - Math.hypot(xx, yy) / 9; if (f > 0 && dopp(gx + xx + 64 | 0, gy + yy + 64 | 0, f * (1.2 - g))) dot(c, "#ffc83a", gx + xx, gy + yy); } }
}
function slag(t) {
  const dt = Math.min(60, t - (sidast || t)); sidast = t;
  if (ulf != null) { verk = requestAnimationFrame(slag); if (document.hidden) return; const adur = ulf; ulf += dt; if (adur < ULF.glefs && ulf >= ULF.glefs) ulfbuinn.glefs?.(); if (ulf >= ULF.lok) { const b = ulfbuinn.buinn; ulf = null; gleypt = true; teikna(t); return b(); } return teikna(t); }
  if (!ferd) { if (kyrrt()) return (verk = 0); verk = requestAnimationFrame(slag); if (document.hidden || t - lifs < 95) return; lifs = t; return teikna(t); } // tíu myndir á sekúndu duga í bið
  verk = requestAnimationFrame(slag); if (document.hidden) return; ferd.t += dt;
  const p = Math.min(1, ferd.t / ferd.ms), m = p < 0.15 ? (p * p) / 0.3 : p > 0.75 ? 0.8 - ((1 - p) ** 2) / 0.5 + 0 : p - 0.075; cam = ferd.fra + (ferd.til - ferd.fra) * Math.min(1, m / 0.8); const i = oldvid(cam); if (i !== ferd.old) { ferd.old = i; ferd.nyold?.(i); }
  if (p >= 1) { const b = ferd.buinn; cam = ferd.til; ferd = null; buid = true; teikna(t); buid = false; return b?.(); } teikna(t);
}
const svid = {
  opna(f) { skref = f || (() => {}); if (um?.isConnected) return; um = document.createElement("div"); um.id = "aldasvid"; um.setAttribute("aria-hidden", "true"); um.innerHTML = "<canvas></canvas><div></div>"; [e, skilti] = um.children; document.body.prepend(um); breidd = haed = 0; maela(); addEventListener("resize", maela); if (!kyrrt()) verk ||= requestAnimationFrame(slag); },
  loka() { cancelAnimationFrame(verk); verk = 0; removeEventListener("resize", maela); um?.remove(); um = e = c = null; ferd = ulf = null; },
  setja(stig) { ferd = ulf = null; gleypt = nr(stig) === SIDAST; cam = stadur(stig); teikna(0); },
  // Gengur í gegnum aldirnar að áfangastað stiganna og kallar á `nyold` við hver aldaskipti
  ganga(stig, buinn, nyold) { const til = stadur(stig); if (kyrrt() || til - cam < 1) { cam = til; teikna(0); return buinn(); } ferd = { fra: cam, til, t: 0, ms: 1300 + ((til - cam) / B) * 1500, buinn, nyold, old: oldvid(cam) }; sidast = 0; verk ||= requestAnimationFrame(slag); },
  // Fenrisúlfur gleypir tunglið. `glefs` er kallað þegar kjálkarnir skella saman og `buinn` þegar allt er búið
  gleypa(buinn, glefs) { if (kyrrt()) { gleypt = true; teikna(0); return buinn(); } ulfbuinn = { buinn, glefs }; ulf = 0; sidast = 0; verk ||= requestAnimationFrame(slag); },
  sleppa() { if (ferd) ferd.t = ferd.ms; else if (ulf != null) ulf = Math.max(ulf, ULF.lok - 1); },
  // Lyftir myndinni svo ferðalangurinn standi fyrir ofan y (efri brún reitsins), líka þegar lyklaborðið er uppi
  hlidra(y) { if (um) um.style.transform = y ? `translateY(${Math.round(Math.min(0, y - 26 - GY * P))}px)` : ""; },
  get old() { return oldvid(cam); }, get cam() { return cam; }, set cam(v) { cam = v; teikna(0); },
};
return { LISTI, nr, ar, smamynd, svid };
})();
