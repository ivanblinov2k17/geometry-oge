(function () {
  "use strict";

  const DATA = window.GEOM_DATA;
  const IMAGES = DATA.meta.images || {};
  const GROUPS = DATA.groups;
  const TASK_ORDER = [15, 16, 17, 18, 19, 23, 24, 25];
  const TEACHER_PASSWORD = "teacher";

  const state = {
    task: "all",
    subtype: null,
    query: "",
    expanded: new Set(),
    role: "guest",
    name: "",
  };

  const el = {
    body: document.body,
    tabs: document.getElementById("taskTabs"),
    chips: document.getElementById("subtypeChips"),
    cards: document.getElementById("cards"),
    empty: document.getElementById("empty"),
    found: document.getElementById("foundCount"),
    roleHint: document.getElementById("roleHint"),
    search: document.getElementById("searchInput"),
    reset: document.getElementById("resetFilters"),
    loginBtn: document.getElementById("loginBtn"),
    logoutBtn: document.getElementById("logoutBtn"),
    roleChip: document.getElementById("roleChip"),
    heroStudent: document.getElementById("heroStudent"),
    heroTeacher: document.getElementById("heroTeacher"),
    modal: document.getElementById("loginModal"),
    form: document.getElementById("loginForm"),
    nameInput: document.getElementById("nameInput"),
    passInput: document.getElementById("passInput"),
    passwordRow: document.getElementById("passwordRow"),
    formError: document.getElementById("formError"),
    submit: document.getElementById("submitLogin"),
    roleSwitch: document.getElementById("roleSwitch"),
    statTasks: document.getElementById("statTasks"),
    statGroups: document.getElementById("statGroups"),
  };

  let modalRole = "student";

  /* ---------- storage ---------- */
  function loadSession() {
    try {
      const role = localStorage.getItem("geom_role");
      const name = localStorage.getItem("geom_name") || "";
      if (role === "teacher" || role === "student") {
        state.role = role;
        state.name = name;
      }
    } catch (e) { /* localStorage может быть недоступен */ }
  }

  function saveSession() {
    try {
      if (state.role === "guest") {
        localStorage.removeItem("geom_role");
        localStorage.removeItem("geom_name");
      } else {
        localStorage.setItem("geom_role", state.role);
        localStorage.setItem("geom_name", state.name);
      }
    } catch (e) { /* ignore */ }
  }

  /* ---------- helpers ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function withImages(text) {
    let safe = escapeHtml(text);
    safe = safe.replace(/\[\[IMG:(\d+)\]\]/g, function (_, id) {
      const file = IMAGES[id];
      if (!file) return "";
      return '<img loading="lazy" src="assets/img/' + file + '" alt="Рисунок к задаче">';
    });
    return safe;
  }

  function paragraphs(text, cls) {
    return withImages(text)
      .split(/\n+/)
      .filter(function (line) { return line.trim().length; })
      .map(function (line) { return '<p class="' + (cls || "") + '">' + line + "</p>"; })
      .join("");
  }

  function plainText(text) {
    return text.replace(/\[\[IMG:\d+\]\]/g, " ");
  }

  function isTeacher() { return state.role === "teacher"; }

  function prettyMath(text) {
    let s = text;
    s = s.replace(/\(([^()]+)\)\/\(([^()]+)\)/g, "$1/$2");
    s = s.replace(/\s*=\s*/g, " = ");
    s = s.replace(/\s{2,}/g, " ").trim();
    return s;
  }

  function solutionBody(item) {
    let text = item.solution || "";
    if (item.answer) {
      text = text.replace(/\s*Ответ:\s*[^\n]*\.?\s*$/i, "").trim();
    }
    return paragraphs(prettyMath(text));
  }

  function solutionHtml(item) {
    if (!isTeacher()) {
      return '<div class="locked"><span>🔒</span><span>Решение и ответ доступны учителю. Войдите как учитель, чтобы открыть.</span></div>';
    }
    const body = solutionBody(item);
    const answer = item.answer
      ? '<div class="answer">Ответ: ' + escapeHtml(item.answer) + "</div>"
      : "";
    return (
      '<details class="solution"><summary>Показать решение</summary>' +
      '<div class="solution-body">' + body + answer + "</div></details>"
    );
  }

  function taskCard(item, opts) {
    const opts2 = opts || {};
    const meta =
      '<div class="task-meta">' +
      (opts2.example ? '<span class="pill">Пример с решением</span>' : '<span class="pill student">Похожая задача</span>') +
      (opts2.search ? '<span class="pill student">Совпадение</span>' : "") +
      "<span>№ " + escapeHtml(item.id) + "</span></div>";
    return (
      '<article class="task-card' + (opts2.example ? " example" : "") + '">' +
      meta +
      '<div class="statement">' + paragraphs(item.statement) + "</div>" +
      solutionHtml(item) +
      "</article>"
    );
  }

  /* ---------- filtering ---------- */
  function matchesQuery(item) {
    if (!state.query) return true;
    const hay = (plainText(item.statement) + " " + item.subtype).toLowerCase();
    return state.query
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .every(function (word) { return hay.indexOf(word) !== -1; });
  }

  function visibleGroups() {
    return GROUPS.filter(function (g) {
      if (state.task !== "all" && g.task !== state.task) return false;
      if (state.subtype && g.subtype !== state.subtype) return false;
      return g.items.some(matchesQuery);
    });
  }

  /* ---------- render ---------- */
  function renderTabs() {
    const counts = {};
    GROUPS.forEach(function (g) {
      counts[g.task] = (counts[g.task] || 0) + g.items.length;
    });
    const total = GROUPS.reduce(function (s, g) { return s + g.items.length; }, 0);

    let html = '<button class="tab' + (state.task === "all" ? " active" : "") +
      '" data-task="all">Все<small>' + total + "</small></button>";
    TASK_ORDER.forEach(function (n) {
      html += '<button class="tab' + (state.task === n ? " active" : "") +
        '" data-task="' + n + '">№ ' + n + "<small>" + (counts[n] || 0) + "</small></button>";
    });
    el.tabs.innerHTML = html;
  }

  function renderChips() {
    if (state.task === "all") {
      el.chips.hidden = true;
      el.chips.innerHTML = "";
      return;
    }
    const groups = GROUPS.filter(function (g) { return g.task === state.task; });
    el.chips.hidden = false;
    let html = '<button class="chip' + (!state.subtype ? " active" : "") + '" data-subtype="">Все подтемы</button>';
    groups.forEach(function (g) {
      html += '<button class="chip' + (state.subtype === g.subtype ? " active" : "") +
        '" data-subtype="' + escapeHtml(g.subtype) + '">' +
        escapeHtml(g.subtype) + " · " + g.items.length + "</button>";
    });
    el.chips.innerHTML = html;
  }

  function renderCards() {
    const groups = visibleGroups();
    let found = 0;
    const parts = [];

    groups.forEach(function (g) {
      const items = g.items.filter(matchesQuery);
      found += items.length;
      const key = g.task + "|" + g.subtype;
      const expanded = state.expanded.has(key) || !!state.query;

      let example, similar;
      if (state.query) {
        example = items[0];
        similar = items.slice(1);
      } else {
        example = g.items[0];
        similar = g.items.slice(1);
      }

      let html = '<section class="group">';
      html += '<div class="group-head">';
      html += '<span class="task-badge">№ ' + g.task + "</span>";
      html += "<h3>" + escapeHtml(g.subtype) + "</h3>";
      html += '<span class="group-count">' + g.items.length + " " + plural(g.items.length, "задача", "задачи", "задач") + "</span>";
      html += "</div>";

      if (example) html += taskCard(example, { example: true, search: !!state.query });

      if (similar.length && state.query) {
        html += '<div class="similar">';
        similar.forEach(function (it) { html += taskCard(it, { search: true }); });
        html += "</div>";
      } else if (similar.length) {
        const label = expanded
          ? "Скрыть похожие задания"
          : "Показать ещё " + similar.length + " " + plural(similar.length, "похожее", "похожих", "похожих");
        html += '<div class="more-wrap"><button class="more-btn" data-more="' + escapeHtml(key) +
          '" aria-expanded="' + (expanded ? "true" : "false") + '">' +
          '<span class="chev">▾</span><span>' + label + "</span></button>";
        html += '<div class="similar"' + (expanded ? "" : " hidden") + ">";
        if (expanded) {
          similar.forEach(function (it) {
            html += taskCard(it);
          });
        }
        html += "</div></div>";
      }
      html += "</section>";
      parts.push(html);
    });

    el.cards.innerHTML = parts.join("");
    el.empty.hidden = groups.length !== 0;
    el.found.textContent = "Найдено " + found + " " + plural(found, "задание", "задания", "заданий");

    if (!isTeacher()) {
      el.roleHint.textContent = "Решения скрыты — войдите как учитель";
    } else {
      el.roleHint.textContent = "Доступ учителя: решения и ответы открыты";
    }
  }

  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

  function renderAuth() {
    const teacher = isTeacher();
    const logged = state.role !== "guest";
    el.body.dataset.role = state.role;
    el.loginBtn.hidden = logged;
    el.logoutBtn.hidden = !logged;
    el.roleChip.hidden = !logged;
    if (logged) {
      el.roleChip.textContent = (teacher ? "Учитель" : "Ученик") + (state.name ? " · " + state.name : "");
    }
  }

  function renderAll() {
    renderAuth();
    renderTabs();
    renderChips();
    renderCards();
  }

  /* ---------- events ---------- */
  el.tabs.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-task]");
    if (!btn) return;
    const val = btn.dataset.task;
    state.task = val === "all" ? "all" : Number(val);
    state.subtype = null;
    state.expanded.clear();
    renderAll();
  });

  el.chips.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-subtype]");
    if (!btn) return;
    state.subtype = btn.dataset.subtype || null;
    state.expanded.clear();
    renderChips();
    renderCards();
  });

  el.cards.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-more]");
    if (!btn) return;
    const key = btn.dataset.more;
    const wrap = btn.parentElement;
    const box = wrap.querySelector(".similar");

    if (state.expanded.has(key)) {
      state.expanded.delete(key);
      box.hidden = true;
      box.innerHTML = "";
      btn.setAttribute("aria-expanded", "false");
      const g = GROUPS.find(function (x) { return x.task + "|" + x.subtype === key; });
      const n = g ? g.items.length - 1 : 0;
      btn.querySelector("span:last-child").textContent =
        "Показать ещё " + n + " " + plural(n, "похожее", "похожих", "похожих");
    } else {
      state.expanded.add(key);
      const g = GROUPS.find(function (x) { return x.task + "|" + x.subtype === key; });
      box.innerHTML = g.items.slice(1).map(function (it) { return taskCard(it); }).join("");
      box.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      btn.querySelector("span:last-child").textContent = "Скрыть похожие задания";
    }
  });

  let searchTimer = null;
  el.search.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.query = el.search.value.trim();
      state.expanded.clear();
      renderCards();
    }, 140);
  });

  el.reset.addEventListener("click", function () {
    state.task = "all";
    state.subtype = null;
    state.query = "";
    state.expanded.clear();
    el.search.value = "";
    renderAll();
  });

  /* ---------- login ---------- */
  function openModal(role) {
    modalRole = role || "student";
    el.modal.hidden = false;
    el.formError.hidden = true;
    el.form.reset();
    el.nameInput.value = state.name || "";
    setModalRole(modalRole);
    setTimeout(function () { el.nameInput.focus(); }, 30);
  }

  function closeModal() {
    el.modal.hidden = true;
  }

  function setModalRole(role) {
    modalRole = role;
    Array.prototype.forEach.call(el.roleSwitch.querySelectorAll("button"), function (b) {
      b.classList.toggle("active", b.dataset.role === role);
    });
    el.passwordRow.hidden = role !== "teacher";
    el.submit.textContent = role === "teacher" ? "Войти как учитель" : "Войти как ученик";
  }

  el.roleSwitch.addEventListener("click", function (e) {
    const btn = e.target.closest("button[data-role]");
    if (!btn) return;
    setModalRole(btn.dataset.role);
  });

  el.form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = el.nameInput.value.trim();
    if (!name) {
      el.nameInput.focus();
      return;
    }
    if (modalRole === "teacher" && el.passInput.value !== TEACHER_PASSWORD) {
      el.formError.hidden = false;
      el.passInput.focus();
      return;
    }
    state.role = modalRole;
    state.name = name;
    saveSession();
    closeModal();
    renderAll();
  });

  el.loginBtn.addEventListener("click", function () { openModal("student"); });
  el.heroStudent.addEventListener("click", function () { openModal("student"); });
  el.heroTeacher.addEventListener("click", function () { openModal("teacher"); });
  el.logoutBtn.addEventListener("click", function () {
    state.role = "guest";
    state.name = "";
    saveSession();
    renderAll();
  });

  el.modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !el.modal.hidden) closeModal();
  });

  /* ---------- init ---------- */
  function applyUrlState() {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("task");
    if (t) {
      const n = Number(t);
      if (TASK_ORDER.indexOf(n) !== -1) state.task = n;
    }
    const st = params.get("subtype");
    if (st) {
      state.subtype = st;
      if (state.task === "all") {
        const g = GROUPS.find(function (x) { return x.subtype === st; });
        if (g) state.task = g.task;
      }
    }
    const q = params.get("q");
    if (q) {
      state.query = q;
      el.search.value = q;
    }
  }

  loadSession();
  applyUrlState();
  el.statTasks.textContent = DATA.meta.total;
  el.statGroups.textContent = GROUPS.length;
  renderAll();
})();
