/**
 * TaskSphere - Tasks Page UI Controller
 */

const TasksUI = {
  state: {
    tasks: [],
    statusFilter: "",
    priorityFilter: "",
    search: "",
  },

  async loadTasks() {
    if (window.api && window.Config) {
      try {
        const data = await window.api.get(window.Config.API.TASKS);
        if (data && Array.isArray(data.tasks)) {
          this.state.tasks = data.tasks;
          return this.state.tasks;
        }
      } catch (err) {
        console.warn("Backend unavailable, using local task store:", err);
      }
    }
    const stored = localStorage.getItem(
      (window.Config && window.Config.STORAGE_KEYS.TASKS_DATA) || "tasksphere_tasks_data"
    );
    this.state.tasks = stored ? JSON.parse(stored) : [];
    return this.state.tasks;
  },

  getVisibleTasks() {
    if (!window.TasksService) return this.state.tasks;
    return window.TasksService.filterTasks(this.state.tasks, {
      status: this.state.statusFilter,
      priority: this.state.priorityFilter,
      search: this.state.search,
    });
  },
};

TasksUI.exportCsv = function () {
  const rows = this.getVisibleTasks();
  if (!window.Utils || !window.Utils.toCsv) return "";
  return window.Utils.toCsv(rows, ["id", "name", "status", "priority", "assigned_to_name"]);
};

TasksUI.isOverdue = function (task) {
  if (!task || !task.dueDate) return false;
  if ((task.status || "").toLowerCase() === "completed") return false;
  return new Date(task.dueDate).getTime() < Date.now();
};

if (typeof window !== "undefined") {
  window.TasksUI = TasksUI;
}
