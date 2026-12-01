const STORAGE_KEY = "kodedasar_completed_v3";

const state = {
  category: "html",
  lessonId: "html-intro",
  search: "",
  refLang: "all",
  refSearch: "",
  completed: loadCompleted()
};

const els = {
  catTabs: document.getElementById("catTabs"),
  searchInput: document.getElementById("searchInput"),
  progressText: document.getElementById("progressText"),
  openSyncBtn: document.getElementById("openSyncBtn"),
  syncModal: document.getElementById("syncModal"),
  closeSyncBtn: document.getElementById("closeSyncBtn"),
  syncExportCode: document.getElementById("syncExportCode"),
  copySyncBtn: document.getElementById("copySyncBtn"),
  syncImportCode: document.getElementById("syncImportCode"),
  mergeSyncBtn: document.getElementById("mergeSyncBtn"),
  replaceSyncBtn: document.getElementById("replaceSyncBtn"),
  syncFeedback: document.getElementById("syncFeedback"),
  sidebar: document.getElementById("sidebar"),
  sidebarTitle: document.getElementById("sidebarTitle"),
  lessonList: document.getElementById("lessonList"),
  resetProgressBtn: document.getElementById("resetProgressBtn"),
  menuBtn: document.getElementById("menuBtn"),
  backdrop: document.getElementById("backdrop"),
  brandLink: document.getElementById("brandLink"),
  lessonView: document.getElementById("lessonView"),
  refView: document.getElementById("refView"),
  lessonBadge: document.getElementById("lessonBadge"),
  lessonTitle: document.getElementById("lessonTitle"),
  doneBtn: document.getElementById("doneBtn"),
  lessonBody: document.getElementById("lessonBody"),
  checklistCard: document.getElementById("checklistCard"),
  checklistItems: document.getElementById("checklistItems"),
  solutionBtn: document.getElementById("solutionBtn"),
  codeEditor: document.getElementById("codeEditor"),
  previewFrame: document.getElementById("previewFrame"),
  consoleOut: document.getElementById("consoleOut"),
  copyBtn: document.getElementById("copyBtn"),
  resetCodeBtn: document.getElementById("resetCodeBtn"),
  runBtn: document.getElementById("runBtn"),
  quizCard: document.getElementById("quizCard"),
  quizQuestion: document.getElementById("quizQuestion"),
  quizOptions: document.getElementById("quizOptions"),
  quizFeedback: document.getElementById("quizFeedback"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  refFilters: document.getElementById("refFilters"),
  refSearchInput: document.getElementById("refSearchInput"),
  refTableBody: document.getElementById("refTableBody")
};

function loadCompleted() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("kodedasar_completed_v2");
    return saved ? new Set(JSON.parse(saved)) : new Set();
  } catch {
    return new Set();
  }
}

function saveCompleted() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.completed]));
  } catch {
    // Abaikan jika storage dibatasi browser
  }
}

function encodeProgressCode() {
  const byteLen = Math.ceil(LESSONS.length / 8);
  const bytes = new Uint8Array(byteLen);
  LESSONS.forEach((lesson, idx) => {
    if (state.completed.has(lesson.id)) {
      bytes[Math.floor(idx / 8)] |= 1 << (idx % 8);
    }
  });
  let sum = 0;
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    sum = (sum + bytes[i]) & 0xff;
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  const check = sum.toString(16).padStart(2, "0");
  return `KD1-${hex.toUpperCase()}-${check.toUpperCase()}`;
}

function decodeProgressCode(rawInput) {
  const text = rawInput.trim();
  if (!text) return null;

  if (text.startsWith("[")) {
    try {
      const arr = JSON.parse(text);
      if (!Array.isArray(arr)) return null;
      const validIds = new Set(LESSONS.map((l) => l.id));
      return new Set(arr.filter((id) => validIds.has(id)));
    } catch {
      return null;
    }
  }

  const parts = text.toUpperCase().split("-");
  if (parts.length !== 3 || parts[0] !== "KD1") return null;
  const hex = parts[1];
  const checkHex = parts[2];
  if (!/^[0-9A-F]+$/.test(hex) || hex.length % 2 !== 0 || !/^[0-9A-F]{2}$/.test(checkHex)) {
    return null;
  }

  const bytes = new Uint8Array(hex.length / 2);
  let sum = 0;
  for (let i = 0; i < bytes.length; i++) {
    const val = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    bytes[i] = val;
    sum = (sum + val) & 0xff;
  }

  if (sum !== parseInt(checkHex, 16)) return null;

  const restored = new Set();
  const maxBits = Math.min(LESSONS.length, bytes.length * 8);
  for (let idx = 0; idx < maxBits; idx++) {
    if ((bytes[Math.floor(idx / 8)] & (1 << (idx % 8))) !== 0) {
      restored.add(LESSONS[idx].id);
    }
  }
  return restored;
}

function openSyncModal() {
  els.syncExportCode.value = encodeProgressCode();
  els.syncImportCode.value = "";
  els.syncFeedback.textContent = "";
  els.syncModal.classList.remove("hidden");
  els.syncExportCode.select();
}

function closeSyncModal() {
  els.syncModal.classList.add("hidden");
}

function applyImportedCode(mode) {
  const parsed = decodeProgressCode(els.syncImportCode.value);
  if (!parsed) {
    els.syncFeedback.style.color = "var(--danger)";
    els.syncFeedback.textContent = "Kode tidak valid. Pastikan seluruh kode KD1-... tersalin utuh.";
    return;
  }

  if (mode === "replace") {
    state.completed = parsed;
  } else {
    parsed.forEach((id) => state.completed.add(id));
  }

  saveCompleted();
  renderAll();
  els.syncExportCode.value = encodeProgressCode();
  els.syncFeedback.style.color = "var(--accent-hover)";
  els.syncFeedback.textContent =
    mode === "replace"
      ? `Progres ditimpa (${state.completed.size} / ${LESSONS.length} materi selesai).`
      : `Progres digabung (${state.completed.size} / ${LESSONS.length} materi selesai).`;
}

function getFilteredLessons() {
  const q = state.search.trim().toLowerCase();
  if (!q) {
    const activeCat = state.category === "ref" ? "html" : state.category;
    return LESSONS.filter((item) => item.category === activeCat);
  }
  return LESSONS.filter((item) => {
    const haystack = `${item.title} ${item.keywords} ${item.category}`.toLowerCase();
    return haystack.includes(q);
  });
}

function renderSidebar() {
  const titles = {
    html: "Tutorial HTML (10)",
    css: "Tutorial CSS (10)",
    js: "Tutorial JS (10)",
    project: "Proyek Mini (3)",
    ref: "Materi & Proyek"
  };

  const items = getFilteredLessons();
  els.sidebarTitle.textContent = state.search.trim()
    ? `Hasil Pencarian (${items.length})`
    : titles[state.category];

  els.lessonList.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.style.padding = "10px";
    empty.style.color = "var(--muted)";
    empty.textContent = "Materi tidak ditemukan.";
    els.lessonList.appendChild(empty);
    return;
  }

  items.forEach((lesson) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "lesson-item";
    if (state.category !== "ref" && lesson.id === state.lessonId) btn.classList.add("active");
    if (state.completed.has(lesson.id)) btn.classList.add("completed");

    const label = document.createElement("span");
    label.textContent = state.search.trim()
      ? `[${lesson.category.toUpperCase()}] ${lesson.title}`
      : lesson.title;

    const dot = document.createElement("span");
    dot.className = "check-dot";

    btn.appendChild(label);
    btn.appendChild(dot);
    btn.onclick = () => {
      state.category = lesson.category;
      state.lessonId = lesson.id;
      syncTabs();
      renderAll();
      closeMobileMenu();
    };

    li.appendChild(btn);
    els.lessonList.appendChild(li);
  });
}

function syncTabs() {
  els.catTabs.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.cat === state.category);
  });
}

function renderLesson() {
  const isRef = state.category === "ref";
  els.lessonView.classList.toggle("hidden", isRef);
  els.refView.classList.toggle("hidden", !isRef);

  els.progressText.textContent = `${state.completed.size} / ${LESSONS.length}`;

  if (isRef) {
    renderReferenceTable();
    return;
  }

  const lesson = LESSONS.find((item) => item.id === state.lessonId) || LESSONS[0];
  state.lessonId = lesson.id;
  state.category = lesson.category;
  syncTabs();

  const badgeNames = {
    html: "HTML",
    css: "CSS",
    js: "JAVASCRIPT",
    project: "STUDI KASUS PROYEK"
  };

  els.lessonBadge.textContent = badgeNames[lesson.category] || lesson.category.toUpperCase();
  els.lessonTitle.textContent = lesson.title;
  els.lessonBody.innerHTML = lesson.body;
  els.codeEditor.value = lesson.code;

  if (lesson.checklist && lesson.checklist.length > 0) {
    els.checklistCard.classList.remove("hidden");
    els.checklistItems.innerHTML = "";
    lesson.checklist.forEach((step) => {
      const li = document.createElement("li");
      const label = document.createElement("label");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      const span = document.createElement("span");
      span.textContent = step;
      label.appendChild(cb);
      label.appendChild(span);
      li.appendChild(label);
      els.checklistItems.appendChild(li);
    });
  } else {
    els.checklistCard.classList.add("hidden");
  }

  els.solutionBtn.classList.toggle("hidden", !lesson.solution);

  const isDone = state.completed.has(lesson.id);
  els.doneBtn.textContent = isDone ? "Sudah Selesai" : "Tandai Selesai";
  els.doneBtn.classList.toggle("is-done", isDone);

  renderQuiz(lesson);
  updateNavButtons();
  runPreview();
}

function renderReferenceTable() {
  const q = state.refSearch.trim().toLowerCase();
  const filtered = REFERENCE_ITEMS.filter((item) => {
    const matchLang = state.refLang === "all" || item.lang === state.refLang;
    const matchQuery = !q || `${item.syntax} ${item.desc} ${item.lang}`.toLowerCase().includes(q);
    return matchLang && matchQuery;
  });

  els.refTableBody.innerHTML = "";

  if (filtered.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = "Sintaks tidak ditemukan.";
    td.style.color = "var(--muted)";
    tr.appendChild(td);
    els.refTableBody.appendChild(tr);
    return;
  }

  filtered.forEach((item) => {
    const tr = document.createElement("tr");

    const tdLang = document.createElement("td");
    const pill = document.createElement("span");
    pill.className = "lang-pill";
    pill.textContent = item.lang;
    tdLang.appendChild(pill);

    const tdSyntax = document.createElement("td");
    const code = document.createElement("code");
    code.textContent = item.syntax;
    tdSyntax.appendChild(code);

    const tdDesc = document.createElement("td");
    tdDesc.textContent = item.desc;

    const tdAction = document.createElement("td");
    const tryBtn = document.createElement("button");
    tryBtn.className = "btn btn-primary btn-sm";
    tryBtn.textContent = "Coba";
    tryBtn.onclick = () => {
      state.category = item.lang;
      const firstInLang = LESSONS.find((l) => l.category === item.lang);
      if (firstInLang) state.lessonId = firstInLang.id;
      syncTabs();
      renderAll();
      els.codeEditor.value = item.sample;
      runPreview();
      els.codeEditor.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    tdAction.appendChild(tryBtn);

    tr.appendChild(tdLang);
    tr.appendChild(tdSyntax);
    tr.appendChild(tdDesc);
    tr.appendChild(tdAction);
    els.refTableBody.appendChild(tr);
  });
}

function renderQuiz(lesson) {
  els.quizQuestion.textContent = lesson.quiz.q;
  els.quizOptions.innerHTML = "";
  els.quizFeedback.textContent = "";
  els.quizFeedback.style.color = "var(--text)";

  lesson.quiz.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt";
    btn.textContent = optText;
    btn.onclick = () => {
      els.quizOptions.querySelectorAll(".quiz-opt").forEach((b) => {
        b.classList.remove("correct", "wrong");
      });
      if (idx === lesson.quiz.answer) {
        btn.classList.add("correct");
        els.quizFeedback.style.color = "var(--accent-hover)";
        els.quizFeedback.textContent = lesson.quiz.explain;
      } else {
        btn.classList.add("wrong");
        els.quizFeedback.style.color = "var(--danger)";
        els.quizFeedback.textContent = "Kurang tepat, coba pilih jawaban lain.";
      }
    };
    els.quizOptions.appendChild(btn);
  });
}

function updateNavButtons() {
  const idx = LESSONS.findIndex((item) => item.id === state.lessonId);
  els.prevBtn.disabled = idx <= 0;
  els.nextBtn.disabled = idx >= LESSONS.length - 1;
}

function runPreview() {
  const userCode = els.codeEditor.value;
  els.consoleOut.className = "console-out";
  els.consoleOut.textContent = "Menjalankan kode...";

  const runtimeBridge = `
<script>
  (function() {
    const fmt = (v) => {
      if (typeof v === "object" && v !== null) {
        try { return JSON.stringify(v); } catch (e) { return String(v); }
      }
      return String(v);
    };
    const send = (type, args) => {
      try {
        parent.postMessage({ source: "kodedasar-preview", type, text: args.map(fmt).join(" ") }, "*");
      } catch (e) {}
    };
    const origLog = console.log;
    const origErr = console.error;
    console.log = function(...args) {
      send("log", args);
      origLog.apply(console, args);
    };
    console.error = function(...args) {
      send("error", args);
      origErr.apply(console, args);
    };
    window.onerror = function(msg, url, line) {
      send("error", ["Error (baris " + line + "): " + msg]);
      return false;
    };
  })();
<\/script>`;

  const hasHtmlWrapper = /<html[\s>]/i.test(userCode);
  const fullDoc = hasHtmlWrapper
    ? userCode.replace(/<head[^>]*>/i, (m) => m + runtimeBridge)
    : `<!DOCTYPE html><html><head><meta charset="UTF-8">${runtimeBridge}</head><body>${userCode}</body></html>`;

  els.previewFrame.srcdoc = fullDoc;

  setTimeout(() => {
    if (els.consoleOut.textContent === "Menjalankan kode...") {
      els.consoleOut.textContent = "Berhasil dijalankan tanpa error.";
    }
  }, 150);
}

window.addEventListener("message", (event) => {
  if (!event.data || event.data.source !== "kodedasar-preview") return;
  if (
    els.consoleOut.textContent === "Menjalankan kode..." ||
    els.consoleOut.textContent === "Berhasil dijalankan tanpa error."
  ) {
    els.consoleOut.textContent = "";
  }
  if (event.data.type === "error") {
    els.consoleOut.classList.add("has-error");
  }
  els.consoleOut.textContent += (els.consoleOut.textContent ? "\n" : "") + event.data.text;
});

function copyTextFromInput(inputEl, btnEl) {
  const text = inputEl.value;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => flashCopied(btnEl)).catch(() => fallbackCopyInput(inputEl, btnEl));
  } else {
    fallbackCopyInput(inputEl, btnEl);
  }
}

function fallbackCopyInput(inputEl, btnEl) {
  inputEl.select();
  document.execCommand("copy");
  window.getSelection().removeAllRanges();
  flashCopied(btnEl);
}

function flashCopied(btnEl) {
  const orig = btnEl.textContent;
  btnEl.textContent = "Tersalin";
  setTimeout(() => {
    btnEl.textContent = orig;
  }, 1200);
}

function openMobileMenu() {
  els.sidebar.classList.add("open");
  els.backdrop.classList.add("show");
}

function closeMobileMenu() {
  els.sidebar.classList.remove("open");
  els.backdrop.classList.remove("show");
}

function renderAll() {
  syncTabs();
  renderSidebar();
  renderLesson();
}

els.catTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  state.category = btn.dataset.cat;
  state.search = "";
  els.searchInput.value = "";
  if (state.category !== "ref") {
    const firstInCat = LESSONS.find((item) => item.category === state.category);
    if (firstInCat) state.lessonId = firstInCat.id;
  }
  renderAll();
});

els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderSidebar();
});

els.refFilters.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  state.refLang = chip.dataset.lang;
  els.refFilters.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.lang === state.refLang);
  });
  renderReferenceTable();
});

els.refSearchInput.addEventListener("input", (e) => {
  state.refSearch = e.target.value;
  renderReferenceTable();
});

els.doneBtn.addEventListener("click", () => {
  if (state.completed.has(state.lessonId)) {
    state.completed.delete(state.lessonId);
  } else {
    state.completed.add(state.lessonId);
  }
  saveCompleted();
  renderAll();
});

els.resetProgressBtn.addEventListener("click", () => {
  state.completed.clear();
  saveCompleted();
  renderAll();
});

els.openSyncBtn.addEventListener("click", openSyncModal);
els.closeSyncBtn.addEventListener("click", closeSyncModal);
els.syncModal.addEventListener("click", (e) => {
  if (e.target === els.syncModal) closeSyncModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !els.syncModal.classList.contains("hidden")) {
    closeSyncModal();
  }
});
els.copySyncBtn.addEventListener("click", () => copyTextFromInput(els.syncExportCode, els.copySyncBtn));
els.mergeSyncBtn.addEventListener("click", () => applyImportedCode("merge"));
els.replaceSyncBtn.addEventListener("click", () => applyImportedCode("replace"));

els.runBtn.addEventListener("click", runPreview);

els.resetCodeBtn.addEventListener("click", () => {
  const lesson = LESSONS.find((item) => item.id === state.lessonId);
  if (lesson) {
    els.codeEditor.value = lesson.code;
    runPreview();
  }
});

els.solutionBtn.addEventListener("click", () => {
  const lesson = LESSONS.find((item) => item.id === state.lessonId);
  if (lesson && lesson.solution) {
    els.codeEditor.value = lesson.solution;
    runPreview();
  }
});

els.copyBtn.addEventListener("click", () => copyTextFromInput(els.codeEditor, els.copyBtn));

els.codeEditor.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    runPreview();
    return;
  }
  if (e.key === "Tab") {
    e.preventDefault();
    const start = els.codeEditor.selectionStart;
    const end = els.codeEditor.selectionEnd;
    els.codeEditor.value =
      els.codeEditor.value.substring(0, start) + "  " + els.codeEditor.value.substring(end);
    els.codeEditor.selectionStart = els.codeEditor.selectionEnd = start + 2;
  }
});

els.prevBtn.addEventListener("click", () => {
  const idx = LESSONS.findIndex((item) => item.id === state.lessonId);
  if (idx > 0) {
    state.lessonId = LESSONS[idx - 1].id;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

els.nextBtn.addEventListener("click", () => {
  const idx = LESSONS.findIndex((item) => item.id === state.lessonId);
  if (idx < LESSONS.length - 1) {
    state.lessonId = LESSONS[idx + 1].id;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

els.brandLink.addEventListener("click", (e) => {
  e.preventDefault();
  state.category = "html";
  state.lessonId = "html-intro";
  state.search = "";
  els.searchInput.value = "";
  renderAll();
});

els.menuBtn.addEventListener("click", openMobileMenu);
els.backdrop.addEventListener("click", closeMobileMenu);

renderAll();
