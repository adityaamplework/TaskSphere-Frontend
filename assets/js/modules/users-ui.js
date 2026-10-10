/**
 * TaskSphere - Users Management Helper
 */

const UsersUI = {
  filterByRole(users = [], role = "") {
    const r = role.trim().toLowerCase();
    if (!r) return users;
    return users.filter((u) => (u.role || "").toLowerCase() === r);
  },

  getRoleBadgeClass(role = "member") {
    const map = {
      admin: "badge-primary",
      manager: "badge-info",
      member: "badge-secondary",
    };
    return map[role.toLowerCase()] || "badge-secondary";
  },
};

if (typeof window !== "undefined") {
  window.UsersUI = UsersUI;
}
