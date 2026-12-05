import { ZayomDB } from "./firebase-config.js";

export async function renderNavbar(activePage = "home") {
  const user = ZayomDB.getCurrentUser();
  const isCloud = ZayomDB.isCloud();
  const settings = await ZayomDB.getSiteSettings();

  const navLinks = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "courses", label: "Courses", href: "courses.html" },
    { id: "careers", label: "Career Portal", href: "careers.html", badge: "LIVE" },
    { id: "trainer", label: "Trainer Portal", href: "trainer-portal.html" }
  ];

  const portalLabel = user
    ? user.role === "admin"
      ? "Admin Control Center"
      : user.role === "trainer"
      ? "Trainer Workspace"
      : `${user.name.split(" ")[0]}'s Dashboard`
    : "Portal Login";

  const portalHref = user && user.role === "trainer" ? "trainer-portal.html" : "student-dashboard.html";

  const navHTML = `
  <!-- Scrolling Flash News Ticker -->
  <div class="bg-gradient-to-r from-blue-950 via-purple-950 to-slate-950 border-b border-white/10 py-2 px-3 text-xs flex items-center gap-3">
    <span class="px-2.5 py-0.5 rounded bg-amber-500 text-slate-950 font-extrabold tracking-wider text-[10px] shrink-0">FLASH NEWS</span>
    <div class="marquee-wrapper flex-grow">
      <div class="marquee-track text-slate-200 font-medium">
        <span class="mx-8">${settings.flashNews}</span>
        <span class="mx-8">${settings.flashNews}</span>
      </div>
    </div>
  </div>

  <header class="glass-nav sticky top-0 z-40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <!-- Brand Identity -->
      <a href="index.html" class="flex items-center gap-3 group">
        <div class="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600/25 via-purple-600/25 to-amber-500/25 border border-white/15 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
          <svg width="26" height="26" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="zayomGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#3B82F6"/>
                <stop offset="55%" stop-color="#8B5CF6"/>
                <stop offset="100%" stop-color="#F59E0B"/>
              </linearGradient>
            </defs>
            <path d="M7 9H29L13 27H29" stroke="url(#zayomGrad)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="29" cy="9" r="2.8" fill="#F59E0B"/>
          </svg>
        </div>
        <div>
          <div class="flex items-center gap-1.5">
            <span class="font-display font-extrabold text-xl tracking-wider text-white">ZAYOM</span>
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
          </div>
          <p class="text-[10px] font-semibold tracking-[0.22em] text-amber-400/90 uppercase">LEARN. INNOVATE. EVOLVE.</p>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-7">
        ${navLinks.map(link => `
          <a href="${link.href}" class="text-sm font-medium transition-colors flex items-center gap-1.5 ${
            activePage === link.id ? "text-white font-semibold border-b-2 border-blue-500 pb-1" : "text-slate-300 hover:text-white"
          }">
            ${link.label}
            ${link.badge ? `<span class="px-1.5 py-0.5 text-[10px] font-bold rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">${link.badge}</span>` : ""}
          </a>
        `).join("")}
      </nav>

      <!-- Action Buttons (Single Unified Portal Login + Cloud Indicator) -->
      <div class="flex items-center gap-3">
        <span title="${isCloud ? "Connected to Firebase Cloud" : "Local Demo Storage Mode"}" class="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
          isCloud
            ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
            : "bg-amber-500/10 text-amber-300 border-amber-500/30"
        }">
          <span class="w-1.5 h-1.5 rounded-full ${isCloud ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}"></span>
          ${isCloud ? "Firebase Live" : "Local Mode"}
        </span>

        <a href="${portalHref}" class="btn-primary px-4 py-2.5 rounded-xl text-sm flex items-center gap-2">
          <span>${portalLabel}</span>
        </a>
      </div>
    </div>

    <!-- Mobile Nav Strip -->
    <div class="md:hidden flex items-center justify-around py-2.5 border-t border-white/5 bg-slate-950/75 text-xs">
      ${navLinks.map(link => `
        <a href="${link.href}" class="${activePage === link.id ? "text-blue-400 font-bold" : "text-slate-400"}">${link.label}</a>
      `).join("")}
    </div>
  </header>
  `;

  const target = document.getElementById("navbar-mount");
  if (target) target.innerHTML = navHTML;

  mountDDChatbotWidget(settings);
}

export function renderFooter() {
  const footerHTML = `
  <footer class="border-t border-white/10 bg-slate-950/90 mt-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div class="md:col-span-2">
          <div class="flex items-center gap-2.5 mb-3">
            <span class="font-display font-extrabold text-2xl tracking-wider text-white">ZAYOM</span>
            <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">ZAYOM.IN</span>
          </div>
          <p class="text-xs font-semibold tracking-[0.22em] text-amber-400 uppercase mb-4">LEARN. INNOVATE. EVOLVE.</p>
          <p class="text-slate-400 text-sm max-w-md leading-relaxed">
            Work-from-home accessible tech upskilling, real-world AI &amp; Cloud engineering cohorts, skill assessments, verified QR certificates, and direct MNC &amp; startup career pathways.
          </p>
        </div>

        <div>
          <h4 class="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">Platform Pages</h4>
          <ul class="space-y-2.5 text-sm text-slate-400">
            <li><a href="index.html" class="hover:text-white transition">Home, Events &amp; Reviews</a></li>
            <li><a href="courses.html" class="hover:text-white transition">Course Catalogue &amp; Coupons</a></li>
            <li><a href="careers.html" class="hover:text-white transition">Career &amp; Internship Portal</a></li>
            <li><a href="trainer-portal.html" class="hover:text-white transition">Trainer Login &amp; Onboarding</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">Portals &amp; Domain</h4>
          <ul class="space-y-2.5 text-sm text-slate-400">
            <li><a href="student-dashboard.html" class="hover:text-white transition">Student &amp; Admin Portal Login</a></li>
            <li><button type="button" onclick="window.openDDWidget && window.openDDWidget('ticket')" class="hover:text-amber-300 transition text-left">Ask DD AI / Raise Support Ticket</button></li>
            <li class="text-xs text-slate-400 pt-2">Official Domain: <a href="https://zayom.in" class="text-amber-400 font-semibold hover:underline">zayom.in</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© 2026 ZAYOM (zayom.in). All rights reserved.</p>
        <p>Powered by Firebase Cloud &amp; DD AI Agent Architecture.</p>
      </div>
    </div>
  </footer>
  `;

  const target = document.getElementById("footer-mount");
  if (target) target.innerHTML = footerHTML;
}

// Floating DD AI Chatbot + Support Tickets Widget (Guide | Raise Ticket | My Tickets)
function mountDDChatbotWidget(settings) {
  if (document.getElementById("dd-chatbot-root")) return;

  const botName = settings.botName || "DD";
  const botSubtitle = settings.botSubtitle || "ZAYOM AI Guide & Support Agent";
  const botWelcome = settings.botWelcome;
  const logoHTML = settings.botLogoUrl
    ? `<img src="${settings.botLogoUrl}" alt="${botName}" class="w-8 h-8 rounded-full object-cover border border-white/20" />`
    : `<div class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 via-purple-600 to-amber-500 flex items-center justify-center font-display font-extrabold text-xs text-white shadow">${botName.substring(0, 2).toUpperCase()}</div>`;

  const root = document.createElement("div");
  root.id = "dd-chatbot-root";
  root.innerHTML = `
    <!-- Floating Trigger Pill -->
    <button id="dd-toggle-btn" class="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-full glass-panel border-blue-500/40 shadow-2xl hover:scale-105 transition-transform">
      ${logoHTML}
      <div class="text-left pr-1">
        <span class="block text-xs font-extrabold text-white leading-tight">${botName} • AI Guide &amp; Tickets</span>
        <span class="block text-[10px] text-amber-400">Online • Ask or Raise Ticket</span>
      </div>
    </button>

    <!-- Chat & Ticket Drawer -->
    <div id="dd-drawer" class="fixed bottom-24 right-4 sm:right-6 z-50 w-[92vw] max-w-md glass-panel rounded-3xl border-white/20 shadow-2xl hidden flex-col overflow-hidden">
      <!-- Header -->
      <div class="p-4 bg-gradient-to-r from-blue-950 via-purple-950 to-slate-950 border-b border-white/10 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          ${logoHTML}
          <div>
            <h3 class="font-display font-bold text-sm text-white">${botName} — ${botSubtitle}</h3>
            <p class="text-[10px] text-emerald-400">Engine: ${settings.botProvider.toUpperCase()} Ready</p>
          </div>
        </div>
        <button id="dd-close-btn" class="text-slate-400 hover:text-white text-xl font-bold px-2">&times;</button>
      </div>

      <!-- 3 Mode Tabs (Inspired by Reference: Guide | Raise Ticket | My Tickets) -->
      <div class="grid grid-cols-3 gap-1.5 p-2.5 bg-slate-950/90 border-b border-white/10 text-xs">
        <button data-dd-tab="guide" class="dd-tab-btn py-2 rounded-xl font-bold bg-blue-600 text-white">✓ ${botName} Guide</button>
        <button data-dd-tab="raise" class="dd-tab-btn py-2 rounded-xl font-semibold text-slate-300 hover:bg-white/5">Raise Ticket</button>
        <button data-dd-tab="mytickets" class="dd-tab-btn py-2 rounded-xl font-semibold text-slate-300 hover:bg-white/5">My Tickets</button>
      </div>

      <!-- Tab 1: AI Guide Chat -->
      <div id="dd-panel-guide" class="flex flex-col h-80">
        <div id="dd-chat-messages" class="flex-grow p-4 overflow-y-auto space-y-3 text-xs">
          <div class="p-3.5 rounded-2xl bg-slate-900/90 border border-white/10 text-slate-200 leading-relaxed">
            ${botWelcome}
          </div>
        </div>
        <form id="dd-chat-form" class="p-3 border-t border-white/10 bg-slate-950/80 flex gap-2">
          <input id="dd-chat-input" type="text" required placeholder="Ask ${botName} about courses, coupons, login..." class="flex-grow px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-xs text-white focus:outline-none focus:border-blue-500" />
          <button type="submit" class="btn-primary px-4 py-2.5 rounded-xl text-xs font-bold">➤</button>
        </form>
      </div>

      <!-- Tab 2: Raise Support Ticket -->
      <div id="dd-panel-raise" class="hidden p-4 h-80 overflow-y-auto">
        <form id="dd-ticket-form" class="space-y-3 text-xs">
          <div class="grid grid-cols-2 gap-2">
            <input id="tkt-name" type="text" required placeholder="Your Name" class="px-3 py-2 rounded-xl bg-slate-950 border border-white/15 text-white" />
            <input id="tkt-email" type="email" required placeholder="Your Email" class="px-3 py-2 rounded-xl bg-slate-950 border border-white/15 text-white" />
          </div>
          <select id="tkt-category" class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/15 text-white">
            <option>Course &amp; Enrollment Help</option>
            <option>Payment / QR Verification</option>
            <option>Certificate &amp; Quiz Issue</option>
            <option>Trainer / Career Support</option>
          </select>
          <input id="tkt-subject" type="text" required placeholder="Ticket Subject" class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/15 text-white" />
          <textarea id="tkt-message" rows="3" required placeholder="Describe your issue or question in detail..." class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/15 text-white"></textarea>
          <button type="submit" class="w-full btn-gold py-2.5 rounded-xl text-xs uppercase">Submit Support Ticket</button>
        </form>
      </div>

      <!-- Tab 3: My Tickets Lookup -->
      <div id="dd-panel-mytickets" class="hidden p-4 h-80 overflow-y-auto space-y-3 text-xs">
        <div class="flex gap-2">
          <input id="tkt-lookup-email" type="email" placeholder="Enter your email to load tickets" class="flex-grow px-3 py-2 rounded-xl bg-slate-950 border border-white/15 text-white" />
          <button id="tkt-lookup-btn" type="button" class="btn-primary px-3.5 py-2 rounded-xl font-bold">Load</button>
        </div>
        <div id="dd-tickets-list" class="space-y-2.5"></div>
      </div>
    </div>
  `;

  document.body.appendChild(root);

  const drawer = document.getElementById("dd-drawer");
  const curUser = ZayomDB.getCurrentUser();
  if (curUser) {
    document.getElementById("tkt-name").value = curUser.name || "";
    document.getElementById("tkt-email").value = curUser.email || "";
    document.getElementById("tkt-lookup-email").value = curUser.email || "";
  }

  function switchTab(tabName) {
    document.querySelectorAll(".dd-tab-btn").forEach(b => {
      b.className = b.dataset.ddTab === tabName
        ? "dd-tab-btn py-2 rounded-xl font-bold bg-blue-600 text-white"
        : "dd-tab-btn py-2 rounded-xl font-semibold text-slate-300 hover:bg-white/5";
    });
    document.getElementById("dd-panel-guide").classList.toggle("hidden", tabName !== "guide");
    document.getElementById("dd-panel-raise").classList.toggle("hidden", tabName !== "raise");
    document.getElementById("dd-panel-mytickets").classList.toggle("hidden", tabName !== "mytickets");
    if (tabName === "mytickets") loadUserTickets();
  }

  window.openDDWidget = (tab = "guide") => {
    drawer.classList.remove("hidden");
    drawer.classList.add("flex");
    switchTab(tab === "ticket" ? "raise" : tab);
  };

  document.getElementById("dd-toggle-btn").addEventListener("click", () => {
    drawer.classList.toggle("hidden");
    drawer.classList.toggle("flex");
  });

  document.getElementById("dd-close-btn").addEventListener("click", () => {
    drawer.classList.add("hidden");
    drawer.classList.remove("flex");
  });

  document.querySelectorAll(".dd-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.ddTab));
  });

  // Smart Reply Handler (Supports Built-in Knowledge + Future Ollama / Vertex AI Endpoint)
  document.getElementById("dd-chat-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("dd-chat-input");
    const msgBox = document.getElementById("dd-chat-messages");
    const userText = input.value.trim();
    if (!userText) return;

    msgBox.innerHTML += `<div class="p-3 rounded-2xl bg-blue-600/25 border border-blue-500/30 text-white ml-8">${userText}</div>`;
    input.value = "";
    msgBox.scrollTop = msgBox.scrollHeight;

    let reply = "";
    const latestSettings = await ZayomDB.getSiteSettings();

    if (latestSettings.botProvider === "ollama" && latestSettings.botEndpoint) {
      try {
        const res = await fetch(latestSettings.botEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model: latestSettings.botModel || "llama3.2", prompt: `You are ${botName}, helpful assistant for zayom.in. User: ${userText}`, stream: false })
        });
        const data = await res.json();
        reply = data.response || "Connected to Ollama, but received an empty response.";
      } catch {
        reply = `Could not reach local Ollama server at ${latestSettings.botEndpoint}. Falling back to built-in guide: You can explore courses on Courses, apply coupons like ZAYOM20, or raise a support ticket above!`;
      }
    } else if (latestSettings.botProvider === "vertex-ai" && latestSettings.botEndpoint) {
      try {
        const res = await fetch(latestSettings.botEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: userText, agent: botName })
        });
        const data = await res.json();
        reply = data.reply || data.response || "Vertex AI endpoint responded.";
      } catch {
        reply = `Vertex AI endpoint (${latestSettings.botEndpoint}) is unreachable right now. Switch to 'Raise Ticket' above if you need human support!`;
      }
    } else {
      const q = userText.toLowerCase();
      if (q.includes("coupon") || q.includes("discount") || q.includes("price") || q.includes("fee")) {
        reply = "You can apply active scholarship coupons like <strong>ZAYOM20</strong> (20% off) during checkout on the <strong>Courses</strong> page. We also support Card payments and UPI QR screenshot uploads!";
      } else if (q.includes("login") || q.includes("admin") || q.includes("trainer")) {
        reply = "Click <strong>Portal Login</strong> in the top navbar to sign in as a <strong>Student</strong> or <strong>Admin</strong> from one unified screen, or visit <strong>Trainer Portal</strong> for faculty login & onboarding.";
      } else if (q.includes("ticket") || q.includes("help") || q.includes("issue")) {
        reply = "Click the <strong>Raise Ticket</strong> tab right above to submit your issue with a tracking ID, and view admin replies anytime under <strong>My Tickets</strong>.";
      } else {
        reply = `I'm <strong>${botName}</strong>! Ask me about <strong>courses</strong>, <strong>coupons</strong>, <strong>QR/card payments</strong>, <strong>trainer onboarding</strong>, or switch to <strong>Raise Ticket</strong> for direct support on <strong>zayom.in</strong>.`;
      }
    }

    msgBox.innerHTML += `<div class="p-3 rounded-2xl bg-slate-900/90 border border-white/10 text-slate-200 mr-6 leading-relaxed"><strong class="text-amber-400">${botName}:</strong> ${reply}</div>`;
    msgBox.scrollTop = msgBox.scrollHeight;
  });

  document.getElementById("dd-ticket-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const tkt = await ZayomDB.raiseTicket({
      name: document.getElementById("tkt-name").value,
      email: document.getElementById("tkt-email").value,
      category: document.getElementById("tkt-category").value,
      subject: document.getElementById("tkt-subject").value,
      message: document.getElementById("tkt-message").value
    });
    document.getElementById("tkt-lookup-email").value = tkt.email;
    e.target.reset();
    showToast(`Ticket ${tkt.id} raised! Track it in My Tickets.`);
    switchTab("mytickets");
  });

  async function loadUserTickets() {
    const email = document.getElementById("tkt-lookup-email").value.trim();
    const container = document.getElementById("dd-tickets-list");
    if (!email) {
      container.innerHTML = `<p class="text-slate-400">Enter your email above to check your support tickets.</p>`;
      return;
    }
    const tickets = await ZayomDB.getTickets(email);
    if (!tickets.length) {
      container.innerHTML = `<p class="text-slate-400">No tickets found for ${email}.</p>`;
      return;
    }
    container.innerHTML = tickets.map(t => `
      <div class="p-3 rounded-2xl bg-slate-900/90 border border-white/10 space-y-1">
        <div class="flex items-center justify-between">
          <span class="font-mono font-bold text-amber-400">${t.id}</span>
          <span class="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold text-[10px]">${t.status}</span>
        </div>
        <p class="font-semibold text-white">${t.subject}</p>
        <p class="text-slate-400">${t.message}</p>
        <p class="text-emerald-300 pt-1 border-t border-white/5"><strong>Reply:</strong> ${t.adminReply}</p>
      </div>
    `).join("");
  }

  document.getElementById("tkt-lookup-btn").addEventListener("click", loadUserTickets);
}

export function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "fixed bottom-6 left-6 z-50 flex flex-col gap-2";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  const colors = type === "error"
    ? "bg-rose-950/95 border-rose-500/50 text-rose-100"
    : "bg-slate-900/95 border-blue-500/50 text-white";
  toast.className = `${colors} border px-5 py-3.5 rounded-xl shadow-2xl text-sm font-medium flex items-center gap-3 backdrop-blur-md transition-all`;
  toast.innerHTML = `<span class="w-2 h-2 rounded-full ${type === "error" ? "bg-rose-400" : "bg-emerald-400"}"></span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
