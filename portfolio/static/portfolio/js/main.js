const projectsEl = document.getElementById("projects-data");
const PROJECTS = projectsEl ? JSON.parse(projectsEl.textContent) : [];

// Light / Dark Theme Slider
const rootEl = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");

function applyTheme(theme) {
  const isLight = theme === "light";
  rootEl.setAttribute("data-theme", theme);
  if (themeToggle) themeToggle.setAttribute("aria-checked", String(isLight));
  if (themeLabel) themeLabel.textContent = isLight ? "LIGHT" : "DARK";
  localStorage.setItem("portfolio-theme", theme);
}

applyTheme(rootEl.getAttribute("data-theme") || "dark");

themeToggle?.addEventListener("click", () => {
  const current = rootEl.getAttribute("data-theme") === "light" ? "light" : "dark";
  const next = current === "light" ? "dark" : "light";
  applyTheme(next);
  tick(next === "light" ? 680 : 460);
});

// Live IST Clock
const clockEl = document.getElementById("ist-clock");
function updateClock() {
  if (!clockEl) return;
  const now = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
  clockEl.textContent = `${now} IST`;
}
updateClock();
setInterval(updateClock, 1000);

// Scroll Progress + Cursor Aura + Card Spotlight
const progressBar = document.getElementById("scroll-progress");
window.addEventListener(
  "scroll",
  () => {
    if (!progressBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  },
  { passive: true }
);

const aura = document.getElementById("cursor-aura");
window.addEventListener(
  "pointermove",
  (e) => {
    if (!aura || rootEl.getAttribute("data-motion") === "reduced") return;
    aura.style.setProperty("--px", `${e.clientX}px`);
    aura.style.setProperty("--py", `${e.clientY}px`);
  },
  { passive: true }
);

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

// Scroll Reveal
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

// Web Audio API (defaults to OFF)
let soundOn = false;
let audioCtx = null;

function tick(freq = 560, duration = 0.05) {
  if (!soundOn) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  const now = audioCtx.currentTime;
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(freq, now);
  o.frequency.exponentialRampToValueAtTime(freq * 0.65, now + duration);
  g.gain.setValueAtTime(0.04, now);
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  o.connect(g);
  g.connect(audioCtx.destination);
  o.start(now);
  o.stop(now + duration + 0.01);
}

function chime() {
  if (!soundOn) return;
  tick(587.33, 0.09);
  setTimeout(() => tick(880, 0.12), 65);
}

document.getElementById("sound-toggle")?.addEventListener("click", (e) => {
  soundOn = !soundOn;
  e.currentTarget.classList.toggle("is-active", soundOn);
  e.currentTarget.setAttribute("aria-pressed", String(soundOn));
  document.getElementById("sound-arg").textContent = soundOn ? "on" : "off";
  if (soundOn) chime();
});

document.getElementById("motion-toggle")?.addEventListener("click", (e) => {
  const isFull = rootEl.getAttribute("data-motion") === "full";
  rootEl.setAttribute("data-motion", isFull ? "reduced" : "full");
  e.currentTarget.classList.toggle("is-active", !isFull);
  e.currentTarget.setAttribute("aria-pressed", String(!isFull));
  document.getElementById("motion-arg").textContent = isFull ? "off" : "on";
  tick(480);
});

// Terminal Tabs
const CODE_SNIPPETS = {
  py: `<span class="tok-kw">class</span> <span class="tok-fn">AakarshPab</span>:\n  base = <span class="tok-str">"Noida, India"</span>\n  email = <span class="tok-str">"aakarshpab142@gmail.com"</span>\n  phone = <span class="tok-str">"+91 9955629996"</span>\n  focus = [<span class="tok-str">"REST APIs"</span>, <span class="tok-str">"IoT"</span>, <span class="tok-str">"Data/ML"</span>]\n  <span class="tok-cmt"># Powered by Django + Templates</span><span class="cursor-blink"></span>`,
  json: `{\n  <span class="tok-fn">"languages"</span>: [<span class="tok-str">"Python"</span>, <span class="tok-str">"PySpark"</span>],\n  <span class="tok-fn">"backend"</span>: [<span class="tok-str">"DRF"</span>, <span class="tok-str">"FastAPI"</span>, <span class="tok-str">"Node.js"</span>, <span class="tok-str">"MQTT"</span>],\n  <span class="tok-fn">"databases"</span>: [<span class="tok-str">"PostgreSQL"</span>, <span class="tok-str">"MySQL"</span>, <span class="tok-str">"MongoDB"</span>],\n  <span class="tok-fn">"ml"</span>: [<span class="tok-str">"Scikit-learn"</span>, <span class="tok-str">"Pandas"</span>, <span class="tok-str">"NumPy"</span>]\n}<span class="cursor-blink"></span>`,
};

const termDisplay = document.getElementById("terminal-code-display");
document.querySelectorAll(".tab-btn").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    if (termDisplay) termDisplay.innerHTML = CODE_SNIPPETS[tab.dataset.tab];
    tick(640);
  });
});

// Mobile Drawer
const menuBtn = document.getElementById("mobile-menu-btn");
const drawer = document.getElementById("mobile-drawer");
menuBtn?.addEventListener("click", () => {
  const open = drawer.hasAttribute("hidden");
  if (open) drawer.removeAttribute("hidden");
  else drawer.setAttribute("hidden", "");
  menuBtn.setAttribute("aria-expanded", String(open));
  tick();
});
drawer?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    drawer.setAttribute("hidden", "");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Manifesto Interactive Readout
const manifestoNote = document.getElementById("manifesto-note");
document.querySelectorAll(".manifesto-word").forEach((btn) => {
  const activate = () => {
    document.querySelectorAll(".manifesto-word").forEach((w) => w.classList.remove("is-lit"));
    btn.classList.add("is-lit");
    if (manifestoNote) {
      manifestoNote.innerHTML = `<span class="accent">// PRINCIPLE_NOTE:</span> ${btn.dataset.note}`;
    }
    tick(520);
  };
  btn.addEventListener("mouseenter", activate);
  btn.addEventListener("click", activate);
});

// Project Counter
const counterEl = document.getElementById("project-counter");
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    if (counterEl) counterEl.textContent = card.dataset.index;
    tick(600);
  });
});

// Copy Buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const orig = btn.textContent;
      btn.textContent = "[ Copied ✓ ]";
      chime();
      setTimeout(() => (btn.textContent = orig), 1800);
    } catch {
      btn.textContent = btn.dataset.copy;
    }
  });
});

// Modal
const modal = document.getElementById("project-modal");
let lastTrigger = null;
document.querySelectorAll("[data-project]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const p = PROJECTS[Number(btn.dataset.project)];
    if (!p || !modal) return;
    lastTrigger = btn;
    document.getElementById("modal-code").textContent = p.specCode;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-subtitle").textContent = p.subtitle;
    document.getElementById("modal-flow").textContent = p.flow;
    document.getElementById("modal-bullets").innerHTML = p.bullets.map((b) => `<li>${b}</li>`).join("");
    document.getElementById("modal-tags").innerHTML = p.stack.map((s) => `<span class="tech-tag">${s}</span>`).join("");
    const repoLink = document.getElementById("modal-repo-link");
    repoLink.textContent = `[ ${p.repoLabel} ]`;
    repoLink.href = p.repoUrl;
    modal.classList.add("is-open");
    document.getElementById("modal-close").focus();
    chime();
  });
});

function closeModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  lastTrigger?.focus();
}
document.getElementById("modal-close")?.addEventListener("click", closeModal);
document.getElementById("modal-close-secondary")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal?.classList.contains("is-open")) closeModal();
});

// Cookie helper for Django CSRF
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== "") {
    for (const cookie of document.cookie.split(";")) {
      const trimmed = cookie.trim();
      if (trimmed.startsWith(`${name}=`)) {
        cookieValue = decodeURIComponent(trimmed.slice(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

// Contact Form -> Django POST /contact/
document.getElementById("contact-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById("form-status");
  const csrfToken =
    getCookie("csrftoken") ||
    document.querySelector("[name=csrfmiddlewaretoken]")?.value ||
    "";

  statusEl.textContent = "Dispatching to Django backend...";

  try {
    const res = await fetch("/contact/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },
      body: JSON.stringify({
        name: document.getElementById("cname").value.trim(),
        email: document.getElementById("cemail").value.trim(),
        message: document.getElementById("cmsg").value.trim(),
      }),
    });

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      statusEl.textContent = `Server returned HTTP ${res.status} (check PowerShell terminal).`;
      return;
    }

    const data = await res.json();
    if (res.ok) {
      chime();
      statusEl.textContent = data.message;
      e.target.reset();
    } else {
      statusEl.textContent = data.error || `Error (${res.status}).`;
    }
  } catch {
    statusEl.textContent = "Cannot reach http://127.0.0.1:8000 — start python manage.py runserver.";
  }
});