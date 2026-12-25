/*
  FILE ORGANIZATION
  Shared authentication script.
  Sections: account state, sign-in behavior, authentication checks, and user-session handling.
*/


const NCR_API = "https://networkcommandref.com/api";

window.NCRAuth = {
  async request(path, options = {}) {
    const response = await fetch(NCR_API + path, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || "Request failed");
    }

    return data;
  },

  me() {
    return this.request("/auth/me");
  },

  signup(email, password) {
    return this.request("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
  },

  login(email, password) {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
  },

  logout() {
    return this.request("/auth/logout", {
      method: "POST"
    });
  },

  getProgress() {
    return this.request("/progress");
  },

  saveProgress(progress) {
    return this.request("/progress", {
      method: "PUT",
      body: JSON.stringify({ progress })
    });
  },

  saveQuiz(score, total) {
    return this.request("/quiz/attempt", {
      method: "POST",
      body: JSON.stringify({ score, total })
    });
  },

  getQuizAttempts() {
    return this.request("/quiz/attempts");
  }
};
