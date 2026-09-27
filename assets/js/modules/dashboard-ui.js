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

if (typeof window !== "undefined") {
  window.DashboardUI = DashboardUI;
}
