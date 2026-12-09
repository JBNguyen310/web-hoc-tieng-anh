// ============================================================
// app.js — "BỘ NÃO" CỦA TRANG WEB
// Đọc từ trên xuống: mỗi phần có tiêu đề giải thích nó làm gì.
// ============================================================
{
  // ---------- 1. Công cụ nhỏ ----------
  const $ = (id) => document.getElementById(id);                 // lấy phần tử theo id
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

  // ---------- 1b. Từ do giáo viên tự thêm ----------
  // Lưu trong bộ nhớ trình duyệt, dạng: [{ topic, en, ipa, vi, ex, exVi }, ...]
  const CKEY = "hoc-tieng-anh-tu-them-v1";
  let custom = [];
  try { const c = JSON.parse(localStorage.getItem(CKEY) || "[]"); if (Array.isArray(c)) custom = c.map(clean).filter(Boolean); } catch (e) {}
  const persistCustom = () => { try { localStorage.setItem(CKEY, JSON.stringify(custom)); } catch (e) {} };

  // Làm sạch một từ: cắt khoảng trắng, giới hạn độ dài, bỏ nếu thiếu chủ đề / từ / nghĩa
  function clean(x) {
    if (!x || typeof x !== "object") return null;
    const f = (k, n) => String(x[k] ?? "").trim().slice(0, n);
    const w = { topic: f("topic", 40), en: f("en", 40), ipa: f("ipa", 40), vi: f("vi", 60), ex: f("ex", 120), exVi: f("exVi", 120) };
    return w.topic && w.en && w.vi ? w : null;
  }

  // Ghép từ có sẵn (data.js) với từ giáo viên thêm, rồi tạo danh sách "Tất cả"
  const BASE = TOPICS.map((t) => ({ ...t, words: [...t.words] }));
  let ALL = [];
  function buildTopics() {
    TOPICS.length = 0;
    BASE.forEach((t) => TOPICS.push({ ...t, words: [...t.words] }));
    custom.forEach((c) => {
      let t = TOPICS.find((x) => x.name.toLowerCase() === c.topic.toLowerCase());
      if (!t) { t = { id: "them-" + c.topic.toLowerCase(), name: c.topic, words: [] }; TOPICS.push(t); }
      t.words.push({ ...c });
    });
    TOPICS.forEach((t) => t.words.forEach((w) => (w.topic = t.name)));
    ALL = TOPICS.flatMap((t) => t.words);
  }
  buildTopics();

  // ---------- 2. Ghi nhớ tiến độ (localStorage = bộ nhớ của trình duyệt) ----------
  const KEY = "hoc-tieng-anh-v1";
  let save = { learned: {}, best: 0, lastDay: "", streak: 0 };
  try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (e) { /* không có bộ nhớ: vẫn chạy bình thường */ }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };

  // Đếm số ngày học liên tiếp
  {
    const today = dayKey();
    const y = new Date(); y.setDate(y.getDate() - 1);
    if (save.lastDay !== today) {
      save.streak = save.lastDay === dayKey(y) ? save.streak + 1 : 1;
      save.lastDay = today;
      persist();
    }
  }

  // ---------- 3. Phát âm bằng giọng máy của trình duyệt ----------
  const canSpeak = "speechSynthesis" in window;
  function speak(text) {
    if (!canSpeak) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.85; // chậm một chút cho dễ nghe
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  // ---------- 4. Chọn chủ đề ----------
  let topicId = "all";
  function words() {
    const t = TOPICS.find((x) => x.id === topicId);
    if (!t) topicId = "all"; // chủ đề vừa bị xoá hết từ
    return t ? t.words : ALL;
  }

  function drawChips() {
    const items = [{ id: "all", name: "Tất cả" }, ...TOPICS];
    $("chips").innerHTML = items
      .map((t) => `<button class="chip" data-id="${esc(t.id)}" aria-pressed="${t.id === topicId}">${esc(t.name)}</button>`)
      .join("");
  }
  $("chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    topicId = b.dataset.id;
    drawChips();
    idx = 0; showCard();
    startQuiz(); newDict();
  });

  // ---------- 5. Chế độ THẺ TỪ ----------
  let idx = 0;
  const card = $("card");

  function showCard() {
    const list = words();
    if (idx >= list.length) idx = 0;
    const w = list[idx];
    card.classList.remove("flip");
    $("badge").textContent = w.topic;
    $("word").textContent = w.en;
    $("ipa").textContent = w.ipa;
    $("mean").textContent = w.vi;
    $("ex").innerHTML = `${esc(w.ex)} <i>${esc(w.exVi)}</i>`;
    $("count").textContent = $("count2").textContent = `${idx + 1} / ${list.length}`;
    $("know").textContent = save.learned[w.en] ? "Bỏ đánh dấu" : "Đã nhớ ✓";
    $("prev").disabled = idx === 0;
    $("listTitle").textContent = `Danh sách từ (${list.filter((x) => save.learned[x.en]).length}/${list.length} đã nhớ)`;
    $("list").innerHTML = list
      .map((x, i) => `<li><button data-i="${i}" class="${i === idx ? "on" : ""}"><span class="${save.learned[x.en] ? "done" : ""}">${esc(x.en)}</span><small>${esc(x.vi)}</small></button></li>`)
      .join("");
  }
  const go = (step) => { const n = words().length; idx = (idx + step + n) % n; showCard(); };

  card.addEventListener("click", () => card.classList.toggle("flip"));
  $("next").addEventListener("click", () => go(1));
  $("prev").addEventListener("click", () => go(-1));
  $("say").addEventListener("click", () => speak(words()[idx].en));
  $("know").addEventListener("click", () => {
    const w = words()[idx];
    if (save.learned[w.en]) delete save.learned[w.en]; else save.learned[w.en] = true;
    persist();
    if (save.learned[w.en] && idx < words().length - 1) go(1); else showCard();
  });
  $("list").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) { idx = +b.dataset.i; showCard(); }
  });
  // Phím tắt: Cách = lật, mũi tên trái/phải = chuyển thẻ
  document.addEventListener("keydown", (e) => {
    if ($("cards").hidden || e.target.tagName === "INPUT") return;
    if (e.key === " ") { e.preventDefault(); card.classList.toggle("flip"); }
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });

  // ---------- 6. Chế độ KIỂM TRA ----------
  let quiz = null;

  function startQuiz() {
    const pool = words();
    const qs = shuffle(pool).slice(0, 10).map((w) => {
      const toVi = Math.random() < 0.5; // nửa số câu hỏi Anh → Việt, nửa còn lại Việt → Anh
      const wrong = shuffle((pool.length >= 4 ? pool : ALL).filter((x) => x !== w)).slice(0, 3);
      return { w, toVi, opts: shuffle([w, ...wrong]) };
    });
    quiz = { qs, i: 0, score: 0, answered: false };
    drawQuiz();
  }

  function drawQuiz() {
    const box = $("quizBox");
    const { qs, i, score } = quiz;
    if (i >= qs.length) {
      const pts = Math.round((score / qs.length) * 10);
      if (pts > save.best) { save.best = pts; persist(); }
      const note = pts >= 8 ? "Xuất sắc! Bạn nhớ rất tốt." : pts >= 5 ? "Khá lắm! Ôn lại vài từ nữa nhé." : "Đừng nản! Hãy lật thẻ ôn lại rồi thử lần nữa.";
      box.innerHTML = `<div class="result"><div class="q-meta"><span>Kết quả</span><span>Cao nhất: ${save.best}/10</span></div>
        <div class="big">${score}/${qs.length}</div><h2>${note}</h2>
        <div class="controls" style="justify-content:center"><button class="btn main" id="again">Làm lại bài mới</button></div></div>`;
      $("again").addEventListener("click", startQuiz);
      return;
    }
    const q = qs[i];
    box.innerHTML = `<div class="q-meta"><span>Câu ${i + 1} / ${qs.length}</span><span>Đúng: ${score}</span></div>
      <div class="meter"><i style="width:${(i / qs.length) * 100}%"></i></div>
      <div class="q-meta"><span>${q.toVi ? "Từ này nghĩa là gì?" : "Chọn từ tiếng Anh đúng"}</span></div>
      <h2>${esc(q.toVi ? q.w.en : q.w.vi)}</h2>
      ${q.toVi ? `<div class="ipa">${esc(q.w.ipa)}</div>` : ""}
      <div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(q.toVi ? o.vi : o.en)}</button>`).join("")}</div>
      <div class="msg" id="qmsg"></div>
      <div class="controls"><button class="btn main" id="qnext" hidden>Câu tiếp →</button></div>`;
    quiz.answered = false;
    if (q.toVi && !$("quiz").hidden) speak(q.w.en); // chỉ đọc khi đang mở tab Kiểm tra
    box.querySelector(".opts").addEventListener("click", (e) => {
      const b = e.target.closest(".opt");
      if (!b || quiz.answered) return;
      quiz.answered = true;
      const picked = q.opts[+b.dataset.k];
      const ok = picked === q.w;
      if (ok) quiz.score++;
      box.querySelectorAll(".opt").forEach((el, k) => {
        if (q.opts[k] === q.w) el.classList.add("right");
        else if (el === b) el.classList.add("wrong");
        el.disabled = true;
      });
      $("qmsg").className = "msg " + (ok ? "ok" : "no");
      $("qmsg").textContent = ok ? "Chính xác!" : `Chưa đúng. "${q.w.en}" nghĩa là "${q.w.vi}".`;
      if (!q.toVi) speak(q.w.en);
      $("qnext").hidden = false;
      $("qnext").focus();
    });
    $("qnext").addEventListener("click", () => { quiz.i++; drawQuiz(); });
  }

  // ---------- 7. Chế độ NGHE & VIẾT ----------
  let dict = null;

  function newDict() {
    const pool = words();
    let w;
    do { w = pool[Math.floor(Math.random() * pool.length)]; } while (dict && pool.length > 1 && w === dict.w);
    dict = { w, hint: 0, done: false };
    drawDict();
  }

  function drawDict() {
    const { w } = dict;
    $("dictBox").innerHTML = `<div class="q-meta"><span>Nghe rồi gõ lại từ tiếng Anh</span><span>${esc(w.topic)}</span></div>
      <h2>${canSpeak ? "Bấm nút vàng để nghe" : `Gõ từ có nghĩa: “${esc(w.vi)}”`}</h2>
      <p class="ipa" id="dHint">${canSpeak ? "Có thể nghe lại bao nhiêu lần tuỳ thích." : "Trình duyệt này không hỗ trợ đọc to, nên bạn dịch nghĩa nhé."}</p>
      <div class="controls">
        ${canSpeak ? `<button class="btn say" id="dPlay">Nghe từ</button>` : ""}
        <button class="btn" id="dMean">Xem nghĩa</button>
        <button class="btn" id="dLetter">Gợi ý 1 chữ cái</button>
      </div>
      <form class="type" id="dForm" autocomplete="off">
        <input id="dIn" placeholder="Gõ từ bạn nghe được..." autocapitalize="off" spellcheck="false" aria-label="Câu trả lời">
        <button class="btn main">Kiểm tra</button>
      </form>
      <div class="msg" id="dMsg"></div>
      <div class="controls"><button class="btn" id="dSkip">Từ khác →</button></div>`;

    if (canSpeak) $("dPlay").addEventListener("click", () => speak(w.en));
    $("dMean").addEventListener("click", () => { $("dHint").textContent = `Nghĩa: ${w.vi} · Phiên âm: ${w.ipa}`; });
    $("dLetter").addEventListener("click", () => {
      dict.hint = Math.min(dict.hint + 1, w.en.length);
      $("dHint").textContent = `Gợi ý: ${w.en.slice(0, dict.hint)}${"_".repeat(w.en.length - dict.hint)}`;
    });
    $("dSkip").addEventListener("click", newDict);
    $("dForm").addEventListener("submit", (e) => {
      e.preventDefault(); // không gửi biểu mẫu đi đâu cả, chỉ kiểm tra tại chỗ
      const typed = $("dIn").value.trim().toLowerCase();
      if (!typed) return;
      const msg = $("dMsg");
      if (dict.done) { newDict(); return; }
      if (typed === w.en.toLowerCase()) {
        dict.done = true;
        msg.className = "msg ok";
        msg.textContent = `Đúng rồi! "${w.en}" = ${w.vi}. Nhấn Enter để sang từ khác.`;
      } else {
        msg.className = "msg no";
        msg.textContent = "Chưa đúng, nghe lại và thử lần nữa nhé.";
      }
    });
  }

  // ---------- 8. Chế độ TIẾN ĐỘ ----------
  function drawProgress() {
    $("sLearned").textContent = Object.keys(save.learned).length;
    $("sStreak").textContent = save.streak;
    $("sBest").textContent = save.best;
    $("rows").innerHTML = TOPICS.map((t) => {
      const n = t.words.filter((w) => save.learned[w.en]).length;
      return `<div class="row"><div class="row-h">${esc(t.name)}<span>${n} / ${t.words.length}</span></div>
        <div class="meter"><i style="width:${(n / t.words.length) * 100}%"></i></div></div>`;
    }).join("");
  }
  let armed = false; // bấm 2 lần mới xoá, tránh xoá nhầm
  $("reset").addEventListener("click", () => {
    if (!armed) { armed = true; $("reset").textContent = "Bấm lần nữa để xác nhận xoá"; return; }
    armed = false;
    save = { learned: {}, best: 0, lastDay: dayKey(), streak: 1 };
    persist();
    $("reset").textContent = "Xoá tiến độ và học lại từ đầu";
    drawProgress(); showCard();
  });

  // ---------- 9. Chế độ GIÁO VIÊN: tự thêm thẻ từ ----------
  // Sau mỗi lần thêm / xoá / nhập: lưu lại và vẽ lại mọi phần
  function afterChange() {
    persistCustom();
    buildTopics();
    drawChips(); showCard(); startQuiz(); newDict(); drawTeach();
  }
  const exists = (w) => custom.some((c) => c.topic.toLowerCase() === w.topic.toLowerCase() && c.en.toLowerCase() === w.en.toLowerCase())
    || BASE.some((t) => t.name.toLowerCase() === w.topic.toLowerCase() && t.words.some((x) => x.en.toLowerCase() === w.en.toLowerCase()));

  function drawTeach() {
    $("topicList").innerHTML = TOPICS.map((t) => `<option value="${esc(t.name)}">`).join("");
    $("mineTitle").textContent = `Từ đã thêm (${custom.length})`;
    $("mine").innerHTML = custom.length
      ? custom.map((c, i) => `<li><span class="w"><b>${esc(c.en)}</b><small>${esc(c.vi)} · ${esc(c.topic)}</small></span><button data-i="${i}" aria-label="Xoá ${esc(c.en)}">Xoá</button></li>`).join("")
      : `<li class="empty">Chưa có từ nào. Hãy thêm từ đầu tiên ở khung bên cạnh.</li>`;
  }

  $("addForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const w = clean({ topic: $("fTopic").value, en: $("fEn").value, ipa: $("fIpa").value, vi: $("fVi").value, ex: $("fEx").value, exVi: $("fExVi").value });
    const msg = $("aMsg");
    if (!w) { msg.className = "msg no"; msg.textContent = "Hãy điền chủ đề, từ tiếng Anh và nghĩa tiếng Việt."; return; }
    if (exists(w)) { msg.className = "msg no"; msg.textContent = `Từ "${w.en}" đã có trong chủ đề "${w.topic}".`; return; }
    custom.push(w);
    afterChange();
    msg.className = "msg ok";
    msg.textContent = `Đã thêm "${w.en}" vào chủ đề "${w.topic}".`;
    ["fEn", "fIpa", "fVi", "fEx", "fExVi"].forEach((id) => ($(id).value = "")); // giữ chủ đề để thêm tiếp
    $("fEn").focus();
  });

  $("mine").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Chắc chưa?"; return; } // bấm 2 lần mới xoá
    custom.splice(+b.dataset.i, 1);
    afterChange();
  });

  // Tải bộ từ đã thêm thành một tệp để gửi cho học sinh
  $("exp").addEventListener("click", () => {
    const msg = $("iMsg");
    if (!custom.length) { msg.className = "msg no"; msg.textContent = "Chưa có từ nào để tải."; return; }
    const url = URL.createObjectURL(new Blob([JSON.stringify(custom, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url; a.download = "tu-vung-them.json";
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    msg.className = "msg ok"; msg.textContent = "Đã tải tệp tu-vung-them.json.";
  });

  // Nhập tệp từ vựng giáo viên gửi
  $("imp").addEventListener("click", () => $("impFile").click());
  $("impFile").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const msg = $("iMsg");
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data)) throw new Error();
      let added = 0;
      data.map(clean).filter(Boolean).forEach((w) => { if (!exists(w)) { custom.push(w); added++; } });
      afterChange();
      msg.className = "msg ok"; msg.textContent = `Đã nhập ${added} từ mới.`;
    } catch (err) {
      msg.className = "msg no"; msg.textContent = "Tệp không đúng. Hãy chọn tệp tu-vung-them.json do giáo viên gửi.";
    }
  });

  // ---------- 10. Chuyển giữa các chế độ (tab) ----------
  function openView(name) {
    document.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.view === name));
    document.querySelectorAll(".view").forEach((v) => (v.hidden = v.id !== name));
    $("topicBar").hidden = name === "prog" || name === "teach";
    if (name === "prog") drawProgress();
    if (name === "teach") drawTeach();
    if (name === "cards") showCard();
  }
  document.querySelector(".tabs").addEventListener("click", (e) => {
    const t = e.target.closest(".tab");
    if (t) openView(t.dataset.view);
  });

  // ---------- 11. Khởi động ----------
  drawChips();
  showCard();
  startQuiz();
  newDict();
}
