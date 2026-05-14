const heroMessages = [
  "resume interface online...",
  "experience modules loaded...",
  "portfolio signals stable...",
  "ready for review..."
];

const terminalResponses = {
  help: [
    "available commands:",
    "about  skills  status  contact  clear"
  ],
  about: [
    "Rory Rampersad is a business intelligence analyst with experience across analytics, operations, government, and software."
  ],
  skills: [
    "Python, SQL, Power BI, JavaScript, TypeScript, R, Excel, React, Django, Node.js"
  ],
  status: [
    "focus areas: data quality, dashboards, reporting automation, operational insight"
  ],
  contact: [
    "email: roryrampersad@outlook.com",
    "linkedin: linkedin.com/in/roryrampersad",
    "github: github.com/RoryR99",
    "portfolio: roryr99.github.io/RoryPortfolio/"
  ]
};

const heroTyping = document.getElementById("heroTyping");
const cursorOrb = document.getElementById("cursorOrb");
const particleCanvas = document.getElementById("particleCanvas");
const terminalOutput = document.getElementById("terminalOutput");
const terminalInput = document.getElementById("terminalInput");
const counters = document.querySelectorAll("[data-counter]");
const revealItems = document.querySelectorAll(".reveal");
const tiltItems = document.querySelectorAll("[data-tilt]");
const projectCards = document.querySelectorAll("[data-project]");
const parallaxItems = document.querySelectorAll("[data-depth]");
const pathTabs = document.querySelectorAll("[data-path]");
const pathKicker = document.getElementById("pathKicker");
const pathTitle = document.getElementById("pathTitle");
const pathDescription = document.getElementById("pathDescription");
const pathTools = document.getElementById("pathTools");
const pathEvidence = document.getElementById("pathEvidence");

const pathContent = {
  analytics: {
    kicker: "Best match for data and BI roles",
    title: "Analytics",
    description: "Building dashboards, KPI models, forecasting views, and reporting pipelines that teams can actually use.",
    tools: "Power BI, SQL, Python, Excel",
    evidence: "SM Jaleel dashboards, KPI models, demand forecasting"
  },
  operations: {
    kicker: "Best match for execution-heavy roles",
    title: "Operations",
    description: "Turning moving parts into cleaner workflows, better visibility, and faster decision-making across teams.",
    tools: "Smartsheet, Excel, Reporting, Process Design",
    evidence: "PMO systems, open data publishing, cross-team delivery"
  },
  software: {
    kicker: "Best match for builder roles",
    title: "Software",
    description: "Shipping practical web and data tools with a focus on functionality, structure, and real-world usefulness.",
    tools: "JavaScript, Django, Node.js, SQL Server",
    evidence: "TranquilTT, dealership review app, SSIS and SQL work"
  },
  leadership: {
    kicker: "Best match for team-facing roles",
    title: "Leadership",
    description: "Stepping into ambiguous environments, organizing the work, and keeping people moving toward the outcome.",
    tools: "Planning, Stakeholder Management, Coordination, Communication",
    evidence: "Multi-site operations, PMO rollout, cross-functional analytics work"
  }
};

let typingIndex = 0;
let typingChar = 0;
let deleting = false;

function typeHeroMessage() {
  const message = heroMessages[typingIndex];

  if (!deleting) {
    heroTyping.textContent = message.slice(0, typingChar + 1);
    typingChar += 1;

    if (typingChar === message.length) {
      deleting = true;
      window.setTimeout(typeHeroMessage, 1100);
      return;
    }
  } else {
    heroTyping.textContent = message.slice(0, typingChar - 1);
    typingChar -= 1;

    if (typingChar === 0) {
      deleting = false;
      typingIndex = (typingIndex + 1) % heroMessages.length;
    }
  }

  window.setTimeout(typeHeroMessage, deleting ? 35 : 75);
}

function animateCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.counter);
    const duration = 1400;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(target * eased).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  });
}

function setupRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => observer.observe(item));
}

function setupTilt() {
  tiltItems.forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -7;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      item.style.transform = `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "";
    });
  });
}

function setupProjects() {
  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("is-open");
    });
  });
}

function setupPathSelector() {
  pathTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.path;
      const content = pathContent[key];
      if (!content) return;

      pathTabs.forEach((item) => item.classList.remove("is-active"));
      tab.classList.add("is-active");

      pathKicker.textContent = content.kicker;
      pathTitle.textContent = content.title;
      pathDescription.textContent = content.description;
      pathTools.textContent = content.tools;
      pathEvidence.textContent = content.evidence;
    });
  });
}

function appendTerminalLine(text, className = "") {
  const line = document.createElement("div");
  line.className = `terminal-line ${className}`.trim();
  line.textContent = text;
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function bootTerminal() {
  window.setTimeout(() => {
    handleTerminalCommand("contact");
  }, 260);
}

function handleTerminalCommand(command) {
  const normalized = command.trim().toLowerCase();

  appendTerminalLine(`> ${command}`, "command");

  if (normalized === "clear") {
    terminalOutput.innerHTML = "";
    return;
  }

  const response = terminalResponses[normalized] || [
    "command not recognized",
    "type 'help' for available commands"
  ];

  response.forEach((line) => appendTerminalLine(line, "response"));
}

function setupTerminal() {
  terminalInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") {
      return;
    }

    const command = terminalInput.value;
    terminalInput.value = "";
    handleTerminalCommand(command);
  });
}

function setupMouseEffects() {
  document.addEventListener("mousemove", (event) => {
    cursorOrb.style.transform = `translate(${event.clientX - 112}px, ${event.clientY - 112}px)`;

    parallaxItems.forEach((item) => {
      const depth = Number(item.dataset.depth || 0.1);
      const moveX = ((event.clientX / window.innerWidth) - 0.5) * 34 * depth;
      const moveY = ((event.clientY / window.innerHeight) - 0.5) * 22 * depth;
      item.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });
}

function setupParticles() {
  const ctx = particleCanvas.getContext("2d");
  const particles = [];
  const count = 54;
  const pointer = { x: -9999, y: -9999 };

  function resize() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
  }

  function createParticles() {
    particles.length = 0;
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * particleCanvas.width,
        y: Math.random() * particleCanvas.height,
        vx: (Math.random() - 0.5) * 0.26,
        vy: (Math.random() - 0.5) * 0.26,
        size: Math.random() * 1.7 + 0.7
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

    particles.forEach((particle) => {
      const dx = pointer.x - particle.x;
      const dy = pointer.y - particle.y;
      const distance = Math.hypot(dx, dy);

      if (distance < 110) {
        particle.x -= dx * 0.009;
        particle.y -= dy * 0.009;
      }

      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > particleCanvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > particleCanvas.height) particle.vy *= -1;

      ctx.beginPath();
      ctx.fillStyle = "rgba(121, 198, 255, 0.8)";
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("mousemove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });

  window.addEventListener("mouseleave", () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });

  resize();
  createParticles();
  draw();
}

typeHeroMessage();
animateCounters();
setupRevealObserver();
setupTilt();
setupProjects();
setupPathSelector();
bootTerminal();
setupTerminal();
setupMouseEffects();
setupParticles();
