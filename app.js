// ═══════════════════════════════════════
//  app.js — Main application logic (onboarding removed)
// ═══════════════════════════════════════

import Storage from "./storage.js";
import Gemini from "./gemini.js";

// Simple router for switching views
function showView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const view = document.getElementById(id);
  if (view) view.classList.add("active");
}

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  // 🚀 Always go straight to dashboard
  showView("view-dashboard");

  // Load profile if available, otherwise just render dashboard with defaults
  const profile = Storage.getProfile() || { name: "Student", exam: "General", stress: "Normal" };
  renderDashboard(profile);

  // Navigation buttons
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;
      if (target) showView(target);
    });
  });
});

// Example dashboard rendering
function renderDashboard(profile) {
  const greetInfo = document.querySelector(".greet-info h2");
  if (greetInfo) greetInfo.textContent = `Welcome back, ${profile.name}!`;

  // Daily tip from Gemini
  Gemini.getDailyTip(profile).then(tip => {
    const tipBox = document.querySelector(".tip-text p");
    if (tipBox) tipBox.textContent = tip;
  });

  // Update streak
  const streak = Storage.updateStreak();
  const streakNum = document.querySelector(".streak-num");
  if (streakNum) streakNum.textContent = streak;
}

// Example journal save
function saveJournal(title, content, mood) {
  const entry = {
    title,
    content,
    mood,
    date: new Date().toLocaleString()
  };
  Storage.addJournal(entry);

  Gemini.analyzeJournal(content).then(analysis => {
    const box = document.querySelector(".ai-analysis-box p");
    if (box) box.textContent = analysis;
  });
}

// Example chat
function sendChat(message, context) {
  Gemini.companionChat(message, context).then(reply => {
    const chatBox = document.querySelector(".chat-msgs");
    if (chatBox) {
      const msg = document.createElement("div");
      msg.className = "msg";
      msg.textContent = reply;
      chatBox.appendChild(msg);
    }
  });
}
