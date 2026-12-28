"use strict";
/* ---------- Âm thanh, nhạc hội, giọng đọc ---------- */
let ac, master, voice = null, nhip = null;
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
function audio() {
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (!master) { master = ac.createGain(); master.connect(ac.destination); } ac.resume(); return ac; } catch { return null; }
}
function note(f, t, d, type = "triangle", v = .2, slide) {
  if (!audio()) return;
  const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + Math.max(0, t);
  o.type = type; o.frequency.setValueAtTime(f, s); if (slide) o.frequency.exponentialRampToValueAtTime(slide, s + d);
  g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + d);
  o.connect(g).connect(master); o.start(s); o.stop(s + d + .02);
}
function on(t, d, v, f = 1200) {
  if (!audio()) return;
  const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length) ** 2;
  const s = ac.createBufferSource(), g = ac.createGain(), l = ac.createBiquadFilter(); l.type = "bandpass"; l.frequency.value = f; g.gain.value = v; s.buffer = b; s.connect(l).connect(g).connect(master); s.start(ac.currentTime + t);
}
const fx = f => (...a) => { if (store.amThanh) f(...a); };
const SFX = {
  dung: fx(c => { const k = 2 ** (Math.min(c, 7) / 12); [523, 659, 784, 1047].forEach((f, i) => note(f * k, i * .07, .3, "triangle", .22)); }),
  sai: fx(() => { note(300, 0, .3, "sawtooth", .08, 120); }),
  vo: fx(() => { on(0, .3, .9, 1800); on(.03, .2, .6, 3600); note(170, 0, .2, "sine", .4, 60); }),
  nuoc: fx(() => { on(0, .5, .6, 700); note(500, 0, .3, "sine", .15, 160); }),
  trong: fx(() => { note(150, 0, .35, "sine", .6, 55); on(0, .08, .3, 500); }),
  keo: fx(() => { note(1200, 0, .1, "square", .05); note(1700, .06, .12, "square", .05); }),
  het: fx(() => { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => note(f, i * .13, .4, "triangle", .22)); [0, .26, .52, .78].forEach(t => note(140, t, .3, "sine", .5, 55)); }),
  bam: fx(() => note(700, 0, .08, "square", .05))
};
// giai điệu ngũ cung tự sáng tác
const GD = [0, 2, 4, 2, 5, 4, 2, -1, 4, 5, 7, 5, 4, 2, 0, -1, 2, 4, 5, 7, 9, 7, 5, -1, 4, 2, 0, 2, 4, 0, 0, -1], NG = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880];
function nhac(bat) {
  clearInterval(nhip); nhip = null; if (!bat || !store.nhac || !audio()) return;
  let k = 0, t = ac.currentTime + .1; const b = .2;
  nhip = setInterval(() => {
    if (document.hidden) { t = ac.currentTime + .1; return; }
    while (t < ac.currentTime + .3) {
      const n = GD[k % 32], d = t - ac.currentTime;
      if (n >= 0) note(NG[n], d, .28, "triangle", .055);
      if (k % 4 === 0) note(120, d, .2, "sine", .13, 50); if (k % 8 === 6 || k % 8 === 7) note(170, d, .1, "sine", .08, 90);
      if (k % 8 === 0) note(NG[Math.max(0, n) % 5] / 2, d, .7, "sine", .06);
      k++; t += b;
    }
  }, 80);
}
const synth = window.speechSynthesis;
function findVoice() { voice = synth?.getVoices().find(v => /^vi\b/i.test(v.lang.replace("_", "-"))) || null; $$(".say").forEach(b => b.hidden = !voice); }
if (synth) { findVoice(); synth.addEventListener?.("voiceschanged", findVoice); }
function speak(t) { if (!voice || !t) return; synth.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = voice; u.lang = voice.lang; u.rate = .85; synth.speak(u); }

/* ---------- Hạt hiệu ứng ---------- */
const cv = $("#fx"), cx = cv.getContext("2d"); let P = [], fxOn = false, W = innerWidth, H = innerHeight;
const DPR = Math.min(devicePixelRatio || 1, 1.5);
function size() { W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; const b = $("#back"); if (b) { b.width = W * DPR; b.height = H * DPR; } }
addEventListener("resize", size); size();
const MAU = ["#ff4b3e", "#ffc933", "#17b890", "#2cb5f5", "#e83e8c", "#ffffff"];
function burst(x, y, kind = "giay", n = 26) {
  if (reduce) n = Math.ceil(n / 3);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, v = (kind === "phao" ? 90 + Math.random() * 330 : 120 + Math.random() * 520);
    P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (kind === "phao" ? 0 : 240), r: Math.random() * 6, w: (Math.random() - .5) * 14, s: 7 + Math.random() * 11, t: 0, l: .8 + Math.random() * .7, kind, c: kind === "manh" ? pick(["#d9683a", "#b04a22", "#f09a68"]) : kind === "nuoc" ? pick(["#7fe3ff", "#fff", "#2cb5f5"]) : pick(MAU) });
  }
  if (P.length > 600) P = P.slice(-600);
  if (!fxOn) { fxOn = true; last2 = performance.now(); requestAnimationFrame(fxLoop); }
}
let last2 = 0;
function fxLoop(now) {
  const dt = Math.min(.04, (now - last2) / 1000); last2 = now; cx.setTransform(DPR, 0, 0, DPR, 0, 0); cx.clearRect(0, 0, W, H);
  P = P.filter(p => (p.t += dt) < p.l);
  for (const p of P) {
    p.vy += (p.kind === "phao" ? 160 : 1100) * dt; if (p.kind === "phao") { p.vx *= .98; p.vy *= .98; } p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.w * dt;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.min(1, (p.l - p.t) * 3); cx.fillStyle = p.c;
    if (p.kind === "nuoc" || p.kind === "phao") { cx.beginPath(); cx.arc(0, 0, p.s * (p.kind === "phao" ? .35 : .5), 0, 7); cx.fill(); }
    else if (p.kind === "manh") { cx.beginPath(); cx.moveTo(-p.s, -p.s); cx.lineTo(p.s * 1.4, -p.s * .3); cx.lineTo(0, p.s); cx.closePath(); cx.fill(); cx.strokeStyle = INK; cx.lineWidth = 2.5; cx.stroke(); }
    else if (p.kind === "keo") { cx.strokeStyle = INK; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(-p.s * 1.7, -p.s * .7); cx.lineTo(0, 0); cx.lineTo(-p.s * 1.7, p.s * .7); cx.closePath(); cx.moveTo(p.s * 1.7, -p.s * .7); cx.lineTo(0, 0); cx.lineTo(p.s * 1.7, p.s * .7); cx.closePath(); cx.fill(); cx.stroke(); cx.beginPath(); cx.arc(0, 0, p.s * .8, 0, 7); cx.fill(); cx.stroke(); }
    else cx.fillRect(-p.s * .7, -p.s * .35, p.s * 1.4, p.s * .7);
    cx.restore();
  }
  if (P.length) requestAnimationFrame(fxLoop); else { fxOn = false; cx.clearRect(0, 0, W, H); }
}
const giua = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

/* ---------- Biểu tượng nút ---------- */
const sv = b => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
const I = { ve: sv('<path d="M15 4 7 12l8 8"/>'), loa: sv('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 8a5 5 0 0 1 0 8"/>'), nhac: sv('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="17" cy="16" r="3" fill="currentColor"/>'), tat: sv('<path d="M9 18V5l11-2v13M3 3l18 18"/>'), keo: `<svg viewBox="0 0 44 30" aria-hidden="true"><path d="M2 5 16 15 2 25ZM42 5 28 15 42 25Z" fill="#ff8fc4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="22" cy="15" r="11" fill="#e83e8c" stroke="${INK}" stroke-width="3"/><path d="M17 9q8 3 9 12" stroke="#fff" stroke-width="3" fill="none"/></svg>`, sao: c => `<svg viewBox="0 0 100 96" aria-hidden="true"><path d="M50 6 63 35 95 38 71 59 78 90 50 74 22 90 29 59 5 38 37 35Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></svg>` };
const MAUTO = ["#ff4b3e", "#1f94e8", "#0f9e78", "#c22c9b"];
const DOI = ["Đội Đỏ", "Đội Xanh"];

/* ---------- Danh sách trò chơi ---------- */
const TRO = {
  quai: { ten: "Đấu Chằn Tinh", c: "#8a4be0", canh: "hang", huong: "Chọn quả cầu lửa có đáp án đúng để đuổi Chằn Tinh" },
  rong: { ten: "Đàn dê bay", mo: "Bay đi ăn đáp án", c: "#17b890", canh: "troi", huong: "Rê tay hoặc chuột để Dê Con bay tới đáp án đúng" },
  nieu: { ten: "Đập niêu", mo: "Đập vỡ niêu đúng", c: "#ff7a2f", canh: "san", huong: "Chạm vào cái niêu có đáp án đúng" },
  ca: { ten: "Câu cá", mo: "Bắt con cá đúng", c: "#2cb5f5", canh: "ao", huong: "Chạm vào con cá có đáp án đúng" },
  thuyen: { ten: "Đua thuyền", mo: "Đánh trống, vượt lên", c: "#ff4b3e", canh: "song", huong: "Đánh vào cái trống có đáp án đúng để thuyền lao đi" },
  keoco: { ten: "Kéo co", mo: "Hai đội cùng kéo", c: "#e83e8c", canh: "truong", huong: "" },
  ech: { ten: "Ếch qua ao", c: "#3fae4a", canh: "dam", huong: "Chạm vào lá sen có đáp án đúng để ếch nhảy qua" },
  banh: { ten: "Tháp bánh chưng", c: "#ff5470", canh: "tet", huong: "Trả lời đúng để có bánh, rồi thả bánh lên tháp" },
  lat: { ten: "Lật thẻ", c: "#ff7a5c", canh: "chieu", huong: "" },
  chuong: { ten: "Rung chuông", c: "#ffab2e", canh: "vang", huong: "" }
};

/* ---------- Sân hội (trang chủ) ---------- */
let R = null, baiSan = null; // baiSan: bài đã chọn sẵn từ đường link
function don() { if (R) { R.dead = true; R.timers.forEach(clearTimeout); R = null; } synth?.cancel(); }
function home() {
  don(); nhac(false);
  app.innerHTML = `${CANH.hoi()}<div class="home"><div class="top"><div><h1>Dê Con đi hội</h1><p class="sub">${baiSan ? `Bài hôm nay: ${esc(tenBai(baiSan))}` : store.lop ? `Hội làng ${esc(store.lop)}` : "Chọn một chiếc đèn để chơi"}</p></div>
    <div class="right"><span class="keo" aria-label="${store.keo} viên kẹo">${I.keo}${store.keo}</span>${baiSan ? '<button class="btn w" id="khac">Chọn bài khác</button>' : ""}${baiSan ? "" : `<button class="btn w" id="tuan">Tuần ${tien().tuan}</button>`}<button class="btn w" id="gv">Góc giáo viên</button></div></div>
    <div class="giua"><div class="duoi"><p class="bong">${loiChao()}</p><button class="pet" id="pet" aria-label="Tủ mũ của Dê Con">${deFull()}</button>
      <fieldset class="mode" aria-label="Ai chơi?"><label><input type="radio" name="m" value="minh" ${store.che === "minh" ? "checked" : ""}>Một mình</label><label><input type="radio" name="m" value="lop" ${store.che === "lop" ? "checked" : ""}>Cả lớp</label></fieldset></div>
    <div class="dens">${Object.entries(TRO).map(([k, g]) => `<button class="den" data-g="${k}" style="--c:${g.c}"><span class="than">${ICON[k]()}</span><span class="ten">${g.ten}</span></button>`).join("")}</div></div></div>`;
  $$("[name=m]").forEach(r => r.onchange = () => { store.che = r.value; save(); SFX.bam(); });
  $$(".den").forEach(b => b.onclick = () => { SFX.trong(); baiSan && !(b.dataset.g === "lat" && !coLat(baiSan)) ? choi(b.dataset.g, baiSan) : chonBai(b.dataset.g); });
  $("#gv").onclick = openTeacher; if ($("#tuan")) $("#tuan").onclick = () => doiTuan(home); $("#pet").onclick = tuMu; const k = $("#khac"); if (k) k.onclick = () => { baiSan = null; home(); };
  scrollTo(0, 0);
}
function loiChao() {
  const m = Object.values(MU).find(x => x.gia > store.keo);
  return m ? `Còn ${m.gia - store.keo} viên kẹo nữa là mình có ${m.ten.toLowerCase()}!` : "Mình có đủ mũ rồi. Chạm vào mình để đổi mũ nhé!";
}
addEventListener("pointermove", e => { const p = $(".pet .pupils"); if (!p) return; const [x, y] = giua(p), d = Math.hypot(e.clientX - x, e.clientY - y) || 1; p.style.transform = `translate(${(e.clientX - x) / d * 7}px,${(e.clientY - y) / d * 7}px)`; });
function phu(html) {
  const d = document.createElement("div"); d.className = "phu"; d.innerHTML = `<div class="hop" role="dialog" aria-modal="true">${html}</div>`; app.append(d);
  const x = () => d.remove(); d.onclick = e => { if (e.target === d) x(); }; const dg = $(".dong", d); if (dg) { dg.onclick = x; dg.focus({ preventScroll: true }); } return d;
}
function chonBai(g) {
  const p = tien(), nay = baiHienTai(), lat = g === "lat", ok = i => !lat || coLat(i), choiT = ["t" + p.t, idV(p.v)];
  const nut = (i, l = "") => ok(i) ? `<button class="baisach ${l} ${nay.toan.includes(i) || nay.tv.includes(i) ? "dang" : ""}" data-b="${i}"><b>${BAI[i].so}</b><span>${BAI[i].nhanh}</span></button>` : "";
  const nhom = (t, l, c) => { const h = l.filter(Boolean).join(""); return h ? `<h3>${t}</h3><div class="${c}">${h}</div>` : ""; }, day = (a, b, f) => Array.from({ length: b - a + 1 }, (_, i) => f(a + i));
  const TAB = {
    nay: ["Tuần này", () => `<div class="tiendo"><p>${store.baiT || store.baiV ? "Lớp đang học theo bài thầy cô chọn." : `Tuần ${p.tuan} theo sách Kết nối tri thức${store.tuan ? "" : " (tính theo lịch, thầy cô chỉnh nếu lớp học nhanh hoặc chậm hơn)"}.`}</p><button class="btn w" id="doituan">Đổi tuần học</button></div>
      ${nhom("Toán", [...nay.toan.map(i => nut(i, "to2")), `<button class="baisach to2 on" data-b="onT${p.t}"><b>★</b><span>Ôn Toán từ bài 1 đến bài ${p.t}</span></button>`], "luoiT")}
      ${nhom("Tiếng Việt", [...nay.tv.map(i => nut(i, "to2 tv")), `<button class="baisach to2 on" data-b="onV${p.v}"><b>★</b><span>Ôn Tiếng Việt ${p.v > 83 ? "tập hai" : `từ bài 1 đến bài ${p.v}`}</span></button>`], "luoiT")}`],
    toan: ["Toán theo sách", () => SACH_TOAN.map(([t, l]) => nhom(t, Object.keys(l).map(n => nut("t" + n, +n > p.t ? "chua" : "")), "luoiT")).join("")],
    tv: ["Tiếng Việt theo sách", () => [["Tập một: âm và chữ", 1, 30], ["Tập một: vần", 31, 83]].map(([t, a, b]) => nhom(t, day(a, b, n => nut("v" + n, "tv " + (n > p.v ? "chua" : ""))), "luoiV")).join("") + nhom("Tập hai: theo chủ điểm", day(1, 8, n => nut("c" + n, "tv " + (83 + n > p.v ? "chua" : ""))), "luoiT")],
    chude: ["Theo kĩ năng", () => { const ke = [...KE]; if (store.cauHoi.length) ke.unshift(["Thầy cô soạn", ["rieng"], "s4"]); return ke.map(([t, l, c]) => { const h = l.filter(ok).map(i => `<button class="bai" data-b="${i}"><b>${i === "rieng" ? "?" : BAI[i].g}</b>${tenBai(i)}</button>`).join(""); return h ? `<section class="k${c[1]}"><h3>${t}</h3><div class="bais">${h}</div></section>` : ""; }).join(""); }]
  };
  const d = phu(`<header><h2>${TRO[g].ten} với bài nào?</h2><button class="btn w dong">Đóng</button></header><div class="tabs" role="tablist">${Object.entries(TAB).map(([k, t]) => `<button role="tab" data-tab="${k}">${t[0]}</button>`).join("")}</div><div class="noidung" role="tabpanel"></div>`);
  $(".hop", d).classList.add("sach");
  const mo = k => { if (!TAB[k]) k = "nay"; store.tab = k; save(); $$("[data-tab]", d).forEach(b => b.setAttribute("aria-selected", b.dataset.tab === k)); $(".noidung", d).innerHTML = TAB[k][1](); $$("[data-b]", d).forEach(b => b.onclick = () => { SFX.trong(); choi(g, layBai(b.dataset.b) || b.dataset.b); }); const t = $("#doituan", d); if (t) t.onclick = () => { d.remove(); doiTuan(() => chonBai(g)); }; if (k === "toan" || k === "tv") $(".dang", d)?.scrollIntoView({ block: "center" }); };
  $$("[data-tab]", d).forEach(b => b.onclick = () => { SFX.bam(); mo(b.dataset.tab); }); mo(store.tab);
}
// chọn tuần học, hoặc chọn đúng bài lớp đang học
function doiTuan(xong) {
  const d = phu(""), h = $(".hop", d) || d, luu = () => { save(); ve(); };
  const ve = () => {
    const p = tien(), n = baiHienTai(), ten = l => l.map(i => `<li>${BAI[i].ten}</li>`).join("");
    h.innerHTML = `<header><h2>Lớp đang học đến đâu?</h2><button class="btn w dong">Xong</button></header>
      <div class="buoc"><button class="btn" id="lui" aria-label="Lùi một tuần" ${p.tuan < 2 ? "disabled" : ""}>−</button><strong aria-live="polite">Tuần ${p.tuan}</strong><button class="btn" id="tien" aria-label="Tiến một tuần" ${p.tuan > 34 ? "disabled" : ""}>+</button><button class="btn w" id="lich" ${store.tuan || store.baiT || store.baiV ? "" : "disabled"}>Tính theo lịch</button></div>
      <ul class="dsbai">${ten(n.toan)}${ten(n.tv)}</ul>
      <h3>Lớp học nhanh hoặc chậm hơn?</h3><div class="hai2"><label>Toán đang học<select id="sT"><option value="0">Theo tuần</option>${Object.keys(TEN_T).map(k => `<option value="${k}" ${+k === store.baiT ? "selected" : ""}>Bài ${k}: ${TEN_T[k]}</option>`).join("")}</select></label>
      <label>Tiếng Việt đang học<select id="sV"><option value="0">Theo tuần</option>${Array.from({ length: 91 }, (_, i) => i + 1).map(k => `<option value="${k}" ${k === store.baiV ? "selected" : ""}>${k > 83 ? "Tập hai: " : `Bài ${k}: `}${BAI[idV(k)].nhanh}</option>`).join("")}</select></label></div>
      <p class="nho">Trò chơi chỉ dùng chữ, vần và phép tính các con đã học tới bài này.</p>`;
    $(".dong", h).onclick = () => { d.remove(); xong(); }; const dat = w => { store.tuan = Math.max(1, Math.min(35, w)); store.baiT = store.baiV = 0; SFX.bam(); luu(); };
    $("#lui", h).onclick = () => dat(p.tuan - 1); $("#tien", h).onclick = () => dat(p.tuan + 1); $("#lich", h).onclick = () => { store.tuan = store.baiT = store.baiV = 0; luu(); };
    $("#sT", h).onchange = e => { store.baiT = +e.target.value; luu(); }; $("#sV", h).onchange = e => { store.baiV = +e.target.value; luu(); };
  };
  d.onclick = e => { if (e.target === d) { d.remove(); xong(); } }; ve();
}
function tuMu() {
  SFX.keo();
  const d = phu(`<header><h2>Tủ mũ của Dê Con</h2><button class="btn w dong">Đóng</button></header><div class="mus">${Object.entries(MU).map(([k, m]) => `<button class="mu ${store.mu === k ? "on" : ""}" data-m="${k}" ${m.gia > store.keo ? "disabled" : ""}>${deDau(k)}${m.ten}${m.gia > store.keo ? `<br>${m.gia} viên kẹo` : ""}</button>`).join("")}</div>`);
  $$(".mu", d).forEach(b => b.onclick = () => { store.mu = b.dataset.m; save(); home(); burst(...giua($("#pet")), "giay", 40); SFX.dung(2); });
}

/* ---------- Khung chung của một ván ---------- */
const later = (f, ms) => { const r = R; r.timers.push(setTimeout(() => { if (!r.dead) f(); }, ms)); };
function loop(f) { const r = R; let t = performance.now(); const g = n => { if (r.dead) return; const dt = Math.min(.05, (n - t) / 1000); t = n; f(dt, n / 1000); requestAnimationFrame(g); }; requestAnimationFrame(g); }
const nhan = (q, i) => { const o = String(q.options[i]); return `<span class="nhan">${/\d = \d/.test(o) ? o.replace(/ /g, "\u00a0") : o}</span>`; };
// co chữ cho vừa khung; mọi đáp án trong một câu cùng một cỡ
function vua(els, rw, rh) {
  els.forEach(e => $(".nhan", e).style.fontSize = "8px"); let s = 999; const l = els.map(e => [$(".nhan", e), e.offsetWidth * rw, e.offsetHeight * rh]);
  for (const [n, w, h] of l) { n.style.maxWidth = w + "px"; let k = Math.min(h * .95, 190); do { n.style.fontSize = k + "px"; if (n.scrollWidth <= w + 1 && n.offsetWidth <= w + 1 && n.offsetHeight <= h + 1) break; k *= .93; } while (k > 11); s = Math.min(s, k); }
  l.forEach(([n]) => n.style.fontSize = s + "px");
}
const hudHTML = () => `<div class="hud"><button class="ic" id="ve" aria-label="Về sân hội">${I.ve}</button><button class="ic" id="nn" aria-label="Bật tắt nhạc">${store.nhac ? I.nhac : I.tat}</button><button class="ic say" aria-label="Nghe câu hỏi" ${voice ? "" : "hidden"}>${I.loa}</button><span class="gap"></span>
  ${R.nT > 1 ? `<div class="toi"></div>` : `<span class="keo" id="kk">${I.keo}<b>0</b></span>`}</div>`;
function gan() {
  $("#ve").onclick = home;
  $("#nn").onclick = () => { store.nhac = !store.nhac; save(); $("#nn").innerHTML = store.nhac ? I.nhac : I.tat; nhac(store.nhac); };
}
function choi(g, bai) {
  don(); const lop = store.che === "lop"; nhac(true);
  if (g === "keoco") return keoCo(bai, lop); if (g === "lat") return latThe(bai, lop); if (g === "chuong") return rungChuong(bai, lop);
  const nT = lop && g !== "rong" ? store.soTo : 1;
  R = { g, bai, lop, nT, i: -1, combo: 0, best: 0, keo: 0, log: [], diem: Array(nT).fill(0), miss: 0, lock: true, timers: [], called: [] };
  R.qs = g === "tranh" ? taoBo(bai, 12, true) : taoBo(bai, nT > 1 ? nT * store.cauMoiTo : 10, nT > 1);
  app.innerHTML = `<div class="game g-${g}">${CANH[TRO[g].canh]()}<canvas id="back"></canvas>${hudHTML()}<div class="panel" aria-live="polite"></div><div class="field"></div>
    ${lop && store.ten.length ? `<div class="goi"><button class="btn" id="goi">Gọi một bạn</button><output class="chu" aria-live="polite"></output></div>` : ""}<div class="thanh"><i style="width:0"></i></div></div>`;
  size(); gan(); $(".say").onclick = () => { const q = cur(); speak(q.say || q.ask); };
  const b = $("#goi"); if (b) b.onclick = goiBan;
  G = GAME[g](); tiep(); toast(TRO[g].huong, 4200);
}
let G = null;
const cur = () => R.qs[R.i], to = () => R.i % R.nT;
function goiBan() { let l = store.ten.filter(n => !R.called.includes(n)); if (!l.length) { R.called = []; l = store.ten; } const n = pick(l); R.called.push(n); $(".goi output").textContent = n; SFX.keo(); }
function bangTo() { const t = $(".toi"); if (t) t.innerHTML = R.diem.map((d, i) => `<span class="${i === to() ? "on" : ""}" style="--c:${MAUTO[i]}">Tổ ${i + 1}: ${d}</span>`).join(""); }
function tiep() {
  if (++R.i >= R.qs.length) return G.xong ? G.xong(ketThuc) : ketThuc();
  R.miss = 0; const q = cur(), p = $(".panel");
  p.innerHTML = `<div class="ask">${esc(q.ask)}</div><div class="visual">${q.visual}</div>`; p.classList.remove("in"); R.top = p.offsetTop + p.offsetHeight + 14; p.classList.add("in"); const gb = $(".goi"); if (gb && W <= 820) { gb.style.top = R.top - 4 + "px"; R.top += 58; }
  if (R.nT > 1) p.style.borderColor = MAUTO[to()];
  bangTo(); $(".thanh i").style.width = R.i / R.qs.length * 100 + "%";
  if (R.i) $(".nhac")?.remove();
  G.bay(q); R.lock = false; if (store.tuDoc) speak(q.say || q.ask);
}
function toast(html, ms) { $(".nhac")?.remove(); const d = document.createElement("div"); d.className = "nhac"; d.setAttribute("role", "status"); d.innerHTML = html; if (R.day) d.style.bottom = R.day + "px"; $(".game").append(d); if (ms) later(() => d.remove(), ms); }
const KHEN = ["Đúng rồi!", "Giỏi quá!", "Tuyệt vời!", "Hay lắm!", "Siêu quá!"];
function khen(t) { $(".khen")?.remove(); const d = document.createElement("div"); d.className = "khen chu"; d.textContent = t; $(".game").append(d); }
function trungDap(i) { // trả lời bằng đáp án thứ i
  if (!R || R.lock || !R.qs || R.rieng || G.ban) return; const q = cur(), el = G.els[i]; if (!el || el.gone) return;
  if (i !== q.answer) {
    el.gone = true; R.miss++; R.combo = 0; SFX.sai(); G.sai(i); const g = $(".game"); g.classList.remove("rung"); void g.offsetWidth; g.classList.add("rung");
    return toast(q.hint.startsWith("<") ? q.hint : esc(q.hint));
  }
  R.lock = true; R.combo = R.miss ? 0 : R.combo + 1; R.best = Math.max(R.best, R.combo);
  const d = R.miss ? 1 : 2 + (R.combo >= 3 ? 1 : 0) + (R.combo >= 6 ? 1 : 0); R.keo += d; if (!G.tuDiem) R.diem[to()] += R.miss ? 1 : 2; R.log.push({ ok: !R.miss, q });
  $(".nhac")?.remove(); const b = $(".panel .blank"); if (b) { b.innerHTML = q.fill; b.classList.add("ok"); }
  SFX.dung(R.combo); G.dung(i); khen(R.combo >= 3 ? `Liền ${R.combo} câu!` : pick(KHEN)); if (R.combo >= 3) burst(W / 2, H * .5, "giay", 50);
  keoHud(); bangTo(); later(() => giai(q, () => G.sau ? G.sau(tiep) : tiep()), G.sau ? 1000 : 1500);
}
function keoHud() { const k = $("#kk b"); if (k) k.textContent = R.keo; }
addEventListener("keydown", e => { if (!R || e.repeat || $("#teacher").open) return; const n = +e.key; if (R.phim) return R.phim(e.key); if (G?.tha && R.qs && R.lock && !$(".giai") && (e.key === " " || e.key === "Enter")) { e.preventDefault(); return G.tha(); } if (n >= 1 && n <= 4 && R.g !== "rong" && R.g !== "hung") trungDap(n - 1); });

/* ---------- Năm trò chơi ---------- */
const GAME = {
  /* Đàn dê bay */
  rong() {
    const f = $(".field"), back = $("#back").getContext("2d"), me = { x: W * .2, y: H * .6, vx: 0, vy: 0 }, S = Math.min(210, Math.max(92, W * .115));
    let tgt = null, home0 = null, than = [], candies = [], cT = 1, given = 0; const keys = {};
    const head = document.createElement("div"); head.className = "dau"; head.style.width = S * 1.25 + "px"; head.innerHTML = deMay(); f.append(head);
    const g = { els: [], doan: 2 }, ban2 = [["#fff8e8", "#ff4b3e"], ["#d9a066", "#ffc933"], ["#b9b4c9", "#17b890"]].map(c => { const i = new Image(); i.src = "data:image/svg+xml," + encodeURIComponent(deBan(...c)); return i; });
    const di = e => { if (home0 && e.type === "pointermove" && Math.hypot(e.clientX - home0[0], e.clientY - home0[1]) < 28) return; home0 = null; tgt = [e.clientX, e.clientY]; g.p = tgt; };
    $(".game").addEventListener("pointermove", di); $(".game").addEventListener("pointerdown", di);
    const r = R, kd = e => { if (r.dead) { removeEventListener("keydown", kd); removeEventListener("keyup", ku); return; } if (e.key.startsWith("Arrow")) { keys[e.key] = 1; home0 = null; e.preventDefault(); } }, ku = e => { delete keys[e.key]; };
    addEventListener("keydown", kd); addEventListener("keyup", ku);
    g.bay = q => {
      g.els.forEach(e => e.el.remove()); given = 0; const n = q.options.length, lane = (H - R.top - 96) / n, doi2 = W > 700, z = doi2 ? Math.min((H - R.top - 60) / 2 * .94, W * .19, 380) : Math.min(lane * 1.5, W * .25), tren = R.top + z / 2, buoc = (H - R.top - 60 - z) / Math.max(1, doi2 ? 1 : n - 1);
      g.els = shuffle([...Array(n).keys()]).reduce((a, lan, i) => {
        const el = document.createElement("div"); el.className = "dap bongbong"; el.style.cssText = `width:${z}px;height:${z}px;font-size:${z * .5}px;--c:${pick(MAU.slice(0, 5))}`; el.innerHTML = nhan(q, i); f.append(el);
        a[i] = { el, z, x: W + z + (doi2 ? lan >> 1 : lan % 2) * z * 1.15, x1: doi2 ? W * (.57 + (lan >> 1) * .24) + lan % 2 * z * .2 : W * .62 + lan % 2 * Math.min(W * .17, z * 1.15), y: tren + buoc * (doi2 ? lan % 2 : lan), k: Math.random() * 6, vao: 1 }; return a;
      }, []);
      vua(g.els.map(e => e.el), .8, .62); tgt = null; home0 = g.p || [-999, -999]; if (!g.p) home0 = [-999, -999];
    };
    g.dung = i => { const e = g.els[i]; burst(e.x, e.y, "keo", 26); e.el.remove(); g.doan++; head.classList.remove("an"); void head.offsetWidth; head.classList.add("an"); g.els.forEach((o, k) => { if (k !== i && !o.gone) o.bo = 1; }); };
    g.sai = i => { const e = g.els[i]; burst(e.x, e.y, "nuoc", 24); e.el.remove(); head.classList.add("dau2"); later(() => head.classList.remove("dau2"), 700); me.vx = -500; };
    loop((dt, t) => {
      const top = (R.top || 200) + 20;
      if (Object.keys(keys).length) { tgt = [me.x + ((keys.ArrowRight || 0) - (keys.ArrowLeft || 0)) * 160, me.y + ((keys.ArrowDown || 0) - (keys.ArrowUp || 0)) * 160]; }
      const T = home0 || !tgt ? [W * .2, top + (H - top) * .5 + Math.sin(t * 1.6) * 40] : tgt;
      const tx = Math.max(S * .5, Math.min(W - S * .4, T[0])), ty = Math.max(top, Math.min(H - S * .5, T[1])), dx = tx - me.x, dy = ty - me.y, d = Math.hypot(dx, dy) || 1, v = Math.min(d * 6, W * .75);
      me.vx += (dx / d * v - me.vx) * Math.min(1, dt * 9); me.vy += (dy / d * v - me.vy) * Math.min(1, dt * 9); me.x += me.vx * dt; me.y += me.vy * dt;
      head.style.transform = `translate(${me.x - S * .68}px,${me.y - S * .58}px) rotate(${Math.max(-24, Math.min(24, me.vy * .045))}deg)`;
      // mỗi câu đúng có thêm một dê bạn bay theo sau
      back.setTransform(DPR, 0, 0, DPR, 0, 0); back.clearRect(0, 0, W, H); const sg = [], gapx = S * .6;
      let px = me.x - S * .34, py = me.y + S * .1;
      for (let k = 0; k < g.doan; k++) { // dê sau bám theo dê trước, gió đẩy về sau
        const s = than[k] || (than[k] = [px - gapx, py]); s[0] -= W * .5 * dt; s[1] += Math.sin(t * 4 - k * .9) * 46 * dt;
        const ex = s[0] - px, ey = s[1] - py, l = Math.hypot(ex, ey) || 1; s[0] = px + ex / l * gapx; s[1] = py + ey / l * gapx; [px, py] = s; sg.push([px, py, k]);
      }
      sg.reverse().forEach(([x, y, k]) => { const im = ban2[k % 3], c = S * .72; if (im.complete && im.naturalWidth) back.drawImage(im, x - c / 2, y - c / 2, c, c); });
      g.els.forEach((o, i) => {
        if (o.gone) return;
        if (o.vao) { o.x += (o.x1 - o.x) * Math.min(1, dt * 4); if (o.x - o.x1 < 6) o.vao = 0; } else o.x -= W * (o.bo ? -1.2 : .022) * dt;
        const yy = o.y + Math.sin(t * 2 + o.k) * 8; o.el.style.transform = `translate(${o.x - o.z / 2}px,${yy - o.z / 2}px)`;
        if (o.x < -o.z) { o.x = W + o.z; o.vao = 1; }
        if (!R.lock && !home0 && Math.hypot(o.x - me.x - S * .15, yy - me.y) < o.z * .42 + S * .24 && (Object.keys(keys).length || (tgt && Math.hypot(tgt[0] - o.x, tgt[1] - yy) < o.z * .7))) trungDap(i);
      });
      // kẹo bay
      if ((cT -= dt) < 0 && given < 4) { cT = 1.3; given++; const c = document.createElement("div"); c.className = "kk"; c.innerHTML = I.keo; f.append(c); candies.push({ el: c, x: W + 30, y: top + Math.random() * (H - top - 60), k: Math.random() * 6 }); }
      candies = candies.filter(c => { c.x -= W * .2 * dt; const y = c.y + Math.sin(t * 3 + c.k) * 14; c.el.style.transform = `translate(${c.x - 22}px,${y - 15}px)`; if (Math.hypot(c.x - me.x, y - me.y) < S * .55) { R.keo++; keoHud(); SFX.keo(); burst(c.x, y, "keo", 5); c.el.remove(); return false; } if (c.x < -40) { c.el.remove(); return false; } return true; });
    });
    return g;
  },
  /* Đập niêu */
  nieu() {
    const f = $(".field"); f.innerHTML = `<div class="sao"></div><div class="cho"></div><div class="be" style="left:50%">${nguoi("#e83e8c", "#2b1a52", "#ffd2a6", true, "gay")}<div class="gay"></div></div>`;
    const be = $(".be"), g = { els: [] };
    g.bay = q => {
      const n = q.options.length, hai = W < 620 && n > 2, cot = hai ? 2 : n, cho = H - R.top - be.offsetHeight * .8 - 44, z = Math.min(W * .94 / cot * .92, cho / (hai ? 1.9 : 1.08), 400), y0 = R.top + 4;
      $(".sao").style.top = y0 + "px"; const c = $(".cho"); c.style.cssText = `position:absolute;left:0;right:0;top:${y0 + 18}px`;
      c.innerHTML = q.options.map((_, i) => { const day = hai ? (i < 2 ? 14 : z + 22) : 12 + (i % 2) * z * .16, x = (4 + 92 * (i % cot + .5) / cot) + (hai && i > 1 ? (i % 2 ? 1 : -1) * 0 : 0); return `<div class="treo" style="left:${x}%;z-index:${hai && i < 2 ? 2 : 1}"><span class="day" style="height:${day + 14}px"></span><button class="dap" style="top:${day}px;width:${z}px;font-size:${z * .4}px">${nieu}${nhan(q, i)}</button></div>`; }).join("");
      vua($$(".treo .dap"), .72, .56); g.els = $$(".treo").map((el, i) => { $(".dap", el).onclick = () => vung(i); return { el }; });
    };
    let ban = false; const vung = i => { if (R.lock || ban || g.els[i].gone) return; ban = true; const [x] = giua($(".dap", g.els[i].el)); be.style.left = x + "px"; be.classList.remove("danh"); void be.offsetWidth; be.classList.add("danh"); later(() => { ban = false; trungDap(i); }, 190); };
    const vo = (i, k, n) => { const e = g.els[i].el, [x, y] = giua($(".dap", e)); e.classList.add("vo"); burst(x, y, "manh", 16); burst(x, y, k, n); SFX.vo(); };
    g.dung = i => vo(i, "keo", 34); g.sai = i => { vo(i, "nuoc", 40); SFX.nuoc(); };
    return g;
  },
  /* Câu cá */
  ca() {
    const f = $(".field"); f.innerHTML = `<div class="cuoc"></div><div class="cau" style="left:50%">${meoCau}</div><div class="ho"></div>`; const g = { els: [] }, cau = $(".cau"), cuoc = $(".cuoc"); let mat = 0, ban = false;
    const mau = [["#ff9d1c", "#ff4b3e"], ["#ff8fc4", "#e83e8c"], ["#8be36b", "#17b890"], ["#c79bff", "#8a4be0"]];
    const dat = () => { const bw = cau.offsetWidth; mat = Math.max(R.top + bw * .6, H * .36); const s = Math.max(W / 1600, H / 900); mat = Math.max(mat, H - 900 * s + 345 * s); cau.style.top = mat - bw * .56 + "px"; };
    g.bay = q => {
      dat(); const n = q.options.length, doi2 = W > 700 && n > 2, hg = doi2 ? 2 : n, cao = (H - mat - 60) / hg, z = Math.min(cao * (doi2 ? 1.5 : 2.1), W * (doi2 ? .27 : .44), 560); $(".ho").innerHTML = "";
      g.els = shuffle([...Array(n).keys()]).reduce((a, lan, i) => { const el = document.createElement("button"); el.className = "dap con"; el.style.cssText = `width:${z}px;font-size:${z * .3}px`; el.innerHTML = `<span class="xoay">${ca(...mau[i % 4])}</span>${nhan(q, i)}`; const v = (lan % 2 ? 1 : -1) * W * (.045 + Math.random() * .03); $(".ho").append(el); el.onclick = () => tha(i); a[i] = { el, z, h: z * .65, a: doi2 ? (lan >> 1) * W / 2 : 0, b: doi2 ? ((lan >> 1) + 1) * W / 2 : W, x: doi2 ? W * (.25 + (lan >> 1) * .5) : W * (.25 + .5 * Math.random()), y: mat + 24 + cao * ((doi2 ? lan % 2 : lan) + .5), v, k: lan }; return a; }, []);
      vua(g.els.map(e => e.el), .56, .5);
    };
    const tha = i => { const o = g.els[i]; if (R.lock || ban || o.gone) return; ban = true; o.giu = 1; cau.style.left = o.x - cau.offsetWidth * .9 + "px"; const y0 = mat - cau.offsetWidth * .5; cuoc.style.cssText = `left:${o.x}px;top:${y0}px;height:0;transition:height .22s`; later(() => cuoc.style.height = o.y - y0 + "px", 20); SFX.nuoc(); later(() => { ban = false; trungDap(i); }, 270); };
    g.dung = i => { const o = g.els[i]; o.len = 1; cuoc.style.height = 0; later(() => burst(o.x, mat, "nuoc", 36), 200); later(() => burst(o.x, mat - 40, "keo", 24), 420); };
    g.sai = i => { const o = g.els[i]; burst(o.x, o.y, "nuoc", 20); o.giu = 0; o.v *= 5; o.el.classList.add("so"); cuoc.style.height = 0; };
    loop((dt, t) => g.els.forEach(o => {
      if (o.len) o.y += (mat - 120 - o.y) * Math.min(1, dt * 4); else if (!o.giu) { o.x += o.v * dt; if (o.x < o.a + o.z * .5 && o.v < 0 || o.x > o.b - o.z * .5 && o.v > 0) { if (o.gone) { o.el.hidden = true; } o.v *= -1; } }
      o.el.style.transform = `translate(${o.x - o.z / 2}px,${o.y - o.h / 2 + Math.sin(t * 2 + o.k) * 7}px) rotate(${o.len ? 60 : 0}deg)`; $(".xoay", o.el).style.transform = `scaleX(${o.v > 0 ? -1 : 1})`;
    }));
    return g;
  },
  /* Đua thuyền: chia tổ, hoặc một mình đua với hai thuyền máy */
  thuyen() {
    const mot = R.nT === 1, n = mot ? 3 : R.nT, f = $(".field"), g = { els: [] }, tong = mot ? R.qs.length : R.qs.length / R.nT, vt = Array(n).fill(0); let zb = 100, w = 0;
    f.innerHTML = `<div class="duong"></div><div class="dich"></div><div class="trongs"></div>`;
    $(".duong").innerHTML = Array.from({ length: n }, (_, i) => `<div class="lan"><div class="ghe ${mot && i ? "muot" : ""}">${thuyen(mot ? ["#ff4b3e", "#8a7fa8", "#6b8f9c"][i] : MAUTO[i], mot ? ["", "2", "3"][i] || "1" : i + 1)}</div></div>`).join("");
    const ve = i => { const b = $$(".ghe")[i]; b.style.width = w + "px"; b.style.transform = `translateX(${W * .02 + (W * .95 - w * .98 - W * .02 - 20) * Math.min(1, vt[i])}px)`; };
    g.bay = q => {
      const k = q.options.length; zb = Math.min((W - 40) / k * .86, H * .235, 280); $(".trongs").innerHTML = q.options.map((_, i) => `<button class="dap trong" style="width:${zb}px;height:${zb}px;font-size:${zb * .5}px">${nhan(q, i)}</button>`).join("");
      vua($$(".trong"), .72, .6); g.els = $$(".trong").map((el, i) => { el.onclick = () => { SFX.trong(); trungDap(i); }; return { el }; });
      const s = Math.max(W / 1600, H / 900), y0 = Math.max(R.top, H - 900 * s + 352 * s), y1 = H - zb - 62, h = Math.max(46, (y1 - y0) / n); w = Math.min(h * 3, W * .36, 330); R.day = zb + 58;
      $$(".lan").forEach((l, i) => l.style.cssText = `top:${y0 + i * h}px;height:${h}px;z-index:${i}`); $(".dich").style.cssText = `top:${y0}px;height:${h * n}px`; vt.forEach((_, i) => ve(i));
      $$(".ghe").forEach((b, i) => b.style.opacity = !mot && i !== to() ? .8 : 1);
    };
    g.dung = i => { g.els[i].el.classList.add("dung"); const t = mot ? 0 : to(); vt[t] = Math.min(1, vt[t] + (R.miss && !mot ? .55 : 1) / tong); ve(t); const b = $$(".ghe")[t].getBoundingClientRect(); burst(b.left + 20, b.bottom - 14, "nuoc", 34); SFX.nuoc(); };
    g.sai = i => g.els[i].el.classList.add("sai");
    g.vt = vt;
    if (mot) { const v = [0, .0105 + Math.random() * .002, .0085 + Math.random() * .002]; loop(dt => { if (R.lock) return; for (const i of [1, 2]) { const hon = vt[i] - vt[0]; vt[i] = Math.min(.97, vt[i] + v[i] * (hon > .12 ? .15 : hon < -.25 ? 1.8 : 1) * dt); if (w) ve(i); } }); }
    return g;
  },
  /* Đấu Chằn Tinh */
  quai() {
    const f = $(".field"), g = { els: [] }, tong = R.qs.length; let mau = tong;
    f.innerHTML = `<div class="hiep">${deFull()}</div><div class="quai"><div class="mau"><i></i></div><div class="lac">${quai}</div></div><div class="trongs"></div>`;
    const q0 = $(".quai"), h0 = $(".hiep"), lac = $(".lac");
    g.bay = q => {
      const zb = nutTron(g, q, "lua"), day = zb + 62, cao = H - R.top - day - 10, qw = Math.min(cao * .98, W * .44, 520), hw = Math.min(cao * .82, W * .34, 420); R.day = day;
      q0.style.cssText = `width:${qw}px;right:${W * .04}px;bottom:${day - 14}px`; h0.style.cssText = `width:${hw}px;left:${W * .05}px;bottom:${day - 14}px`; q0.classList.remove("dau3");
    };
    g.dung = i => {
      g.els[i].el.classList.add("dung"); const [x0, y0] = giua(h0), [x1, y1] = giua(lac), z = h0.offsetWidth; h0.classList.remove("phun"); void h0.offsetWidth; h0.classList.add("phun");
      nem('<div class="hoacau"></div>', x0 + z * .2, y0 - z * .25, x1, y1, z * .42, 420, 60, () => { mau--; $(".mau i").style.width = mau / tong * 100 + "%"; q0.classList.add("dau3"); burst(x1, y1, "giay", 46); burst(x1, y1, "phao", 30); SFX.vo(); });
    };
    g.sai = i => {
      g.els[i].el.classList.add("sai"); const [x0, y0] = giua(lac), x = W * (.25 + Math.random() * .4), y = R.top + (H - R.top) * .3;
      nem('<div class="bun"></div>', x0, y0, x, y, W * .06, 380, 120, () => { SFX.nuoc(); const b = document.createElement("div"); b.className = "vetbun"; b.style.cssText = `left:${x}px;top:${y}px`; b.innerHTML = `<svg viewBox="0 0 300 260"><path d="M150 30C190 0 220 40 212 66 260 40 300 90 262 126 300 160 250 210 214 188 210 250 150 250 142 206 110 250 50 220 72 176 10 180 6 120 54 110 20 60 80 20 112 58 112 30 130 20 150 30Z" fill="#7a4a1e" stroke="${INK}" stroke-width="6"/><circle cx="110" cy="100" r="14" fill="#a26a35"/><circle cx="190" cy="140" r="18" fill="#a26a35"/></svg>`; f.append(b); later(() => b.remove(), 2200); });
    };
    g.xong = het => { q0.classList.add("chay"); khen("Chằn Tinh thua rồi!"); SFX.het(); burst(W * .75, H * .45, "keo", 60); later(het, 2100); };
    return g;
  },
  /* Ếch qua ao */
  ech() {
    const f = $(".field"), g = { els: [] }; f.innerHTML = `<div class="nen lachinh">${laSen("#4cc96f", "#23994e")}</div><div class="hangla"></div><div class="nen ech"><div class="nhun">${ech}</div></div>`;
    const e = $(".ech"), nh = $(".nhun"), base = $(".lachinh"); let zb = 150, b0 = [0, 0];
    const dat = (el, x, y) => el.style.transform = `translate(${x}px,${y}px)`, nhay = (x, y) => { dat(e, x, y); nh.classList.remove("nhay"); void nh.offsetWidth; nh.classList.add("nhay"); fx(() => note(260, 0, .22, "sine", .3, 620))(); };
    g.bay = q => {
      const n = q.options.length, hai = W < 620 && n > 2, cot = hai ? 2 : n, cho = H - R.top; zb = Math.min(cho * .34, W * .3, 230); const z = Math.min(W / cot * .93, (cho - zb * .86 - 20) / (hai ? 1.7 : .98), 460);
      b0 = [W / 2, H - zb * .52 - 14]; e.style.width = zb * .8 + "px"; base.style.width = zb * 1.25 + "px"; e.style.transition = base.style.transition = "none"; dat(base, ...b0); dat(e, b0[0], b0[1] - zb * .12); void e.offsetWidth; e.style.transition = "";
      $(".hangla").innerHTML = q.options.map((_, i) => `<button class="dap la nen" style="width:${z}px">${laSen()}${nhan(q, i)}</button>`).join("");
      g.els = $$(".la").map((el, i) => { const x = W * (i % cot + .5) / cot, y = R.top + z * .43 + (hai ? Math.floor(i / 2) * z * .84 : 0); dat(el, x, y); el.animate([{ transform: `translate(${x}px,-300px)` }, { transform: `translate(${x}px,${y}px)` }], { duration: 480, delay: i * 60, easing: "cubic-bezier(.2,1.2,.5,1)", fill: "backwards" }); el.onclick = () => trungDap(i); return { el, x, y }; });
      vua($$(".la"), .6, .5); g.ban = false;
    };
    g.dung = i => { const o = g.els[i]; nhay(o.x, o.y - zb * .1); later(() => burst(o.x, o.y, "keo", 30), 380); later(() => { g.els.forEach((p, k) => { p.el.style.transition = "transform .55s,opacity .55s"; if (k === i) dat(p.el, ...b0); else { dat(p.el, p.x, H + 300); p.el.style.opacity = 0; } }); e.style.transition = "transform .55s"; dat(e, b0[0], b0[1] - zb * .12); }, 900); };
    g.sai = i => { const o = g.els[i]; g.ban = true; nhay(o.x, o.y - zb * .1); later(() => { o.el.classList.add("chim"); burst(o.x, o.y, "nuoc", 44); SFX.nuoc(); }, 400); later(() => nhay(b0[0], b0[1] - zb * .12), 620); later(() => g.ban = false, 1050); };
    return g;
  },
  /* Tháp bánh chưng */
  banh() {
    const f = $(".field"), g = { els: [] }, thap = [0]; let bw = 200, bh = 70, dat = 0, treo = null, xong = null, x = 0, y = 0, tam = 0;
    f.innerHTML = `<div class="thap"><div class="mam"></div></div><div class="moc"><span></span><div>${banhC}</div></div><div class="trongs"></div>`;
    const T = $(".thap"), M = $(".moc");
    const cam = () => { const vis = Math.max(1, Math.floor((dat - R.top - bh * 1.9) / bh)); T.style.transform = `translate(${W / 2 - thap[thap.length - 1]}px,${dat + Math.max(0, thap.length - 1 - vis) * bh}px)`; };
    const ve = () => { $$(".banh", T).forEach(b => b.remove()); thap.slice(1).forEach((x, k) => { const d = document.createElement("div"); d.className = "banh"; d.style.cssText = `width:${bw}px;height:${bh}px;left:${x - bw / 2}px;top:${-(k + 1) * bh}px`; d.innerHTML = banhC; T.append(d); }); cam(); };
    g.cao = () => thap.length - 1;
    g.bay = q => { const zb = nutTron(g, q, "mam2"); $(".trongs").classList.remove("mo"); dat = H - zb - 76; R.day = zb + 58; bh = Math.min((dat - R.top) / 3.6, W * .15, 110); const cu = bw; bw = bh * 2.6; for (let k = 1; k < thap.length; k++) thap[k] *= bw / cu; $(".mam").style.cssText = `width:${bw * 1.5}px;margin-left:${-bw * .75}px`; M.style.width = bw + "px"; M.style.top = R.top - 8 + "px"; $("div", M).style.height = bh + "px"; M.hidden = true; ve(); };
    g.dung = i => g.els[i].el.classList.add("dung"); g.sai = i => g.els[i].el.classList.add("sai");
    g.sau = tiepTuc => { later(() => { $(".trongs").classList.add("mo"); M.hidden = false; tam = 0; treo = "lac"; xong = tiepTuc; toast("Chạm vào màn hình để thả bánh!"); }, 750); later(() => treo === "lac" && g.tha(), 10500); };
    g.tha = () => {
      if (treo !== "lac") return; treo = "roi"; $(".nhac")?.remove(); const len = x - W / 2, trat = Math.abs(len) > bw * .68; const vis = Math.max(1, Math.floor((dat - R.top - bh * 1.9) / bh)), dinhT = dat - Math.min(thap.length - 1, vis) * bh - bh, y0 = R.top - 8 + $("span", M).offsetHeight;
      const d = $("div", M), a = d.animate([{ transform: "none" }, { transform: `translateY(${(trat ? H : dinhT) - y0}px) rotate(${trat ? 50 * Math.sign(len) : 0}deg)` }], { duration: trat ? 700 : 330, easing: "cubic-bezier(.6,0,1,.7)", fill: "forwards" });
      later(() => { a.cancel(); M.hidden = true; treo = null; const X = x; if (trat) { khen("Trượt rồi!"); SFX.sai(); } else { const s = thap[thap.length - 1] + len; thap.push(s); ve(); T.classList.remove("nay"); SFX.trong(); burst(X, dinhT + bh, "giay", 18); if (Math.abs(len) < bw * .12) { R.keo++; keoHud(); khen("Hoàn hảo!"); burst(X, dinhT, "keo", 30); SFX.dung(3); } else khen(`${g.cao()} tầng!`); } later(xong, 1100); }, trat ? 700 : 330);
    };
    $(".game").addEventListener("pointerdown", e => { if (!e.target.closest(".hud,.goi")) g.tha(); });
    loop(dt => { if (treo === "lac") { tam += dt; x = W / 2 + Math.sin(tam * 1.9) * Math.min(W * .5 - bw * .5, bw * 1.5); } if (treo) M.style.transform = `translateX(${x - bw / 2}px)`; });
    return g;
  }
};
// hàng nút tròn dưới đáy màn hình, trả về cỡ nút
function nutTron(g, q, lop, zb0) {
  const k = q.options.length, zb = zb0 || Math.min((W - 30) / k * .88, H * .235, 280);
  $(".trongs").innerHTML = q.options.map((_, i) => `<button class="dap trong ${lop}" style="width:${zb}px;height:${zb}px">${nhan(q, i)}</button>`).join("");
  vua($$(".trong"), .72, .6); g.els = $$(".trong").map((el, i) => { el.onclick = () => { SFX.trong(); trungDap(i); }; return { el }; }); return zb;
}
function nem(html, x0, y0, x1, y1, z, ms, cong, xong) {
  const d = document.createElement("div"); d.className = "nem"; d.style.cssText = `width:${z}px;height:${z}px`; d.innerHTML = html; $(".field").append(d); const p = (x, y, s) => ({ transform: `translate(${x - z / 2}px,${y - z / 2}px) scale(${s})` });
  d.animate([p(x0, y0, .4), p((x0 + x1) / 2, (y0 + y1) / 2 - cong, 1.1), p(x1, y1, 1)], { duration: ms, fill: "forwards", easing: "ease-in" }); later(() => { d.remove(); xong(); }, ms);
}

/* ---------- Lật thẻ: tìm cặp câu hỏi và đáp án ---------- */
const LAT = ["dem", "hinh", "cong10", "chuc", "cong100", "gio", "amdau", "dauthanh", "van", "doctu"];
function latThe(bai, lop) {
  const nT = lop ? store.soTo : 1; R = { g: "lat", bai, lop, nT, rieng: true, luot: 0, i: 0, lan: 0, timers: [], log: [], keo: 0, diem: Array(nT).fill(0), lock: true, called: [] };
  const cap = [], a = new Set(), v = new Set(), rieng = !BAI[bai], src = rieng ? taoBo(bai, 60) : null;
  for (let k = 0; k < 600 && cap.length < 6; k++) { const q = rieng ? src[k] : BAI[bai].tao(); if (!q) break; if (q.kl) continue; const mat1 = q.visual || (rieng ? esc(q.ask) : ""), d = String(q.raw[q.answer]); if (!mat1 || a.has(d) || v.has(mat1)) continue; a.add(d); v.add(mat1); cap.push([mat1, q.options[q.answer], q]); }
  const the = shuffle(cap.flatMap((c, k) => [[k, c[0], 0], [k, c[1], 1]])), dung = W < H, cot = dung ? 3 : the.length > 8 ? 4 : Math.ceil(the.length / 2), hang = Math.ceil(the.length / cot);
  app.innerHTML = `<div class="game g-lat">${CANH.chieu()}${hudHTML()}<div class="luoi" style="grid-template-columns:repeat(${cot},1fr);grid-template-rows:repeat(${hang},minmax(0,1fr))">${the.map(([k, h, d], i) => `<button class="the" data-i="${i}" aria-label="Thẻ ${i + 1}"><span class="lung">${deDau("")}</span><span class="matthe ${d ? "da" : ""}"><span class="nhan">${h}</span></span></button>`).join("")}</div></div>`;
  size(); gan(); $(".say").hidden = true; bangTo(); const els = $$(".the"); $$(".matthe").forEach(m => vua([m], .84, .78)); let mo = [], con = cap.length;
  const lat = i => {
    const e = els[i]; if (R.lock || e.classList.contains("mo")) return; e.classList.add("mo"); SFX.bam(); mo.push(i); if (mo.length < 2) return; R.lock = true; R.lan++;
    const [p, q] = mo; mo = [];
    if (the[p][0] === the[q][0]) later(() => { [p, q].forEach(k => { els[k].classList.add("xong"); burst(...giua(els[k]), "keo", 18); }); R.keo += 2; R.diem[to()] += 2; keoHud(); bangTo(); SFX.dung(R.keo / 2); khen(pick(KHEN)); con--; later(() => giai(cap[the[p][0]][2], () => { if (con) { R.lock = false; return; } R.sao = R.lan <= cap.length * 1.7 ? 3 : R.lan <= cap.length * 2.6 ? 2 : 1; later(ketThuc, 500); }), 1100); }, 520);
    else later(() => { [p, q].forEach(k => els[k].classList.remove("mo")); SFX.sai(); R.i++; bangTo(); R.lock = false; }, 1500);
  };
  els.forEach((e, i) => { e.onclick = () => lat(i); e.classList.add("mo"); });
  R.day = H - 74; toast("Nhớ kĩ nhé!", 4300); later(() => { els.forEach(e => e.classList.remove("mo")); R.lock = false; SFX.trong(); }, 4500);
}

/* ---------- Rung chuông: cả lớp giơ bảng con ---------- */
function rungChuong(bai, lop) {
  const nT = lop ? store.soTo : 1; R = { g: "chuong", bai, lop, nT, rieng: true, i: -1, timers: [], log: [], keo: 0, diem: Array(nT).fill(0), qs: taoBo(bai, 10) };
  app.innerHTML = `<div class="game g-chuong">${CANH.vang()}${hudHTML()}<div class="rc"><div class="de2"></div><div class="os2"></div><div class="hang dieu"></div></div><div class="thanh"><i style="width:0"></i></div></div>`;
  size(); gan(); $(".say").onclick = () => speak(cur().say || cur().ask); let giay = 0, nhipG = 0;
  const hien = () => { // hiện đáp án
    if (R.lock) return; R.lock = true; nhipG++; const q = cur(); $$(".o2").forEach((e, i) => { e.classList.add(i === q.answer ? "dung" : "mo2"); }); const b = $(".de2 .blank"); if (b) { b.innerHTML = q.fill; b.classList.add("ok"); }
    [0, .3, .6].forEach(t => fx(() => { note(1047, t, .9, "sine", .28); note(2093, t, .5, "sine", .1); })()); $(".chuong")?.classList.add("reo"); burst(W / 2, H * .5, "giay", 60);
    const cuoi = R.i === R.qs.length - 1;
    $(".dieu").innerHTML = `${lop && nT > 1 ? R.diem.map((_, i) => `<button class="btn cong" style="--c:${MAUTO[i]}" data-t="${i}">Tổ ${i + 1} +1</button>`).join("") : ""}<button class="btn big" id="sau">${cuoi ? "Xem kết quả" : "Câu tiếp theo"}</button>`;
    $$(".cong").forEach(c => c.onclick = () => { R.diem[+c.dataset.t]++; c.disabled = true; bangTo(); $$(".toi span").forEach(x => x.classList.add("on")); SFX.keo(); burst(...giua(c), "keo", 12); });
    $("#sau").onclick = ra; const i0 = R.i; later(() => { if (R.i === i0) giai(q, () => $("#sau")?.focus({ preventScroll: true })); }, 1700);
  };
  const chon = i => { const q = cur(), e = $$(".o2")[i]; if (lop || R.lock || !e || e.disabled) return; if (i !== q.answer) { e.disabled = true; R.miss++; SFX.sai(); return toast(q.hint.startsWith("<") ? q.hint : esc(q.hint), 4500); } $(".nhac")?.remove(); R.keo += R.miss ? 1 : 2; R.log.push({ ok: !R.miss, q }); keoHud(); khen(pick(KHEN)); hien(); };
  R.phim = k => { const i = "1234".indexOf(k); if (i >= 0) chon(i); };
  const ra = () => {
    if (++R.i >= R.qs.length) return ketThuc(); R.lock = false; R.miss = 0; const q = cur(), n = ++nhipG; $(".thanh i").style.width = R.i / R.qs.length * 100 + "%";
    $(".de2").innerHTML = `<div class="ask">${esc(q.ask)}</div><div class="visual">${q.visual}</div>`; $(".os2").innerHTML = q.options.map((_, i) => `<button class="o2" style="--c:${MAUTO[i]}"><b>${"ABCD"[i]}</b><span class="o3">${nhan(q, i)}</span></button>`).join("");
    vua($$(".o3"), .94, .84); $$(".o2").forEach((e, i) => e.onclick = () => chon(i)); bangTo(); $$(".toi span").forEach(x => x.classList.add("on"));
    $(".dieu").innerHTML = lop ? `<button class="chuong" aria-label="Rung chuông, hiện đáp án">${chuong}<b class="chu">20</b></button>` : ""; if (store.tuDoc) speak(q.say || q.ask);
    if (lop) { $(".chuong").onclick = hien; giay = 20; const d = () => { if (n !== nhipG || R.lock) return; giay--; $(".chuong b").textContent = giay; if (giay <= 0) return hien(); if (giay <= 5) fx(() => note(880, 0, .1, "square", .07))(); later(d, 1000); }; later(d, 1000); }
  };
  ra(); if (lop) { R.day = H - 74; toast("Viết vào bảng con nhé!", 4200); R.day = 0; }
}

/* ---------- Kéo co: hai đội cùng trả lời một lúc ---------- */
function keoCo(bai, lop) {
  R = { g: "keoco", bai, lop, nT: 2, timers: [], log: [], keo: 0, pos: 0, t: 150, lock: true };
  const LEN = 5, ben = [0, 1].map(k => ({ k, qs: taoBo(bai, 40, true), i: -1, dung: 0, khoa: false })), ten = lop ? DOI : ["Đội của con", "Đội máy"];
  app.innerHTML = `<div class="game g-keoco">${CANH.truong()}${hudHTML()}<div class="san"></div><div class="hai">${ben.map(b => `<div class="nua ${b.k ? "p" : "t"}"><div class="de"></div><div class="os"></div><div class="cho">${ten[b.k]}</div></div>`).join("")}</div><div class="thanh" hidden><i></i></div></div>`;
  size(); gan(); $(".toi").innerHTML = `<b class="gio chu">150</b>`; $(".say").hidden = true;
  const xep = () => {
    const nh = $(".hai").offsetHeight, cao = Math.min(H - nh - 80, 260), z = Math.min(cao * .5, W * .1, 120), y = H - nh - z * 1.62; R.buoc = Math.min(W * .045, 60);
    if (!$(".doi")) {
      const nv = [["#ff4b3e", "#2b1a52", 0], ["#ff7a2f", "#5a2d12", 1], ["#ffc933", "#2b1a52", 0]], nx = [["#2cb5f5", "#5a2d12", 1], ["#17b890", "#2b1a52", 0], ["#8a4be0", "#2b1a52", 1]], tt = (a, i, s) => `<div class="nv ${s}" data-i="${i}">${nguoi(a[0], a[1], "#ffd2a6", a[2], "day")}</div>`;
      $(".san").innerHTML = `<div class="vach v0"></div><div class="vach v1"></div><div class="doi"><div class="thung"></div>${nv.map((a, i) => tt(a, i, "t")).join("")}${nx.map((a, i) => tt(a, i, "p")).join("")}<div class="co"></div></div>`;
    }
    const s = $(".san"); s.style.top = y + "px"; $(".thung").style.cssText = `left:${-z * 3.7}px;width:${z * 7.4}px;top:${z * .92}px`; $(".co").style.top = z * .86 + "px";
    $$(".nv").forEach(n => { const i = +n.dataset.i, p = n.classList.contains("p"); n.style.width = z + "px"; n.style.left = (p ? z * (.75 + i * .95) : -z * (1.75 + i * .95)) + "px"; });
    [-1, 1].forEach((d, i) => $(".v" + i).style.cssText = `left:${W / 2 + d * R.buoc * LEN}px;top:${z * .5}px;height:${z * 1.1}px`);
  };
  const keo = d => { R.pos += d; const o = $(".doi"); o.style.transform = `translateX(${R.pos * R.buoc}px)`; o.classList.remove("giat"); void o.offsetWidth; o.classList.add("giat"); SFX.trong(); burst(W / 2 + R.pos * R.buoc, o.getBoundingClientRect().top + 90, "giay", 18); if (Math.abs(R.pos) >= LEN) het(); };
  const ra = b => {
    b.i++; b.miss = 0; b.khoa = false; const q = b.q = b.qs[b.i % b.qs.length], n = $(b.k ? ".nua.p" : ".nua.t"), may = !lop && b.k;
    $(".de", n).innerHTML = `<div class="ask">${esc(q.ask)}</div><div class="visual">${q.visual}</div>`;
    $(".os", n).innerHTML = q.options.map((_, i) => `<button class="nut" ${may ? "disabled" : ""}>${nhan(q, i)}</button>`).join("");
    if (!may) $$(".nut", n).forEach((e, i) => e.onclick = () => bam(b, i));
    vua($$(".nut", n), .76, .8); xep();
  };
  const bam = (b, i) => {
    if (R.lock || b.khoa) return; const n = $(b.k ? ".nua.p" : ".nua.t"), e = $$(".nut", n)[i]; if (!e || (e.disabled && (lop || !b.k))) return;
    if (i === b.q.answer) { b.khoa = true; b.dung++; R.log.push({ ok: !b.miss, q: b.q, k: b.k }); e.style.background = "#3ddc97"; const bl = $(".blank", n); if (bl) { bl.innerHTML = b.q.fill; bl.classList.add("ok"); } SFX.dung(b.dung); keo(b.k ? 1 : -1); if (!R.lock) giaiNho(b.q, n, () => R.lock || ra(b)); }
    else { b.miss++; b.khoa = true; e.disabled = true; SFX.sai(); n.classList.add("choang"); $(".cho", n).textContent = "Chưa đúng, đợi một chút!"; later(() => { b.khoa = false; n.classList.remove("choang"); $(".cho", n).textContent = ten[b.k]; }, 1600); }
  };
  R.phim = k => { const a = "1234".indexOf(k), c = "7890".indexOf(k); if (a >= 0) bam(ben[0], a); else if (c >= 0 && lop) bam(ben[1], c); };
  const het = () => { R.lock = true; const w = R.pos < 0 ? 0 : R.pos > 0 ? 1 : -1; khen(w < 0 ? "Hoà nhau!" : `${ten[w]} thắng!`); burst(W / 2, H * .4, "giay", 90); R.thang = w; R.tenDoi = ten; R.dung = ben.map(b => b.dung); R.keo = ben[0].dung * 2; later(ketThuc, 2000); };
  const may = () => { if (R.lock) return; Math.random() < .72 ? bam(ben[1], ben[1].q.answer) : 0; later(may, 4500 + Math.random() * 4000 + (R.pos > 2 ? 3500 : 0)); };
  ben.forEach(ra); addEventListener("resize", () => R?.g === "keoco" && xep()); 
  toast(lop ? "Mỗi đội một bên. Trả lời đúng để kéo dây!" : "Trả lời nhanh để kéo thắng đội máy!", 2600);
  later(() => khen("Sẵn sàng…"), 300); later(() => { khen("Kéo!"); SFX.trong(); R.lock = false; if (!lop) later(may, 6000); const d = () => { if (R.lock) return; if (--R.t <= 0) { $(".gio").textContent = 0; return het(); } $(".gio").textContent = R.t; later(d, 1000); }; later(d, 1000); }, 1500);
}

/* ---------- Kết quả ---------- */
function ketThuc() {
  const r = R, { g, bai } = r, ok = r.log.filter(x => x.ok).length, sai = [...new Set(r.log.filter(x => !x.ok).map(x => x.q.text || x.q.ask))].slice(0, 8), nhieu = r.nT > 1 && r.lop; let tieu, giua2 = "";
  const truoc = store.keo;
  if (!r.lop) { store.keo += r.keo; save(); }
  const moi = Object.values(MU).find(m => m.gia > truoc && m.gia <= store.keo);
  if (g === "keoco") tieu = r.thang < 0 ? "Hoà nhau!" : `${r.tenDoi[r.thang]} thắng!`;
  else if (nhieu) { const m = Math.max(...r.diem), w = r.diem.map((d, i) => d === m ? i + 1 : 0).filter(Boolean); tieu = w.length === r.nT ? `Cả ${r.nT} tổ cùng về nhất!` : w.length > 1 ? `Tổ ${w.join(" và ")} cùng về nhất!` : `Tổ ${w[0]} về nhất!`; giua2 = `<div class="bacthang">${r.diem.map((d, i) => `<div style="--c:${MAUTO[i]};height:${64 + 110 * d / Math.max(1, m)}px">Tổ ${i + 1}<br>${g === "co" ? `ô ${d}` : `${d} điểm`}</div>`).join("")}</div>`; }
  else if (g === "thuyen") { const h = 1 + G.vt.filter((v, i) => i && v > G.vt[0]).length; tieu = h === 1 ? "Con về nhất!" : `Con về thứ ${h === 2 ? "hai" : "ba"}!`; }
  else if (g === "quai") tieu = "Chằn Tinh chạy mất rồi!";
  else if (g === "co") tieu = G.vt[0] >= G.vt[1] ? (r.lop ? "Cả lớp thắng rồi!" : "Con thắng rồi!") : "Chằn Tinh đi nhanh hơn!";
  else if (g === "tranh") tieu = G.ten;
  else if (g === "hung") tieu = "Đầy một giỏ khế!";
  else if (g === "nemcon") tieu = "Ném còn giỏi quá!";
  else if (g === "chuot") tieu = "Giữ được kho thóc rồi!";
  else if (g === "ech") tieu = "Ếch qua ao rồi!";
  else if (g === "banh") tieu = `Tháp bánh cao ${G.cao()} tầng!`;
  else if (g === "lat") tieu = "Lật hết thẻ rồi!";
  else if (g === "chuong") tieu = r.lop ? "Cả lớp giỏi quá!" : "Con rung được chuông rồi!";
  else tieu = ok === r.log.length ? "Đúng hết rồi!" : "Hội vui quá!";
  if (!nhieu) { const n = g === "keoco" ? (r.thang === 0 ? 3 : r.thang < 0 ? 2 : 1) : r.sao ? r.sao : ok >= r.log.length * .9 ? 3 : ok >= r.log.length * .6 ? 2 : 1; giua2 = `<div class="saos" role="img" aria-label="${n} sao">${[1, 2, 3].map(k => I.sao(k <= n ? "#ffc933" : "#6b4a9c")).join("")}</div>`; }
  if (g === "keoco" && r.lop) giua2 = `<div class="bacthang">${r.dung.map((d, i) => `<div style="--c:${MAUTO[i]};height:${70 + d * 9}px">${r.tenDoi[i]}<br>${d} câu</div>`).join("")}</div>`;
  don(); nhac(false); SFX.het(); R = { timers: [], g: "ket" };
  app.innerHTML = `${CANH.hoi()}<div class="ket"><h1>${tieu}</h1>${giua2}<div class="hang"><div class="pet">${deFull()}</div>${!r.lop ? `<div><span class="keo">${I.keo}+${r.keo}</span>${moi ? `<p class="sub">Dê Con có ${moi.ten.toLowerCase()} mới!</p>` : ""}</div>` : ""}${sai.length ? `<div class="on"><h2>Nên ôn lại</h2><ul>${sai.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>` : ""}</div>
    <div class="hang"><button class="btn big" id="lai">Chơi lại</button><button class="btn w" id="khac2">Về sân hội</button></div></div>`;
  $("#lai").onclick = () => choi(g, bai); $("#khac2").onclick = home; scrollTo(0, 0);
  for (let i = 0; i < 9; i++) later(() => { burst(W * (.1 + Math.random() * .8), H * (.1 + Math.random() * .4), "phao", 60); if (i % 2) fx(() => on(0, .4, .25, 400))(); }, i * 420);
}

/* ---------- Mở trang ---------- */
function route() {
  const [k, v] = location.hash.slice(1).split("="); baiSan = null;
  if (k === "choi") baiSan = layBai(v || "");
  if (k === "bai" && v) { try { giao = sach(dec(v)); if (giao.length) baiSan = "giao"; } catch { /* link hỏng */ } }
  if (baiSan) store.che = "minh";
  home();
}
addEventListener("hashchange", route);
