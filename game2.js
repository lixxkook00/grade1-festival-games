"use strict";
/* ---------- Năm trò mới ---------- */
Object.assign(TRO, {
  hung: { ten: "Hứng khế", c: "#7ed957", canh: "vuon", huong: "Rê cái giỏ để hứng quả khế có đáp án đúng, né quả sai" },
  nemcon: { ten: "Ném còn", c: "#7b5cf0", canh: "ruong", huong: "Kéo quả còn về phía sau, ngắm theo chấm trắng rồi thả tay" },
  chuot: { ten: "Đuổi chuột", c: "#e9a93a", canh: "dong", huong: "Gõ nhanh con chuột cầm đáp án đúng" },
  tranh: { ten: "Tranh bí mật", c: "#18a5ac", canh: "phong", huong: "Trả lời đúng để mở từng ô của bức tranh" },
  co: { ten: "Thang và rắn", c: "#e83e8c", canh: "banco", huong: "Trả lời đúng để gieo xúc xắc. Gặp thang thì lên, gặp rắn thì xuống!" }
});

// khung lớn (tranh, bàn cờ) bên trái và nút đáp án bên phải; màn hình dọc thì nút nằm dưới
function boCuc(g, q, lop) {
  const T = $(".trongs"), k = q.options.length;
  if (W <= H || W < 700) { T.style.cssText = ""; const zb = nutTron(g, q, lop); R.day = zb + 58; return { x: 12, y: R.top, w: W - 24, h: H - R.top - zb - 66 }; }
  const vung = W * .4, cao = H - R.top - 40, zb = Math.min(vung / 2 * .86, cao / Math.ceil(k / 2) * .84, 330);
  T.style.cssText = `left:${W * .585}px;right:${W * .015}px;top:${R.top}px;bottom:34px;flex-wrap:wrap;align-content:center;gap:${zb * .11}px;padding:0 ${Math.max(0, (vung - zb * 2.13) / 2)}px`;
  nutTron(g, q, lop, zb); return { x: W * .025, y: R.top + 2, w: W * .55, h: H - R.top - 34 };
}
const danhDau = g => { g.dung = i => g.els[i].el.classList.add("dung"); g.sai = i => g.els[i].el.classList.add("sai"); };

Object.assign(GAME, {
  /* Hứng khế: rê giỏ hứng quả rơi */
  hung() {
    const f = $(".field"), g = { els: [] }, keys = {}, T = 4.8; f.innerHTML = `<div class="roi"></div><div class="ro"><div class="rung2">${gio}</div></div>`;
    const ro = $(".ro"); let bx = W / 2, tx = W / 2, rw = 200, t0 = 0, now = 0, ck = 6;
    const di = e => { tx = e.clientX; }; $(".game").addEventListener("pointermove", di); $(".game").addEventListener("pointerdown", di);
    const r = R, kd = e => { if (r.dead) { removeEventListener("keydown", kd); removeEventListener("keyup", ku); return; } if (e.key === "ArrowLeft" || e.key === "ArrowRight") { keys[e.key] = 1; e.preventDefault(); } }, ku = e => { delete keys[e.key]; };
    addEventListener("keydown", kd); addEventListener("keyup", ku);
    g.bay = q => {
      const n = q.options.length, z = Math.min(W * .3, (H - R.top) * .38, 340), cot = shuffle([...Array(n).keys()]), thu = shuffle([...Array(n).keys()]);
      rw = Math.min(z * 1.3, W * .36); R.day = rw * .68; ro.style.width = rw + "px"; ck = Math.max(T + .5, n * 1.6); t0 = now;
      $(".roi").innerHTML = q.options.map((_, i) => `<div class="dap khe" style="width:${z}px;height:${z}px">${khe}${nhan(q, i)}</div>`).join(""); vua($$(".khe"), .62, .46);
      g.els = $$(".khe").map((el, i) => ({ el, z, x: Math.max(z * .5, Math.min(W - z * .5, W * (cot[i] + .5) / n)), y: -z, cho: .2 + thu[i] * 1.55, k: Math.random() * 6 }));
    };
    const mat2 = (i, kieu, n) => { const o = g.els[i]; o.an = 1; o.el.remove(); burst(o.x, o.y, kieu, n); const b = $(".rung2"); b.classList.remove("nay"); void b.offsetWidth; b.classList.add("nay"); };
    g.dung = i => { mat2(i, "keo", 30); burst(bx, H - rw * .5, "giay", 30); g.els.forEach((o, k) => { if (k !== i) o.el.classList.add("mo2"); }); };
    g.sai = i => { mat2(i, "nuoc", 30); SFX.nuoc(); };
    loop((dt, t) => {
      now = t; tx += ((keys.ArrowRight || 0) - (keys.ArrowLeft || 0)) * W * .8 * dt; tx = Math.max(rw * .5, Math.min(W - rw * .5, tx)); const cu = bx; bx += (tx - bx) * Math.min(1, dt * 13);
      ro.style.transform = `translateX(${bx - rw / 2}px) rotate(${Math.max(-10, Math.min(10, (bx - cu) * .5))}deg)`; const mieng = H - rw * .54;
      g.els.forEach((o, i) => {
        if (o.an) return; const p = t - t0 - o.cho, u = p < 0 ? -1 : p % ck / T; o.y = u < 0 || u > 1 ? -o.z * 2 : R.top - o.z * .6 + u * (H - R.top + o.z * 1.2);
        o.el.style.transform = `translate(${o.x - o.z / 2}px,${o.y - o.z / 2}px) rotate(${Math.sin(t * 2 + o.k) * 9}deg)`;
        if (!R.lock && u > 0 && o.y > mieng - o.z * .15 && o.y < mieng + o.z * .3 && Math.abs(o.x - bx) < rw * .42) trungDap(i);
      });
    });
    return g;
  },
  /* Ném còn: kéo, ngắm, thả */
  nemcon() {
    const f = $(".field"), g = { els: [] }, SC = 16;
    f.innerHTML = `<div class="vongs"></div>${'<i class="cham"></i>'.repeat(SC)}<div class="nguoinem">${nguoi("#2cb5f5", "#2b1a52", "#ffd2a6", false, "gay")}</div><div class="con2">${qCon}</div>`;
    const con = $(".con2"), cham = $$(".cham"), nguoiN = $(".nguoinem"); let A = [0, 0], B = null, keo = null, v = [0, 0], cb = 60, dung = 0;
    const G0 = () => H * .75, dat = (x, y, a = 0) => con.style.transform = `translate(${x - cb / 2}px,${y - cb * .48}px) rotate(${a}deg)`;
    const ve = () => { let x = A[0], y = A[1]; cham.forEach((c, k) => { const t = (k + 1) * .055; c.hidden = !keo || Math.hypot(...v) < H * .3; x = A[0] + v[0] * t; y = A[1] + v[1] * t + G0() * t * t / 2; c.style.transform = `translate(${x}px,${y}px) scale(${1 - k * .035})`; }); };
    g.bay = q => {
      const n = q.options.length, hep = W < 620, z = hep ? W * .29 : Math.min(W / n * .86, (H - R.top) * .4, 330); R.day = H * .33; cb = Math.min(H * .1, W * .16, 110); con.style.width = cb + "px"; A = [W / 2, H * .8]; nguoiN.style.width = cb * 1.35 + "px"; nguoiN.style.left = W / 2 - cb * 1.75 + "px"; B = null; dat(...A);
      $(".vongs").innerHTML = q.options.map((_, i) => { const x = W * (i + .5) / n, y = R.top + z * .5 + 6 + i % 2 * z * (hep ? .95 : .22); return `<span class="cot" style="left:${x - 6}px;top:${y}px"></span><div class="dap vong" data-x="${x}" data-y="${y}" style="width:${z}px;height:${z}px;translate:${x - z / 2}px ${y - z / 2}px">${vongCon}${nhan(q, i)}</div>`; }).join(""); vua($$(".vong"), .54, .42);
      g.els = $$(".vong").map(el => ({ el, z, x: +el.dataset.x, y: +el.dataset.y }));
    };
    g.dung = i => { const o = g.els[i]; o.el.classList.add("quayv"); burst(o.x, o.y, "keo", 34); B = null; con.style.opacity = 0; later(() => con.style.opacity = 1, 1400); };
    g.sai = i => { const o = g.els[i]; o.el.classList.add("roiv"); burst(o.x, o.y, "nuoc", 18); B = null; dat(...A); };
    const san = $(".game");
    san.addEventListener("pointerdown", e => { if (R.lock || B || e.target.closest(".hud,.goi")) return; keo = [e.clientX, e.clientY]; v = [0, 0]; try { san.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ } });
    san.addEventListener("pointermove", e => { if (!keo) return; let dx = keo[0] - e.clientX, dy = keo[1] - e.clientY; const d = Math.hypot(dx, dy), m = H * .2; if (d > m) { dx *= m / d; dy *= m / d; } v = [dx * 9.5, dy * 9.5]; dat(A[0] - dx * .55, A[1] - dy * .55); ve(); });
    const tha = () => { if (!keo) return; keo = null; ve(); if (R.lock || Math.hypot(...v) < H * .3) { dat(...A); if (!R.lock) toast(TRO.nemcon.huong, 3000); return; } B = { x: A[0], y: A[1], vx: v[0], vy: v[1] }; $(".nhac")?.remove(); fx(() => note(300, 0, .25, "sine", .2, 760))(); };
    san.addEventListener("pointerup", tha); san.addEventListener("pointercancel", () => { keo = null; ve(); dat(...A); });
    g.ngam = () => ({ A, g: G0(), k: 9.5 });
    loop((dt, t) => {
      if (!B) { if (!keo && !R.lock) dat(A[0], A[1] + Math.sin(t * 3) * 5); return; }
      for (let s = 0; s < 3 && B; s++) {
        const h = dt / 3; B.vy += G0() * h; B.x += B.vx * h; B.y += B.vy * h; const trung = g.els.findIndex(o => !o.gone && Math.hypot(o.x - B.x, o.y - B.y) < o.z * .4 + cb * .15);
        if (trung >= 0 && !R.lock) { trungDap(trung); break; }
        if (B.y > H + 80 || B.x < -120 || B.x > W + 120) { B = null; dat(...A); toast("Trượt rồi, ném lại nhé!", 1600); }
      }
      if (B) dat(B.x, B.y, Math.atan2(B.vx, -B.vy) * 57.3);
    });
    ve(); return g;
  },
  /* Đuổi chuột khỏi kho thóc */
  chuot() {
    const f = $(".field"), g = { els: [] }; f.innerHTML = `<div class="hangs">${'<div class="lo"><i class="mieng"></i><div class="ong"></div><i class="bo"></i></div>'.repeat(6)}</div><div class="vo">${vo}</div>`;
    const lo = $$(".lo"), V = $(".vo"); let ban = 0;
    const len = (b, dau) => {
      if (b !== ban || R.lock) return; const o = shuffle(lo); let k = 0; g.els.forEach(e => { if (e.gone) return; $(".ong", o[k]).append(e.el); e.el.classList.remove("len"); later(() => { if (b === ban) { e.el.classList.add("len"); fx(() => note(500 + k * 40, 0, .1, "sine", .08, 800))(); } }, 60 + k++ * 170); });
      later(() => { if (b !== ban || R.lock) return; g.els.forEach(e => e.el.classList.remove("len")); later(() => len(b), 480); }, dau ? 5400 : 3900);
    };
    g.bay = q => {
      const doc = W < H || W < 620, cot = doc ? 2 : 3, hang = 6 / cot, cw = W / cot, ch = (H - R.top - 78) / hang, z = Math.min(cw * .8, ch * .98, 380); ban++;
      lo.forEach((l, i) => { l.style.cssText = `width:${z}px;height:${z * .96}px;left:${cw * (i % cot + .5) - z / 2}px;top:${R.top + ch * Math.floor(i / cot) + (ch - z * .96) / 2}px`; $(".ong", l).innerHTML = ""; });
      g.els = q.options.map((_, i) => { const el = document.createElement("button"); el.className = "dap chuotc"; el.style.cssText = `width:${z * .86}px;height:${z * .86}px;--z:${z * .86}px`; el.innerHTML = chuot + nhan(q, i); $(".ong", lo[i]).append(el); el.onclick = () => go(i); return { el }; });
      vua(g.els.map(e => e.el), .76, .41); const b = ban; later(() => len(b, true), 30);
    };
    const go = i => { const e = g.els[i]; if (R.lock || g.ban || e.gone || !e.el.classList.contains("len")) return; g.ban = true; const [x, y] = giua(e.el), z = e.el.offsetWidth * .8; V.style.cssText = `width:${z}px;left:${x - z * .3}px;top:${y - z * .95}px`; V.classList.remove("go"); void V.offsetWidth; V.classList.add("go"); later(() => { g.ban = false; trungDap(i); }, 170); };
    g.dung = i => { ban++; const e = g.els[i].el, [x, y] = giua(e); e.classList.add("bop"); SFX.trong(); burst(x, y - 30, "giay", 30); burst(x, y - 30, "keo", 16); g.els.forEach((o, k) => { if (k !== i) o.el.classList.remove("len"); }); };
    g.sai = i => { const e = g.els[i].el, [x, y] = giua(e); burst(x, y, "nuoc", 14); e.classList.remove("len"); fx(() => [0, .1, .2].forEach(t => note(1300, t, .08, "square", .05, 1700)))(); };
    return g;
  },
  /* Tranh bí mật */
  tranh() {
    let k = rnd(0, TRANH.length - 1); if (k === GAME.tranhCu) k = (k + 1) % TRANH.length; GAME.tranhCu = k;
    const f = $(".field"), g = { els: [], ten: TRANH[k][0] }, MT = ["#ff4b3e", "#ffb52e", "#17b890", "#2c8df5", "#e83e8c", "#8a4be0"]; let tiepTuc = null;
    f.innerHTML = `<div class="tranh"><div class="ve">${TRANH[k][1]()}</div><div class="os3">${Array.from({ length: 12 }, (_, i) => `<button class="o4" data-k="${i}" disabled style="--c:${MT[(i + Math.floor(i / 4) * 2) % 6]}" aria-label="Ô số ${i + 1}">${i + 1}</button>`).join("")}</div></div><div class="trongs"></div>`;
    const khung = $(".tranh"); danhDau(g);
    g.bay = q => { const b = boCuc(g, q, ""), w = Math.min(b.w, b.h * 1.45), h = Math.min(b.h, w / 1.2); $(".trongs").classList.remove("mo"); khung.style.cssText = `left:${b.x + (b.w - w) / 2}px;top:${b.y + (b.h - h) / 2}px;width:${w}px;height:${h}px;font-size:${h / 6}px`; };
    const mo = e => { if (!tiepTuc) return; const n = tiepTuc; tiepTuc = null; $(".nhac")?.remove(); khung.classList.remove("chon"); $$(".o4").forEach(o => o.disabled = true); burst(...giua(e), "giay", 26); SFX.keo(); e.classList.add("mo4"); later(n, 1100); };
    $$(".o4").forEach(e => e.onclick = () => mo(e));
    g.sau = n => later(() => { tiepTuc = n; const con = $$(".o4:not(.mo4)"); con.forEach(o => o.disabled = false); khung.classList.add("chon"); $(".trongs").classList.add("mo"); if (con.length === 1) return mo(con[0]); toast(R.nT > 1 ? `Tổ ${to() + 1} chọn một ô để mở!` : "Chọn một ô để mở!"); const i = R.i; later(() => { if (tiepTuc && R.i === i) mo(pick(con)); }, 12000); }, 800);
    g.xong = het => { $(".trongs").innerHTML = ""; $(".goi")?.remove(); const tr = W <= 820 ? 168 : 110; $(".panel").innerHTML = `<div class="ask">Đố con biết tranh vẽ gì?</div>`; const w = Math.min(W * .9, (H - tr - 40) * 1.45), h = Math.min(H - tr - 40, w / 1.2); khung.style.cssText = `left:${(W - w) / 2}px;top:${tr}px;width:${w}px;height:${h}px;transition:all .7s`; later(() => { $(".panel").innerHTML = `<div class="ask">${g.ten}</div>`; SFX.het(); burst(W / 2, H / 2, "giay", 80); if (store.tuDoc) speak(g.ten); }, 3200); later(het, 6200); };
    return g;
  },
  /* Thang và rắn */
  co() {
    const moi = R.qs.length / R.nT, lon = moi > 5, cot = lon ? 6 : 5, hang = lon ? 5 : 4, N = cot * hang, may = R.nT === 1, n = may ? 2 : R.nT, vt = Array(n).fill(1);
    const THANG = lon ? { 4: 15, 9: 21, 13: 24 } : { 2: 12, 8: 18 }, RAN = lon ? { 19: 7, 26: 12, 28: 17 } : { 14: 5, 19: 10 }, g = { els: [], vt, tuDiem: true };
    const o = k => { const h = Math.floor((k - 1) / cot); let c = (k - 1) % cot; if (h % 2) c = cot - 1 - c; return [c * 100 + 50, (hang - 1 - h) * 100 + 50]; };
    const thang = ([a, b]) => { const [x0, y0] = o(a), [x1, y1] = o(b), L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * 16, ny = (x1 - x0) / L * 16, bac = Math.round(L / 30), d = `M${x0 + nx} ${y0 + ny}L${x1 + nx} ${y1 + ny}M${x0 - nx} ${y0 - ny}L${x1 - nx} ${y1 - ny}` + Array.from({ length: bac }, (_, i) => { const t = (i + .5) / bac, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; return `M${x + nx} ${y + ny}L${x - nx} ${y - ny}`; }).join(""); return `<path d="${d}" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="${d}" stroke="#ffb52e" stroke-width="7" stroke-linecap="round"/>`; };
    const ran = ([a, b], i) => { const [x0, y0] = o(a), [x1, y1] = o(b), dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * 34, ny = dx / L * 34, P = t => `${x0 + dx * t} ${y0 + dy * t}`, d = `M${P(0)}Q${x0 + dx * .17 + nx} ${y0 + dy * .17 + ny} ${P(.33)}T${P(.66)}T${P(1)}`, c = ["#3fbf5a", "#e83e8c", "#2cb5f5"][i % 3]; return `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${INK}" stroke-width="30"/><path d="${d}" stroke="${c}" stroke-width="20"/><path d="${d}" stroke="#fff8" stroke-width="7" stroke-dasharray="3 20"/></g><circle cx="${x0}" cy="${y0}" r="25" fill="${c}" stroke="${INK}" stroke-width="5"/><circle cx="${x0 - 9}" cy="${y0 - 6}" r="7" fill="#fff"/><circle cx="${x0 + 9}" cy="${y0 - 6}" r="7" fill="#fff"/><circle cx="${x0 - 8}" cy="${y0 - 5}" r="3.5" fill="${INK}"/><circle cx="${x0 + 10}" cy="${y0 - 5}" r="3.5" fill="${INK}"/><path d="M${x0 - 7} ${y0 + 9}q7 6 14 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`; };
    const quan = i => may ? (i ? `<span class="quan may" data-i="1">${quai}</span>` : `<span class="quan" data-i="0">${deDau()}</span>`) : `<span class="quan to" data-i="${i}" style="--c:${MAUTO[i]}">${i + 1}</span>`;
    $(".field").innerHTML = `<div class="banco"><svg viewBox="0 0 ${cot * 100} ${hang * 100}" aria-hidden="true">${Array.from({ length: N }, (_, i) => { const [x, y] = o(i + 1); return `<rect x="${x - 50}" y="${y - 50}" width="100" height="100" fill="${i + 1 === N ? "#ffc933" : ["#fff6dc", "#c9f2ff", "#ffd6e6"][i % 3]}" stroke="${INK}" stroke-width="4"/><text x="${x - 42}" y="${y - 20}" font-family="Andika" font-weight="700" font-size="27" fill="${INK}">${i + 1}</text>`; }).join("")}${trong(DOI_SAO(), o(N)[0] - 24, o(N)[1] - 26, 70, 70)}${Object.entries(THANG).map(([a, b]) => thang([+a, b])).join("")}${Object.entries(RAN).map(([a, b], i) => ran([+a, b], i)).join("")}</svg>${vt.map((_, i) => quan(i)).join("")}</div><div class="trongs"></div><div class="xx" hidden></div>`;
    const ban = $(".banco"), xx = $(".xx"), Q = $$(".quan"); danhDau(g);
    const dat = i => { const [x, y] = o(vt[i]), l = n === 1 ? [0, 0] : n === 2 ? [i ? 19 : -13, i ? 14 : 2] : [i % 2 ? 22 : -16, i > 1 ? 22 : -8]; Q[i].style.left = (x + l[0]) / cot + "%"; Q[i].style.top = (y + l[1]) / hang + "%"; };
    g.bay = q => { const b = boCuc(g, q, "mam2"), c = Math.min(b.w / cot, b.h / hang); ban.style.cssText = `width:${c * cot}px;height:${c * hang}px;left:${b.x + (b.w - c * cot) / 2}px;top:${b.y + (b.h - c * hang) / 2}px;--o:${c * (may ? .68 : .58)}px`; $(".trongs").classList.remove("mo"); vt.forEach((_, i) => dat(i)); };
    const di = (i, k, xong) => {
      if (k && vt[i] < N) { vt[i]++; dat(i); fx(() => note(420 + vt[i] * 16, 0, .1, "triangle", .16))(); return later(() => di(i, k - 1, xong), 290); }
      const len = THANG[vt[i]], xuong = RAN[vt[i]]; if (!len && !xuong) return later(xong, 350);
      later(() => { Q[i].classList.add("truot"); vt[i] = len || xuong; dat(i); khen(len ? "Lên thang!" : "Ối, gặp rắn!"); len ? SFX.dung(3) : fx(() => note(700, 0, .7, "sawtooth", .07, 140))(); later(() => { Q[i].classList.remove("truot"); xong(); }, 950); }, 300);
    };
    const gieo = (max, xong) => { let k = 0; $(".trongs").classList.add("mo"); $(".khen")?.remove(); xx.hidden = false; const m = rnd(1, max), quay = () => { xx.innerHTML = xucXac(k > 8 ? m : rnd(1, 6)); xx.style.rotate = k > 8 ? "0deg" : rnd(-25, 25) + "deg"; fx(() => on(0, .04, .25, 900))(); if (k++ < 9) return later(quay, 85); SFX.trong(); later(() => { xx.hidden = true; xong(m); }, 850); }; quay(); };
    const toi = i => { if (!may) { R.diem = [...vt]; bangTo(); } if (vt[i] < N) return false; khen("Về đích!"); burst(...giua(ban), "giay", 90); SFX.het(); later(() => { R.i = R.qs.length - 1; tiep(); }, 1900); return true; };
    g.sau = tiepTuc => {
      const i = may ? 0 : to(), xongLuot = () => { if (toi(i)) return; if (!may) return tiepTuc(); toast("Đến lượt Chằn Tinh!", 1500); later(() => gieo(3, m => di(1, m, () => toi(1) || tiepTuc())), 500); };
      later(() => R.miss ? (toast("Đi một ô nhé!", 1500), di(i, 1, xongLuot)) : gieo(6, m => di(i, m, xongLuot)), 950);
    };
    if (!may) { R.diem = [...vt]; } return g;
  }
});
route();
