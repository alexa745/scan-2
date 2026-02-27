// ---------- PAGE NAVIGATION ----------
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

function showPage(id) {
  pages.forEach((p) => p.classList.remove("page-active"));
  const page = document.getElementById(id);
  if (page) page.classList.add("page-active");

  navLinks.forEach((btn) =>
    btn.classList.toggle("active", btn.dataset.target === id)
  );
}

navLinks.forEach((btn) => {
  btn.addEventListener("click", () => showPage(btn.dataset.target));
});

// Allow non-nav buttons with data-target to switch pages
document.querySelectorAll("[data-target]").forEach((btn) => {
  if (!btn.classList.contains("nav-link")) {
    btn.addEventListener("click", () => showPage(btn.dataset.target));
  }
});

// ---------- SIMULATED SCAN ----------
const startScanBtn = document.getElementById("btn-start-scan");
const scanStatus = document.getElementById("scan-status");

if (startScanBtn && scanStatus) {
  startScanBtn.addEventListener("click", () => {
    scanStatus.textContent = "Scanning...";
    scanStatus.style.color = "#facc15";

    setTimeout(() => {
      scanStatus.textContent = "Scan completed – view results.";
      scanStatus.style.color = "#4ade80";
      showPage("results");
    }, 2000);
  });
}

// ---------- CHARTS (Chart.js) ----------
document.addEventListener("DOMContentLoaded", () => {
  // Files in time chart (Home)
  const filesCtx = document.getElementById("filesChart");
  if (filesCtx) {
    new Chart(filesCtx, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
        datasets: [
          {
            label: "Scanned files (k)",
            data: [2, 3, 3.5, 4.2, 3.8, 4.6, 5.1, 4.9],
            tension: 0.4,
            borderWidth: 2,
            fill: true
          }
        ]
      },
      options: {
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            ticks: { color: "#9ca5e0" },
            grid: { display: false }
          },
          y: {
            ticks: { color: "#9ca5e0" },
            grid: { color: "rgba(148, 163, 184, 0.2)" }
          }
        }
      }
    });
  }

  // Monthly risk chart (Home bottom-right)
  const monthlyCtx = document.getElementById("monthlyRiskChart");
  if (monthlyCtx) {
    new Chart(monthlyCtx, {
      type: "bar",
      data: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        datasets: [
          {
            label: "High",
            data: [10, 8, 11, 9],
            borderWidth: 1
          },
          {
            label: "Medium",
            data: [6, 7, 5, 6],
            borderWidth: 1
          },
          {
            label: "Low",
            data: [3, 4, 3, 2],
            borderWidth: 1
          }
        ]
      },
      options: {
        plugins: {
          legend: {
            labels: {
              color: "#e5e7eb",
              font: { size: 10 }
            }
          }
        },
        responsive: true,
        scales: {
          x: {
            stacked: true,
            ticks: { color: "#9ca5e0", font: { size: 10 } },
            grid: { display: false }
          },
          y: {
            stacked: true,
            ticks: { color: "#9ca5e0", font: { size: 10 } },
            grid: { color: "rgba(148, 163, 184, 0.2)" }
          }
        }
      }
    });
  }

  // Vulnerabilities bar chart (Start Scanning)
  const vulnCtx = document.getElementById("vulnChart");
  if (vulnCtx) {
    new Chart(vulnCtx, {
      type: "bar",
      data: {
        labels: [
          "Password Protection",
          "User Access",
          "SQL Injection",
          "Malware Risk",
          "Outdated System"
        ],
        datasets: [
          {
            label: "Risks",
            data: [30, 45, 22, 67, 25],
            borderWidth: 1
          }
        ]
      },
      options: {
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            ticks: { color: "#9ca5e0", font: { size: 9 } },
            grid: { display: false }
          },
          y: {
            ticks: { color: "#9ca5e0", font: { size: 10 } },
            grid: { color: "rgba(148, 163, 184, 0.2)" }
          }
        }
      }
    });
  }

  // Status doughnut chart (Results right panel)
  const statusCtx = document.getElementById("statusChart");
  if (statusCtx) {
    new Chart(statusCtx, {
      type: "doughnut",
      data: {
        labels: ["Open", "In Progress", "Closed"],
        datasets: [
          {
            data: [40, 35, 25],
            borderWidth: 0
          }
        ]
      },
      options: {
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#e5e7eb",
              font: { size: 10 }
            }
          }
        },
        cutout: "65%"
      }
    });
  }
});

// ---------- REAL PDF EXPORT (html2pdf.js) ----------
const pdfBtn = document.getElementById("btn-download-pdf");
if (pdfBtn) {
  pdfBtn.addEventListener("click", () => {
    const report = document.getElementById("report-content");
    if (!report) return;

    const opt = {
      margin:       10,
      filename:     "smartnet-report.pdf",
      image:        { type: "jpeg", quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: "mm", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(opt).from(report).save();
  });// ---------- AI CHATBOT (front-end demo) ----------
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatWindow = document.getElementById("chat-window");

if (chatForm && chatInput && chatWindow) {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage("user", text);
    chatInput.value = "";

    // Fake AI delay
    setTimeout(() => {
      const reply = generateBotReply(text);
      addMessage("bot", reply);
    }, 500);
  });
}

function addMessage(role, text) {
  const msg = document.createElement("div");
  msg.className = `chat-message ${role}`;
  msg.innerHTML = `
    <div class="chat-avatar">${role === "bot" ? "🤖" : "👤"}</div>
    <div class="chat-bubble"><p>${escapeHtml(text)}</p></div>
  `;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function generateBotReply(text) {
  const t = text.toLowerCase();

  if (t.includes("risk")) {
    return "Risk scores combine likelihood and impact. Higher values mean you should prioritize remediation for those assets first.";
  }
  if (t.includes("scan") || t.includes("full scan")) {
    return "You can start a Full Scan from the Start Scanning page. It checks all files and usually takes longer than a Quick Scan.";
  }
  if (t.includes("vulnerability") || t.includes("vulnerabilities")) {
    return "Vulnerabilities are grouped by severity. Try fixing Critical and High items first, then Medium and Low.";
  }
  if (t.includes("report") || t.includes("pdf")) {
    return "Go to the Report Preview page and click 'Download as PDF' to export the latest scan overview.";
  }

  return "I’m a simple in-browser demo bot. Ask me about risks, scans, vulnerabilities or reports and I’ll try to help!";
}

// Basic HTML escaping to avoid XSS when showing user text
function escapeHtml(str) {
  return str.replace(/[&<>\"']/g, (ch) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return map[ch];
  });
}
// ---------- TOP SEARCH: navigate to pages ----------
const topSearch = document.getElementById("top-search");

if (topSearch) {
  topSearch.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;

    const query = topSearch.value.toLowerCase().trim();
    if (!query) return;

    // Simple mapping from words to page IDs
    const routes = [
      { keywords: ["home", "dashboard", "main"], page: "home" },
      { keywords: ["scan", "start", "start scan", "scanning"], page: "start-scan" },
      { keywords: ["result", "results", "issues"], page: "results" },
      { keywords: ["report", "pdf"], page: "report" },
      { keywords: ["term", "privacy", "policy"], page: "terms" },
      { keywords: ["assistant", "chat", "bot"], page: "assistant" }
    ];

    const match = routes.find((r) =>
      r.keywords.some((k) => query.includes(k))
    );

    if (match) {
      showPage(match.page);
    } else {
      alert(
        "No matching page for your search.\nTry words like: dashboard, scan, results, report, terms, assistant."
      );
    }
  });
}

// ---------- NOTIFICATIONS & SETTINGS DROPDOWNS ----------
const notifBtn = document.getElementById("btn-notifications");
const settingsBtn = document.getElementById("btn-settings");
const notifPanel = document.getElementById("notifications-panel");
const settingsPanel = document.getElementById("settings-panel");

// helper to hide both dropdowns
function hideDropdowns() {
  if (notifPanel) notifPanel.classList.remove("show");
  if (settingsPanel) settingsPanel.classList.remove("show");
}

// open/close notifications
if (notifBtn && notifPanel) {
  notifBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const visible = notifPanel.classList.contains("show");
    hideDropdowns();
    if (!visible) notifPanel.classList.add("show");
  });
}

// open/close settings
if (settingsBtn && settingsPanel) {
  settingsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const visible = settingsPanel.classList.contains("show");
    hideDropdowns();
    if (!visible) settingsPanel.classList.add("show");
  });
}

// close when clicking small X buttons
document.querySelectorAll("[data-close-dropdown]").forEach((btn) => {
  btn.addEventListener("click", () => hideDropdowns());
});

// close dropdowns when clicking anywhere outside
document.addEventListener("click", (e) => {
  // if click happens inside a dropdown, do nothing
  if (
    notifPanel?.contains(e.target) ||
    settingsPanel?.contains(e.target) ||
    notifBtn?.contains(e.target) ||
    settingsBtn?.contains(e.target)
  ) {
    return;
  }
  hideDropdowns();
});

// ---------- SIMPLE LOGIN / LOGOUT TOGGLE ----------
let isLoggedIn = true;

const userBtn = document.getElementById("btn-user");
const userNameEl = document.getElementById("user-name");
const userRoleEl = document.getElementById("user-role");
const userAvatarInitial = document.getElementById("user-avatar-initial");

if (userBtn && userNameEl && userRoleEl && userAvatarInitial) {
  userBtn.addEventListener("click", () => {
    if (isLoggedIn) {
      const ok = confirm("Do you want to log out from SmartNet?");
      if (!ok) return;

      isLoggedIn = false;
      userNameEl.textContent = "Guest";
      userRoleEl.textContent = "Click to log in";
      userAvatarInitial.textContent = "?";

      alert("You are now logged out (demo only – no real server session).");
    } else {
      const ok = confirm("Log in again as Alexandra (Security Admin)?");
      if (!ok) return;

      isLoggedIn = true;
      userNameEl.textContent = "Alexandra";
      userRoleEl.textContent = "Security Admin";
      userAvatarInitial.textContent = "A";

      alert("You are now logged in (demo only).");
    }
  });
}
// ----- FOOTER JUMP LINKS -----
document.querySelectorAll(".footer-jump").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showPage("terms"); // switch page
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  });
});
}