import { ZayomDB, isFirebaseConfigured } from "./firebase-config.js";

export function renderNavbar(activePage = "home", currentUser = null) {
  const navLinks = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "courses", label: "Courses", href: "courses.html" },
    { id: "careers", label: "Careers", href: "careers.html", badge: "LIVE" },
    { id: "events", label: "Events", href: "events.html" },
    { id: "ai", label: "DD AI", href: "ai-assistant.html" },
    { id: "trainer", label: "Trainers", href: "trainer-portal.html" }
  ];

  const portalLabel = currentUser
    ? currentUser.role === "admin"
      ? "Admin Studio"
      : currentUser.role === "trainer"
      ? "Trainer Desk"
      : `${(currentUser.name || "Student").split(" ")[0]}'s Portal`
    : "Portal Login";

  const portalHref = currentUser && currentUser.role === "trainer" ? "trainer-portal.html" : "login.html";

  const navHTML = `
  <!-- Live Flash News Bar -->
  <div class="bg-gradient-to-r from-indigo-950/95 via-slate-950 to-amber-950/40 border-b border-white/10 py-2 px-3 text-xs flex items-center gap-3">
    <span class="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold tracking-wider text-[10px] shrink-0 shadow">FLASH</span>
    <div class="marquee-wrapper flex-grow">
      <div id="live-flash-track" class="marquee-track text-slate-200 font-medium">
        <span class="mx-8">Connecting to live ZAYOM.IN stream...</span>
      </div>
    </div>
  </div>

  <header class="glass-nav sticky top-0 z-40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
      <a href="index.html" class="flex items-center gap-3 group shrink-0">
        <div class="w-11 h-11 rounded-2xl aurora-border flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
          <svg width="24" height="24" viewBox="0 0 36 36" fill="none">
            <defs>
              <linearGradient id="zayomGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#60A5FA"/>
                <stop offset="55%" stop-color="#A78BFA"/>
                <stop offset="100%" stop-color="#FBBF24"/>
              </linearGradient>
            </defs>
            <path d="M7 9H29L13 27H29" stroke="url(#zayomGrad)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="29" cy="9" r="3" fill="#FBBF24"/>
          </svg>
        </div>
        <div>
          <div class="flex items-center gap-1.5">
            <span class="font-display font-extrabold text-xl tracking-wider text-white">ZAYOM</span>
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
          </div>
          <p class="text-[10px] font-semibold tracking-[0.22em] text-amber-300/90 uppercase">LEARN. INNOVATE. EVOLVE.</p>
        </div>
      </a>

      <nav class="hidden lg:flex items-center gap-1.5 bg-white/[0.03] border border-white/10 rounded-2xl px-2 py-1.5">
        ${navLinks.map(link => `
          <a href="${link.href}" class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
            activePage === link.id
              ? "bg-gradient-to-r from-blue-600/35 to-purple-600/35 text-white border border-blue-400/30 shadow-inner"
              : "text-slate-300 hover:text-white hover:bg-white/5"
          }">
            ${link.label}
            ${link.badge ? `<span class="px-1.5 py-0.5 text-[9px] font-extrabold rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">${link.badge}</span>` : ""}
          </a>
        `).join("")}
      </nav>

      <div class="flex items-center gap-2.5 shrink-0">
        <span class="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border ${
          isFirebaseConfigured
            ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
            : "bg-rose-500/10 text-rose-300 border-rose-500/30"
        }">
          <span class="w-1.5 h-1.5 rounded-full ${isFirebaseConfigured ? "bg-emerald-400 animate-pulse" : "bg-rose-400"}"></span>
          ${isFirebaseConfigured ? "Live Cloud" : "Config Needed"}
        </span>

        <a href="${portalHref}" class="btn-primary px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2">
          <span>${portalLabel}</span>
          <span>→</span>
        </a>
      </div>
    </div>

    <div class="lg:hidden flex items-center gap-2 py-2.5 px-3 border-t border-white/5 bg-slate-950/85 text-xs overflow-x-auto">
      ${navLinks.map(link => `
        <a href="${link.href}" class="px-3 py-1 rounded-lg whitespace-nowrap ${
          activePage === link.id ? "bg-blue-600/30 text-white font-bold" : "text-slate-400"
        }">${link.label}</a>
      `).join("")}
    </div>
  </header>
  `;

  const target = document.getElementById("navbar-mount");
  if (target) target.innerHTML = navHTML;

  ZayomDB.subscribeSettings((settings) => {
    const track = document.getElementById("live-flash-track");
    if (track) {
      track.innerHTML = `<span class="mx-8">${settings.flashNews}</span><span class="mx-8">${settings.flashNews}</span>`;
    }
    updateBotBranding(settings);
  });

  if (!document.getElementById("dd-floating-root")) {
    mountFloatingWidget();
  }
}

export function renderFooter() {
  const footerHTML = `
  <footer class="border-t border-white/10 bg-slate-950/90 mt-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div class="md:col-span-2 space-y-3">
          <div class="flex items-center gap-2.5">
            <span class="font-display font-extrabold text-2xl tracking-wider text-white">ZAYOM</span>
            <span class="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">zayom.in</span>
          </div>
          <p class="text-xs font-semibold tracking-[0.22em] text-amber-300/90 uppercase">LEARN. INNOVATE. EVOLVE.</p>
          <p class="text-slate-400 text-sm max-w-md leading-relaxed">
            Real-time EdTech, live cohorts, career referrals, and local Ollama / Vertex AI mentorship engineered for modern builders.
          </p>
        </div>

        <div>
          <h4 class="font-display font-bold text-white text-xs uppercase tracking-wider mb-4">Explore</h4>
          <ul class="space-y-2.5 text-xs text-slate-400">
            <li><a href="index.html" class="hover:text-white transition">Home</a></li>
            <li><a href="courses.html" class="hover:text-white transition">Courses &amp; Checkout</a></li>
            <li><a href="careers.html" class="hover:text-white transition">Careers</a></li>
            <li><a href="events.html" class="hover:text-white transition">Events Gallery</a></li>
            <li><a href="reviews.html" class="hover:text-white transition">Reviews</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-display font-bold text-white text-xs uppercase tracking-wider mb-4">Portals</h4>
          <ul class="space-y-2.5 text-xs text-slate-400">
            <li><a href="login.html" class="hover:text-white transition">Student &amp; Admin Login</a></li>
            <li><a href="trainer-portal.html" class="hover:text-white transition">Trainer Portal</a></li>
            <li><a href="ai-assistant.html" class="hover:text-white transition">DD AI Agent</a></li>
            <li><a href="support.html" class="hover:text-white transition">Support Tickets</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
        <p>© 2026 ZAYOM (<a href="https://zayom.in" class="text-slate-300 hover:text-amber-300">zayom.in</a>). All rights reserved.</p>
        <p>100% Real-Time Firestore • Zero Dummy Data</p>
      </div>
    </div>
  </footer>
  `;
  const target = document.getElementById("footer-mount");
  if (target) target.innerHTML = footerHTML;
}

function mountFloatingWidget() {
  const root = document.createElement("div");
  root.id = "dd-floating-root";
  root.innerHTML = `
    <a href="ai-assistant.html" class="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-full aurora-border shadow-2xl hover:scale-105 transition-transform">
      <div id="dd-pill-logo" class="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-amber-400 flex items-center justify-center font-display font-extrabold text-xs text-slate-950">DD</div>
      <div class="text-left pr-1">
        <span id="dd-pill-name" class="block text-xs font-extrabold text-white leading-tight">DD • AI Agent</span>
        <span class="block text-[10px] text-emerald-300">Ask or Raise Ticket</span>
      </div>
    </a>
  `;
  document.body.appendChild(root);
}

function updateBotBranding(settings) {
  const nameEl = document.getElementById("dd-pill-name");
  const logoEl = document.getElementById("dd-pill-logo");
  const botName = settings.botName || "DD";
  if (nameEl) nameEl.textContent = `${botName} • AI Agent`;
  if (logoEl && settings.botLogoUrl) {
    logoEl.outerHTML = `<img id="dd-pill-logo" src="${settings.botLogoUrl}" class="w-9 h-9 rounded-full object-cover border border-amber-300/50" />`;
  }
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
  toast.className = `${colors} border px-5 py-3.5 rounded-2xl shadow-2xl text-sm font-medium flex items-center gap-3 backdrop-blur-md`;
  toast.innerHTML = `<span class="w-2 h-2 rounded-full ${type === "error" ? "bg-rose-400" : "bg-emerald-400"}"></span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3800);
}
