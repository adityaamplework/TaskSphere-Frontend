/**
 * TaskSphere - Employees Directory Controller
 */

const EmployeesUI = {
  filterEmployees(employees, { department = "", availability = "", skill = "" } = {}) {
    const dep = department.trim().toLowerCase();
    const avail = availability.trim().toLowerCase();
    const sk = skill.trim().toLowerCase();

    return (employees || []).filter((emp) => {
      if (dep && (emp.department || "").toLowerCase() !== dep) return false;
      if (avail && (emp.availability || "").toLowerCase() !== avail) return false;
      if (sk) {
        const skills = (emp.skills || []).map((s) => s.toLowerCase());
        if (!skills.some((s) => s.includes(sk))) return false;
      }
      return true;
    });
  },
};

EmployeesUI.getWorkloadVariant = function (workload) {
  if (workload >= 85) return "danger";
  if (workload >= 60) return "warning";
  return "healthy";
};

EmployeesUI.renderSkillBadges = function (skills = []) {
  return skills
    .map((skill) => `<span class="skill-badge">${skill}</span>`)
    .join("");
};

EmployeesUI.fetchRecommendation = async function (taskName, requiredSkills = []) {
  if (!window.api) return null;
  return window.api.post("/employees/recommend", {
    task_name: taskName,
    required_skills: requiredSkills,
  });
};

if (typeof window !== "undefined") {
  window.EmployeesUI = EmployeesUI;
}
