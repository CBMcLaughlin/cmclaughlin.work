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
  const panel = document.getElementById("wafer-panel");
  const svg = document.getElementById("wafer-svg");
  const coordEl = document.getElementById("reticle-coord");
  const titleEl = document.getElementById("inspector-title");
  const descEl = document.getElementById("inspector-desc");
  if (!panel || !svg || !coordEl || !titleEl || !descEl) return;

  const defaultTitle = titleEl.textContent.trim();
  const defaultDesc = descEl.textContent.trim();
  const legendBtns = [...panel.querySelectorAll(".legend-pill[data-layer]")];
  const callouts = [...svg.querySelectorAll(".wafer-callout[data-layer]")];
  const dies = [...svg.querySelectorAll(".fpa-die[data-die]")];

  const layerCopy = {
    wafer: {
      title: "CRYSTAL WAFER // Si, InSb & GaSb SUBSTRATES",
      desc: "Thin crystal discs mounted, bonded, thinned, and chemically cleaned on wet benches—with a flat bottom edge to orient the crystal lattice.",
    },
    fpa: {
      title: "IR SENSOR CHIPS // FOCAL PLANE ARRAYS (FPAs)",
      desc: "Each square is an individual infrared image-sensor chip that detects thermal/IR light once diced from the finished wafer.",
    },
    metrology: {
      title: "LASER FLATNESS // ZYGO, FTIR & KEYENCE",
      desc: "Laser interferometers project contour rings across the wafer to verify optical flatness and thickness down to fractions of a micron.",
    },
  };

  const dieCopy = {
    A1: ["CHIP A1 // SILICON OPTICAL SUBSTRATE", "Outer array die — wet-bench SRD cleaned; surface profile verified (Δz 0.04 µm)."],
    A2: ["CHIP A2 // InSb MID-WAVE IR SENSOR", "Mid-wave infrared detector die — passed FTIR optical reflectance screening."],
    A3: ["CHIP A3 // SILICON OPTICAL SUBSTRATE", "Precision thinned & epoxy-bonded optical die — Zygo flatness within 0.03 µm."],
    A4: ["CHIP A4 // GaSb INFRARED DETECTOR", "Gallium Antimonide sensor chip — surface roughness verified via Keyence laser microscope."],
    B1: ["CHIP B1 // InSb MID-WAVE IR SENSOR", "Infrared photodiode array — passed post-thinning interferometry (Δz 0.02 µm)."],
    B2: ["CHIP B2 // PRIME CENTER FPA (InSb)", "3–5 µm thermal imaging sensor chip — passed FTIR reflectance & sub-micron flatness check."],
    B3: ["CHIP B3 // PRIME CENTER FPA (GaSb)", "3–5 µm infrared photodiode array — zero surface defects under Keyence laser inspection."],
    B4: ["CHIP B4 // InSb MID-WAVE IR SENSOR", "Infrared detector die — ultrasonic & SSEC cleaned; optical reflectance verified."],
    C1: ["CHIP C1 // GaSb INFRARED DETECTOR", "Gallium Antimonide FPA die — Zygo laser profilometry within cleanroom spec."],
    C2: ["CHIP C2 // PRIME CENTER FPA (InSb)", "Core infrared sensor chip — precision vacuum-chuck bonded; Δz flatness 0.01 µm."],
    C3: ["CHIP C3 // PRIME CENTER FPA (GaSb)", "Core infrared sensor chip — Teamcenter process traveller & metrology checks complete."],
    C4: ["CHIP C4 // SILICON OPTICAL SUBSTRATE", "Optical carrier substrate — alignment-jig bond integrity verified."],
    D1: ["CHIP D1 // SILICON OPTICAL SUBSTRATE", "Perimeter die — SSEC & Spin Rinse Dryer (SRD) surface prep complete."],
    D2: ["CHIP D2 // InSb MID-WAVE IR SENSOR", "Infrared photodiode array — passed Zygo interferometric warp inspection (Δz 0.03 µm)."],
    D3: ["CHIP D3 // GaSb INFRARED DETECTOR", "Gallium Antimonide FPA die — FTIR spectral reflectance verified."],
    D4: ["CHIP D4 // SILICON OPTICAL SUBSTRATE", "Perimeter optical die — bond line thickness and flatness within tolerance."],
  };

  let pinnedLayer = null;

  function setInspector(title, desc, highlightLayer) {
    titleEl.textContent = title;
    descEl.textContent = desc;
    if (highlightLayer) {
      panel.setAttribute("data-highlight", highlightLayer);
    } else {
      panel.removeAttribute("data-highlight");
    }
    legendBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.layer === highlightLayer);
    });
  }

  function resetInspector() {
    dies.forEach((d) => d.classList.remove("selected-die"));
    if (pinnedLayer && layerCopy[pinnedLayer]) {
      setInspector(layerCopy[pinnedLayer].title, layerCopy[pinnedLayer].desc, pinnedLayer);
    } else {
      setInspector(defaultTitle, defaultDesc, null);
    }
  }

  function previewLayer(layer) {
    const info = layerCopy[layer];
    if (!info) return;
    setInspector(info.title, info.desc, layer);
  }

  legendBtns.forEach((btn) => {
    const layer = btn.dataset.layer;
    btn.addEventListener("mouseenter", () => previewLayer(layer));
    btn.addEventListener("mouseleave", resetInspector);
    btn.addEventListener("click", () => {
      pinnedLayer = pinnedLayer === layer ? null : layer;
      resetInspector();
    });
  });

  callouts.forEach((callout) => {
    const layer = callout.getAttribute("data-layer");
    callout.addEventListener("mouseenter", () => previewLayer(layer));
    callout.addEventListener("mouseleave", resetInspector);
    callout.addEventListener("click", () => {
      pinnedLayer = pinnedLayer === layer ? null : layer;
      resetInspector();
    });
  });

  dies.forEach((die) => {
    const code = die.getAttribute("data-die");
    const entry = dieCopy[code];
    if (!entry) return;

    function showDie() {
      dies.forEach((d) => d.classList.remove("selected-die"));
      die.classList.add("selected-die");
      titleEl.textContent = entry[0];
      descEl.textContent = entry[1];
      panel.removeAttribute("data-highlight");
      legendBtns.forEach((btn) => btn.classList.remove("active"));
    }

    die.addEventListener("mouseenter", showDie);
    die.addEventListener("mouseleave", resetInspector);
    die.addEventListener("click", showDie);
  });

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
  });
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
