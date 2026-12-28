/* ---------- GIẢI THÍCH: vì sao đáp án đó đúng ----------
   Mỗi hàm trả về { tua: dòng tiêu đề, ve: hình minh hoạ, loi: [các câu giải thích] } */
const boDau = t => [...t.normalize("NFD")].filter(c => !reDau.test(c)).join("").normalize("NFC");
const hoa1 = s => s[0].toUpperCase() + s.slice(1);
const TEN_AM = { b: "bờ", c: "cờ", ch: "chờ", d: "dờ", "đ": "đờ", g: "gờ", gh: "gờ", gi: "gi", h: "hờ", k: "ca", kh: "khờ", l: "lờ", m: "mờ", n: "nờ", ng: "ngờ", ngh: "ngờ", nh: "nhờ", p: "pờ", ph: "phờ", qu: "quờ", r: "rờ", s: "sờ", t: "tờ", th: "thờ", tr: "trờ", v: "vờ", x: "xờ" };
const cham = (n, lop, tu = 0, chu = true) => Array.from({ length: n }, (_, i) => `<i class="ch ${lop}" style="--d:${tu + i}">${chu ? tu + i + 1 : ""}</i>`).join("");
// đánh vần: cờ – a – ca – sắc – cá
function danhVan(w) {
  const am = w.am || "", goc = boDau(w.tieng), van = (am === "qu" && /^quy./.test(goc) ? "u" : "") + goc.slice(am.length), dau = tenDau(w.tieng), co = dau !== "ngang", b = [];
  if (am) b.push(TEN_AM[am] || am, van, goc); else b.push(goc);
  if (co) b.push(dau, w.tieng);
  return { am, van, goc, dau, co, doc: b.join(" – ") };
}
function veVan(w, sang) {
  const v = danhVan(w), o = (t, k, i) => `<span class="mv ${k === sang ? "sang" : ""}" style="--d:${i * 2}">${t}</span>`, p = [];
  if (v.am) p.push(o(v.am, "am", 0)); p.push(o(v.van, "van", 1)); if (v.co) p.push(o(`dấu ${v.dau}`, "dau", 2));
  return `<span class="gh">${veDo(w.hinh)}</span><span class="manhvan">${p.join("<b>+</b>")}${p.length > 1 ? `<b>=</b><span class="mv kq" style="--d:7">${w.tieng}</span>` : ""}</span>`;
}
const GT = {
  dem: (n, h, t) => ({ ve: `<div class="demso" style="grid-template-columns:repeat(${Math.min(n, 5)},auto)">${Array.from({ length: n }, (_, i) => `<span style="--d:${i}">${veDo(h)}<b>${i + 1}</b></span>`).join("")}</div>`, loi: [n === 1 ? "Con đếm: 1." : `Con đếm lần lượt: ${Array.from({ length: n }, (_, i) => i + 1).join(", ")}.`, `Số cuối cùng là ${n}, nên có ${n} ${t}.`] }),
  soSanh(a, b, k) {
    const doc = { ">": "lớn hơn", "<": "bé hơn", "=": "bằng" }[k], tua = `${a} ${esc(k)} ${b}`, ket = `${a} ${doc} ${b}, viết là ${a} ${esc(k)} ${b}.`;
    if (a <= 10 && b <= 10) {
      const m = Math.min(a, b), hang = (n, l) => `<b>${n}</b><span>${cham(m, l, 0, false)}${Array.from({ length: n - m }, (_, i) => `<i class="ch ${l} du" style="--d:${m + i}"></i>`).join("")}</span>`;
      return { tua, ve: `<div class="haihang">${hang(a, "mau1")}${hang(b, "xanh")}</div>`, loi: [k === "=" ? (a ? "Hai hàng có số hình tròn như nhau, không hàng nào thừa." : "Hai bên đều không có hình tròn nào.") : m ? `Xếp hai hàng thẳng nhau, hàng ${a > b ? "trên" : "dưới"} thừa ra ${Math.abs(a - b)} hình tròn.` : "0 là không có gì cả.", ket] };
    }
    const c = [Math.floor(a / 10), a % 10, Math.floor(b / 10), b % 10], chuc = c[0] !== c[2], s = (x, i) => `<span class="${chuc === (i === 0) || k === "=" ? "sang" : ""}">${x}</span>`;
    return { tua, ve: `<div class="bangso"><em>Chục</em><em>Đơn vị</em>${s(c[0], 0)}${s(c[1], 1)}${s(c[2], 0)}${s(c[3], 1)}</div>`, loi: [chuc ? `So sánh số chục trước: ${c[0]} chục ${c[0] > c[2] ? "lớn hơn" : "bé hơn"} ${c[2]} chục.` : k === "=" ? "Số chục bằng nhau, số đơn vị cũng bằng nhau." : `Số chục bằng nhau, đều là ${c[0]}. So sánh số đơn vị: ${c[1]} ${doc} ${c[3]}.`, ket] };
  },
  hinh: h => ({ tua: hoa1(h), ve: HINH[h](), loi: { "hình vuông": ["Hình vuông có 4 cạnh.", "4 cạnh dài bằng nhau."], "hình tròn": ["Hình tròn cong đều một vòng.", "Hình tròn không có cạnh, không có góc nhọn."], "hình tam giác": ["Con đếm số cạnh: 1, 2, 3.", "Hình có 3 cạnh là hình tam giác."], "hình chữ nhật": ["Hình chữ nhật có 4 cạnh.", "2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau."], "khối lập phương": ["Khối lập phương giống viên xúc xắc.", "Mặt nào cũng là hình vuông."], "khối hộp chữ nhật": ["Khối hộp chữ nhật giống hộp sữa, viên gạch.", "Khối này dài hơn khối lập phương, có mặt là hình chữ nhật."] }[h] }),
  cong(a, b, h, them) {
    const v = (n, l, tu) => h ? Array.from({ length: n }, (_, i) => `<span class="vat ${l}" style="--d:${tu + i}">${veDo(h)}</span>`).join("") : cham(n, l, tu);
    return { tua: `${a} + ${b} = ${a + b}`, ve: `<div class="nhom"><span>${v(a, "mau1", 0)}</span><b>+</b><span>${v(b, "xanh", a)}</span></div>`, loi: them || (a && b ? [`Có ${a}, thêm ${b} nữa.`, `Đếm tất cả được ${a + b}.`] : [`Một số cộng với 0 thì vẫn bằng số đó.`]) };
  },
  tru(a, b, h, them) {
    const c = a - b, v = (n, l, tu) => h ? Array.from({ length: n }, (_, i) => `<span class="vat ${l}" style="--d:${tu + i}">${veDo(h)}</span>`).join("") : cham(n, l, tu, l !== "bo");
    return { tua: `${a} − ${b} = ${c}`, ve: `<div class="nhom"><span>${v(c, "mau1", 0)}${v(b, "bo", c)}</span></div>`, loi: them || (b ? [`Có ${a}, bớt đi ${b} (hình bị gạch).`, c ? `Đếm số còn lại được ${c}.` : "Bớt hết nên còn lại 0."] : ["Bớt 0 là không bớt gì.", `Vẫn còn nguyên ${a}.`]) };
  },
  thieu(a, b) { return GT.cong(a, b, "", [`Có sẵn ${a} hình đỏ, cần đủ ${a + b}.`, `Phải thêm ${b} hình xanh, nên số còn thiếu là ${b}.`]); },
  chuc: (t, u) => ({ tua: `${t * 10 + u} gồm ${t} chục và ${u} đơn vị`, ve: queTinh(t * 10 + u), loi: [`${t} bó là ${t} chục. ${u ? `${u} que lẻ là ${u} đơn vị.` : "Không có que lẻ là 0 đơn vị."}`, `Viết ${t} trước, viết ${u} sau, được số ${t * 10 + u}.`] }),
  datTinh(a, b, cong) {
    const c = cong ? a + b : a - b, d = cong ? "+" : "−", [t1, u1, t2, u2, tc, uc] = [a, b, c].flatMap(n => [Math.floor(n / 10), n % 10]);
    return { tua: `${a} ${d} ${b} = ${c}`, ve: `<div class="dattinh"><b>${d}</b><span class="cc">${t1}</span><span class="cu">${u1}</span><span class="cc">${t2 || ""}</span><span class="cu">${u2}</span><hr><span class="cc hien" style="--d:7">${tc || ""}</span><span class="cu hien" style="--d:3">${uc}</span></div>`,
      loi: [`<span class="cu">Hàng đơn vị: ${u1} ${d} ${u2} = ${uc}, viết ${uc}.</span>`, `<span class="cc">Hàng chục: ${!t2 ? `hạ ${t1}, viết ${t1}` : tc ? `${t1} ${d} ${t2} = ${tc}, viết ${tc}` : `${t1} ${d} ${t2} = 0, không cần viết`}.</span>`] };
  },
  gio: h => ({ tua: `${h} giờ`, ve: clock(h), loi: h === 12 ? ["Kim dài và kim ngắn cùng chỉ số 12.", "Lúc đó là đúng 12 giờ."] : ["Kim dài chỉ số 12 nghĩa là giờ đúng.", `<span class="cc">Kim ngắn chỉ số ${h}</span>, nên là ${h} giờ.`] }),
  ngay(i, mai) { const r = (i + (mai ? 1 : 6)) % 7; return { tua: `${mai ? "Ngày mai" : "Hôm qua"} là ${NGAY[r]}`, ve: `<div class="tuan">${NGAY.map((n, k) => `<span class="${k === i ? "nay2" : k === r ? "sang" : ""}">${k === i ? "<small>hôm nay</small>" : k === r ? `<small>${mai ? "ngày mai" : "hôm qua"}</small>` : ""}${hoa1(n)}</span>`).join("")}</div>`, loi: [mai && i === 6 ? "Hết Chủ nhật là sang tuần mới." : !mai && !i ? "Trước thứ Hai là ngày cuối của tuần trước." : "Các ngày trong tuần đi theo thứ tự.", `Ngay ${mai ? "sau" : "trước"} ${NGAY[i]} là ${NGAY[r]}.`] }; },
  baiToan(m, a, b) {
    const de = m.de(a, b), tu = (m.cong ? ["tất cả", "cả hai"] : ["còn lại"]).find(t => de.includes(t));
    return GT[m.cong ? "cong" : "tru"](a, b, m.h, [m.cong ? `Có ${a}, thêm ${b}, gộp lại được ${a + b}.` : `Có ${a}, bớt đi ${b}, còn lại ${a - b}.`, `${tu ? `Bài hỏi “${tu}”` : "Bài này"} nên làm phép ${m.cong ? "cộng" : "trừ"}.`]);
  },
  amDau(w) { const v = danhVan(w); return { tua: w.tu, ve: veVan(w, "am"), loi: [w.am === "k" ? `Âm “cờ” đứng trước ${v.van[0]} thì viết là k.` : `Nói chậm “${w.tieng}”, con nghe âm “${TEN_AM[w.am]}” ở đầu, viết là ${w.am}.`, `Đánh vần: ${v.doc}.`] }; },
  dauThanh(w) { const v = danhVan(w); return { tua: w.tu, ve: veVan(w, "dau"), loi: [`Tiếng “${v.goc}” thêm dấu ${v.dau} thành “${w.tieng}”.`, `Đánh vần: ${v.doc}.`] }; },
  van(w) { const v = danhVan(w), bo = [v.am && `âm đầu ${v.am}`, v.co && `dấu ${v.dau}`].filter(Boolean); return { tua: `Tiếng “${w.tieng}” có vần ${w.van}`, ve: veVan(w, "van"), loi: [bo.length ? `Bỏ ${bo.join(" và ")}, còn lại vần ${w.van}.` : `Tiếng “${w.tieng}” không có âm đầu, cả tiếng là vần ${w.van}.`, ...(v.doc.includes("–") ? [`Đánh vần: ${v.doc}.`] : [])] }; },
  docTu(w) { const v = danhVan(w); return { tua: w.tu, ve: veVan(w, ""), loi: [`Đánh vần: ${v.doc}.`, `Đọc trơn: ${w.tu}. Đúng với hình rồi!`] }; },
  chinhTa(t, r) {
    const [truoc, sau] = t.split("_"), ng = boDau(sau)[0], dac = r === "k" || r.endsWith("h");
    return { tua: t.replace("_", r), ve: `<span class="tuto">${truoc}<b class="cc">${r}</b><b class="cu">${sau[0]}</b>${sau.slice(1)}</span>`, loi: [`<span class="cu">Đứng sau là ${ng}</span>${dac ? "" : ", không phải e, ê, i"}, nên <span class="cc">viết ${r}</span>.`, "Nhớ nhé: k, gh, ngh chỉ đứng trước e, ê, i."] };
  },
  xepCau: p => ({ tua: p.join(" "), ve: `<div class="xep">${p.map((x, i) => `<span style="--d:${i * 2}"><small>${i + 1}</small>${esc(x)}</span>`).join("")}</div>`, loi: [`“${esc(p[0])}” viết hoa nên đứng đầu câu. “${esc(p[p.length - 1])}” có dấu chấm nên đứng cuối câu.`, "Con đọc lại cả câu nhé!"] }),
  rieng: c => ({ tua: esc(c.d), ve: "", loi: [c.g ? esc(c.g) : `Đáp án đúng là: ${esc(c.d)}.`] })
};
const docLoi = l => l.join(" ").replace(/<[^>]+>/g, "").replace(/&gt;|>/g, " lớn hơn ").replace(/&lt;|</g, " bé hơn ").replace(/&amp;/g, "và").replace(/ [+] /g, " cộng ").replace(/ − /g, " trừ ").replace(/ = /g, " bằng ").replace(/ – /g, ", ").replace(/[“”]/g, "");
const than = (x, q) => `<div class="trong2"><div class="vs">Vì sao đúng?</div><h2>${x.tua || esc(q.done)}</h2>${x.ve ? `<div class="ve2">${x.ve}</div>` : ""}<div class="loi">${x.loi.map((l, i) => `<p style="--d:${3 + i * 5}">${l}</p>`).join("")}</div>`;
// thu nhỏ chữ cho vừa khung
function vuaGiai(hop, s, cao) { const t = $(".trong2", hop); for (; s > 9; s *= .95) { hop.style.fontSize = s + "px"; const v = $(".ve2", hop), rong = t.clientWidth; if (t.offsetHeight <= cao && t.scrollWidth <= rong + 1 && (!v || v.scrollWidth <= rong + 1)) break; } }
function giai(q, next) {
  if (!q.gt || store.giai === "tat" || (store.giai === "sai" && !R.miss)) return next();
  $(".nhac")?.remove(); $(".khen")?.remove(); const x = q.gt(), d = document.createElement("div"); d.className = "giai"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Giải thích");
  d.innerHTML = `<div class="the2">${than(x, q)}<div class="hang">${voice ? `<button class="ic" id="nghe" aria-label="Nghe giải thích">${I.loa}</button>` : ""}<button class="btn w" id="boqua">Bỏ qua</button><button class="btn big" id="hieu" disabled>Con hiểu rồi</button></div></div></div>`;
  $(".game").append(d); const h = $(".the2", d); vuaGiai(h, Math.min(H * .06, W * .056, 62), H * .95 - 40);
  const doc = () => speak(`${(x.tua || q.done).replace(/<[^>]+>/g, "")}. ${docLoi(x.loi)}`.replace(/ − /g, " trừ ").replace(/ [+] /g, " cộng ").replace(/ = /g, " bằng ").replace(/&gt;/g, "lớn hơn").replace(/&lt;/g, "bé hơn"));
  if (store.tuDoc) doc(); const n = $("#nghe", d); if (n) n.onclick = doc;
  const b = $("#hieu", d); later(() => { b.disabled = false; b.focus({ preventScroll: true }); }, 900);
  const dong = () => { if (!d.isConnected) return; removeEventListener("keydown", esc2); synth?.cancel(); SFX.bam(); d.remove(); next(); };
  const esc2 = e => { if (e.key === "Escape") dong(); };
  addEventListener("keydown", esc2); b.onclick = $("#boqua", d).onclick = dong;
}
// bản thu gọn cho Kéo co, mỗi đội một khung
function giaiNho(q, khung, next) {
  if (!q.gt || store.giai === "tat" || store.giai === "sai") return later(next, 650);
  const d = document.createElement("button"); d.className = "giainho"; d.setAttribute("aria-label", "Bỏ qua giải thích"); d.innerHTML = than(q.gt(), q) + "</div><span class=\"bq\">Bỏ qua</span><i></i>"; let xong = false; const het = () => { if (xong) return; xong = true; d.remove(); next(); };
  later(() => { khung.append(d); vuaGiai(d, Math.min(H * .045, 44), d.clientHeight - 58); d.onclick = het; later(het, 5500); }, 500);
}
