/**
 * TaskSphere - Dashboard KPI Controller
 */

const DashboardUI = {
  computeKpis(tasks = [], employees = []) {
    const totalTasks = tasks.length;
    const completed = tasks.filter(
      (t) => (t.status || "").toLowerCase() === "completed"
    ).length;
    const inProgress = tasks.filter(
      (t) => (t.status || "").toLowerCase() === "in_progress"
    ).length;
    const availableEmployees = employees.filter(
      (e) => (e.availability || "").toLowerCase() === "available"
    ).length;

    return {
      totalTasks,
      completed,
      inProgress,
      availableEmployees,
    };
  },
};

DashboardUI.computeAverageWorkload = function (employees = []) {
  if (!employees.length) return 0;
  const sum = employees.reduce((acc, e) => acc + (Number(e.workload) || 0), 0);
  return Math.round((sum / employees.length) * 10) / 10;
};

DashboardUI.getRecentTasks = function (tasks = [], limit = 5) {
  return [...tasks]
    .sort((a, b) => new Date(b.updated_at || b.created_at || 0) - new Date(a.updated_at || a.created_at || 0))
    .slice(0, limit);
};

if (typeof window !== "undefined") {
  window.DashboardUI = DashboardUI;
}
