/**
 * coaches.js — Coaches page: filters, grid, detail modal, booking
 * Data: js/data/coaches.data.js (COACHES)
 */

/* ═══════════════════════════════════════════════════════════════════
   FILTER STATE
═══════════════════════════════════════════════════════════════════ */
const state = {
  spec: "all",
  service: null, // 'online' | 'home' | 'onsite'
  level: "all",
  session: "all",
  gender: "all",
  price: "all",
};

/* ═══════════════════════════════════════════════════════════════════
   RENDER HELPERS
═══════════════════════════════════════════════════════════════════ */
function stars(n) {
  const full = Math.floor(n);
  const half = n % 1 >= 0.5;
  let s = "";
  for (let i = 0; i < full; i++) s += "★";
  if (half) s += "½";
  while (s.replace("½", "x").length < 5) s += "☆";
  return s;
}

function servicesBadges(c) {
  let b = "";
  if (c.online) b += `<span class="service-badge online">🌐 Online</span>`;
  if (c.home) b += `<span class="service-badge home">🏠 Home</span>`;
  if (c.onsite) b += `<span class="service-badge onsite">🏟️ On-site</span>`;
  return b;
}

function availDot(c) {
  const cls =
    c.availability === "available"
      ? "available"
      : c.availability === "soon"
        ? "soon"
        : "busy";
  return `<div class="avail-dot ${cls}" title="${cls === "available" ? "Available now" : cls === "soon" ? "Available soon" : "Fully booked this week"}"></div>`;
}

function rankBadge(c) {
  if (c.rating >= 4.9 && c.sessions > 900)
    return `<div class="rank-badge top">⭐ Top Coach</div>`;
  if (c.experience >= 10) return `<div class="rank-badge">Veteran</div>`;
  return "";
}

/* ═══════════════════════════════════════════════════════════════════
   BUILD CARD HTML
═══════════════════════════════════════════════════════════════════ */
function buildCard(c, idx) {
  const delay = (idx % 8) * 0.06;
  return `
  <article class="coach-card" data-id="${c.id}" style="animation-delay:${delay}s" role="button" tabindex="0" aria-label="View profile of ${c.name}">
    <div class="card-photo">
      <div class="card-photo-inner"><img src="${c.image}" alt="${c.name}" /></div>
      ${rankBadge(c)}
      ${availDot(c)}
      <div class="card-badges">${servicesBadges(c)}</div>
    </div>

    <div class="card-body">
      <div class="card-header">
        <div>
          <div class="card-name">${c.name}</div>
          <div class="card-specialty">${c.specialty}</div>
        </div>
        <div class="card-rating">
          <span class="stars">${stars(c.rating)}</span>
          <span class="rating-val">${c.rating}</span>
          <span class="rating-cnt">(${c.reviewCount})</span>
        </div>
      </div>

      <p class="card-bio">${c.tagline}</p>

      <div class="card-stats">
        <div class="card-stat">
          <span class="card-stat-val">${c.experience}y</span>
          <span class="card-stat-lbl">Experience</span>
        </div>
        <div class="card-stat">
          <span class="card-stat-val">${c.sessions.toLocaleString()}</span>
          <span class="card-stat-lbl">Sessions</span>
        </div>
        <div class="card-stat">
          <span class="card-stat-val">${c.sessionDuration}m</span>
          <span class="card-stat-lbl">Duration</span>
        </div>
      </div>

      <div class="card-tags">
        ${c.tags
          .slice(0, 3)
          .map((t) => `<span class="card-tag">${t}</span>`)
          .join("")}
      </div>

      <div class="card-langs">
        <span class="lang-label">Speaks:</span>
        ${c.languages.map((l) => `<span class="lang-chip">${l}</span>`).join("")}
      </div>

      <div class="card-footer">
        <div class="card-price-wrap">
          <div class="card-price">$${c.price}<span> / session</span></div>
          <div class="card-next">Next: <strong>${c.nextSlot}</strong></div>
        </div>
        <div class="card-actions">
          <button class="btn-profile" title="View full profile" data-id="${c.id}" aria-label="View profile">👤</button>
          <button class="btn-book" data-id="${c.id}" aria-label="Book session with ${c.name}">Book Session</button>
        </div>
      </div>
    </div>
  </article>`;
}

/* ═══════════════════════════════════════════════════════════════════
   FILTERING LOGIC
═══════════════════════════════════════════════════════════════════ */
function applyFilters() {
  return COACHES.filter((c) => {
    if (state.spec !== "all" && c.category !== state.spec) return false;
    if (state.service === "online" && !c.online) return false;
    if (state.service === "home" && !c.home) return false;
    if (state.service === "onsite" && !c.onsite) return false;
    if (state.level !== "all" && !c.level.includes(state.level)) return false;
    if (state.session !== "all" && !c.sessionType.includes(state.session))
      return false;
    if (state.gender !== "all" && c.gender !== state.gender) return false;
    if (state.price !== "all") {
      if (state.price === "budget" && c.price > 50) return false;
      if (state.price === "mid" && (c.price <= 50 || c.price > 90))
        return false;
      if (state.price === "premium" && c.price <= 90) return false;
    }
    return true;
  });
}

function renderGrid() {
  const grid = document.getElementById("coachesGrid");
  const filtered = applyFilters();
  const countEl = document.getElementById("resultsCount");

  countEl.innerHTML = `Showing <strong>${filtered.length}</strong> coach${filtered.length !== 1 ? "es" : ""}`;

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="no-results">
        <div style="font-size:3rem">🔍</div>
        <p>No coaches match your current filters.</p>
      </div>`;
    return;
  }
  grid.innerHTML = filtered.map((c, i) => buildCard(c, i)).join("");

  // Attach card click events
  grid.querySelectorAll(".coach-card").forEach((card) => {
    const id = card.dataset.id;
    card.addEventListener("click", (e) => {
      if (e.target.closest(".btn-book")) {
        bookSession(id);
        return;
      }
      openModal(id);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(id);
      }
    });
  });
  grid.querySelectorAll(".btn-book").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      bookSession(btn.dataset.id);
    });
  });
}

/* ═══════════════════════════════════════════════════════════════════
   MODAL
═══════════════════════════════════════════════════════════════════ */
function buildModal(c) {
  const extraServices = [
    c.nutrition
      ? {
          icon: "🥗",
          name: "Nutrition Guidance",
          desc: "Custom meal plans and macro targets aligned with your training.",
        }
      : null,
    c.followUp
      ? {
          icon: "📱",
          name: "Weekly Check-ins",
          desc: "Ongoing support via messages with progress tracking every 7 days.",
        }
      : null,
    c.transformation
      ? {
          icon: "📸",
          name: "Transformation Tracking",
          desc: "Before/after progress photos and body composition analysis.",
        }
      : null,
    c.online
      ? {
          icon: "🌐",
          name: "Online Coaching Available",
          desc: "Full remote coaching via video call — same quality, any location.",
        }
      : null,
    c.home
      ? {
          icon: "🏠",
          name: "Home Visits Available",
          desc: "Coach travels to you — no gym required for your sessions.",
        }
      : null,
  ].filter(Boolean);

  return `
  <!-- Modal hero -->
  <div class="modal-hero">
    <div class="modal-hero-bg"></div>
    <div class="modal-hero-emoji">${c.emoji}</div>
    <div class="modal-hero-content">
      <div class="modal-avatar"><img src="${c.image}" alt="${c.name}" /></div>

      <div class="modal-info">
        <div class="modal-name" id="modalName">${c.name}</div>
        <div class="modal-specialty">${c.specialty}</div>
        <div class="modal-meta">
          <span class="modal-meta-item">
            <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 5v3.5l2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            ${c.experience} years experience
          </span>
          <span class="modal-meta-item">
            <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.3l-3.7 1.9.7-4.1-3-2.9 4.2-.7z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
            ${c.rating} (${c.reviewCount} reviews)
          </span>
          <span class="modal-meta-item">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="12" height="11" rx="1.5"/><path d="M5 3V1M11 3V1M2 7h12"/></svg>
            ${c.sessions.toLocaleString()} sessions completed
          </span>
          <span class="modal-meta-item">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6.5"/><path d="M8 4v4l3 3" stroke-linecap="round"/></svg>
            ${c.sessionDuration} min sessions
          </span>
        </div>
      </div>
    </div>
    <button class="modal-close" id="modalClose" aria-label="Close">✕</button>
  </div>

  <!-- Modal body grid -->
  <div class="modal-body">
    <!-- LEFT COL -->
    <div>
      <div class="modal-section">
        <div class="modal-section-title">About</div>
        <p class="modal-about">${c.bio}</p>
      </div>

      <div class="modal-section">
        <div class="modal-section-title">Philosophy</div>
        <p class="modal-about" style="font-style:italic;color:var(--accent)">"${c.philosophy}"</p>
      </div>

      <div class="modal-section">
        <div class="modal-section-title">Specialties</div>
        <div class="spec-pills">${c.tags.map((t) => `<span class="spec-pill">${t}</span>`).join("")}</div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title">Certifications</div>
        <div class="cert-list">
          ${c.certifications.map((cert) => `<div class="cert-item">${cert}</div>`).join("")}
        </div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title">What's Included</div>
        <div class="session-options">
          ${extraServices
            .map(
              (s) => `
          <div class="session-option">
            <div class="session-option-icon">${s.icon}</div>
            <div>
              <div class="session-option-name">${s.name}</div>
              <div class="session-option-desc">${s.desc}</div>
            </div>
          </div>`,
            )
            .join("")}
        </div>
      </div>
    </div>

    <!-- RIGHT COL -->
    <div>
      <div class="modal-section">
        <div class="modal-section-title">Session Packages</div>
        <div class="packages-grid">
          ${c.packages
            .map(
              (pkg, i) => `
          <div class="package-card ${i === 1 ? "popular" : ""}">
            <div class="pkg-label ${i === 1 ? "pop" : ""}">${i === 1 ? "★ Most Popular" : pkg.label}</div>
            <div class="pkg-sessions">${pkg.sessions}</div>
            <div class="pkg-unit">session${pkg.sessions > 1 ? "s" : ""}</div>
            <div class="pkg-price">$${pkg.price}</div>
            ${pkg.save ? `<div class="pkg-save">${pkg.save}</div>` : ""}
          </div>`,
            )
            .join("")}
        </div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title">Available Slots</div>
        <div class="slots-grid">
          ${c.slots
            .map(
              (s, i) => `
          <div class="slot ${i === 2 || i === 5 ? "taken" : ""}" data-slot="${s}">
            <div class="slot-day">${s.split(" ")[0]}</div>
            ${s.split(" ").slice(1).join(" ")}
          </div>`,
            )
            .join("")}
        </div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title">Client Reviews</div>
        <div class="reviews-list">
          ${c.reviews
            .map(
              (r) => `
          <div class="review-item">
            <div class="review-top">
              <span class="review-name">${r.name}</span>
              <span class="review-date">${r.date}</span>
            </div>
            <div class="review-stars">${"★".repeat(r.stars)}</div>
            <p class="review-text">"${r.text}"</p>
          </div>`,
            )
            .join("")}
        </div>
      </div>
    </div>
  </div>

  <!-- Modal footer -->
  <div class="modal-footer">
    <div class="modal-price-display">
      <div class="mprice-val">$${c.price}<span> / session</span></div>
      <div class="mprice-sub">Next available: <strong style="color:var(--success)">${c.nextSlot}</strong></div>
    </div>
    <div class="modal-actions">
      <button class="btn-msg">💬 Message</button>
      <button class="btn-book-lg" data-id="${c.id}">Book Session Now →</button>
    </div>
  </div>`;
}

function openModal(id) {
  const coach = COACHES.find((c) => c.id === id);
  if (!coach) return;
  const panel = document.getElementById("modalPanel");
  const overlay = document.getElementById("coachModal");
  panel.innerHTML = buildModal(coach);

  // slot selection
  panel.querySelectorAll(".slot:not(.taken)").forEach((s) => {
    s.addEventListener("click", () => {
      panel
        .querySelectorAll(".slot")
        .forEach((x) => x.classList.remove("selected"));
      s.classList.add("selected");
    });
  });

  // close
  panel.querySelector("#modalClose").addEventListener("click", closeModal);
  panel.querySelector(".btn-book-lg").addEventListener("click", () => {
    closeModal();
    bookSession(id);
  });

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  // focus trap
  setTimeout(() => panel.querySelector("#modalClose").focus(), 100);
}

function closeModal() {
  const overlay = document.getElementById("coachModal");
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("coachModal").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

/* ═══════════════════════════════════════════════════════════════════
   BOOKING TOAST
═══════════════════════════════════════════════════════════════════ */
function bookSession(id) {
  const coach = COACHES.find((c) => c.id === id);
  if (!coach) return;
  const toast = document.getElementById("bookingToast");
  const body = document.getElementById("toastBody");
  body.textContent = `${coach.name} will confirm your session within 2 hours.`;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4200);
}

/* ═══════════════════════════════════════════════════════════════════
   FILTER BINDINGS
═══════════════════════════════════════════════════════════════════ */
// Spec tabs
document.getElementById("specTabs").addEventListener("click", (e) => {
  const tab = e.target.closest(".spec-tab");
  if (!tab) return;
  document
    .querySelectorAll(".spec-tab")
    .forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  state.spec = tab.dataset.spec;
  renderGrid();
});

// Service toggles (single active at a time, click again to deselect)
document.querySelectorAll(".adv-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    if (state.service === f) {
      state.service = null;
      btn.classList.remove("on");
    } else {
      document
        .querySelectorAll(".adv-toggle")
        .forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      state.service = f;
    }
    renderGrid();
  });
});

// Select filters
document.getElementById("levelFilter").addEventListener("change", (e) => {
  state.level = e.target.value;
  renderGrid();
});
document.getElementById("sessionFilter").addEventListener("change", (e) => {
  state.session = e.target.value;
  renderGrid();
});
document.getElementById("genderFilter").addEventListener("change", (e) => {
  state.gender = e.target.value;
  renderGrid();
});
document.getElementById("priceFilter").addEventListener("change", (e) => {
  state.price = e.target.value;
  renderGrid();
});

/* ═══════════════════════════════════════════════════════════════════
   NAVBAR SCROLL
═══════════════════════════════════════════════════════════════════ */
window.addEventListener(
  "scroll",
  () => {
    document
      .getElementById("navbar")
      .classList.toggle("scrolled", window.scrollY > 20);
  },
  { passive: true },
);

/* ═══════════════════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════════════════ */
renderGrid();
