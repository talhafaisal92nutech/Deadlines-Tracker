"use strict";

/* Deadlines Tracker
   Everything lives in the browser (localStorage). No account, no server. */

const CATEGORIES = [
  "Assignment", "Lab Report", "Project", "Exam / Quiz",
  "Fees / Dues", "Personal", "Work", "Other"
];

const APPS = [
  { name: "Google Classroom", url: "https://classroom.google.com", category: "Assignment", icon: "cap", color: "#dcead2" },
  { name: "Google Calendar", url: "https://calendar.google.com", category: "Personal", icon: "calendar", color: "#f6e3bb" },
  { name: "Google Sheets", url: "https://sheets.google.com", category: "Work", icon: "grid", color: "#d2e6cf" },
  { name: "Google Drive", url: "https://drive.google.com", category: "Project", icon: "drive", color: "#f3dcc0" },
  { name: "Gmail", url: "https://mail.google.com", category: "Work", icon: "mail", color: "#f3d2cb" },
  { name: "Notion", url: "https://www.notion.so", category: "Personal", icon: "notebook", color: "#e6e0cf" },
  { name: "Trello", url: "https://trello.com", category: "Work", icon: "boards", color: "#cfdde8" }
];


/* Simple line icons, drawn by hand in SVG. No emoji, no logo files. */
function icon(paths, cls) {
  return `<svg class="icon ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}
const ICONS = {
  bell: icon('<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
  pencil: icon('<path d="M17 3a2.8 2.8 0 1 1 4 4L8 20l-5 1 1-5L17 3z"/>', "icon-sm"),
  trash: icon('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>', "icon-sm"),
  doc: icon('<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5M9 13h6M9 17h6"/>', "icon-sm"),
  flask: icon('<path d="M10 2v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8V2"/><path d="M8.5 2h7M7 15h10"/>', "icon-sm"),
  folder: icon('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', "icon-sm"),
  pencilExam: icon('<path d="M4 20h16M6 16l9-9 3 3-9 9H6z"/>', "icon-sm"),
  coin: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.1 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.5-3-1.5"/>', "icon-sm"),
  user: icon('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>', "icon-sm"),
  briefcase: icon('<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v2M3 13h18"/>', "icon-sm"),
  tag: icon('<path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="8" cy="8" r="1.6"/>', "icon-sm"),
  cap: icon('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5"/>'),
  calendar: icon('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  grid: icon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10M15 10v10"/>'),
  drive: icon('<path d="M8.5 4h7L21 15l-2.5 4.5h-13L3 15z"/><path d="M8.5 4 3 15h18M8.5 19.5 14 10"/>'),
  mail: icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  notebook: icon('<path d="M5 3h14v18H5z"/><path d="M9 17V7l6 10V7"/>'),
  boards: icon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v10M15 4v7"/>')
};
const CATEGORY_ICONS = {
  "Assignment": ICONS.doc,
  "Lab Report": ICONS.flask,
  "Project": ICONS.folder,
  "Exam / Quiz": ICONS.pencilExam,
  "Fees / Dues": ICONS.coin,
  "Personal": ICONS.user,
  "Work": ICONS.briefcase,
  "Other": ICONS.tag
};

const STORAGE_KEY = "deadlines-tracker-v1";

/* Sample entries so a first-time visitor sees how it works.
   Dates are relative to today; delete them and add your own. */
function sampleData() {
  const d = (offset) => {
    const t = new Date(); t.setDate(t.getDate() + offset);
    return t.toISOString().slice(0, 10);
  };
  return [
    { id: uid(), title: "Database lab report", subject: "Database Systems", category: "Lab Report", priority: "High", date: d(1), reminder: 1, note: "PDF only, include screenshots.", done: false },
    { id: uid(), title: "Cloud assignment 2 and 3", subject: "Cloud Computing", category: "Assignment", priority: "Medium", date: d(6), reminder: 3, note: "Report and slides are ready, submit both.", done: false },
    { id: uid(), title: "Semester fees", subject: "", category: "Fees / Dues", priority: "High", date: d(9), reminder: 7, note: "", done: false },
    { id: uid(), title: "Final year project proposal", subject: "FYP", category: "Project", priority: "High", date: d(14), reminder: 3, note: "Title must be approved before the sheet locks.", done: false },
    { id: uid(), title: "AI and ML quiz", subject: "AI & Machine Learning", category: "Exam / Quiz", priority: "Medium", date: d(-2), reminder: 1, note: "", done: true }
  ];
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

let deadlines = load();
let editingId = null;
let calCursor = new Date(); calCursor.setDate(1);

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* fall through to samples */ }
  return sampleData();
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(deadlines));
}

/* ---------- dates ---------- */

function todayStart() {
  const t = new Date(); t.setHours(0, 0, 0, 0); return t;
}

function daysLeft(dateStr) {
  const due = new Date(dateStr + "T00:00:00");
  return Math.round((due - todayStart()) / 86400000);
}

function daysLabel(n) {
  if (n < 0) return Math.abs(n) + (Math.abs(n) === 1 ? " day overdue" : " days overdue");
  if (n === 0) return "Due today";
  if (n === 1) return "1 day left";
  return n + " days left";
}

function prettyDate(dateStr) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
}

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------- rendering ---------- */

const $ = (id) => document.getElementById(id);

function sorted(list) {
  return [...list].sort((a, b) => a.date.localeCompare(b.date));
}

function visible(list) {
  const q = $("search").value.trim().toLowerCase();
  const cat = $("filterCategory").value;
  const status = $("filterStatus").value;
  return list.filter((d) => {
    if (cat && d.category !== cat) return false;
    if (status === "pending" && d.done) return false;
    if (status === "done" && !d.done) return false;
    if (status === "overdue" && (d.done || daysLeft(d.date) >= 0)) return false;
    if (q && !(d.title + " " + d.subject + " " + d.note).toLowerCase().includes(q)) return false;
    return true;
  });
}

function rowHtml(d) {
  const n = daysLeft(d.date);
  const urgency = d.done ? "" : n <= 1 ? "urgent" : n <= 7 ? "soon" : "";
  const daysClass = d.done ? "" : n <= 1 ? "red" : n <= 7 ? "amber" : "";
  return `
  <li class="deadline ${urgency}" data-id="${d.id}">
    <input type="checkbox" class="tick" ${d.done ? "checked" : ""} aria-label="Mark done">
    <div class="deadline-main">
      <span class="deadline-title">${esc(d.title)}</span>
      ${d.done ? '<span class="stamp">Done</span>' : ""}
      <div class="deadline-meta">
        <span class="chip">${CATEGORY_ICONS[d.category] || ""}${esc(d.category)}</span>
        <span class="chip chip-${d.priority.toLowerCase()}">${esc(d.priority)}</span>
        ${d.subject ? esc(d.subject) + " · " : ""}${prettyDate(d.date)}
      </div>
      ${d.note ? `<div class="deadline-note">${esc(d.note)}</div>` : ""}
    </div>
    <div class="days-left ${daysClass}">
      <span class="big">${d.done ? "—" : Math.abs(n)}</span>
      ${d.done ? "finished" : n < 0 ? "days overdue" : n === 0 ? "due today" : n === 1 ? "day left" : "days left"}
    </div>
    <div class="row-actions">
      <button type="button" class="icon-btn edit-btn" title="Edit">${ICONS.pencil}Edit</button>
      <button type="button" class="icon-btn delete-btn" title="Delete">${ICONS.trash}Delete</button>
    </div>
  </li>`;
}

function render() {
  save();
  const pending = sorted(deadlines.filter((d) => !d.done));
  const done = sorted(deadlines.filter((d) => d.done));

  /* alerts */
  const overdue = pending.filter((d) => daysLeft(d.date) < 0);
  const today = pending.filter((d) => daysLeft(d.date) === 0);
  const tomorrow = pending.filter((d) => daysLeft(d.date) === 1);
  const reminders = pending.filter((d) =>
    d.reminder !== "" && d.reminder != null && daysLeft(d.date) === Number(d.reminder) && daysLeft(d.date) > 1);
  let alerts = "";
  if (overdue.length) alerts += `<div class="alert alert-red">${ICONS.bell}<strong>Overdue:</strong> ${overdue.map((d) => esc(d.title)).join(", ")}</div>`;
  if (today.length) alerts += `<div class="alert alert-red">${ICONS.bell}<strong>Due today:</strong> ${today.map((d) => esc(d.title)).join(", ")}</div>`;
  if (tomorrow.length) alerts += `<div class="alert">${ICONS.bell}<strong>Due tomorrow:</strong> ${tomorrow.map((d) => esc(d.title)).join(", ")}</div>`;
  if (reminders.length) alerts += `<div class="alert">${ICONS.bell}<strong>Reminder:</strong> ${reminders.map((d) => esc(d.title) + " (" + daysLabel(daysLeft(d.date)).toLowerCase() + ")").join(", ")}</div>`;
  $("alerts").innerHTML = alerts;

  /* stats */
  $("statTotal").textContent = deadlines.length;
  $("statPending").textContent = pending.length;
  $("statWeek").textContent = pending.filter((d) => daysLeft(d.date) >= 0 && daysLeft(d.date) <= 7).length;
  $("statOverdue").textContent = overdue.length;
  $("statDone").textContent = done.length;
  const pct = deadlines.length ? Math.round((done.length / deadlines.length) * 100) : 0;
  $("progressBar").style.width = pct + "%";
  $("progressText").textContent = pct + "% done";

  /* next up */
  const next = pending.find((d) => daysLeft(d.date) >= 0) || pending[0];
  $("nextUp").innerHTML = next ? `
    <div class="next-up">
      <div><div class="label">Next deadline</div>
      <div class="title">${esc(next.title)}</div>
      <div>${next.subject ? esc(next.subject) + " · " : ""}${prettyDate(next.date)}</div></div>
      <div class="count">${daysLabel(daysLeft(next.date))}</div>
    </div>` : "";

  /* lists */
  const visPending = visible(pending);
  const visDone = visible(done);
  $("deadlineList").innerHTML = visPending.map(rowHtml).join("");
  $("doneList").innerHTML = visDone.map(rowHtml).join("");
  $("doneHeading").hidden = visDone.length === 0;
  $("emptyMsg").hidden = visPending.length !== 0;

  renderCalendar();
  renderSheet();
}

function renderCalendar() {
  const year = calCursor.getFullYear(), month = calCursor.getMonth();
  $("calTitle").textContent = calCursor.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7; /* Monday first */
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = new Date().toISOString().slice(0, 10);

  let html = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    .map((d) => `<div class="cal-dow">${d}</div>`).join("");
  for (let i = 0; i < startOffset; i++) html += `<div class="cal-day other-month"></div>`;
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const items = deadlines.filter((d) => d.date === dateStr);
    html += `<div class="cal-day ${dateStr === todayStr ? "today" : ""}">
      <span class="num">${day}</span>
      ${items.map((d) => `<span class="cal-item ${d.done ? "done" : daysLeft(d.date) <= 1 ? "urgent" : ""}" title="${esc(d.title)}">${esc(d.title)}</span>`).join("")}
    </div>`;
  }
  $("calendar").innerHTML = html;

  const monthItems = sorted(deadlines.filter((d) => {
    const dt = new Date(d.date + "T00:00:00");
    return dt.getFullYear() === year && dt.getMonth() === month;
  }));
  $("calMonthList").innerHTML = monthItems.map(rowHtml).join("");
}

function renderSheet() {
  $("sheetBody").innerHTML = sorted(deadlines).map((d) => {
    const n = daysLeft(d.date);
    const status = d.done ? "Done" : n < 0 ? "Overdue" : "Pending";
    return `<tr><td>${esc(d.title)}</td><td>${esc(d.subject)}</td><td>${esc(d.category)}</td>
      <td>${prettyDate(d.date)}</td><td>${d.done ? "—" : n}</td><td>${status}</td></tr>`;
  }).join("");
}

/* ---------- add / edit / delete ---------- */

function openDialog(prefill) {
  editingId = prefill && prefill.id ? prefill.id : null;
  $("dialogTitle").textContent = editingId ? "Edit deadline" : "Add a deadline";
  $("fTitle").value = (prefill && prefill.title) || "";
  $("fSubject").value = (prefill && prefill.subject) || "";
  $("fCategory").value = (prefill && prefill.category) || "Assignment";
  $("fPriority").value = (prefill && prefill.priority) || "Medium";
  $("fDate").value = (prefill && prefill.date) || new Date().toISOString().slice(0, 10);
  $("fReminder").value = prefill && prefill.reminder != null ? String(prefill.reminder) : "1";
  $("fNote").value = (prefill && prefill.note) || "";
  $("dialogBackdrop").hidden = false;
  $("fTitle").focus();
}

function closeDialog() { $("dialogBackdrop").hidden = true; editingId = null; }

$("deadlineForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const entry = {
    title: $("fTitle").value.trim(),
    subject: $("fSubject").value.trim(),
    category: $("fCategory").value,
    priority: $("fPriority").value,
    date: $("fDate").value,
    reminder: $("fReminder").value === "" ? "" : Number($("fReminder").value),
    note: $("fNote").value.trim()
  };
  if (!entry.title || !entry.date) return;
  if (editingId) {
    const i = deadlines.findIndex((d) => d.id === editingId);
    if (i >= 0) deadlines[i] = { ...deadlines[i], ...entry };
  } else {
    deadlines.push({ id: uid(), done: false, ...entry });
  }
  closeDialog();
  render();
});

$("addBtn").addEventListener("click", () => openDialog());
$("cancelBtn").addEventListener("click", closeDialog);
$("dialogBackdrop").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) closeDialog();
});

document.addEventListener("click", (e) => {
  const li = e.target.closest(".deadline");
  if (!li) return;
  const id = li.dataset.id;
  const item = deadlines.find((d) => d.id === id);
  if (!item) return;
  if (e.target.classList.contains("tick")) {
    item.done = e.target.checked;
    render();
  } else if (e.target.classList.contains("edit-btn")) {
    openDialog(item);
  } else if (e.target.classList.contains("delete-btn")) {
    if (confirm(`Delete "${item.title}"?`)) {
      deadlines = deadlines.filter((d) => d.id !== id);
      render();
    }
  }
});

/* ---------- controls ---------- */

["search", "filterCategory", "filterStatus"].forEach((id) =>
  $(id).addEventListener("input", render));

document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".view-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    $("listView").hidden = btn.dataset.view !== "list";
    $("calendarView").hidden = btn.dataset.view !== "calendar";
    $("sheetView").hidden = btn.dataset.view !== "sheet";
  });
});

$("calPrev").addEventListener("click", () => { calCursor.setMonth(calCursor.getMonth() - 1); renderCalendar(); });
$("calNext").addEventListener("click", () => { calCursor.setMonth(calCursor.getMonth() + 1); renderCalendar(); });
$("printBtn").addEventListener("click", () => window.print());

/* ---------- connect your apps ---------- */

$("appTiles").innerHTML = APPS.map((app) => `
  <div class="app-tile">
    <span class="app-icon" style="background:${app.color}">${ICONS[app.icon]}</span>
    <span class="app-name">${esc(app.name)}</span>
    <a href="${app.url}" target="_blank" rel="noopener">Open ${esc(app.name)} &rarr;</a>
    <button type="button" class="btn btn-ghost add-from" data-app="${esc(app.name)}" data-category="${esc(app.category)}">
      Add from ${esc(app.name.replace("Google ", ""))}
    </button>
  </div>`).join("");

document.querySelectorAll(".add-from").forEach((btn) => {
  btn.addEventListener("click", () => {
    openDialog({
      subject: btn.dataset.app,
      category: btn.dataset.category,
      note: "From " + btn.dataset.app
    });
  });
});

/* ---------- attach your work (import) ---------- */

function guessCategory(title) {
  const t = title.toLowerCase();
  if (/\bfee|dues|bill|payment|rent\b/.test(t)) return "Fees / Dues";
  if (/\blab\b/.test(t)) return "Lab Report";
  if (/\bexam|quiz|test|midterm|final\b/.test(t)) return "Exam / Quiz";
  if (/\bproject|proposal|presentation|demo\b/.test(t)) return "Project";
  if (/\bassignment|homework|report\b/.test(t)) return "Assignment";
  return "Personal";
}

function addImported(items, sourceLabel) {
  let added = 0, skipped = 0;
  for (const item of items) {
    if (!item.title || !item.date) { skipped++; continue; }
    const dupe = deadlines.some((d) =>
      d.title.toLowerCase() === item.title.toLowerCase() && d.date === item.date);
    if (dupe) { skipped++; continue; }
    deadlines.push({
      id: uid(), done: false, priority: "Medium", reminder: 1,
      subject: item.subject || "", note: item.note || ("Imported from " + sourceLabel),
      category: item.category || guessCategory(item.title),
      title: item.title, date: item.date
    });
    added++;
  }
  render();
  $("importMsg").textContent =
    `Added ${added} deadline${added === 1 ? "" : "s"} from ${sourceLabel}` +
    (skipped ? `, skipped ${skipped} (duplicate or unreadable).` : ".");
}

function parseIcs(text) {
  const events = [];
  const blocks = text.split("BEGIN:VEVENT").slice(1);
  for (const block of blocks) {
    const get = (key) => {
      const m = block.match(new RegExp("^" + key + "[^:\\r\\n]*:([^\\r\\n]+)", "m"));
      return m ? m[1].trim() : "";
    };
    const title = get("SUMMARY").replace(/\\,/g, ",");
    const raw = get("DTSTART");
    const m = raw.match(/(\d{4})(\d{2})(\d{2})/);
    if (!title || !m) continue;
    events.push({ title, date: `${m[1]}-${m[2]}-${m[3]}` });
  }
  return events;
}

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (!lines.length) return [];
  const split = (line) => line.split(",").map((c) => c.trim().replace(/^"|"$/g, ""));
  const head = split(lines[0]).map((h) => h.toLowerCase());
  const col = (names) => head.findIndex((h) => names.some((n) => h.includes(n)));
  const iTitle = col(["title", "name", "task", "deadline"]);
  const iDate = col(["date", "due"]);
  const iSubject = col(["subject", "course"]);
  const iType = col(["type", "category"]);
  const hasHeader = iTitle >= 0 || iDate >= 0;
  const rows = hasHeader ? lines.slice(1) : lines;
  return rows.map((line) => {
    const cells = split(line);
    const title = cells[iTitle >= 0 ? iTitle : 0] || "";
    const rawDate = cells[iDate >= 0 ? iDate : 1] || "";
    const parsed = new Date(rawDate);
    if (!title || isNaN(parsed)) return null;
    return {
      title,
      date: parsed.toISOString().slice(0, 10),
      subject: iSubject >= 0 ? cells[iSubject] : "",
      category: iType >= 0 && CATEGORIES.includes(cells[iType]) ? cells[iType] : ""
    };
  }).filter(Boolean);
}

function parsePaste(text) {
  return text.split(/\r?\n/).map((line) => {
    const m = line.match(/^(.*?)[\s\-–—:]+(\d{1,2}\s+\w+\s+\d{4}|\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{4})\s*$/);
    if (!m) return null;
    const parsed = new Date(m[2]);
    if (isNaN(parsed)) return null;
    return { title: m[1].trim(), date: parsed.toISOString().slice(0, 10) };
  }).filter(Boolean);
}

function readFile(input, parser, label) {
  const file = input.files[0];
  if (!file) return;
  file.text().then((text) => addImported(parser(text), label));
  input.value = "";
}

$("importIcs").addEventListener("change", (e) => readFile(e.target, parseIcs, "calendar file"));
$("importCsv").addEventListener("change", (e) => readFile(e.target, parseCsv, "spreadsheet"));
$("pasteBtn").addEventListener("click", () => {
  const items = parsePaste($("pasteList").value);
  if (!items.length) {
    $("importMsg").textContent = "Could not read any deadlines from that list. Use one per line, like: DBMS Lab 11 - 13 Dec 2026";
    return;
  }
  addImported(items, "pasted list");
  $("pasteList").value = "";
});

/* ---------- init ---------- */

$("filterCategory").innerHTML = '<option value="">All types</option>' +
  CATEGORIES.map((c) => `<option>${c}</option>`).join("");
$("fCategory").innerHTML = CATEGORIES.map((c) => `<option>${c}</option>`).join("");

render();
