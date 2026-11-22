import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();

function loadBrowserScript(relPath, extraGlobals = {}) {
  const code = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  const context = {
    window: {},
    console,
    Date,
    Math,
    JSON,
    URLSearchParams,
    localStorage: {
      _data: {},
      getItem(k) { return this._data[k] ?? null; },
      setItem(k, v) { this._data[k] = String(v); },
      removeItem(k) { delete this._data[k]; },
    },
    ...extraGlobals,
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(code, context);
  return context;
}

test("Config exposes API_CONFIG and storage keys", () => {
  const ctx = loadBrowserScript("assets/js/config.js");
  assert.equal(ctx.Config.APP_NAME, "TaskSphere");
  assert.equal(ctx.API_CONFIG.FULL_BASE_URL, ctx.Config.API.BASE_URL);
});

test("Utils escapes HTML and builds CSV cleanly", () => {
  const ctx = loadBrowserScript("assets/js/utils.js");
  assert.equal(ctx.Utils.escapeHtml("<script>alert(1)</script>"), "&lt;script&gt;alert(1)&lt;/script&gt;");
  const csv = ctx.Utils.toCsv([{ id: "1", name: 'Fix "bug"' }], ["id", "name"]);
  assert.equal(csv, 'id,name\n1,' + '"Fix ""bug""' + '"');
  assert.equal(ctx.Utils.formatDate("not-a-date"), "Invalid date");
  assert.equal(ctx.Utils.formatRelativeTime(""), "Unknown");
});

test("TasksService filters by status, priority, and search query", () => {
  const ctx = loadBrowserScript("assets/js/modules/tasks-service.js");
  const sample = [
    { id: "1", name: "API Auth", status: "in_progress", priority: "high", assigned_to_name: "Priya" },
    { id: "2", name: "Docs", status: "completed", priority: "low", assigned_to_name: "Aarav" },
  ];
  const filtered = ctx.TasksService.filterTasks(sample, { status: "in_progress", search: "priya" });
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, "1");
});

test("DashboardUI computes KPI counts and average workload", () => {
  const ctx = loadBrowserScript("assets/js/modules/dashboard-ui.js");
  const kpis = ctx.DashboardUI.computeKpis(
    [{ status: "completed" }, { status: "in_progress" }],
    [{ availability: "available", workload: 40 }, { availability: "busy", workload: 80 }]
  );
  assert.equal(kpis.totalTasks, 2);
  assert.equal(kpis.completed, 1);
  assert.equal(ctx.DashboardUI.computeAverageWorkload([{ workload: 40 }, { workload: 80 }]), 60);
});
