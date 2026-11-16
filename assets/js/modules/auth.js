/**
 * TaskSphere - Authentication Module
 */

const Auth = {
  /**
   * Initialize default admin user if no users exist
   */
  init() {
    const users = this.getUsers();
    if (users.length === 0) {
      // Create default admin
      const defaultOrg = {
        id: Utils.generateId(),
        name: "TaskSphere Inc",
        createdAt: Utils.now(),
      };

      const defaultAdmin = {
        id: Utils.generateId(),
        name: "Admin User",
        email: "admin@tasksphere.com",
        password: Utils.simpleHash("Admin@123"),
        role: "admin",
        organizationId: defaultOrg.id,
        organizationName: defaultOrg.name,
        createdAt: Utils.now(),
      };

      localStorage.setItem(
        Config.STORAGE_KEYS.ORGANIZATIONS,
        JSON.stringify([defaultOrg])
      );
      localStorage.setItem(
        Config.STORAGE_KEYS.USERS,
        JSON.stringify([defaultAdmin])
      );
    }
  },

  /**
   * Get all users
   */
  getUsers() {
    const usersJson = localStorage.getItem(Config.STORAGE_KEYS.USERS);
    return usersJson ? JSON.parse(usersJson) : [];
  },

  /**
   * Get all organizations
   */
  getOrganizations() {
    const orgsJson = localStorage.getItem(Config.STORAGE_KEYS.ORGANIZATIONS);
    return orgsJson ? JSON.parse(orgsJson) : [];
  },

  /**
   * Register new user
   */
  async register(userData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = this.getUsers();
        const organizations = this.getOrganizations();

        // Check if email exists
        if (
          users.find(
            (u) => u.email.toLowerCase() === userData.email.toLowerCase()
          )
        ) {
          resolve({ success: false, message: "Email already registered" });
          return;
        }

        // Find or create organization (trimmed, case-insensitive)
        const orgNameNormalized = (userData.organization || "").trim();
        let org = organizations.find(
          (o) => o.name.trim().toLowerCase() === orgNameNormalized.toLowerCase()
        );
        if (!org) {
          org = {
            id: Utils.generateId(),
            name: userData.organization,
            createdAt: Utils.now(),
          };
          organizations.push(org);
          localStorage.setItem(
            Config.STORAGE_KEYS.ORGANIZATIONS,
            JSON.stringify(organizations)
          );
        }

        // Create user
        const newUser = {
          id: Utils.generateId(),
          name: userData.name,
          email: userData.email.toLowerCase(),
          password: Utils.simpleHash(userData.password),
          role: userData.role,
          organizationId: org.id,
          organizationName: org.name,
          createdAt: Utils.now(),
        };

        users.push(newUser);
        localStorage.setItem(Config.STORAGE_KEYS.USERS, JSON.stringify(users));

        resolve({ success: true, message: "Account created successfully" });
      }, 500);
    });
  },

  /**
   * Login user
   */
  async login(email, password) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const normalizedEmail = (email || "").trim().toLowerCase();
        if (!normalizedEmail || !password) {
          resolve({ success: false, message: "Email and password are required" });
          return;
        }
        const users = this.getUsers();
        const user = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );

        if (!user) {
          resolve({ success: false, message: "Invalid email or password" });
          return;
        }

        if (user.password !== Utils.simpleHash(password)) {
          resolve({ success: false, message: "Invalid email or password" });
          return;
        }

        // Create session
        const session = {
          userId: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          organizationId: user.organizationId,
          organizationName: user.organizationName,
          createdAt: Utils.now(),
          expiresAt: new Date(
            Date.now() + Config.SESSION.EXPIRY_HOURS * 60 * 60 * 1000
          ).toISOString(),
        };

        localStorage.setItem(
          Config.STORAGE_KEYS.CURRENT_USER,
          JSON.stringify(session)
        );

        resolve({ success: true, user: session });
      }, 500);
    });
  },

  /**
   * Logout user
   */
  logout() {
    localStorage.removeItem(Config.STORAGE_KEYS.CURRENT_USER);
    window.location.href = "/auth/login.html";
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    const session = this.getCurrentUser();
    if (!session) return false;

    // Check expiry
    if (new Date(session.expiresAt) < new Date()) {
      this.logout();
      return false;
    }

    return true;
  },

  /**
   * Get current logged in user
   */
  getCurrentUser() {
    const sessionJson = localStorage.getItem(Config.STORAGE_KEYS.CURRENT_USER);
    return sessionJson ? JSON.parse(sessionJson) : null;
  },

  /**
   * Require authentication (redirect if not logged in)
   */
  requireAuth() {
    if (!this.isAuthenticated()) {
      window.location.href = "/auth/login.html";
      return false;
    }
    return true;
  },

  /**
   * Forgot password (simulated)
   */
  async forgotPassword(email) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = this.getUsers();
        const user = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );

        if (user) {
          resolve({
            success: true,
            message:
              "If an account exists with this email, you will receive a password reset link.",
          });
        } else {
          // Don't reveal if email exists or not for security
          resolve({
            success: true,
            message:
              "If an account exists with this email, you will receive a password reset link.",
          });
        }
      }, 500);
    });
  },

  /**
   * Update user profile
   */
  async updateProfile(userId, updates) {
    return new Promise((resolve) => {
      const users = this.getUsers();
      const index = users.findIndex((u) => u.id === userId);

      if (index === -1) {
        resolve({ success: false, message: "User not found" });
        return;
      }

      users[index] = { ...users[index], ...updates, updatedAt: Utils.now() };
      localStorage.setItem(Config.STORAGE_KEYS.USERS, JSON.stringify(users));

      // Update session if updating current user
      const currentUser = this.getCurrentUser();
      if (currentUser && currentUser.userId === userId) {
        const updatedSession = { ...currentUser, ...updates };
        localStorage.setItem(
          Config.STORAGE_KEYS.CURRENT_USER,
          JSON.stringify(updatedSession)
        );
      }

      resolve({ success: true, message: "Profile updated successfully" });
    });
  },

  /**
   * Get users by organization
   */
  getUsersByOrganization(orgId) {
    const users = this.getUsers();
    return users.filter((u) => u.organizationId === orgId);
  },

  /**
   * Delete user
   */
  async deleteUser(userId) {
    return new Promise((resolve) => {
      const users = this.getUsers();
      const filtered = users.filter((u) => u.id !== userId);

      if (filtered.length === users.length) {
        resolve({ success: false, message: "User not found" });
        return;
      }

      localStorage.setItem(Config.STORAGE_KEYS.USERS, JSON.stringify(filtered));
      resolve({ success: true, message: "User deleted successfully" });
    });
  },
};

// Initialize on load
Auth.init();

// Make available globally
window.Auth = Auth;
