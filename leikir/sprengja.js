// Sprengjan: nefndu eins margt og þú getur áður en kveikurinn brennur upp. Hvert rétt svar lengir kveikinn, minna eftir því sem líður á.
(() => {
let s, ramma = 0; const MEST = 30;
const einfalda = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9þðæ]/g, "");
const einnarVilla = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i); };
Object.assign(GB, { einfalda, einnarVilla });
let sidast = "";
function byrja(f) {
  let l = SPRENGJA.filter((x) => f === "Allt" || x[0] === f); if (l.length > 1) l = l.filter((x) => x[1] !== sidast);
  const [, q, svor] = GB.stokka(l)[0]; sidast = q;
  s = { f, q, svor: svor.split(",").map((x) => { const n = x.split("="); return { n: n[0], a: n.map(einfalda), b: false }; }), n: 0, timi: 25, gangi: false };
  GB.syna(`<div class="stada"><span id="fj">0 af ${s.svor.length}</span><span id="sek">25 sek.</span></div>
<div class="sprengja"><svg viewBox="0 0 320 150" aria-hidden="true"><path id="kveikur" d="M150 52C160 14 206 14 222 40S282 66 306 18" fill="none" stroke="#ece6d8" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="100 100"/><circle id="neisti" r="10" fill="#ffcb1f"/><circle cx="118" cy="98" r="49" fill="#1d1a16"/><path d="M136 58l12-14 18 15-12 14z" fill="#1d1a16"/><path d="M86 92q4-24 26-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg></div>
<h1 class="hvort">Nefndu ${q}</h1>
<form id="sform" class="sform"><label class="sr" for="ssvar">Svar</label><input id="ssvar" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Skrifaðu fyrsta svarið"><button class="takki">Senda</button></form>
<p id="sbod" class="sbod">Tíminn byrjar þegar þú skrifar.</p><div id="komin" class="komin"></div><div class="nedst"><button class="lina" data-gefast>Gefast upp</button></div>`);
  const inn = document.getElementById("ssvar"); inn.focus({ preventScroll: true });
  inn.addEventListener("input", () => { if (!s.gangi && inn.value) { s.gangi = true; s.t0 = performance.now(); ramma = requestAnimationFrame(tikk); } profa(inn, false); });
  document.getElementById("sform").addEventListener("submit", (e) => { e.preventDefault(); profa(inn, true); inn.focus({ preventScroll: true }); });
  teikna();
}
function teikna() {
  const h = Math.max(0, Math.min(1, s.timi / MEST)), k = document.getElementById("kveikur"); if (!k) return;
  k.setAttribute("stroke-dasharray", `${h * 100} 200`); const p = k.getPointAtLength(k.getTotalLength() * h), n = document.getElementById("neisti");
  n.setAttribute("cx", p.x); n.setAttribute("cy", p.y); n.setAttribute("r", 8 + Math.random() * 5);
  const e = document.getElementById("sek"); e.textContent = `${Math.ceil(s.timi)} sek.`; e.classList.toggle("naumt", s.timi < 7);
}
function tikk(t) { if (!s) return; s.timi -= Math.min(1, (t - s.t0) / 1000); s.t0 = t; teikna(); if (s.timi <= 0) return buid(false); ramma = requestAnimationFrame(tikk); }
function profa(inn, sent) {
  const v = einfalda(inn.value), bod = (t) => { document.getElementById("sbod").textContent = t; if (t) GB.segja(t); }; if (!v) return;
  let h = s.svor.find((x) => x.a.includes(v));
  // Á meðan skrifað er tekur leikurinn svarið um leið, nema lengra svar byrji eins (Níger og Nígería)
  if (!sent && (!h || h.b || s.svor.some((x) => !x.b && x.a.some((a) => a !== v && a.startsWith(v))))) return;
  if (!h && v.length > 6 && !/\d/.test(v)) { const l = s.svor.filter((x) => x.a.some((a) => einnarVilla(a, v))); if (l.length === 1) h = l[0]; }
  if (!h) { inn.select(); return bod(`„${inn.value.trim()}“ er ekki á listanum.`); }
  inn.value = ""; if (h.b) return bod(`${h.n} er komið.`);
  h.b = true; s.n++; s.timi = Math.min(MEST, s.timi + Math.max(2, 6 - s.n * 0.15)); inn.placeholder = "Næsta svar";
  document.getElementById("fj").textContent = `${s.n} af ${s.svor.length}`; document.getElementById("komin").insertAdjacentHTML("afterbegin", `<span>${h.n}</span>`); bod(`${h.n} er rétt.`);
  if (s.n === s.svor.length) buid(true);
}
function buid(allt) {
  haetta(); const v = s.svor.filter((x) => !x.b), n = GB.met("sprengja", s.f, s.n);
  GB.lok(allt ? "Þú aftengdir sprengjuna!" : "Búmm!", `${s.n} af ${s.svor.length}`, `Þú áttir að nefna ${s.q}.`, n);
  if (v.length) GB.svid.querySelector(".lok").insertAdjacentHTML("beforeend", `<div class="vantar"><h2>Þessi vantaði</h2><div class="komin">${v.map((x) => `<span>${x.n}</span>`).join("")}</div></div>`);
}
function haetta() { cancelAnimationFrame(ramma); }
GB.skra("sprengja", { nafn: "Sprengjan", litur: "#c62b24", mynd: `<path d="M50 28q8-20 22-14t12-8" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="82" cy="8" r="6" fill="#ffcb1f"/><circle cx="38" cy="52" r="32" fill="#1d1a16"/><path d="M44 24l8-9 12 10-8 9z" fill="#1d1a16"/><path d="M18 48q3-15 16-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`, byrja, haetta, smellur: (d) => { if ("gefast" in d) buid(false); }, get stada() { return s; } });
})();
