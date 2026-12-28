// Hljóðin í Skuggabaldri, sama hljóðblanda og í Viltu vinna milljón. Allt er búið til í vafranum, engar hljóðskrár.
// Hver tónn fær svolítinn salarhljóm og endar í sameiginlegri þjöppu, svo ekkert stingi í eyrun. Fótatakið er sér hópur og liggur undir öllu öðru.
// Allt er í d. Bassinn fær alltaf yfirtóna, því símahátalarar skila litlu undir 300 riðum.
window.SKUGGAHLJODSMIDJA = (af, tilbuid) => {
  let c, inn, salur, sudid, hopar = {};
  const STYRKUR = { skref: 0.5, ahrif: 1 };
  const tengja = (...x) => x.reduce((a, b) => (a.connect(b), b));
  const thjappa = (threshold, ratio, attack, release, knee) => Object.assign(new DynamicsCompressorNode(c, { threshold, ratio, attack, release, knee }));
  function byggja() {
    c = tilbuid || new AudioContext();
    inn = new GainNode(c); salur = new GainNode(c);
    const ut = new GainNode(c, { gain: 0.6 });
    tengja(inn, new BiquadFilterNode(c, { type: "highpass", frequency: 45 }), new BiquadFilterNode(c, { type: "highshelf", frequency: 5200, gain: -5 }), thjappa(-20, 3, 0.006, 0.22, 12), ut, thjappa(-5, 20, 0.002, 0.12, 0), c.destination);
    // Salarhljómur: suð sem deyr út á rúmri sekúndu, ólíkt í hvoru eyra
    const n = Math.floor(c.sampleRate * 1.5), b = new AudioBuffer({ length: n, numberOfChannels: 2, sampleRate: c.sampleRate });
    for (let r = 0; r < 2; r++) { const d = b.getChannelData(r); let y = 0; for (let i = 0; i < n; i++) { const t = i / n; y += (Math.random() * 2 - 1 - y) * (0.55 - 0.42 * t); d[i] = y * (1 - t) ** 3.2; } }
    tengja(salur, new BiquadFilterNode(c, { type: "highpass", frequency: 220 }), new ConvolverNode(c, { buffer: b }), new GainNode(c, { gain: 0.75 }), inn);
    sudid = new AudioBuffer({ length: c.sampleRate / 4, sampleRate: c.sampleRate }); const s = sudid.getChannelData(0); for (let i = 0; i < s.length; i++) s[i] = Math.random() * 2 - 1;
  }
  // Hver hópur á sína rás og sitt bergmál, svo hvort tveggja þagni í einu
  const hopur = (n) => (hopar[n] ??= (() => { const g = new GainNode(c, { gain: STYRKUR[n] }), b = new GainNode(c, { gain: STYRKUR[n] }); g.connect(inn); b.connect(salur); return { g, b }; })());
  // Slökkt er mjúklega á hópi, líka á því sem er á dagskrá en ekki byrjað
  function thagna(...n) { if (!c) return; for (const x of n.length ? n : Object.keys(hopar)) { const h = hopar[x]; if (!h) continue; delete hopar[x]; for (const g of [h.g, h.b]) { g.gain.setTargetAtTime(0, c.currentTime, 0.05); if (!tilbuid) setTimeout(() => g.disconnect(), 400); } } }
  function leid(t, o) { // hljóðstyrkur, staður í rýminu og salarhljómur
    const { s, l, upp = 0.008, halda = 0, pan = 0, bergmal = 0.22, h = "ahrif" } = o, g = new GainNode(c, { gain: 0 }), p = new StereoPannerNode(c, { pan });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(s, t + upp);
    if (halda) { g.gain.setValueAtTime(s, t + Math.max(upp, l - halda)); g.gain.setTargetAtTime(0, t + Math.max(upp, l - halda), halda / 4); } else g.gain.setTargetAtTime(0, t + upp, Math.max(0.01, (l - upp) / 4.5));
    const ut = hopur(h); g.connect(p).connect(ut.g); if (bergmal) p.connect(new GainNode(c, { gain: bergmal })).connect(ut.b); return g;
  }
  function rodd(f, b, l, s, o = {}) {
    const t = c.currentTime + b, { teg = "triangle", til = f, sia = 0, siaTil = sia, breitt = 0 } = o, g = leid(t, { s: breitt ? s / 2 : s, l, ...o }), lok = t + l + 0.35;
    const vid = sia ? new BiquadFilterNode(c, { type: "lowpass", frequency: sia, Q: 0.6 }) : g; if (sia) { vid.frequency.setValueAtTime(sia, t); vid.frequency.exponentialRampToValueAtTime(siaTil, t + l); vid.connect(g); }
    for (const d of breitt ? [-breitt, breitt] : [0]) { const x = new OscillatorNode(c, { type: teg, frequency: f, detune: d }); x.frequency.setValueAtTime(f, t); if (til !== f) x.frequency.exponentialRampToValueAtTime(til, t + l); x.connect(vid); x.start(t); x.stop(lok); }
  }
  // Suð í gegnum bandsíu: fótatak, gufa, blástur
  function sud(b, l, s, tidni, o = {}) { const t = c.currentTime + b, x = new AudioBufferSourceNode(c, { buffer: sudid, loop: true }), g = leid(t, { s, l, upp: 0.003, bergmal: 0.12, ...o }), f = new BiquadFilterNode(c, { type: "bandpass", frequency: tidni, Q: o.Q || 1.2 }); if (o.til) f.frequency.exponentialRampToValueAtTime(o.til, t + l); tengja(x, f, g); x.start(t); x.stop(t + l + 0.3); }
  const slag = (b, s, f = 62, h = "ahrif") => { rodd(f * 2.1, b, 0.24, s, { teg: "sine", til: f, bergmal: 0, h }); rodd(f * 7, b, 0.14, s * 0.5, { til: f * 4, sia: 1100, bergmal: 0.15, h }); };
  const hljomur = (T, b, l, s, o = {}) => T.forEach((f, i) => rodd(f, b, l, s, { teg: "sawtooth", breitt: 6, sia: 700, siaTil: 1300, upp: 0.12, halda: l * 0.55, pan: (i / Math.max(1, T.length - 1) - 0.5) * 0.7, bergmal: 0.3, ...o }));
  const bjalla = (f, b, l, s, o = {}) => { rodd(f, b, l, s, { bergmal: 0.35, ...o }); rodd(f * 2, b, l * 0.55, s * 0.28, { teg: "sine", bergmal: 0.35, ...o }); };
  const D = 73.42, FIS = 1.2599, F = 1.1892, G = 1.3348, A = 1.4983, B = 1.5874, C = 1.7818;
  // Stefið þegar gengið er inn í nýtt tímabil. Hvert þeirra á sinn hljóm, frá trumbum steinaldar að myrkrinu í ragnarökum
  const strengur = (f, b, l, s, o) => rodd(f, b, l, s, { teg: "sawtooth", sia: 2600, siaTil: 500, bergmal: 0.35, ...o });
  const OLD = [
    () => { slag(0, 0.24, 70); slag(0.18, 0.18, 88); slag(0.36, 0.26, 70); },
    () => [1, 1.0595, FIS, A].forEach((x, i) => strengur(D * 4 * x, i * 0.11, 0.8, 0.1, { pan: i * 0.2 - 0.3 })),
    () => [2, A, FIS, 1].forEach((x, i) => { rodd(D * 4 * x, i * 0.12, 0.55, 0.12, { teg: "sine", upp: 0.03, bergmal: 0.4, pan: 0.3 - i * 0.2 }); sud(i * 0.12, 0.12, 0.02, 2400, { bergmal: 0.3 }); }),
    () => { [[1, 0], [1, 0.16], [A, 0.32]].forEach(([x, b], i) => hljomur([D * 4 * x, D * 2 * x], b, i === 2 ? 0.95 : 0.2, 0.085, { sia: 900, siaTil: 1700, upp: 0.03 })); slag(0.32, 0.18); },
    () => { hljomur([D * 2, D * 3], 0, 1.4, 0.1, { sia: 420, siaTil: 760, upp: 0.25 }); slag(0, 0.2); slag(0.45, 0.16); },
    () => [1, FIS, A, 2, FIS * 2].forEach((x, i) => strengur(D * 4 * x, i * 0.075, 0.95, 0.09, { pan: i * 0.18 - 0.36 })),
    () => { [0, 0.24, 0.48].forEach((b, i) => { sud(b, 0.16, 0.12, 1500, { til: 600, pan: i * 0.3 - 0.3 }); slag(b, 0.17, 58); rodd(D * 8 * 1.06, b, 0.2, 0.03, { teg: "square", sia: 2200, bergmal: 0.4 }); }); },
    () => [2, A * 2, FIS * 2, 4].forEach((x, i) => bjalla(D * 4 * x, i * 0.14, 1.5, 0.06, { teg: "sine", bergmal: 0.7, pan: i % 2 ? 0.5 : -0.5 })),
    () => { hljomur([D, D * 1.0595 * 2, D * F * 2], 0, 1.8, 0.11, { sia: 380, siaTil: 900, upp: 0.2 }); slag(0, 0.3, 50); slag(0.7, 0.22, 46); },
  ];
  const HLJOD = {
    0: () => { [D * 2 * F, D * 2].forEach((f, i) => rodd(f, i * 0.22, 0.9, 0.17, { teg: "sawtooth", breitt: 5, sia: 900, siaTil: 380, til: f * 0.97, upp: 0.02 })); slag(0.22, 0.2, 52); },
    10: () => { rodd(D * 4 * F, 0, 0.4, 0.13, { sia: 1800 }); rodd(D * 4, 0.24, 0.8, 0.15, { sia: 1500 }); rodd(D * 2, 0.24, 0.8, 0.1); slag(0.24, 0.12, 55); },
    30: () => [1, F].forEach((x, i) => bjalla(D * 4 * x, i * 0.12, 0.7, 0.12)),
    60: () => { [1, FIS, A].forEach((x, i) => bjalla(D * 4 * x, i * 0.1, 0.9, 0.13, { pan: i * 0.25 - 0.25 })); hljomur([D * 2, D * 2 * A], 0, 1, 0.045); },
    85: () => { [1, FIS, A, 2].forEach((x, i) => bjalla(D * 4 * x, i * 0.09, 1.1, 0.14, { pan: i * 0.2 - 0.3 })); hljomur([D * 2, D * 2 * A, D * 4 * FIS], 0, 1.5, 0.065); slag(0, 0.2); },
    // Hundrað: dimmur hljómur sem opnast upp í allan salinn
    100: () => { slag(0, 0.3, 50); hljomur([D, D * 2, D * 2 * A, D * 4 * F], 0, 0.75, 0.085, { sia: 260, siaTil: 2200, upp: 0.4, halda: 0.1 }); sud(0, 0.75, 0.05, 400, { til: 3800, upp: 0.6, bergmal: 0.4 }); slag(0.75, 0.32); hljomur([D * 2, D * 2 * A, D * 4, D * 4 * FIS, D * 4 * A], 0.75, 2.4, 0.08, { siaTil: 2400 }); [1, FIS, A, 2, FIS * 2, A * 2].forEach((x, i) => bjalla(D * 8 * x, 0.75 + i * 0.075, 1.5, 0.085, { pan: i % 2 ? 0.4 : -0.4 })); },
    lok: () => { bjalla(D * 6 * 0.9988, 0, 0.9, 0.13); bjalla(D * 8, 0.06, 1.1, 0.14); },
    old: (i) => OLD[i](),
    skref: (i, n) => { const v = n & 1 ? 0.12 : -0.12; sud(0, 0.08, 1.9, [420, 900, 520, 1500, 460, 560, 1300, 300, 800][i] * (n & 1 ? 1 : 0.88), { h: "skref", pan: v, bergmal: 0.08 }); rodd(110, 0, 0.07, 0.55, { teg: "sine", til: 70, h: "skref", pan: v, bergmal: 0 }); },
    tillaga: () => { bjalla(D * 6 * 0.9988, 0, 0.4, 0.12); bjalla(D * 8, 0.08, 0.6, 0.13); },
    ekki: () => { rodd(D * 3, 0, 0.2, 0.2, { teg: "sawtooth", til: D * 2.7, sia: 1300 }); rodd(D * 3 * 0.944, 0.12, 0.26, 0.2, { teg: "sawtooth", til: D * 2.3, sia: 1100 }); },
    tif: (s) => { slag(0, 0.16 + (5 - s) * 0.02, 62); bjalla(D * 4 * [2, C, A, F, 1][s - 1], 0, 0.45, 0.14); },
    // Fenrisúlfur nálgast í 1,75 sekúndur og bítur svo
    ulfur: () => { hljomur([D / 1.0595 * 2, D * 2, D * 2 * 1.4142, D * 4 * 1.0595], 0, 1.75, 0.1, { sia: 200, siaTil: 1800, upp: 0.9, halda: 0.06 }); rodd(D * 0.95, 0, 1.75, 0.22, { teg: "sawtooth", breitt: 14, sia: 260, siaTil: 700, til: D * 1.5, upp: 0.5, halda: 0.1 }); [0, 0.5, 0.95, 1.3, 1.55].forEach((b) => slag(b, 0.24, 55)); },
    gleypa: () => { thagna(); slag(0, 0.5, 40); sud(0, 0.25, 0.3, 1800, { til: 200, bergmal: 0.5 }); rodd(D * 2, 0.02, 1.6, 0.26, { teg: "sawtooth", breitt: 9, sia: 1200, siaTil: 160, til: D * 0.6, bergmal: 0.4 }); slag(0.28, 0.25, 36); },
    // Stigaþrepin í dómnum kvikna eitt af öðru
    threp: (i) => bjalla(D * 4 * [1, F, A, 2, F * 2][i], 0, 0.6, 0.17),
  };
  const orugg = (f) => (...x) => { if (af()) return; try { if (!c) byggja(); if (!tilbuid) c.resume(); f(...x); } catch { /* leikurinn gengur án hljóðs */ } };
  return { ...Object.fromEntries(Object.entries(HLJOD).map(([k, f]) => [k, orugg(f)])), thagna };
};
window.SKUGGAHLJOD = SKUGGAHLJODSMIDJA(() => GB.hljodAf());
