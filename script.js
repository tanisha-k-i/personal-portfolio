const phrases = [
  "Generative AI",
  "Software Development",
  "LLM applications",
  "Full-stack systems",
  "AI automation",
  "Multimodal ML",
  "Product engineering",
  "LLM evaluation",
  "Computer vision"
];

const skills = [
  ["C++", "tools"],
  ["Python", "ai"],
  ["JavaScript", "web"],
  ["HTML", "web"],
  ["CSS", "web"],
  ["Responsive UI", "web"],
  ["REST APIs", "web"],
  ["Data Structures", "tools"],
  ["Role-Based Access", "tools"],
  ["TensorFlow/Keras", "ai"],
  ["Scikit-Learn", "ai"],
  ["OpenCV", "ai"],
  ["Streamlit", "web"],
  ["n8n", "automation"],
  ["ElevenLabs", "automation"],
  ["Git", "tools"],
  ["VS Code", "tools"],
  ["Lovable.ai", "automation"],
  ["Prompt Engineering", "ai"],
  ["PointNet / PointNet++", "ai"],
  ["Grad-CAM", "ai"],
  ["LLM Integration", "ai"],
  ["AI Agents", "ai"],
  ["Gemini API", "ai"],
  ["Data Analysis", "ai"],
  ["Linux", "tools"],
  ["Google Sheets", "automation"]
];

const projects = {
  realestate: {
    kicker: "Satellite Imagery Based Property Valuation",
    title: "A multimodal price intelligence pipeline for real estate.",
    body:
      "Built a deep learning workflow that combines satellite imagery with housing data. CNN features capture visual and geographic property characteristics, while late fusion improves price prediction by blending visual and tabular signals.",
    tags: ["CNN", "Late Fusion", "Satellite Imagery", "Housing Data"],
    link: "https://github.com/tanisha-k-i/RealEstate-Multimodal-Valuation.git"
  },
  ngo: {
    kicker: "Secure Payment & Donation Management",
    title: "Transparent donation workflows for verified NGOs.",
    body:
      "Developed a governance platform with role-based access, NGO verification, donation management, fund tracking, and secure online payment processing to make nonprofit operations easier to trust.",
    tags: ["Payments", "RBAC", "Verification", "Governance"],
    link:
      "https://github.com/Priyanshu6968/NIGRA---NGO-Information-Governance-for-Registration-Accountability-.git"
  },
  rconnect: {
    kicker: "R Connect IIT Roorkee",
    title: "A campus community platform for mentorship and support.",
    body:
      "Built a student and alumni networking product with discussion forums, announcements, experience sharing, job portals, mentorship modules, and Help for Health community fundraising.",
    tags: ["Community", "Mentorship", "Forums", "Career Support"],
    link: "https://github.com/tanisha-k-i/R_connect.git"
  },
  particles: {
    kicker: "3D Particle Shape Classification",
    title: "Comparing classical descriptors and point-cloud networks on 8,000 synthetic particles.",
    body:
      "Built a four-class benchmark of 64^3 voxel volumes and 2,048-point clouds, engineered geometric descriptors, and compared rule-based classifiers, Random Forest, PointNet and PointNet++. On a two-class boundary set PointNet++ reached 87.88% accuracy; I also documented train/test geometry leakage that inflated the clean score. Deployed a Streamlit app with 3D visualisation and STL/OBJ/PLY upload.",
    tags: ["PointNet++", "Point Clouds", "TensorFlow/Keras", "Streamlit"],
    link: "https://github.com/tanisha-k-i/3D-Particle-Shape-Classification.git"
  },
  betadecay: {
    kicker: "Beta-Decay Half-Life Prediction",
    title: "Physics-informed regression for nuclear half-lives.",
    body:
      "Trained Extra Trees regressors on 2,499 NUBASE2020 ground-state nuclei, engineering features from decay energy, spin-parity, pairing and shell distance. Validated with leave-neutron-group-out and leave-proton-chain-out splits, reaching MAE of 0.433 and 0.461 log10 units.",
    tags: ["Extra Trees", "Scikit-learn", "Feature Engineering", "Grouped Validation"],
    link: "https://github.com/tanisha-k-i/Beta-Decay-Prediction-.git"
  },
  skillaudit: {
    kicker: "Skill Tag Audit",
    title: "How often are a model's skill tags right?",
    body:
      "Audited 200 model-generated skill tags across 50 job descriptions against a 54-skill controlled list. Defined correctness, synonym normalisation and nice-to-have handling, then measured tag precision at 86.0% (172/200) and required-skill recall at 85.9% (152/177). Grouped the errors into out-of-list soft skills, in-list but irrelevant tags, and missed requirements, and proposed an evidence-gated tagger with a human review queue.",
    tags: ["LLM Evaluation", "Precision/Recall", "Python", "Data Analysis"],
    link: "https://github.com/tanisha-k-i/skill-tag-audit.git"
  },
  orderflow: {
    kicker: "OrderFlow - Hindi Voice-to-Structured Orders",
    title: "Turning spoken Hindi orders into structured rows a business can use.",
    body:
      "Team project. I coordinated scope, resources and execution for a system that converts Hindi voice orders into structured entries using React, Gemini 1.5 Flash, Google Sheets and Vercel. The team logged 70+ orders over 23 days with zero missed orders and zero short-delivery disputes, and was selected among the top 20 teams nationally in the OkCredit Future Founders Internship. The certificate and recommendation letter are in the linked folder.",
    tags: ["React", "Gemini 1.5 Flash", "Google Sheets", "Vercel"],
    link: "https://drive.google.com/drive/folders/12Uh2Gcic6LgSCYW-tDnUAGjwbKwT20zl?usp=drive_link",
    linkLabel: "View certificate & recommendation",
    extraLinks: [{ label: "LinkedIn post", url: "https://lnkd.in/p/gg483iSi" }]
  }
};

const canvas = document.querySelector("#scene");
const ctx = canvas.getContext("2d");
const glow = document.querySelector(".cursor-glow");
const typewriter = document.querySelector("#typewriter");
const skillGrid = document.querySelector("#skillGrid");
const skillSearch = document.querySelector("#skillSearch");
const skillDonutRing = document.querySelector(".skill-donut-ring");
const skillLegend = document.querySelector("#skillLegend");
const skillTotal = document.querySelector("#skillTotal");
const skillMore = document.querySelector("#skillMore");
const filterButtons = document.querySelectorAll(".filters button");
const modal = document.querySelector("#projectModal");
const modalClose = document.querySelector(".modal-close");
const modalKicker = document.querySelector("#modalKicker");
const modalTitle = document.querySelector("#modalTitle");
const modalBody = document.querySelector("#modalBody");
const modalTags = document.querySelector("#modalTags");
const modalLink = document.querySelector("#modalLink");
const modalExtraLinks = document.querySelector("#modalExtraLinks");
const themeToggle = document.querySelector("#themeToggle");
const themeLabel = document.querySelector(".theme-label");

let width = 0;
let height = 0;
let particles = [];
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;
let activeFilter = "all";
let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let lastFocused = null;

function getInitialTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
  localStorage.setItem("portfolio-theme", theme);
}

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({ length: Math.min(130, Math.floor(width / 9)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.7 + 0.45,
    hue: Math.random() > 0.55 ? 186 : Math.random() > 0.5 ? 262 : 158
  }));
}

function animateCanvas() {
  ctx.clearRect(0, 0, width, height);
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "rgba(0, 229, 255, 0.08)");
  gradient.addColorStop(0.5, "rgba(255, 107, 158, 0.05)");
  gradient.addColorStop(1, "rgba(0, 255, 163, 0.07)");
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 1;

  particles.forEach((p, i) => {
    p.x += p.vx + (mouse.x - width / 2) * 0.000012;
    p.y += p.vy + (mouse.y - height / 2) * 0.000012;
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    ctx.beginPath();
    ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, 0.68)`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    for (let j = i + 1; j < particles.length; j += 1) {
      const q = particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 108) {
        ctx.globalAlpha = (108 - distance) / 680;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  });

  requestAnimationFrame(animateCanvas);
}

function typeLoop() {
  const current = phrases[phraseIndex];
  charIndex += deleting ? -1 : 1;
  typewriter.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex === current.length) {
    deleting = true;
    setTimeout(typeLoop, 1200);
    return;
  }

  if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }

  setTimeout(typeLoop, deleting ? 44 : 82);
}

const skillCategories = {
  ai: { label: "AI & ML", color: "#00e5ff" },
  web: { label: "Web", color: "#7c3aed" },
  tools: { label: "Tools", color: "#f8c14a" },
  automation: { label: "Automation", color: "#00ffa3" }
};
let skillsExpanded = false;

function renderSkillChart() {
  const counts = {};
  skills.forEach(([, category]) => {
    counts[category] = (counts[category] || 0) + 1;
  });
  const total = skills.length || 1;
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const gap = 6;
  let offset = 0;
  const segments = Object.entries(skillCategories)
    .map(([key, meta]) => {
      const count = counts[key] || 0;
      const length = Math.max((count / total) * circumference - gap, 0);
      const segment = `<circle class="donut-seg" cx="60" cy="60" r="${radius}" fill="none" stroke="${meta.color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${length} ${circumference - length}" stroke-dashoffset="${-offset}" transform="rotate(-90 60 60)"></circle>`;
      offset += (count / total) * circumference;
      return segment;
    })
    .join("");
  skillDonutRing.innerHTML = `<svg viewBox="0 0 120 120" role="presentation"><circle cx="60" cy="60" r="${radius}" fill="none" stroke="currentColor" stroke-opacity="0.12" stroke-width="10"></circle>${segments}</svg>`;
  skillTotal.textContent = skills.length;
  skillLegend.innerHTML = Object.entries(skillCategories)
    .map(([key, meta]) => {
      const count = counts[key] || 0;
      const pct = Math.round((count / total) * 100);
      return `<span class="legend-item"><i class="legend-dot" style="background:${meta.color}"></i><span>${meta.label}</span><strong>${count}</strong><em>${pct}%</em></span>`;
    })
    .join("");
}

function updateSkillCollapse() {
  const forceOpen = activeFilter !== "all" || skillSearch.value.trim().length > 0;
  const open = skillsExpanded || forceOpen;
  skillGrid.classList.toggle("collapsed", !open);
  skillMore.textContent = open ? "Show less" : `Show all ${skills.length} skills`;
  skillMore.style.display = forceOpen ? "none" : "";
}

function renderSkills() {
  const query = skillSearch.value.trim().toLowerCase();
  skillGrid.innerHTML = "";
  skills
    .filter(([name, category]) => activeFilter === "all" || category === activeFilter)
    .filter(([name]) => name.toLowerCase().includes(query))
    .forEach(([name, category]) => {
      const chip = document.createElement("article");
      chip.className = "skill-chip";
      chip.innerHTML = `<strong>${name}</strong><span>${category}</span>`;
      skillGrid.appendChild(chip);
    });
  updateSkillCollapse();
}

function openProject(key) {
  const project = projects[key];
  if (!project) return;
  lastFocused = document.activeElement;
  modalKicker.textContent = project.kicker;
  modalTitle.textContent = project.title;
  modalBody.textContent = project.body;
  modalTags.innerHTML = "";
  project.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    modalTags.appendChild(span);
  });
  if (project.link) {
    modalLink.style.display = "";
    modalLink.href = project.link;
    modalLink.textContent = project.linkLabel || "Open GitHub";
  } else {
    modalLink.style.display = "none";
  }
  modalExtraLinks.innerHTML = "";
  (project.extraLinks || []).forEach(({ label, url }) => {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noreferrer";
    a.textContent = label;
    a.className = "button secondary";
    a.style.marginRight = "0.5rem";
    a.style.marginTop = "0.5rem";
    modalExtraLinks.appendChild(a);
  });
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (lastFocused) lastFocused.focus();
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const decimals = String(el.dataset.count).includes(".") ? 3 : 0;
      const start = performance.now();
      const duration = 1200;

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.7 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));

document.addEventListener("mousemove", (event) => {
  mouse = { x: event.clientX, y: event.clientY };
  glow.style.left = `${mouse.x}px`;
  glow.style.top = `${mouse.y}px`;
});

document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateX(${y * -8}deg) rotateY(${x * 10}deg) translateY(-3px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".magnetic").forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });
  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderSkills();
  });
});

skillSearch.addEventListener("input", renderSkills);
document.querySelectorAll(".project-card").forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.addEventListener("click", () => openProject(card.dataset.project));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card.dataset.project);
    }
  });
});
modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeProject();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProject();
});

themeToggle.addEventListener("click", () => {
  applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
});

applyTheme(getInitialTheme());
resizeCanvas();
animateCanvas();
typeLoop();
renderSkillChart();
renderSkills();
skillMore.addEventListener("click", () => {
  skillsExpanded = !skillsExpanded;
  updateSkillCollapse();
});
window.addEventListener("resize", resizeCanvas);
