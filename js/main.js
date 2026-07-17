// Studio Hexraei Main Script

// Projects Data for Homepage Split-Pane Selector
const projectsData = {
  "project-ember": {
    name: "Project Ember",
    category: "Developer Tools",
    statusText: "In Development",
    statusCode: "development",
    priority: true,
    shortDesc: "Project Ember is an open-source security platform designed to identify vulnerabilities in AI-generated applications before deployment. It combines static analysis, dependency inspection, and modern security practices into a developer-friendly workflow.",
    problem: "AI-assisted development accelerates software creation but also introduces insecure code, outdated dependencies, and hidden vulnerabilities that are difficult to identify manually.",
    solution: "Project Ember automatically analyzes generated applications, detects security weaknesses, and provides actionable recommendations before software reaches production.",
    features: [
      { title: "Static Code Analysis", desc: "Performs real-time inspection of code blocks." },
      { title: "Dependency Scanning", desc: "Detects outdated or malicious packages." },
      { title: "AI Security Audits", desc: "Specifically targets LLM-generated weaknesses." },
      { title: "CI/CD Integration", desc: "Runs automatically in integration pipelines." }
    ],
    techStack: ["React", "Next.js", "Supabase", "LLMs"],
    link: "/products/project-ember"
  },
  "project-cicada": {
    name: "Project Cicada",
    category: "Enterprise Security",
    statusText: "Future Project",
    statusCode: "future",
    priority: true,
    shortDesc: "Project Cicada provides an isolated runtime environment for executing AI-generated software safely. It focuses on containment, monitoring, and policy enforcement to reduce the risks associated with autonomous code generation.",
    problem: "Running AI-generated applications directly on production systems introduces security risks ranging from unauthorized system access to malicious or unintended runtime behavior.",
    solution: "Project Cicada executes applications inside controlled environments where permissions, resource usage, and system interactions are continuously monitored and enforced.",
    features: [
      { title: "Secure Sandbox", desc: "Isolates execution from the host operating system." },
      { title: "Runtime Monitoring", desc: "Active telemetry on system calls and memory." },
      { title: "Policy Enforcement", desc: "Dynamically restricts network and file access." },
      { title: "Audit Logging", desc: "Full cryptographic records of all system events." }
    ],
    techStack: ["Linux Sandboxing", "Rust", "LLMs", "gRPC"],
    link: "/products/project-cicada"
  },
  "dual-timer": {
    name: "Dual Timer",
    category: "Utility",
    statusText: "Completed",
    statusCode: "completed",
    priority: false,
    shortDesc: "A lightweight online timer designed for study sessions, work, and productivity workflows that require managing two independent timers. It calculates the total time you used the timer vs how much you actually focused.",
    problem: "Standard timers only count down intervals, failing to measure actual, uninterrupted focus vs. paused or idle session time, giving a skewed view of productivity.",
    solution: "Dual Timer implements dual-clock synchronization. By tracking session elapsed time against focus timer activity, it calculates and displays your real focus efficiency.",
    features: [
      { title: "Dual Clock Engine", desc: "Keeps run time and focus time synchronized." },
      { title: "Focus Ratio Calculation", desc: "Displays exact efficiency percentage." },
      { title: "Pomodoro Presets", desc: "Standard 25-minute work and 5-minute break cycles." },
      { title: "Local Storage Save", desc: "Saves session statistics in the browser." }
    ],
    techStack: ["HTML5", "Vanilla CSS", "Web Audio API"],
    link: "/products/dual-timer"
  },
  "playpair": {
    name: "PlayPair",
    category: "Desktop Application",
    statusText: "In Development",
    statusCode: "development",
    priority: false,
    shortDesc: "PlayPair enables multiple Windows devices to play media in perfect synchronization over a local network. Designed for shared entertainment, presentations, and collaborative environments, it ensures every connected device remains aligned with minimal latency.",
    problem: "Watching or presenting media across multiple computers often leads to noticeable playback delays and manual synchronization struggles, especially in collaborative spaces.",
    solution: "PlayPair provides seamless synchronization using low-latency local communication, allowing users to control playback from one device while every connected system stays perfectly in sync.",
    features: [
      { title: "Real-time Sync", desc: "Sub-millisecond latency media alignment." },
      { title: "Device Discovery", desc: "Automatically finds devices on the local network." },
      { title: "Shared Controls", desc: "Unified play, pause, seek, and volume control." },
      { title: "Local Network First", desc: "Operates completely locally without cloud dependency." }
    ],
    techStack: [".NET", "C#", "WPF", "UDP Broadcast"],
    link: "/products/playpair"
  },
  "campfire": {
    name: "Campfire",
    category: "Community",
    statusText: "In Development",
    statusCode: "development",
    priority: false,
    shortDesc: "Campfire is a community-driven review platform focused on trust and authenticity. Instead of anonymous opinions, reviews are backed by proof of ownership, encouraging honest experiences that help people make better purchasing decisions.",
    problem: "Traditional review platforms are increasingly affected by fake reviews, sponsored content, and manipulated ratings, making it difficult for consumers to trust what they read.",
    solution: "Campfire introduces verified ownership as the foundation of product reviews, creating a community where authenticity becomes the primary source of credibility.",
    features: [
      { title: "Verified Ownership", desc: "Links reviews to cryptographic proofs or purchase logs." },
      { title: "Community Moderation", desc: "Decentralized reputation-based review scoring." },
      { title: "Anti-manipulation Logs", desc: "Immutable records of review changes." },
      { title: "Personalized Discovery", desc: "Recommends products based on trusted users." }
    ],
    techStack: ["Next.js", "TailwindCSS", "Supabase", "Web3Auth"],
    link: "/products/campfire"
  },
  "abroad-assistance": {
    name: "Abroad Assistance",
    category: "Platform",
    statusText: "Future Project",
    statusCode: "future",
    priority: false,
    shortDesc: "Abroad Assistance is a platform designed to simplify the complex process of relocating to another country. Whether someone is travelling for higher education, employment, business, or permanent migration, the platform brings together documentation, legal requirements, timelines, and personalized guidance into a single experience.",
    problem: "People moving abroad often navigate fragmented information spread across government websites, consultancies, and online forums, leading to costly documentation delays.",
    solution: "Abroad Assistance centralizes country-specific requirements, legal checklists, visa timelines, and settlement guidance into a single, cohesive experience.",
    features: [
      { title: "Personalized Roadmap", desc: "Tailored timelines based on your destination." },
      { title: "Visa Requirement Tracker", desc: "Alerts for upcoming administrative deadlines." },
      { title: "Document Vault", desc: "Secure local storage for essential travel papers." },
      { title: "Settlement Guide", desc: "Post-arrival steps like housing and bank setup." }
    ],
    techStack: ["React", "Node.js", "MongoDB", "Auth0"],
    link: "/products/abroad-assistance"
  },
  "klin": {
    name: "AI App Creation Platform (Klin)",
    category: "Artificial Intelligence",
    statusText: "Future Project",
    statusCode: "future",
    priority: false,
    shortDesc: "Klin is an AI-powered application builder that transforms natural language descriptions into fully functional software. Users describe what they want, and Klin generates applications while maintaining transparency and allowing complete control over the final product.",
    problem: "Software creation is gated by programming knowledge, making application development inaccessible to many individuals, builders, and small businesses.",
    solution: "Klin transforms natural language descriptions into working code while maintaining complete visual design controls and hosting setups automatically.",
    features: [
      { title: "Natural Language Spec", desc: "Define models, schemas, and layouts in plain English." },
      { title: "Interactive Visual Editor", desc: "Edit visual layouts with drag-and-drop ease." },
      { title: "Code Transparency", desc: "Access the underlying source code at any stage." },
      { title: "One-Click Deploy", desc: "Publish apps instantly to staging or production." }
    ],
    techStack: ["LLMs", "React", "Next.js", "Supabase", "Firebase"],
    link: "/products/ai-app-creation-platform"
  },
  "drift": {
    name: "Drift",
    category: "Business Software",
    statusText: "Future Project",
    statusCode: "future",
    priority: false,
    shortDesc: "Drift helps manufacturers ensure that food labels and packaging comply with applicable regulatory requirements before products reach the market. It streamlines compliance workflows through centralized validation and documentation.",
    problem: "Food manufacturers must satisfy complex, fast-changing regulations across regional markets. Manual packaging reviews are slow, expensive, and prone to recalls.",
    solution: "Drift provides an intelligent platform that scans packaging text, verifies compliance against food regulatory databases, and highlights compliance errors.",
    features: [
      { title: "Label Verification", desc: "Parses ingredient lists and nutrition facts automatically." },
      { title: "Regulatory Database", desc: "Real-time updates on local and international food laws." },
      { title: "Audit Reports", desc: "Generates exportable compliance reports in minutes." },
      { title: "Allergen Alerts", desc: "Flags missing warnings or undeclared allergens." }
    ],
    techStack: ["Python", "OpenCV", "FastAPI", "PostgreSQL"],
    link: "/products/drift"
  },
  "ledge": {
    name: "Ledge",
    category: "Productivity",
    statusText: "Future Project",
    statusCode: "future",
    priority: false,
    shortDesc: "Ledge transforms technical projects into professional presentations. By combining AI research, structured storytelling, and automated slide generation, it helps teams prepare compelling presentations within minutes.",
    problem: "Hackathon teams spend too many valuable hours designing slide decks instead of improving their product, yet poor presentations cause great ideas to fail.",
    solution: "Ledge analyzes a project repository, extracts the core problem, solution, and codebase structure, and builds a professional pitch deck in minutes.",
    features: [
      { title: "Automated Outline", desc: "Generates slides matching classic pitch structures." },
      { title: "Codebase Integration", desc: "Pulls architecture diagrams and details directly." },
      { title: "Market Slide Builder", desc: "Performs quick live industry research on the topic." },
      { title: "Clean Design Presets", desc: "Generates slides in high-end minimalist styling." }
    ],
    techStack: ["LLMs", "RAG", "Vite", "D3.js"],
    link: "/products/ledge"
  },
  "bulkcert": {
    name: "BulkCert",
    category: "Web Application",
    statusText: "Completed",
    statusCode: "completed",
    priority: false,
    shortDesc: "BulkCert is a web application designed for event organizers, educators, and businesses to generate thousands of personalized, high-quality certificates in minutes. It streamlines the entire pipeline from design mapping to batch document export.",
    problem: "Event coordinators and educators frequently face the chore of creating personalized certificates for hundreds or thousands of participants. Manual tools are slow and error-prone, while standard mail-merge software lacks the visual precision and styling controls needed to place text accurately over custom PDF designs. Additionally, bulk document rendering often suffers from performance bottlenecks, causing servers to crash or timeout when rendering hundreds of files.",
    solution: "BulkCert solves these challenges by providing an intuitive web-based visual editor alongside a highly optimized generation pipeline. Users upload their custom PDF templates, visually define dynamic text fields using draggable bounding boxes, and map them to columns in a spreadsheet. The system then processes the data concurrently in the background, rendering and packaging certificates into a single download archive, or distributing them directly via automated bulk email to each participant.",
    features: [
      { title: "Visual Field Editor", desc: "Drag, resize, and align dynamic fields over your PDF templates in real-time." },
      { title: "Intelligent Font Engine", desc: "Full support for standard and custom typography with automatic font-shrink capabilities to prevent text overflow." },
      { title: "Dynamic Column Mapping", desc: "Instantly match spreadsheet columns to dynamic visual fields with built-in validation checks." },
      { title: "Concurrent Generation", desc: "Optimized in-memory font caching and parallel processing to generate hundreds of high-resolution PDFs concurrently." },
      { title: "Automated Email Delivery", desc: "Bulk email personalized certificates directly to participants using mapped spreadsheet emails." }
    ],
    techStack: ["Next.js", "React", "TailwindCSS", "PDF.js", "Prisma", "PostgreSQL", "Clerk", "pdf-lib", "Resend"],
    link: "/products/bulkcert",
    productionLink: "https://bulkcert.vercel.app/"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Nav Toggle
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileLinks = document.querySelectorAll(".mobile-nav-overlay a");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      mobileNav.classList.toggle("active");
      document.body.style.overflow = mobileNav.classList.contains("active") ? "hidden" : "";
    });

    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        mobileNav.classList.remove("active");
        document.body.style.overflow = "";
      });
    });
  }

  // Scroll Animations (Intersection Observer)
  const fadeUpElements = document.querySelectorAll(".fade-in-up");
  if (fadeUpElements.length > 0) {
    const observerOptions = {
      root: null,
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("appeared");
          observer.unobserve(entry.target); // Animates once
        }
      });
    }, observerOptions);

    fadeUpElements.forEach(el => observer.observe(el));
  }

  // Split Pane Project Switching Logic
  const splitItems = document.querySelectorAll(".split-item");
  const detailPane = document.getElementById("project-detail-content");

  if (splitItems.length > 0 && detailPane) {
    splitItems.forEach(item => {
      item.addEventListener("click", () => {
        const projectId = item.getAttribute("data-project");
        if (!projectId || !projectsData[projectId]) return;

        // Update active class on left list
        splitItems.forEach(btn => btn.classList.remove("active"));
        item.classList.add("active");

        // Fade detail pane out
        detailPane.classList.add("animating");

        // After transition time, swap content and fade back in
        setTimeout(() => {
          updateDetailPane(projectId);
          detailPane.classList.remove("animating");
        }, 150);
      });
    });

    // Load initial project details (Project Ember is active by default)
    updateDetailPane("project-ember");
  }
});

// Helper function to update the detail pane content
function updateDetailPane(id) {
  const data = projectsData[id];
  if (!data) return;

  const detailPane = document.getElementById("project-detail-content");
  if (!detailPane) return;

  // Build the tech tag HTML block
  let techHtml = "";
  if (data.techStack && data.techStack.length > 0) {
    data.techStack.forEach(tech => {
      techHtml += `<span class="tech-tag">${tech}</span>`;
    });
  }

  // Set priority layout details
  const priorityHeaderBadgeHtml = data.priority 
    ? `<span class="badge" style="border: none; background-color: var(--bg-tertiary); color: var(--text-primary);">Priority</span>`
    : "";

  // Render key points list
  let capabilitiesHtml = "";
  data.features.forEach(feat => {
    capabilitiesHtml += `
      <li style="margin-bottom: 0.5rem; color: var(--text-secondary); position: relative; padding-left: 1.5rem; list-style: none;">
        <span style="position: absolute; left: 0.25rem; top: 0.65rem; width: 5px; height: 5px; border-radius: 50%; background-color: var(--accent-color);"></span>
        <strong style="color: var(--text-primary); font-family: var(--font-tech); font-weight: 500; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.02em;">${feat.title}</strong>: ${feat.desc}
      </li>
    `;
  });

    const liveLinkHtml = data.productionLink 
      ? `<a href="${data.productionLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit Live Site</a>`
      : "";

    detailPane.innerHTML = `
      <div class="detail-header">
        <h3 class="detail-title">${data.name}</h3>
        <div class="detail-meta">
          ${priorityHeaderBadgeHtml}
          <span class="badge badge-${data.statusCode}">${data.statusText}</span>
        </div>
      </div>
      
      <div class="detail-section">
        <h4 class="detail-section-title">Description</h4>
        <p style="font-size: 1.1rem; line-height: 1.6; color: var(--text-secondary);">${data.shortDesc}</p>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Key Points</h4>
        <ul style="display: flex; flex-direction: column; gap: 0.5rem; margin-top: 0.5rem;">
          ${capabilitiesHtml}
        </ul>
      </div>

      ${(techHtml && data.statusCode !== 'future') ? `
      <div class="detail-section">
        <h4 class="detail-section-title">Technologies</h4>
        <div class="detail-tech-stack">
          ${techHtml}
        </div>
      </div>` : ""}

      <div class="detail-footer" style="display: flex; gap: 1rem; flex-wrap: wrap;">
        ${liveLinkHtml}
        <a href="${data.link}" class="btn ${(!data.productionLink && data.priority) ? 'btn-primary' : ''}">
          ${data.productionLink ? 'Read Case Study' : 'View Project'}
        </a>
      </div>
    `;
}
