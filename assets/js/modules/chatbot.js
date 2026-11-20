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
  sessionId: null,
  isSending: false,

  /**
   * Initialize chatbot
   */
  init() {
    this.container = document.getElementById("chatbotContainer");
    this.toggle = document.getElementById("chatbotToggle");
    this.closeBtn = document.getElementById("chatbotClose");
    this.fullscreenBtn = document.getElementById("chatbotFullscreen");
    this.clearBtn = document.getElementById("chatbotClear");
    this.messages = document.getElementById("chatMessages");
    this.input = document.getElementById("chatInput");
    this.sendBtn = document.getElementById("chatSend");

    if (!this.container) return;

    // Initialize session
    this.initSession();

    // Event listeners
    this.toggle.addEventListener("click", () => this.open());
    this.closeBtn.addEventListener("click", () => this.close());
    if (this.fullscreenBtn) {
      this.fullscreenBtn.addEventListener("click", () =>
        this.toggleFullscreen()
      );
    }
    if (this.clearBtn) {
      this.clearBtn.addEventListener("click", () => this.clearHistory());
    }
    this.sendBtn.addEventListener("click", () => this.sendMessage());
    this.input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.sendMessage();
    });

    // Load chat history & render quick prompts
    this.loadHistory();
    this.renderQuickSuggestions();
  },

  renderQuickSuggestions() {
    if (!this.container || this.container.querySelector(".chatbot-suggestions")) return;
    const prompts = ["Show high priority tasks", "Who is available?", "Recommend assignee"];
    const bar = document.createElement("div");
    bar.className = "chatbot-suggestions";
    prompts.forEach((label) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chatbot-chip";
      btn.textContent = label;
      btn.addEventListener("click", () => {
        this.input.value = label;
        this.sendMessage();
      });
      bar.appendChild(btn);
    });
    const inputWrap = this.container.querySelector(".chatbot-input");
    if (inputWrap) {
      this.container.insertBefore(bar, inputWrap);
    }
  },

  /**
   * Toggle fullscreen mode
   */
  toggleFullscreen() {
    this.container.classList.toggle("fullscreen");
    const isFullscreen = this.container.classList.contains("fullscreen");

    // Update icon
    if (this.fullscreenBtn) {
      this.fullscreenBtn.innerHTML = isFullscreen
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
             <polyline points="4 14 10 14 10 20"></polyline>
             <polyline points="20 10 14 10 14 4"></polyline>
             <line x1="14" y1="10" x2="21" y2="3"></line>
             <line x1="3" y1="21" x2="10" y2="14"></line>
           </svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
             <polyline points="15 3 21 3 21 9"></polyline>
             <polyline points="9 21 3 21 3 15"></polyline>
             <line x1="21" y1="3" x2="14" y2="10"></line>
             <line x1="3" y1="21" x2="10" y2="14"></line>
           </svg>`;
    }
  },

  /**
   * Initialize or retrieve session ID
   */
  initSession() {
    let sid = localStorage.getItem("tasksphere_chat_session_id");
    if (!sid) {
      // Use Utils if available, otherwise simple fallback
      sid =
        window.Utils && window.Utils.generateId
          ? window.Utils.generateId()
          : "session_" +
            Date.now() +
            "_" +
            Math.random().toString(36).substr(2, 9);
      localStorage.setItem("tasksphere_chat_session_id", sid);
    }
    this.sessionId = sid;
  },

  /**
   * Open chatbot
   */
  open() {
    this.container.classList.add("open");
    this.input.focus();
    // Scroll to bottom
    this.messages.scrollTop = this.messages.scrollHeight;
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
  async sendMessage() {
    const text = this.input.value.trim();
    if (!text || this.isSending) return;
    this.isSending = true;
    if (this.sendBtn) this.sendBtn.disabled = true;

    // Escape user input before rendering into chat DOM
    const safeUserText =
      window.Utils && window.Utils.escapeHtml
        ? window.Utils.escapeHtml(text)
        : text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    this.addMessage(safeUserText, "user");
    this.input.value = "";
    this.saveHistory();

    // Show typing indicator
    this.showTyping();

    try {
      // Use Config.API if available, otherwise constant
      const baseUrl =
        window.Config && window.Config.API && window.Config.API.BASE_URL
          ? window.Config.API.BASE_URL
          : "http://localhost:8000/api/v1";

      const chatEndpoint =
        window.Config && window.Config.API && window.Config.API.CHAT
          ? window.Config.API.CHAT
          : "/chat";

      const response = await fetch(`${baseUrl}${chatEndpoint}`, {
        method: "POST",
        headers:
          window.api && window.api.getAuthHeaders
            ? window.api.getAuthHeaders()
            : {
                "Content-Type": "application/json",
                ...(localStorage.getItem("access_token")
                  ? { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
                  : {}),
              },
        body: JSON.stringify({
          message: text,
          session_id: this.sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      this.hideTyping();

      // Handle response. Support { response: ... } or { message: ... }
      const botResponse =
        data.response ||
        data.message ||
        "I received empty response from server.";

      const formattedResponse = this.formatResponse(botResponse);
      this.addMessage(formattedResponse, "bot");
      this.saveHistory();
    } catch (error) {
      console.error("Chatbot error:", error);
      this.hideTyping();
      this.addMessage(
        "Unable to reach the TaskSphere backend right now. Verify the API server is running and try again.",
        "bot"
      );
    } finally {
      this.isSending = false;
      if (this.sendBtn) this.sendBtn.disabled = false;
    }
  },

  /**
   * Format response text
   */
  formatResponse(text) {
    if (typeof text !== "string") return JSON.stringify(text);
    // Convert newlines to breaks, bold to strong
    return text
      .replace(/\n/g, "<br>")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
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
    this.hideTyping();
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
   * Save chat history
   */
  saveHistory() {
    const messages = Array.from(
      this.messages.querySelectorAll(".chat-message")
    ).map((m) => ({
      type: m.classList.contains("user") ? "user" : "bot",
      text: m.innerHTML,
    }));

    // Filter out typing indicator explicitly if it got saved
    const cleanMessages = messages.filter(
      (m) => !m.text.includes("chat-typing")
    );

    // Keep only last 50 messages
    const toSave = cleanMessages.slice(-50);

    if (window.Config && window.Config.STORAGE_KEYS) {
      localStorage.setItem(
        window.Config.STORAGE_KEYS.CHAT_HISTORY,
        JSON.stringify(toSave)
      );
    }
  },

  /**
   * Load chat history
   */
  async syncBackendHistory() {
    if (!this.sessionId) return;
    try {
      const baseUrl =
        window.Config && window.Config.API && window.Config.API.BASE_URL
          ? window.Config.API.BASE_URL
          : "http://localhost:8000/api/v1";
      const res = await fetch(`${baseUrl}/chat/${encodeURIComponent(this.sessionId)}/history`);
      if (!res.ok) return;
      const data = await res.json();
      if (data && Array.isArray(data.messages) && data.messages.length > 0) {
        this.messages.innerHTML = "";
        data.messages.forEach((m) => {
          const role = m.role === "user" ? "user" : "bot";
          this.addMessage(this.formatResponse(m.content || ""), role);
        });
        this.saveHistory();
      }
    } catch {
      // Fallback silently to localStorage history
    }
  },

  loadHistory() {
    if (!window.Config || !window.Config.STORAGE_KEYS) return;

    const saved = localStorage.getItem(window.Config.STORAGE_KEYS.CHAT_HISTORY);
    if (saved) {
      try {
        const messages = JSON.parse(saved);
        if (messages.length > 0) {
          this.messages.innerHTML = "";
          messages.forEach((m) => {
            // Double check it's not a typing indicator
            if (!m.text.includes("chat-typing")) {
              this.addMessage(m.text, m.type);
            }
          });
        }
      } catch (e) {
        console.error("Failed to load chat history:", e);
      }
    }
  },

  /**
   * Clear chat history
   */
  async clearHistory() {
    // Clear UI
    this.messages.innerHTML = "";

    // Clear Local Storage
    if (window.Config && window.Config.STORAGE_KEYS) {
      localStorage.removeItem(window.Config.STORAGE_KEYS.CHAT_HISTORY);
    }

    // Call Backend API to clear session
    try {
      if (this.sessionId) {
        const baseUrl =
          window.Config && window.Config.API && window.Config.API.BASE_URL
            ? window.Config.API.BASE_URL
            : "http://localhost:8000/api/v1";

        // Assuming the chat endpoint pattern for delete is /chat/{session_id} based on REST or typical patterns,
        // or the user provided: DELETE /api/v1/chat/{session_id}

        const chatEndpoint =
          window.Config && window.Config.API && window.Config.API.CHAT
            ? window.Config.API.CHAT
            : "/chat";

        await fetch(`${baseUrl}${chatEndpoint}/${this.sessionId}`, {
          method: "DELETE",
          headers: {
            // Include auth token if available
            ...(localStorage.getItem("access_token")
              ? {
                  Authorization: `Bearer ${localStorage.getItem(
                    "access_token"
                  )}`,
                }
              : {}),
          },
        });
        console.log("Backend session cleared");
      }
    } catch (e) {
      console.warn("Failed to clear backend session:", e);
    }

    // Reset session ID locally if needed, or keep it.
    // Usually better to generate a new one to ensure clean slate.
    if (window.Utils && window.Utils.generateId) {
      this.sessionId = window.Utils.generateId();
    } else {
      this.sessionId =
        "session_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
    }
    localStorage.setItem("tasksphere_chat_session_id", this.sessionId);

    this.addMessage("Conversation cleared. How can I help you?", "bot");
  },
};

// Make available globally
window.Chatbot = Chatbot;
