/**
 * TaskSphere - Organizations Helper
 */

const OrgsUI = {
  summarizeOrganizations(orgs = [], users = []) {
    return orgs.map((org) => ({
      ...org,
      memberCount: users.filter((u) => u.organizationId === org.id).length,
    }));
  },
};

if (typeof window !== "undefined") {
  window.OrgsUI = OrgsUI;
}
