"use strict";
/* ---------- Tiện ích ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[rnd(0, a.length - 1)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const app = $("#app");

const KEY = "rong-con-di-hoi"; // giữ tên cũ để không mất dữ liệu đã lưu trên máy
const store = Object.assign({ lop: "", ten: [], soTo: 2, cauMoiTo: 5, che: "minh", amThanh: true, tuDoc: true, cauHoi: [], keo: 0, mu: "", nhac: true, giai: "luon", tuan: 0, baiT: 0, baiV: 0, tab: "nay", chon: "T", ganday: [], sao: {} }, (() => {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
})());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* trình duyệt chặn lưu */ } };

const svg = (vb, body) => `<svg class="shape" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const st = 'stroke="#3d2478" stroke-width="3" stroke-linejoin="round"';
const HINH = {
  "hình vuông": () => svg("0 0 120 120", `<rect x="14" y="14" width="92" height="92" fill="#f6bf3e" ${st}/>`),
  "hình tròn": () => svg("0 0 120 120", `<circle cx="60" cy="60" r="50" fill="#e23a24" ${st}/>`),
  "hình tam giác": () => svg("0 0 120 120", `<path d="${pick(["M60 12 110 104 10 104Z", "M12 16 108 58 30 108Z", "M14 104 14 16 108 104Z"])}" fill="#4bb07a" ${st}/>`),
  "hình chữ nhật": () => pick([svg("0 0 190 120", `<rect x="8" y="22" width="174" height="76" fill="#8f73d6" ${st}/>`), svg("0 0 100 190", `<rect x="14" y="8" width="72" height="174" fill="#8f73d6" ${st}/>`)]),
  "khối lập phương": () => svg("0 0 130 130", `<path d="M8 40H90V122H8Z" fill="#f6bf3e" ${st}/><path d="M8 40 38 10H120L90 40Z" fill="#ffdf8f" ${st}/><path d="M90 40 120 10V92L90 122Z" fill="#d79a22" ${st}/>`),
  "khối hộp chữ nhật": () => svg("0 0 200 120", `<path d="M8 40H160V112H8Z" fill="#6cb6e8" ${st}/><path d="M8 40 38 10H190L160 40Z" fill="#b4dcf6" ${st}/><path d="M160 40 190 10V82L160 112Z" fill="#3c8bc2" ${st}/>`)
};
function clock(h) {
  const a = h * 30, num = Array.from({ length: 12 }, (_, i) => { const r = (i + 1) * Math.PI / 6; return `<text x="${100 + 72 * Math.sin(r)}" y="${107 - 72 * Math.cos(r)}" text-anchor="middle" font-size="20" font-weight="700" fill="#3d2478">${i + 1}</text>`; }).join("");
  return svg("0 0 200 200", `<circle cx="100" cy="100" r="94" fill="#fff" stroke="#3d2478" stroke-width="7"/>${num}<path d="M100 100V62" stroke="#e23a24" stroke-width="9" stroke-linecap="round" transform="rotate(${a} 100 100)"/><path d="M100 100V36" stroke="#3d2478" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#3d2478"/>`);
}
function queTinh(n) {
  const t = Math.floor(n / 10), u = n % 10;
  const bo = `<svg viewBox="0 0 44 120" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<rect x="${2 + i * 4}" y="${2 + i % 3 * 2}" width="4" height="112" rx="2" fill="${i % 2 ? "#e9a93a" : "#f6c65c"}"/>`).join("")}<rect x="0" y="50" width="44" height="13" rx="4" fill="#e23a24"/></svg>`;
  const que = `<svg viewBox="0 0 9 120" aria-hidden="true"><rect x="1" y="3" width="7" height="112" rx="3" fill="#2c8a55"/></svg>`;
  return `<div class="que">${bo.repeat(t)}<span class="gap"></span>${que.repeat(u)}</div>`;
}
const dots = (a, b, sub) => `<div class="hdots">${sub ? Array.from({ length: a }, (_, i) => `<i class="${i >= a - b ? "x" : ""}"></i>`).join("") : "<i></i>".repeat(a) + "<b>+</b>" + '<i class="b"></i>'.repeat(b)}</div>`;

/* ---------- Dấu thanh ---------- */
const DAU = { "ngang": "", "huyền": "\u0300", "sắc": "\u0301", "hỏi": "\u0309", "ngã": "\u0303", "nặng": "\u0323" };
const reDau = /[\u0300\u0301\u0309\u0303\u0323]/;
function doiDau(tieng, dau) {
  const s = [...tieng.normalize("NFD")], i = s.findIndex(c => reDau.test(c));
  s[i] = DAU[dau];
  return s.join("").normalize("NFC");
}
const tenDau = t => { const c = [...t.normalize("NFD")].find(x => reDau.test(x)); return Object.keys(DAU).find(k => DAU[k] === (c || "")); };

/* ---------- Tạo câu hỏi ---------- */
const opt = (right, wrong, html = x => esc(x)) => {
  const o = shuffle([right, ...wrong]);
  return { options: o.map(html), answer: o.indexOf(right), raw: o };
};
function near(n, lo, hi, k = 3, cand = [1, -1, 2, -2, 3, -3]) {
  const s = new Set();
  for (const d of [...shuffle(cand), 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) { const v = n + d; if (v >= lo && v <= hi && v !== n) s.add(v); if (s.size === k) break; }
  return [...s];
}
const NHOM_AM = [["ch", "tr"], ["s", "x"], ["d", "gi", "r", "v"], ["l", "n"], ["c", "k", "qu"], ["g", "gh"], ["ng", "ngh"]];
const NGAY = ["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy", "Chủ nhật"];
const GOI_Y_K = { c: "k đứng trước e, ê, i. Còn lại viết c.", g: "gh đứng trước e, ê, i. Còn lại viết g.", ng: "ngh đứng trước e, ê, i. Còn lại viết ng." };

function soSanh(max) {
  let a = rnd(0, max), b = Math.random() < .2 ? a : rnd(0, max);
  if (max > 10) { a = rnd(10, 99); b = Math.random() < .2 ? a : Math.random() < .5 ? Math.min(99, Math.max(10, a + pick([-10, -3, -1, 1, 3, 10]))) : rnd(10, 99); }
  const k = a > b ? ">" : a < b ? "<" : "=", doc = { ">": "lớn hơn", "<": "bé hơn", "=": "bằng" }[k];
  return {
    key: `${a}?${b}`, ask: "Chọn dấu đúng", say: `${a} và ${b}. Chọn dấu lớn hơn, bé hơn hay bằng?`,
    visual: `${a} <span class="blank"></span> ${b}`, fill: esc(k), options: ["&gt;", "&lt;", "="], raw: [">", "<", "="], answer: [">", "<", "="].indexOf(k),
    hint: max > 10 ? "So sánh số chục trước. Nếu số chục bằng nhau thì so sánh số đơn vị." : `<div class="hdots">${"<i></i>".repeat(a)}<b>và</b>${'<i class="b"></i>'.repeat(b)}</div>`,
    done: `${a} ${doc} ${b}`, gt: () => GT.soSanh(a, b, k), text: `So sánh ${a} và ${b}`
  };
}
const BAI = {
  dem: { ten: "Đếm đến 10", g: "1 2 3", tao() {
    const n = rnd(1, 10), [h, t] = pick(DO_VAT_DEM);
    return { key: n + h, ask: `Có mấy ${t}?`, visual: `<div class="items i${n <= 3 ? 1 : n <= 5 ? 2 : 3}" style="grid-template-columns:repeat(${Math.min(n, 5)},1em)">${`<span>${veDo(h)}</span>`.repeat(n)}</div>`, ...opt(n, near(n, 0, 10)), hint: "Con chỉ tay vào từng hình và đếm to nhé.", done: `Có ${n} ${t}.`, gt: () => GT.dem(n, h, t) };
  } },
  sosanh10: { ten: "So sánh số đến 10", g: "&gt; &lt; =", tao: () => soSanh(10) },
  hinh: { ten: "Hình và khối", g: "▲ ■ ●", tao() {
    const all = Object.keys(HINH), h = pick(all), tranh = { "hình vuông": "hình chữ nhật", "hình chữ nhật": "hình vuông", "khối lập phương": "khối hộp chữ nhật", "khối hộp chữ nhật": "khối lập phương" }[h];
    // không đặt cạnh nhau hai hình dễ gây tranh cãi (hình vuông và hình chữ nhật...)
    const sai = shuffle(all.filter(x => x !== h && x !== tranh)).slice(0, 3);
    return Math.random() < .5
      ? { key: "a" + h, ask: h.startsWith("khối") ? "Đây là khối gì?" : "Đây là hình gì?", visual: HINH[h](), ...opt(h, sai.slice(0, 2)), hint: "Con nhìn số cạnh. Hình tròn không có cạnh.", done: `Đây là ${h}.`, gt: () => GT.hinh(h), text: `Nhận biết ${h}` }
      : { key: "b" + h, ask: `Đâu là ${h}?`, visual: "", ...opt(h, sai, x => `<span role="img" aria-label="${x}">${HINH[x]()}</span>`), hint: "Con nhìn kĩ từng hình rồi chọn lại nhé.", done: `Đúng là ${h}.`, gt: () => GT.hinh(h) };
  } },
  cong10: { ten: "Cộng trừ đến 10", g: "3 + 2", tao() {
    const cong = Math.random() < .5; let a, b;
    if (cong) { a = rnd(0, 9); b = rnd(a ? 0 : 1, 10 - a); } else { a = rnd(1, 10); b = rnd(0, a); }
    const c = cong ? a + b : a - b, d = cong ? "+" : "−", doc = cong ? "cộng" : "trừ";
    if (cong && a && b && Math.random() < .3) return { key: `${a}+?=${c}`, ask: "Số nào còn thiếu?", say: `${a} cộng mấy bằng ${c}?`, visual: `${a} + <span class="blank"></span> = ${c}`, fill: b, ...opt(b, near(b, 0, 10)), hint: dots(a, b), done: `${a} + ${b} = ${c}`, gt: () => GT.thieu(a, b), text: `${a} + ? = ${c}` };
    return { key: `${a}${d}${b}`, ask: "Kết quả bằng mấy?", say: `${a} ${doc} ${b} bằng mấy?`, visual: `${a} ${d} ${b} = <span class="blank"></span>`, fill: c, ...opt(c, near(c, 0, 10)), hint: dots(a, b, !cong), done: `${a} ${d} ${b} = ${c}`, gt: () => GT[cong ? "cong" : "tru"](a, b), text: `${a} ${d} ${b}` };
  } },
  chuc: { ten: "Chục và đơn vị", g: "2 3", tao() {
    const t = rnd(1, 9), u = rnd(0, 9), n = t * 10 + u;
    if (Math.random() < .5 || !u) {
      const w = new Set(); if (u) w.add(u * 10 + t); [n + 10, n - 10, n + 1, n - 1, n + 2].forEach(v => { if (v > 0 && v < 100) w.add(v); }); w.delete(n);
      return { key: "q" + n, ask: "Có bao nhiêu que tính?", visual: queTinh(n), ...opt(n, [...w].slice(0, 3)), hint: "Mỗi bó là 1 chục que tính. Con đếm số bó trước, rồi đếm que lẻ.", done: `${t} chục và ${u} đơn vị là ${n}.`, gt: () => GT.chuc(t, u), text: `Que tính: ${n}` };
    }
    const s = (x, y) => `${x} chục ${y} đơn vị`, w = new Set([s(u, t), s(t, u === 9 ? 8 : u + 1), s(t === 9 ? 8 : t + 1, u)]); w.delete(s(t, u));
    return { key: "n" + n, ask: `Số ${n} gồm mấy chục và mấy đơn vị?`, visual: String(n), ...opt(s(t, u), [...w]), hint: "Chữ số bên trái chỉ số chục. Chữ số bên phải chỉ số đơn vị.", done: `${n} gồm ${t} chục và ${u} đơn vị.`, gt: () => GT.chuc(t, u) };
  } },
  sosanh100: { ten: "So sánh số đến 100", g: "47 &lt; 74", tao: () => soSanh(100) },
  cong100: { ten: "Cộng trừ đến 100", g: "25 + 13", tao() {
    const cong = Math.random() < .5, k = rnd(1, 3); let t1, u1, t2, u2;
    if (cong) { t1 = rnd(1, 8); t2 = k === 1 ? 0 : rnd(1, 9 - t1); u1 = k === 3 ? 0 : rnd(0, 8); u2 = k === 3 ? 0 : rnd(k === 1 ? 1 : 0, 9 - u1); }
    else { t1 = rnd(2, 9); t2 = k === 1 ? 0 : rnd(1, t1); u1 = k === 3 ? 0 : rnd(1, 9); u2 = k === 3 ? 0 : rnd(k === 1 ? 1 : 0, u1); }
    const a = t1 * 10 + u1, b = t2 * 10 + u2, c = cong ? a + b : a - b, d = cong ? "+" : "−", f = (x, y) => cong ? x + y : x - y;
    return { key: a + d + b, ask: "Kết quả bằng bao nhiêu?", say: `${a} ${cong ? "cộng" : "trừ"} ${b} bằng bao nhiêu?`, visual: `${a} ${d} ${b} = <span class="blank"></span>`, fill: c, ...opt(c, near(c, 0, 99, 3, [10, -10, 1, -1])),
      hint: `Đơn vị: ${u1} ${d} ${u2} = ${f(u1, u2)}. Chục: ${t1} ${d} ${t2} = ${f(t1, t2)}.`, done: `${a} ${d} ${b} = ${c}`, gt: () => GT.datTinh(a, b, cong), text: `${a} ${d} ${b}` };
  } },
  gio: { ten: "Đồng hồ và ngày", g: "🕒", tao() {
    if (Math.random() < .65) {
      const h = rnd(1, 12), w = shuffle(Array.from({ length: 11 }, (_, i) => i + 1).filter(x => x !== h));
      const sai = h === 12 ? w.slice(0, 3) : [12, ...w.slice(0, 2)];
      return { key: "h" + h, ask: "Đồng hồ chỉ mấy giờ?", visual: clock(h), ...opt(`${h} giờ`, sai.map(x => `${x} giờ`)), hint: "Kim dài chỉ số 12 là giờ đúng. Kim ngắn chỉ số nào thì là mấy giờ.", done: `Đồng hồ chỉ ${h} giờ.`, gt: () => GT.gio(h), text: `Đọc giờ: ${h} giờ` };
    }
    const i = rnd(0, 6), mai = Math.random() < .5, r = NGAY[(i + (mai ? 1 : 6)) % 7];
    return { key: "d" + i + mai, ask: `Hôm nay là ${NGAY[i]}. ${mai ? "Ngày mai" : "Hôm qua"} là thứ mấy?`, visual: "", ...opt(r, shuffle(NGAY.filter(x => x !== r && x !== NGAY[i])).slice(0, 3)), hint: NGAY.join(", "), done: `${mai ? "Ngày mai" : "Hôm qua"} là ${r}.`, gt: () => GT.ngay(i, mai) };
  } },
  baitoan: { ten: "Bài toán lời văn", g: "🍊 + 🍊", tao() {
    const m = pick(BAI_TOAN); let a, b;
    if (m.cong) { a = rnd(2, 7); b = rnd(1, 10 - a); } else { a = rnd(4, 10); b = rnd(1, a - 1); }
    const p = `${a} + ${b} = ${a + b}`, q = `${a} − ${b} = ${a - b}`, dung = m.cong ? p : q;
    const sai = m.cong ? [a >= b ? q : `${b} − ${a} = ${b - a}`, `${a} + ${b} = ${a + b - 1}`] : [p, `${a} − ${b} = ${a - b + 1}`];
    return { key: m.h + a + "," + b, ask: m.de(a, b), visual: `<span class="emo">${veDo(m.h)}</span>`, ...opt(dung, sai), hint: m.cong ? "“Tất cả”, “cả hai” thì con gộp lại, làm phép cộng." : "“Còn lại” thì con bớt đi, làm phép trừ.", done: dung, gt: () => GT.baiToan(m, a, b) };
  } },

  amdau: { ten: "Âm đầu", g: "c · ch", tao() {
    const w = pick(tuCoHinh().filter(x => x.am)), nhom = NHOM_AM.filter(n => n.includes(w.am)).flat();
    const sai = shuffle(["b", "c", "ch", "d", "g", "h", "kh", "l", "m", "n", "ng", "nh", "ph", "r", "s", "t", "th", "tr", "v", "x"].filter(x => x !== w.am && !nhom.includes(x))), daHoc = sai.filter(x => BAI_AM[x] <= tien().v); if (daHoc.length > 2) sai.splice(0, sai.length, ...daHoc);
    return { key: w.tu, ask: "Âm đầu nào còn thiếu?", say: w.tu, visual: `<span class="emo">${w.hinh}</span> <span class="word"><span class="blank"></span>${w.tieng.slice(w.am.length)}</span>`, fill: w.am, ...opt(w.am, sai.slice(0, 3)), hint: `Con nói to tên của hình: ${w.tu.split(" ").length > 1 && !w.tu.startsWith(w.tieng) ? w.tu.split(" ")[0] + "…" : "…"} Con nghe thấy âm gì ở đầu?`, done: `${w.am}, ${w.tieng}`, gt: () => GT.amDau(w), text: `Âm đầu của “${w.tieng}”` };
  } },
  dauthanh: { ten: "Dấu thanh", g: "à á ả ạ", tao() {
    const t = pick(locHoc(TIENG_CO_DAU)), w = TU_VUNG.find(x => x.tieng === t), d = tenDau(w.tieng);
    const sai = shuffle(Object.keys(DAU).filter(x => x !== d)).slice(0, 3).map(x => doiDau(w.tieng, x));
    return { key: w.tieng, ask: "Tiếng nào viết đúng dấu thanh?", say: w.tu, visual: `<span class="emo">${w.hinh}</span>`, ...opt(w.tieng, sai), hint: "Con đọc to từng bảng rồi nhìn lại hình nhé.", done: `${w.tu}, dấu ${d}`, gt: () => GT.dauThanh(w), text: `Dấu thanh của “${w.tieng}”` };
  } },
  van: { ten: "Tìm vần", g: "eo ao", tao() {
    const w = pick(locHoc(TU_VUNG.filter(x => x.van), x => x.tu));
    return { key: w.tieng, ask: `Tiếng “${w.tieng}” có vần gì?`, visual: `<span class="emo">${w.hinh}</span> <span class="word">${w.tieng}</span>`, ...opt(w.van, VAN_GAN_GIONG[w.van]), hint: w.am ? `Con bỏ âm đầu “${w.am}” và dấu thanh, phần còn lại là vần.` : "Tiếng này không có âm đầu. Con bỏ dấu thanh, phần còn lại là vần.", done: `Tiếng “${w.tieng}” có vần ${w.van}.`, gt: () => GT.van(w) };
  } },
  doctu: { ten: "Đọc từ", g: "🐈 mèo", tao() {
    const kho = shuffle(tuCoHinh()), w = kho[0], sai = kho.filter((x, i) => i && x.hinh !== w.hinh && !ganHinh(x.tu, w.tu) && kho.findIndex(y => y.hinh === x.hinh) === i).slice(0, 3);
    if (Math.random() < .5) return { key: "a" + w.tu, ask: "Từ nào đúng với hình?", visual: `<span class="emo">${w.hinh}</span>`, ...opt(w.tu, sai.map(x => x.tu)), hint: "Con đánh vần từng bảng nhé.", done: w.tu, gt: () => GT.docTu(w), text: `Đọc từ “${w.tu}”` };
    return { key: "b" + w.tu, ask: "Đọc từ rồi chọn hình đúng", visual: `<span class="word">${w.tu}</span>`, ...opt(w.hinh, sai.map(x => x.hinh)), hint: "Con đánh vần từng tiếng, rồi đọc trơn cả từ.", done: w.tu, gt: () => GT.docTu(w), text: `Đọc từ “${w.tu}”` };
  } },
  chinhta: { ten: "Chính tả", g: "ng ngh", tao() {
    const [t, r, s] = pick(locHoc(CHINH_TA, x => x[0].replace("_", x[1])));
    const o = [r, s].sort((a, b) => a.length - b.length || a.localeCompare(b));
    return { key: t, ask: `Điền ${o[0]} hay ${o[1]}?`, say: t.replace("_", r), visual: `<span class="word">${t.replace("_", '<span class="blank"></span>')}</span>`, fill: r, options: o, raw: o, answer: o.indexOf(r), hint: GOI_Y_K[o[0]], done: t.replace("_", r), gt: () => GT.chinhTa(t, r), text: `Chính tả “${t.replace("_", r)}”` };
  } },
  xepcau: { ten: "Xếp câu", g: "Bé đi…", tao() {
    const p = pick(locHoc([...CAU, ...CAU_SACH])).split("|"), k = rnd(0, p.length - 2), truoc = p.slice(0, k).join(" ");
    return { key: p.join() + k, ask: k ? "Từ nào đứng tiếp theo?" : "Từ nào đứng đầu câu?", visual: `<span class="word">${esc(truoc)} <span class="blank"></span> …</span>`, fill: esc(p[k]), ...opt(p[k], p.slice(k + 1)), hint: "Từ đầu câu viết hoa. Từ cuối câu có dấu chấm.", done: p.join(" "), gt: () => GT.xepCau(p), text: `Xếp câu “${p.join(" ")}”` };
  } }
};
const KE = [
  ["Toán học kì 1", ["dem", "sosanh10", "hinh", "cong10"], "s1"],
  ["Toán học kì 2", ["chuc", "sosanh100", "cong100", "gio", "baitoan"], "s2"],
  ["Tiếng Việt", ["amdau", "dauthanh", "van", "doctu", "chinhta", "xepcau"], "s3"]
];
let giao = null; // câu hỏi nhận từ đường link
const tenBai = id => id === "rieng" ? "Câu hỏi của lớp" : id === "giao" ? "Bài thầy cô giao" : BAI[id].ten;
function taoBo(id, n, lap) {
  if (id === "rieng" || id === "giao") {
    const src = id === "giao" ? giao : store.cauHoi;
    let l = shuffle(src); while (l.length < n && lap) l = l.concat(shuffle(src));
    return l.slice(0, lap ? n : 60).map(c => ({ key: c.q, ask: c.q, visual: "", ...opt(c.d, c.s), hint: "Con đọc lại câu hỏi rồi chọn lại nhé.", done: c.d, gt: () => GT.rieng(c) }));
  }
  const out = [], seen = new Set(); let tries = 0;
  while (out.length < n) { const q = BAI[id].tao(); if (seen.has(q.key) && tries++ < 300) continue; seen.add(q.key); out.push(q); }
  return out;
}
