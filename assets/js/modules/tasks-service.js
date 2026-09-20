/**
 * TaskSphere - Tasks Data & Filtering Service
 */

const TasksService = {
  filterTasks(tasks, { status = "", priority = "", search = "" } = {}) {
    const q = search.trim().toLowerCase();
    const normStatus = status.trim().toLowerCase();
    const normPriority = priority.trim().toLowerCase();

    return (tasks || []).filter((task) => {
      if (normStatus && (task.status || "").toLowerCase() !== normStatus) {
        return false;
      }
      if (normPriority && (task.priority || "").toLowerCase() !== normPriority) {
        return false;
      }
      if (q) {
        const hay = `${task.title || task.name || ""} ${task.assignee || task.assigned_to_name || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  },

  sortByPriority(tasks) {
    const rank = { urgent: 0, high: 1, medium: 2, low: 3 };
    return [...(tasks || [])].sort((a, b) => {
      const ra = rank[(a.priority || "medium").toLowerCase()] ?? 2;
      const rb = rank[(b.priority || "medium").toLowerCase()] ?? 2;
      return ra - rb;
    });
  },
};

if (typeof window !== "undefined") {
  window.TasksService = TasksService;
}
