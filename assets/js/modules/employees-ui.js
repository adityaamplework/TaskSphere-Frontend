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

if (typeof window !== "undefined") {
  window.EmployeesUI = EmployeesUI;
}
