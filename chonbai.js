/* CHỌN BÀI: thẻ bài có hình, bảng chọn theo chương và ô tìm kiếm */

/* ---------- Bài đang chọn ---------- */
const nayId = m => layBai(m === "T" ? (store.baiT ? "t" + store.baiT : "tuanT" + tien().tuan) : (store.baiV ? idV(store.baiV) : "tuanV" + tien().tuan));
function baiChon() {
  if (baiSan) return baiSan; const c = store.chon;
  if (c === "V" || c === "T" || !c) return nayId(c || "T"); if (c === "rieng") return store.cauHoi.length ? c : nayId("T"); return layBai(c) || nayId("T");
}
const daHocToi = id => { const p = tien(), n = +id.slice(1); return id[0] === "t" ? n <= p.t : id[0] === "v" ? n <= p.v : id[0] === "c" ? n + 83 <= p.v : true; };

/* ---------- Hình minh hoạ trên thẻ ---------- */
const chuTo = (s, l = "") => `<span class="chuto ${l}">${s}</span>`, vatTo = (...l) => l.map(x => `<span class="vatto">${veDo(x)}</span>`).join("");
const saoOn = s => `<span class="vatto">${veDo("⭐")}</span>${chuTo(s, "nho2")}`;
const benh = (a, b, c) => `<span class="phepnho"><b class="cc">${a}</b> ${b} <b class="cu">${c}</b></span>`;
const HINH_T = {
  1: () => vatTo("🐟", "🐟", "🐟") + chuTo("3"), 2: () => vatTo("🌸") + chuTo("8"), 3: () => `<span class="haidong"><span>${vatTo("🍎", "🍎", "🍎")}</span><span>${vatTo("🍊", "🍊")}</span></span>`, 4: () => benh(3, "&lt;", 5), 5: () => `<span class="tachnho"><b>5</b><i></i><b class="cc">2</b><b class="cu">3</b></span>`, 6: () => saoOn("0 đến 10"),
  7: () => `<span class="hinhnho">${HINH["hình vuông"]()}${HINH["hình tròn"]()}${GHEP_TG}</span>`, 8: () => `<span class="hinhnho to">${GHEP[6][0]}</span>`, 9: () => saoOn("Hình phẳng"), 10: () => benh(4, "+", 3), 11: () => benh(7, "−", 2), 12: () => `<span class="haidong chunho"><span>2 + 5 = 7</span><span>7 − 5 = 2</span></span>`, 13: () => saoOn("+&nbsp;và&nbsp;−"),
  14: () => `<span class="hinhnho to">${HINH["khối lập phương"]()}</span>`, 15: () => `${chuTo("◀", "cc")}${vatTo("🦋")}${chuTo("▶", "cu")}`, 16: () => saoOn("Hình khối"), 17: () => saoOn("Các số"), 18: () => saoOn("+&nbsp;và&nbsp;−"), 19: () => saoOn("Hình học"), 20: () => saoOn("Học kì 1"),
  21: () => `<span class="quenho">${queTinh(23)}</span>${chuTo("23")}`, 22: () => benh(47, "&lt;", 74), 23: () => `<span class="bangtram bangnho">${[34, 35, 36, 44, 45, 46].map(x => `<span class="${x === 45 ? "sang" : ""}">${x}</span>`).join("")}</span>`, 24: () => saoOn("Đến 100"),
  25: () => `<svg class="ngang" viewBox="0 0 260 90" aria-hidden="true">${but(10, 10, 230, "#1f94e8")}${but(10, 52, 140, "#e0382a")}</svg>`, 26: () => `<span class="ngang">${thuoc(7, "#ffc21f")}</span>`, 27: () => `<span class="vatto">✋</span>${chuTo("cm")}`, 28: () => saoOn("Độ dài"),
  29: () => benh(25, "+", 3), 30: () => benh(25, "+", 13), 31: () => benh(28, "−", 3), 32: () => benh(28, "−", 13), 33: () => saoOn("Đến 100"), 34: () => `<span class="hinhnho to">${clock(3)}</span>`, 35: () => `<span class="haidong chunho"><span>Thứ Hai</span><span>Thứ Ba</span></span>`, 36: () => `<span class="lichnho">${lichTo(3, 14, 5)}</span>`, 37: () => saoOn("Giờ và lịch"),
  38: () => saoOn("Đến 10"), 39: () => saoOn("Đến 100"), 40: () => saoOn("Hình, đo"), 41: () => saoOn("Cả năm")
};
const GHEP_TG = `<svg class="shape" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 12 110 104H10Z" fill="#4bb07a" ${st}/></svg>`;
const denGT = `<svg viewBox="0 0 70 130" class="hinhc" aria-hidden="true"><rect x="8" y="4" width="54" height="122" rx="16" fill="#4a3f73" ${O}/><circle cx="35" cy="28" r="14" fill="#ff4b3e"/><circle cx="35" cy="65" r="14" fill="#ffc933"/><circle cx="35" cy="102" r="14" fill="#17b890"/></svg>`;
const HINH_C = [() => `<span class="hainguoi">${nguoi("#ff4b3e")}${nguoi("#2cb5f5", "#5a2d12", "#ffd2a6", true)}</span>`, () => `<span class="hinhnho to">${GHEP[6][0]}</span>`, () => chuong.replace("ov", "hinhc"), () => denGT, () => `<span class="vatto">🐢</span><span class="vatto">🐇</span>`, () => vatTo("🦋", "🌸"), () => `<svg class="ngang" viewBox="0 0 220 110" aria-hidden="true"><circle cx="150" cy="50" r="34" fill="#ffc933" ${O}/><g stroke="${INK}" stroke-width="5">${may(50, 66, .72).replace('fill="#fff"', 'fill="#fff"')}</g></svg>`, () => `<svg class="ngang" viewBox="0 0 470 170" aria-hidden="true">${dinh(235, 164, 1, "#ff9d6b", "#c93b34")}</svg>`];
const oChu = (...l) => `<span class="cacvan ${l.length > 2 ? "bon" : ""}">${l.map(x => `<b>${x}</b>`).join("")}</span>`;
const HINH_K = { dem: () => vatTo("🍎", "🍎") + chuTo("2"), sosanh10: () => benh(6, "&gt;", 4), hinh: () => HINH_T[7](), cong10: () => benh(3, "+", 2), chuc: () => HINH_T[21](), sosanh100: () => benh(47, "&lt;", 74), cong100: () => benh(25, "+", 13), gio: () => HINH_T[34](), baitoan: () => vatTo("🍊", "🍊") + chuTo("+") + vatTo("🍊"),
  amdau: () => oChu("c", "ch") + vatTo("🐟"), dauthanh: () => oChu("à", "á", "ả", "ạ"), van: () => oChu("eo", "ao") + vatTo("🐱"), doctu: () => vatTo("🐱") + oChu("mèo"), chinhta: () => oChu("ng", "ngh"), xepcau: () => oChu("Bé", "đi", "học") };
const MAUNEN = ["#ffe2a3", "#bfeaff", "#ffd1e3", "#cdf3cf", "#e2d6ff"];
function hinhBai(id) {
  let m, h, k = 0;
  if ((m = /^t(\d+)$/.exec(id))) { k = SACH_TOAN.findIndex(([, l]) => l[m[1]]); h = HINH_T[m[1]](); }
  else if ((m = /^v(\d+)$/.exec(id))) { const n = +m[1], b = SACH_TV[n]; k = Math.floor((n - 1) / 5) + 2; if (b) { const w = KHO[n].find(x => x.hinh), l = [b.am, b.van].filter(Boolean).join(" ").split(" "); h = `<span class="cacvan ${l.length > 2 ? (l.length < 4 && l.join("").length > 7 ? "bon xuong" : "bon") : l.join("").length > 5 ? "dai" : ""}">${l.map(x => `<b>${x}</b>`).join("")}</span>${w ? `<span class="vatto">${veDo(w.hinh)}</span>` : ""}`; } else h = n === 29 ? chuTo("c / k", "nho2") + chuTo("g / gh", "nho2") : saoOn(n > 80 ? "Học kì 1" : `Bài ${n - 4}<br>đến ${n - 1}`); }
  else if ((m = /^c(\d)$/.exec(id))) { k = +m[1]; h = HINH_C[k - 1](); }
  else if ((m = /^(on|tuan)([TV])(\d+)$/.exec(id))) { k = m[2] === "T" ? 1 : 4; if (m[1] === "tuan") return hinhBai(m[2] === "T" ? "t" + TUAN_T[+m[3]][0] : tuanV(+m[3])[0]); h = saoOn(m[2] === "T" ? "Ôn Toán" : "Ôn vần, chữ"); }
  else if (id === "rieng" || id === "giao") { k = 2; h = chuTo("?"); }
  else { k = Object.keys(BAI).indexOf(id); h = HINH_K[id]?.() || chuTo(BAI[id].g, "nho2"); }
  return `<span class="hinhbai" style="--n:${MAUNEN[k % 5]}" aria-hidden="true">${h}</span>`;
}
const monBai = id => /^(t\d|onT|tuanT)/.test(id) ? "Toán" : /^(v\d|c\d|onV|tuanV)/.test(id) ? "Tiếng Việt" : KE[2][1].includes(id) ? "Tiếng Việt" : BAI[id] ? "Toán" : "";
const soBai = id => /^[tv]\d/.test(id) ? `Bài ${BAI[id].so}` : /^c\d/.test(id) ? `Chủ điểm ${BAI[id].so}` : "";
function tenNgan(id) { // tên gọn trên thẻ
  let m; if ((m = /^tuan([TV])(\d+)$/.exec(id))) { const l = m[1] === "T" ? TUAN_T[+m[2]].map(n => "t" + n) : tuanV(+m[2]), n = l.map(i => BAI[i].so), so = `${l[0][0] === "c" ? "Chủ điểm" : "Bài"} ${n.length > 1 ? `${n[0]} ${n.length > 2 ? "đến" : "và"} ${n[n.length - 1]}` : n[0]}`; return `${so}: ${m[1] === "T" ? BAI[l[0]].nhanh : l.map(i => BAI[i].nhanh).filter(x => x !== "Ôn tập").join(", ") || "Ôn tập"}`; }
  if ((m = /^on([TV])(\d+)$/.exec(id))) return +m[2] > 83 ? "Ôn cả tập hai" : `Ôn từ bài 1 đến bài ${m[2]}`; return BAI[id] ? BAI[id].nhanh || BAI[id].ten : tenBai(id);
}
function theBai(id, them = "", an = false) {
  const s = store.sao[id] || 0, nay = baiHienTai(), dang = nay.toan.includes(id) || nay.tv.includes(id), so = soBai(id);
  return `<button class="thebai ${id === baiChon() ? "chon2" : ""} ${daHocToi(id) ? "" : "chua"}" data-b="${id}">${hinhBai(id)}<span class="tenthe">${so || dang ? `<b>${so}${dang && !an ? "<mark>Đang học</mark>" : daHocToi(id) ? "" : "<mark class=\"mo5\">Chưa học</mark>"}</b>` : ""}<span>${tenNgan(id)}</span>${them ? `<em>${them}</em>` : ""}</span>${s ? `<span class="saothe" role="img" aria-label="${s} sao">${[1, 2, 3].map(k => I.sao(k <= s ? "#ffc933" : "#d9d2e8")).join("")}</span>` : ""}</button>`;
}

/* ---------- Tìm kiếm ---------- */
const TU_KHOA = { t1: "đếm số không", t2: "đếm sáu bảy tám chín mười", t3: "so sánh nối cặp", t4: "lớn hơn bé hơn dấu", t5: "tách số gộp số", t7: "vuông tròn tam giác chữ nhật", t8: "ghép hình xếp hình quy luật", t10: "cộng thêm", t11: "trừ bớt", t12: "bảng cộng bảng trừ", t14: "khối hộp xúc xắc", t15: "trái phải trên dưới trước sau giữa", t21: "chục đơn vị đọc số que tính", t22: "lớn hơn bé hơn so sánh 100", t23: "bảng số số liền", t25: "cao hơn thấp hơn dài ngắn", t26: "thước đo xăng-ti-mét cm", t27: "ước lượng gang tay đo cm", t29: "cộng đặt tính", t30: "cộng đặt tính", t31: "trừ đặt tính", t32: "trừ đặt tính", t33: "bài toán có lời văn", t34: "đồng hồ giờ kim", t35: "thứ hai chủ nhật hôm nay ngày mai", t36: "lịch tờ lịch đồng hồ", c1: "đọc hiểu bạn bè", c2: "đọc hiểu gia đình bố mẹ ông bà", c3: "đọc hiểu trường lớp cô giáo", c4: "đọc hiểu đèn giao thông rửa tay an toàn", c5: "đọc hiểu rùa thỏ kiến", c6: "đọc hiểu con vật voi chim cầu vồng", c7: "đọc hiểu mặt trời mưa gió mùa hè", c8: "đọc hiểu hà nội tết biển", chinhta: "c k g gh ng ngh", xepcau: "sắp xếp câu", doctu: "đọc từ nhìn hình", dauthanh: "huyền sắc hỏi ngã nặng", v29: "c k g gh ng ngh" };
const boHet = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
let KHOTIM = null;
function khoTim() {
  return KHOTIM = KHOTIM || Object.keys(BAI).filter(i => !/^(on|tuan)/.test(i)).map(id => { const ten = (BAI[id].nhanh || BAI[id].ten).toLowerCase().normalize("NFC"), k = (TU_KHOA[id] || "").normalize("NFC"), tu = /^v\d/.test(id) && KHO[id.slice(1)] ? KHO[id.slice(1)] : []; return { id, ten, k, tu, van: /^v\d/.test(id) ? ten.split(/[, ]+/) : [], so: BAI[id].so || 0, mon: monBai(id), ten0: boHet(ten), k0: boHet(k) }; });
}
function timBai(hoi) {
  let q = hoi.toLowerCase().normalize("NFC").trim().replace(/\s+/g, " "), mon = ""; if (!q) return [];
  const m = /^(toán|toan|tiếng việt|tieng viet|tv)\b\s*/.exec(q + " "); if (m) { mon = m[1][1] === "o" ? "Toán" : "Tiếng Việt"; q = q.slice(m[0].length).trim(); } q = q.replace(/^(bài|bai)(?=\s|$)\s*/, "").replace(/^(vần|van|âm|chữ)\s+(?=\S)/, "").trim();
  const q0 = boHet(q), so = /^\d+$/.test(q) ? +q : 0, cdau = q !== q0, mot = /^\p{L}+$/u.test(q), t = mot && q.length > 1 ? tach(q) : null, bv = t && BAI_VAN[t.van] ? BAI_VAN[t.van] : 0;
  const kq = khoTim().filter(x => !mon || x.mon === mon).map(x => {
    let d = 0, vi = ""; const w = x.tu.find(w => w.tu === q || w.tieng === q), w0 = !w && q0.length > 2 && x.tu.find(w => boHet(w.tu).split(" ").includes(q0) || boHet(w.tu).includes(q0) && q0.includes(" "));
    if (!q) d = 10; else if (so && x.so === so) d = 100 - (x.id[0] === "c" ? 5 : 0); else if (so) d = 0;
    else if (x.van.includes(q)) d = 95; else if (w) { d = 80; vi = `Có từ “${w.tu}”`; } else if (bv && +x.id.slice(1) === bv && x.id[0] === "v" && t.am) { d = cdau ? 75 : 45; vi = `Vần ${t.van} trong tiếng “${q}”`; }
    else if (q.length > 1 && (" " + x.ten).includes(" " + q) && !x.van.length) d = 72; else if (q.length > 1 && (" " + x.k + " ").includes(" " + q)) d = 66; else if (x.van.some(v => boHet(v) === q0)) d = 60; else if (q0.length > 1 && !x.van.length && (" " + x.ten0).includes(" " + q0)) d = 52; else if (q0.length > 1 && (" " + x.k0).includes(" " + q0)) d = 48; else if (w0) { d = 40; vi = `Có từ “${w0.tu}”`; }
    return { id: x.id, d, vi };
  }).filter(x => x.d > 0);
  return kq.sort((a, b) => b.d - a.d).slice(0, mon && !q ? 100 : 12);
}

/* ---------- Bảng chọn bài ---------- */
function nhomToan() { return [...SACH_TOAN.map(([t, l]) => { const k = Object.keys(l); return { ten: t, phu: `Bài ${k[0]} đến ${k[k.length - 1]}`, l: k.map(n => "t" + n) }; }), { ten: "Luyện theo kĩ năng", phu: "Chơi trộn", l: [...KE[0][1], ...KE[1][1]] }]; }
function nhomTV() {
  const g = []; for (let a = 1; a <= 76; a += 5) { const l = [0, 1, 2, 3, 4].map(i => a + i), x = l.filter(n => SACH_TV[n]).map(n => [SACH_TV[n].am, SACH_TV[n].van].filter(Boolean).join(" ")).join(" ").split(" "); g.push({ ten: x.slice(0, 5).join(", ") + (x.length > 5 ? "…" : ""), phu: `Bài ${a} đến ${a + 4}`, l: l.map(n => "v" + n) }); }
  return [...g, { ten: "Ôn tập học kì 1", phu: "Bài 81 đến 83", l: ["v81", "v82", "v83"] }, { ten: "Tập hai", phu: "8 chủ điểm", l: [1, 2, 3, 4, 5, 6, 7, 8].map(i => "c" + i) }, { ten: "Luyện theo kĩ năng", phu: "Chơi trộn", l: KE[2][1] }];
}
function chonBai() {
  const p = tien(), nay = baiHienTai(), luoi = (l, f, an) => `<div class="luoithe">${l.map(x => theBai(x, f ? f(x) : "", an)).join("")}</div>`;
  const d = phu(`<header class="dauchon"><h2>Chọn bài</h2><label class="otim">${I.tim}<input type="search" id="tim" placeholder="Tìm: 31, vần ươn, đồng hồ, con mèo…" aria-label="Tìm bài" autocomplete="off" enterkeyhint="search"></label><button class="btn w dong">Đóng</button></header>
    <div class="tabs" role="tablist">${[["nay", "Tuần này"], ["T", "Toán"], ["V", "Tiếng Việt"]].map(([k, t]) => `<button role="tab" data-tab="${k}">${t}</button>`).join("")}</div><div class="noidung" role="tabpanel"></div>`);
  $(".hop", d).classList.add("sach"); const nd = $(".noidung", d), tim = $("#tim", d); let tab = "";
  const gan2 = () => $$("[data-b]", nd).forEach(b => b.onclick = () => { const id = b.dataset.b; baiSan = null; store.chon = id === nayId("T") ? "T" : id === nayId("V") ? "V" : id; store.ganday = [id, ...(store.ganday || []).filter(x => x !== id)].slice(0, 4); save(); SFX.trong(); d.remove(); home(); });
  const veNay = () => {
    const gd = (store.ganday || []).filter(i => i === "rieng" ? store.cauHoi.length : layBai(i)).slice(0, 4);
    nd.innerHTML = `<div class="tiendo"><p><b>Tuần ${p.tuan}.</b> ${store.baiT || store.baiV ? "Theo bài thầy cô đã chọn." : "Theo sách Kết nối tri thức."}</p><button class="btn w" id="doituan">Đổi tuần học</button></div>
      <div class="hai3"><section><h3>Toán</h3>${luoi([...nay.toan, layBai("onT" + p.t)], 0, true)}</section><section><h3>Tiếng Việt</h3>${luoi([...nay.tv, layBai("onV" + p.v)], 0, true)}</section></div>${store.cauHoi.length ? `<h3>Thầy cô soạn</h3>${luoi(["rieng"])}` : ""}${gd.length ? `<h3>Mới chọn gần đây</h3>${luoi(gd)}` : ""}`;
    $("#doituan", nd).onclick = () => { d.remove(); doiTuan(chonBai); };
  };
  const veMon = m => {
    const g = m === "T" ? nhomToan() : nhomTV(), co = i => g.findIndex(x => x.l.includes(i)), bat = Math.max(0, co(baiChon()) >= 0 ? co(baiChon()) : co((m === "T" ? nay.toan : nay.tv)[0]));
    nd.innerHTML = `<div class="haicot"><nav class="dschuong" aria-label="Các phần trong sách">${g.map((x, i) => `<button data-i="${i}"><b>${x.ten}</b><small>${x.phu}${x.l.some(y => nay.toan.includes(y) || nay.tv.includes(y)) ? ' <mark>Đang học</mark>' : ""}</small></button>`).join("")}</nav><div class="phanbai" aria-live="polite"></div></div>`;
    const mo = (i, cuon) => { $$(".dschuong button", nd).forEach((b, k) => b.setAttribute("aria-current", k === i)); $(".phanbai", nd).innerHTML = `<h3>${g[i].ten}</h3>${luoi(g[i].l)}`; gan2(); const b = $$(".dschuong button", nd)[i], c = b.parentNode; c.scrollTo({ top: b.offsetTop - c.clientHeight / 2 + 30, left: b.offsetLeft - c.clientWidth / 2 + b.offsetWidth / 2, behavior: cuon ? "smooth" : "auto" }); };
    $$(".dschuong button", nd).forEach((b, i) => b.onclick = () => { SFX.bam(); mo(i, 1); }); mo(bat);
  };
  const veTim = () => {
    const k = timBai(tim.value); nd.innerHTML = k.length ? `<h3 role="status">${k.length === 12 ? "12 bài gần nhất" : `Tìm thấy ${k.length} bài`}</h3>${luoi(k.map(x => x.id), i => k.find(x => x.id === i).vi)}` : `<div class="khongco"><h3 role="status">Không có bài nào khớp với “${esc(tim.value.trim())}”</h3><p>Thử gõ số bài, một vần, một từ, hoặc chọn nhanh:</p><div class="goiy">${["phép trừ", "đồng hồ", "vần ương", "con mèo", "bài 31"].map(x => `<button class="btn w" data-q="${x}">${x}</button>`).join("")}</div></div>`;
    $$("[data-q]", nd).forEach(b => b.onclick = () => { tim.value = b.dataset.q; ve(); });
  };
  const ve = () => { const t = tim.value.trim(); $$("[data-tab]", d).forEach(b => b.setAttribute("aria-selected", !t && b.dataset.tab === tab)); t ? veTim() : tab === "nay" ? veNay() : veMon(tab); gan2(); };
  $$("[data-tab]", d).forEach(b => b.onclick = () => { SFX.bam(); tim.value = ""; tab = store.tab = b.dataset.tab; save(); ve(); }); tim.oninput = ve; tim.onkeydown = e => { if (e.key === "Enter") $("[data-b]", nd)?.click(); };
  tab = ["nay", "T", "V"].includes(store.tab) ? store.tab : "nay"; ve(); if (matchMedia("(pointer:fine)").matches) tim.focus({ preventScroll: true });
}

/* ---------- Dải chọn bài ở trang chủ ---------- */
function daiBai() {
  const c = baiChon(), T = nayId("T"), V = nayId("V"), the = (id, k, nhan) => `<button class="baichon" data-k="${k}" aria-pressed="${id === c}">${hinhBai(id)}<span><small>${nhan}</small><strong>${tenNgan(id)}</strong></span></button>`, khac = `<button class="baichon tim2" id="timbai">${I.tim}<span><strong>${c === T || c === V ? "Tìm bài khác" : "Đổi bài"}</strong></span></button>`, p = tien().tuan;
  if (baiSan) return `<div class="daibai mot">${the(c, "", "Bài thầy cô giao")}${khac}</div>`;
  const rieng = c !== T && c !== V; return `<div class="daibai ${rieng ? "ba" : ""}">${rieng ? the(c, "", [monBai(c), soBai(c).toLowerCase()].filter(Boolean).join(", ") || "Lớp mình") : ""}${the(T, "T", store.baiT ? `Toán, bài ${store.baiT}` : `Toán, tuần ${p}`)}${the(V, "V", store.baiV ? `Tiếng Việt, ${soBai(V).toLowerCase()}` : `Tiếng Việt, tuần ${p}`)}${khac}</div>`;
}
// Dê Con bốc trò chơi ngẫu nhiên
function chonHo() {
  const l = $$(".den:not(.khoa)"), c = pick(l); let k = 0; const n = 9 + rnd(0, 4); $("#ho").disabled = true;
  const b = () => { if (!c.isConnected) return; $$(".den.xoay2").forEach(x => x.classList.remove("xoay2")); const x = k < n ? pick(l) : c; x.classList.add("xoay2"); SFX.bam(); if (k++ < n) return setTimeout(b, 60 + k * 14); SFX.dung(3); burst(...giua(c), "giay", 40); setTimeout(() => c.isConnected && c.click(), 750); }; b();
}
