const scrollBar = document.getElementById("scroll-progress");
const revealEls = [...document.querySelectorAll(".reveal")];
const filterWrap = document.getElementById("experience-filter");
const timelineItems = [...document.querySelectorAll(".timeline-item")];
const themeToggle = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
const navLinks = [...document.querySelectorAll(".site-nav a[data-nav]")];

function updateScrollProgress() {
  if (!scrollBar) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  scrollBar.style.width = `${percent}%`;
}

function setupThemeToggle() {
  const root = document.documentElement;

  function syncLabel() {
    if (!themeLabel) return;
    const current = root.getAttribute("data-theme") || "light";
    themeLabel.textContent = current === "dark" ? "Darkroom" : "Cleanroom";
  }

  syncLabel();

  if (!themeToggle) return;
  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("cm-theme", next);
    } catch (e) {}
    syncLabel();
  });
}

function setupReveal() {
  if (!revealEls.length) return;
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function setupScrollSpy() {
  if (!navLinks.length || !("IntersectionObserver" in window)) return;

  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.nav === id);
          });
        }
      });
    },
    {
      rootMargin: "-25% 0px -60% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupFilter() {
  if (!filterWrap) return;

  filterWrap.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;

    const filter = button.dataset.filter;
    filterWrap.querySelectorAll("button").forEach((chip) => {
      chip.classList.remove("active");
    });
    button.classList.add("active");

    timelineItems.forEach((item) => {
      const mode = item.dataset.mode;
      const visible = filter === "all" || filter === mode;
      item.classList.toggle("hidden", !visible);
    });
  });
}

function setupTypedLine() {
  if (!window.Typed) return;
  const target = document.getElementById("typed-text");
  if (!target) return;

  new window.Typed(target, {
    strings: [
      "FPA Cleanroom Technician",
      "Wafer Processing + Optical Metrology",
      "IT Systems & Network Troubleshooter",
      "Automation-Focused IT Administrator",
    ],
    typeSpeed: 40,
    backSpeed: 22,
    backDelay: 1500,
    loop: true,
  });
}

function setupWaferTelemetry() {
  const svg = document.getElementById("wafer-svg");
  const coordEl = document.getElementById("reticle-coord");
  const dieEl = document.getElementById("die-readout");
  if (!svg || !coordEl) return;

  const defaultDieText = dieEl ? dieEl.textContent : "";
  const dieSpecs = {
    A1: "DIE A1 · Si Optical · Δz 0.04µm",
    A2: "DIE A2 · InSb MWIR · FTIR PASS",
    A3: "DIE A3 · Si Optical · Δz 0.03µm",
    A4: "DIE A4 · GaSb Array · Zygo OK",
    B1: "DIE B1 · InSb MWIR · Δz 0.02µm",
    B2: "DIE B2 · InSb FPA · λ 3–5µm",
    B3: "DIE B3 · GaSb FPA · λ 3–5µm",
    B4: "DIE B4 · InSb MWIR · FTIR PASS",
    C1: "DIE C1 · GaSb Array · Zygo OK",
    C2: "DIE C2 · InSb FPA · Keyence OK",
    C3: "DIE C3 · GaSb FPA · Δz 0.01µm",
    C4: "DIE C4 · Si Substrate · Bond OK",
    D1: "DIE D1 · Si Optical · SRD Clean",
    D2: "DIE D2 · InSb MWIR · Δz 0.03µm",
    D3: "DIE D3 · GaSb Array · FTIR PASS",
    D4: "DIE D4 · Si Substrate · Bond OK",
  };

  function formatSigned(val) {
    const sign = val >= 0 ? "+" : "-";
    return `${sign}${Math.abs(val).toFixed(2)}`;
  }

  svg.addEventListener("mousemove", (event) => {
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = (0.5 - (event.clientY - rect.top) / rect.height) * 2;
    const mmX = Math.max(-50, Math.min(50, normX * 50));
    const mmY = Math.max(-50, Math.min(50, normY * 50));
    coordEl.textContent = `X:${formatSigned(mmX)} Y:${formatSigned(mmY)} mm`;
  });

  svg.addEventListener("mouseleave", () => {
    coordEl.textContent = "X:+0.00 Y:+0.00 mm";
    if (dieEl) dieEl.textContent = defaultDieText;
  });

  if (dieEl) {
    svg.querySelectorAll(".fpa-die[data-die]").forEach((die) => {
      die.addEventListener("mouseenter", () => {
        const code = die.getAttribute("data-die");
        dieEl.textContent = dieSpecs[code] || defaultDieText;
      });
      die.addEventListener("mouseleave", () => {
        dieEl.textContent = defaultDieText;
      });
    });
  }
}

function setupCopyButtons() {
  const buttons = document.querySelectorAll("[data-copy]");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    const original = btn.textContent;
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Copied";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove("copied");
        }, 1600);
      } catch (e) {}
    });
  });
}

setupThemeToggle();
setupReveal();
setupScrollSpy();
setupFilter();
setupTypedLine();
setupWaferTelemetry();
setupCopyButtons();
updateScrollProgress();

window.addEventListener("scroll", updateScrollProgress, { passive: true });
