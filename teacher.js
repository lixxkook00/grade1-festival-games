/* ---------- Đường link giao bài ---------- */
const enc = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const dec = s => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))));
function sach(l) {
  if (!Array.isArray(l)) return [];
  return l.slice(0, 60).map(c => ({ q: String(c?.q ?? "").slice(0, 200), d: String(c?.d ?? "").slice(0, 60), s: [...new Set((Array.isArray(c?.s) ? c.s : []).map(x => String(x).slice(0, 60)))].filter(x => x && x !== String(c?.d)).slice(0, 3), ...(c?.g ? { g: String(c.g).slice(0, 200) } : {}) })).filter(c => c.q && c.d && c.s.length);
}
const link = id => location.href.split("#")[0] + (id === "rieng" ? "#bai=" + enc(store.cauHoi) : "#choi=" + id);
/* ---------- Góc giáo viên ---------- */
function openTeacher() {
  const d = $("#teacher");
  const sel = (id, v, l) => `<select id="${id}">${l.map(([a, b]) => `<option value="${a}" ${a === v ? "selected" : ""}>${b}</option>`).join("")}</select>`;
  d.innerHTML = `<div class="t"><header><h2 id="teacher-title">Góc giáo viên</h2><button class="btn" id="x">Xong</button></header>
  <section><h3>Lớp học</h3>
    <label>Tên lớp<input type="text" id="lop" maxlength="60" placeholder="Lớp 1A" value="${esc(store.lop)}"></label>
    <div class="two"><label>Số tổ${sel("soTo", store.soTo, [[1, "Cả lớp một đội"], [2, "2 tổ"], [3, "3 tổ"], [4, "4 tổ"]])}</label>
    <label>Số câu mỗi tổ${sel("cau", store.cauMoiTo, [[3, "3 câu"], [5, "5 câu"], [8, "8 câu"], [10, "10 câu"]])}</label></div>
    <label>Tên học sinh để gọi ngẫu nhiên, mỗi dòng một bạn<textarea id="ten" rows="4">${esc(store.ten.join("\n"))}</textarea></label>
    <p class="note">Tên chỉ lưu trên máy này, không gửi đi đâu và không nằm trong đường link.</p></section>
  <section><h3>Giải thích đáp án</h3><label>Sau khi trả lời đúng${sel("giaiT", store.giai, [["luon", "Luôn giải thích vì sao đúng"], ["sai", "Chỉ giải thích khi con đã chọn sai"], ["tat", "Không giải thích"]])}</label></section>
  <section><h3>Âm thanh</h3>
    <label class="in"><input type="checkbox" id="am" ${store.amThanh ? "checked" : ""}>Tiếng báo đúng, sai</label>
    <label class="in"><input type="checkbox" id="nh" ${store.nhac ? "checked" : ""}>Nhạc nền</label>
    <label class="in"><input type="checkbox" id="doc" ${store.tuDoc ? "checked" : ""}>Tự đọc câu hỏi và lời giải thích</label>
    <p class="note">${voice ? "Máy này có giọng đọc tiếng Việt." : "Máy này chưa có giọng đọc tiếng Việt nên nút loa đang ẩn. Thầy cô thử mở bằng Microsoft Edge, hoặc cài giọng tiếng Việt trong phần ngôn ngữ của máy."}</p></section>
  <section><h3>Câu hỏi của lớp</h3><form id="f">
    <label>Câu hỏi<input type="text" id="cq" maxlength="200" required placeholder="Thủ đô của nước ta là thành phố nào?"></label>
    <div class="two"><label>Đáp án đúng<input type="text" id="cd" maxlength="60" required></label><label>Đáp án sai<input type="text" class="cs" maxlength="60" required></label>
    <label>Đáp án sai (không bắt buộc)<input type="text" class="cs" maxlength="60"></label><label>Đáp án sai (không bắt buộc)<input type="text" class="cs" maxlength="60"></label></div>
    <label>Giải thích vì sao đúng (không bắt buộc)<input type="text" id="cg" maxlength="200"></label>
    <button class="btn">Thêm câu hỏi</button></form><p class="msg" id="fm" role="status"></p><ol id="ds"></ol></section>
  <section><h3>Giao bài về nhà</h3><label>Chọn bài<select id="gb"></select></label><button class="btn" id="cp">Chép đường link</button><p class="msg" id="lm" role="status"></p></section></div>`;
  const ds = () => {
    $("#ds").innerHTML = store.cauHoi.map((c, i) => `<li>${esc(c.q)} <b>${esc(c.d)}</b> <button class="link" data-x="${i}" aria-label="Xoá câu ${i + 1}">Xoá</button></li>`).join("");
    $$("[data-x]").forEach(b => b.onclick = () => { store.cauHoi.splice(+b.dataset.x, 1); save(); ds(); });
    { const p = tien(), o = (l, f) => l.map(i => `<option value="${i}">${f ? f(i) : BAI[i].ten}</option>`).join(""), n = baiHienTai(), on = [layBai("tuanT" + p.tuan), layBai("tuanV" + p.tuan), layBai("onT" + p.t), layBai("onV" + p.v)]; $("#gb").innerHTML = (store.cauHoi.length ? '<option value="rieng">Câu hỏi của lớp</option>' : "") + `<optgroup label="Tuần này">${o([...n.toan, ...n.tv, ...on])}</optgroup><optgroup label="Toán theo sách">${o(Object.keys(TEN_T).map(k => "t" + k))}</optgroup><optgroup label="Tiếng Việt theo sách">${o([...Array(83).keys()].map(k => "v" + (k + 1)).concat([1, 2, 3, 4, 5, 6, 7, 8].map(k => "c" + k)))}</optgroup>` + KE.map(([t, l]) => `<optgroup label="Kĩ năng: ${t}">${o(l)}</optgroup>`).join(""); }
  };
  ds();
  $("#lop").oninput = e => { store.lop = e.target.value.trim(); save(); };
  $("#ten").oninput = e => { store.ten = [...new Set(e.target.value.split("\n").map(x => x.trim()).filter(Boolean))]; save(); };
  $("#soTo").onchange = e => { store.soTo = +e.target.value; save(); };
  $("#cau").onchange = e => { store.cauMoiTo = +e.target.value; save(); };
  $("#giaiT").onchange = e => { store.giai = e.target.value; save(); };
  $("#am").onchange = e => { store.amThanh = e.target.checked; save(); };
  $("#nh").onchange = e => { store.nhac = e.target.checked; save(); };
  $("#doc").onchange = e => { store.tuDoc = e.target.checked; save(); };
  $("#f").onsubmit = e => {
    e.preventDefault();
    const [c] = sach([{ q: $("#cq").value.trim(), d: $("#cd").value.trim(), s: $$(".cs").map(x => x.value.trim()), g: $("#cg").value.trim() }]), m = $("#fm");
    if (!c) { m.className = "msg err"; m.textContent = "Cần có câu hỏi, đáp án đúng và ít nhất một đáp án sai khác đáp án đúng."; return; }
    if (store.cauHoi.length >= 60) { m.className = "msg err"; m.textContent = "Đã đủ 60 câu. Thầy cô xoá bớt câu cũ để thêm câu mới."; return; }
    store.cauHoi.push(c); save(); ds(); e.target.reset(); m.className = "msg"; m.textContent = "Đã thêm câu hỏi."; $("#cq").focus();
  };
  $("#cp").onclick = async () => {
    const u = link($("#gb").value), m = $("#lm");
    try { await navigator.clipboard.writeText(u); m.textContent = "Đã chép. Thầy cô dán vào nhóm Zalo của lớp."; }
    catch { m.textContent = "Trình duyệt không cho chép tự động. Thầy cô chép link này: " + u; }
  };
  $("#x").onclick = () => d.close();
  d.onclose = home;
  d.showModal();
}
