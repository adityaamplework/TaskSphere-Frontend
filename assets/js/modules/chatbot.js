/**
 * TaskSphere - Chatbot Module
 */

const Chatbot = {
  container: null,
  toggle: null,
  closeBtn: null,
  messages: null,
  input: null,
  sendBtn: null,
  masterData: null,

  /**
   * Initialize chatbot
   */
  init() {
    this.container = document.getElementById("chatbotContainer");
    this.toggle = document.getElementById("chatbotToggle");
    this.closeBtn = document.getElementById("chatbotClose");
    this.messages = document.getElementById("chatMessages");
    this.input = document.getElementById("chatInput");
    this.sendBtn = document.getElementById("chatSend");

    if (!this.container) return;

    // Load master data
    this.loadMasterData();

    // Event listeners
    this.toggle.addEventListener("click", () => this.open());
    this.closeBtn.addEventListener("click", () => this.close());
    this.sendBtn.addEventListener("click", () => this.sendMessage());
    this.input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.sendMessage();
    });

    // Load chat history
    this.loadHistory();
  },

  /**
   * Load master data for queries
   */
  loadMasterData() {
    // Default master data
    this.masterData = {
      employees: [
        {
          id: 1,
          name: "John Doe",
          role: "Senior Developer",
          skills: ["JavaScript", "React", "Node.js"],
          availability: "Available",
          performance: 4.5,
        },
        {
          id: 2,
          name: "Sarah Miller",
          role: "UI/UX Designer",
          skills: ["Figma", "CSS", "User Research"],
          availability: "Available",
          performance: 4.8,
        },
        {
          id: 3,
          name: "Mike Kim",
          role: "Backend Developer",
          skills: ["Python", "Django", "PostgreSQL"],
          availability: "Busy",
          performance: 4.2,
        },
        {
          id: 4,
          name: "Emily Chen",
          role: "Project Manager",
          skills: ["Agile", "Scrum", "Leadership"],
          availability: "Available",
          performance: 4.7,
        },
        {
          id: 5,
          name: "Alex Johnson",
          role: "Full Stack Developer",
          skills: ["JavaScript", "Python", "AWS"],
          availability: "Available",
          performance: 4.4,
        },
      ],
      tasks: [
        {
          id: 1,
          title: "Design Review",
          status: "Completed",
          assignee: "John Doe",
          priority: "High",
        },
        {
          id: 2,
          title: "API Integration",
          status: "In Progress",
          assignee: "Mike Kim",
          priority: "High",
        },
        {
          id: 3,
          title: "Mobile App Development",
          status: "In Progress",
          assignee: "Alex Johnson",
          priority: "Medium",
        },
        {
          id: 4,
          title: "User Testing",
          status: "Pending",
          assignee: "Sarah Miller",
          priority: "Medium",
        },
        {
          id: 5,
          title: "Documentation",
          status: "Pending",
          assignee: "Emily Chen",
          priority: "Low",
        },
      ],
      skills: [
        "JavaScript",
        "React",
        "Node.js",
        "Python",
        "Django",
        "PostgreSQL",
        "Figma",
        "CSS",
        "AWS",
        "Agile",
        "Scrum",
      ],
    };

    // Try to load from localStorage if available (syncs with Tasks/Employees pages)
    const storedEmployees = localStorage.getItem("tasksphere_employees");
    const storedTasks = localStorage.getItem("tasksphere_tasks");

    if (storedEmployees) {
      try {
        this.masterData.employees = JSON.parse(storedEmployees);
        // Update skills from employees
        const allSkills = new Set();
        this.masterData.employees.forEach((emp) => {
          if (emp.skills) emp.skills.forEach((s) => allSkills.add(s));
        });
        if (allSkills.size > 0) this.masterData.skills = Array.from(allSkills);
      } catch (e) {
        console.error("Failed to load employees:", e);
      }
    }

    if (storedTasks) {
      try {
        this.masterData.tasks = JSON.parse(storedTasks);
      } catch (e) {
        console.error("Failed to load tasks:", e);
      }
    }
  },

  /**
   * Open chatbot
   */
  open() {
    this.container.classList.add("open");
    this.input.focus();
  },

  /**
   * Close chatbot
   */
  close() {
    this.container.classList.remove("open");
  },

  /**
   * Send message
   */
  sendMessage() {
    const text = this.input.value.trim();
    if (!text) return;

    // Add user message
    this.addMessage(text, "user");
    this.input.value = "";

    // Show typing indicator
    this.showTyping();

    // Process and respond
    setTimeout(() => {
      this.hideTyping();
      const response = this.processQuery(text);
      this.addMessage(response, "bot");
      this.saveHistory();
    }, 800 + Math.random() * 500);
  },

  /**
   * Add message to chat
   */
  addMessage(text, type) {
    const message = document.createElement("div");
    message.className = `chat-message ${type}`;
    message.innerHTML = text;
    this.messages.appendChild(message);
    this.messages.scrollTop = this.messages.scrollHeight;
  },

  /**
   * Show typing indicator
   */
  showTyping() {
    const typing = document.createElement("div");
    typing.id = "typingIndicator";
    typing.className = "chat-message bot";
    typing.innerHTML =
      '<div class="chat-typing"><span></span><span></span><span></span></div>';
    this.messages.appendChild(typing);
    this.messages.scrollTop = this.messages.scrollHeight;
  },

  /**
   * Hide typing indicator
   */
  hideTyping() {
    const typing = document.getElementById("typingIndicator");
    if (typing) typing.remove();
  },

  /**
   * Process user query and generate response
   */
  processQuery(query) {
    const q = query.toLowerCase();

    // Employee queries
    if (q.includes("employee") || q.includes("team") || q.includes("staff")) {
      if (q.includes("available")) {
        const available = this.masterData.employees.filter(
          (e) => e.availability === "Available"
        );
        return this.formatEmployeeList(available, "Available employees");
      }
      if (q.includes("skill") || q.includes("with")) {
        const skillMatch = this.findSkillInQuery(q);
        if (skillMatch) {
          const matching = this.masterData.employees.filter((e) =>
            e.skills.some((s) => s.toLowerCase().includes(skillMatch))
          );
          return this.formatEmployeeList(
            matching,
            `Employees with ${skillMatch} skills`
          );
        }
      }
      return this.formatEmployeeList(
        this.masterData.employees,
        "All employees"
      );
    }

    // Task queries
    if (q.includes("task")) {
      if (q.includes("pending") || q.includes("incomplete")) {
        const pending = this.masterData.tasks.filter(
          (t) => t.status !== "Completed"
        );
        return this.formatTaskList(pending, "Pending tasks");
      }
      if (
        q.includes("complete") ||
        q.includes("done") ||
        q.includes("finished")
      ) {
        const completed = this.masterData.tasks.filter(
          (t) => t.status === "Completed"
        );
        return this.formatTaskList(completed, "Completed tasks");
      }
      if (q.includes("progress")) {
        const inProgress = this.masterData.tasks.filter(
          (t) => t.status === "In Progress"
        );
        return this.formatTaskList(inProgress, "Tasks in progress");
      }
      return this.formatTaskList(this.masterData.tasks, "All tasks");
    }

    // Skill queries
    if (q.includes("skill")) {
      return `<strong>Available Skills in Team:</strong><br><br>${this.masterData.skills
        .map((s) => `• ${s}`)
        .join("<br>")}`;
    }

    // Recommendation queries
    if (
      q.includes("recommend") ||
      q.includes("suggest") ||
      q.includes("best")
    ) {
      if (q.includes("developer") || q.includes("dev")) {
        const devs = this.masterData.employees
          .filter((e) => e.role.toLowerCase().includes("developer"))
          .sort((a, b) => b.performance - a.performance);
        if (devs.length > 0) {
          return `<strong>Recommended Developer:</strong><br><br>
            <strong>${devs[0].name}</strong> (${devs[0].role})<br>
            Rating: ${"⭐".repeat(Math.round(devs[0].performance))}<br>
            Skills: ${devs[0].skills.join(", ")}<br>
            Status: ${devs[0].availability}`;
        }
      }
      const best = this.masterData.employees
        .filter((e) => e.availability === "Available")
        .sort((a, b) => b.performance - a.performance)[0];
      if (best) {
        return `<strong>Top Available Employee:</strong><br><br>
          <strong>${best.name}</strong> (${best.role})<br>
          Rating: ${"⭐".repeat(Math.round(best.performance))}<br>
          Skills: ${best.skills.join(", ")}`;
      }
    }

    // Help
    if (q.includes("help") || q.includes("what can you")) {
      return `I can help you with:<br><br>
        <strong>Employee queries:</strong><br>
        • "Show all employees"<br>
        • "Who is available?"<br>
        • "Find employees with JavaScript skills"<br><br>
        <strong>Task queries:</strong><br>
        • "Show all tasks"<br>
        • "What tasks are pending?"<br>
        • "Tasks in progress"<br><br>
        <strong>Recommendations:</strong><br>
        • "Recommend a developer"<br>
        • "Who's the best for this task?"`;
    }

    // Default response
    return `I'm not sure I understand. Try asking about:<br><br>
      • Employees and their skills<br>
      • Task status and assignments<br>
      • Team recommendations<br><br>
      Type <strong>"help"</strong> for more options.`;
  },

  /**
   * Find skill mentioned in query
   */
  findSkillInQuery(query) {
    const skills = this.masterData.skills.map((s) => s.toLowerCase());
    for (const skill of skills) {
      if (query.includes(skill)) {
        return skill;
      }
    }
    return null;
  },

  /**
   * Format employee list as HTML
   */
  formatEmployeeList(employees, title) {
    if (employees.length === 0) {
      return `<strong>${title}:</strong><br><br>No employees found.`;
    }
    const list = employees
      .map(
        (e) =>
          `• <strong>${e.name}</strong> - ${e.role}<br>
       &nbsp;&nbsp;Skills: ${e.skills.slice(0, 2).join(", ")}<br>
       &nbsp;&nbsp;Status: ${e.availability}`
      )
      .join("<br><br>");
    return `<strong>${title}:</strong><br><br>${list}`;
  },

  /**
   * Format task list as HTML
   */
  formatTaskList(tasks, title) {
    if (tasks.length === 0) {
      return `<strong>${title}:</strong><br><br>No tasks found.`;
    }
    const list = tasks
      .map(
        (t) =>
          `• <strong>${t.title}</strong><br>
       &nbsp;&nbsp;Status: ${t.status} | Assignee: ${t.assignee}`
      )
      .join("<br><br>");
    return `<strong>${title}:</strong><br><br>${list}`;
  },

  /**
   * Save chat history
   */
  saveHistory() {
    const messages = Array.from(
      this.messages.querySelectorAll(".chat-message")
    ).map((m) => ({
      type: m.classList.contains("user") ? "user" : "bot",
      text: m.innerHTML,
    }));
    // Keep only last 50 messages
    const toSave = messages.slice(-50);
    localStorage.setItem(
      Config.STORAGE_KEYS.CHAT_HISTORY,
      JSON.stringify(toSave)
    );
  },

  /**
   * Load chat history
   */
  loadHistory() {
    const saved = localStorage.getItem(Config.STORAGE_KEYS.CHAT_HISTORY);
    if (saved) {
      try {
        const messages = JSON.parse(saved);
        // Clear default welcome and add history
        if (messages.length > 0) {
          this.messages.innerHTML = "";
          messages.forEach((m) => this.addMessage(m.text, m.type));
        }
      } catch (e) {
        console.error("Failed to load chat history:", e);
      }
    }
  },

  /**
   * Clear chat history
   */
  clearHistory() {
    this.messages.innerHTML = "";
    localStorage.removeItem(Config.STORAGE_KEYS.CHAT_HISTORY);
    this.addMessage(
      `Hi! I'm TaskSphere AI. I can help you with:<br><br>
      • Finding employees by skills<br>
      • Viewing task information<br>
      • Getting team recommendations<br><br>
      How can I assist you today?`,
      "bot"
    );
  },
};

// Make available globally
window.Chatbot = Chatbot;
