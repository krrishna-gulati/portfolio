/* =====================================================================
   PORTFOLIO CONTENT. Edit this file to update the whole site.
   Fields marked TODO are waiting on details (see todo.md).
   ===================================================================== */
window.PORTFOLIO = {
  name: "Krrishna Gulati",
  first: "KRRISHNA",
  last: "GULATI",
  role: "AI Software Engineer II",
  company: "Americana Restaurants",

  email: "krrishnagulati@gmail.com",
  phone: "+91 88726 86825",
  linkedin: "https://www.linkedin.com/in/krrishna-gulati/",
  github: "https://github.com/krrishna-gulati",
  resume: "assets/Krrishna_Gulati_Resume.pdf",

  roles: [
    "AI Software Engineer II",
    "LLM Applications",
    "MCP & Agents",
    "ML Enthusiast",
    "Python · APIs"
  ],

  status: "Owning the Americana Loyalty Platform for KFC, Pizza Hut & Hardee's",

  // Words wrapped in *asterisks* glow lime as the visitor scrolls
  about:
    "I build software that *thinks.* From automating aircraft workflows at *Airbus* to connecting *LLMs* to live business systems at *Americana,* I turn *MCP servers, AI agents, machine learning and neural networks* into products people use every day. Today that means the *loyalty platform* behind *KFC, Pizza Hut and Hardee's* in *13+ countries.*",

  // value may have decimals (8.98 counts up as 8.98)
  stats: [
    { value: 4,    suffix: "",  label: "Roles in under 2 years, intern to AI SE II" },
    { value: 13,   suffix: "+", label: "Countries on the loyalty platform I own" },
    { value: 65,   suffix: "+", label: "Python automations at Airbus: 100+ hours down to 1 day" },
    { value: 8.98, suffix: "",  label: "CGPA, B.Tech at PEC Chandigarh" }
  ],

  /* Career progression, shown as levels in the "Level-Up Log".
     short = compact label for the XP HUD on desktop */
  journey: [
    {
      level: 0,
      badge: "Spawn point",
      title: "B.Tech, ECE",
      short: "B.Tech · PEC",
      org: "Punjab Engineering College",
      place: "Chandigarh",
      period: "2022 – 2026",
      points: [
        "Electronics & Communication Engineering · CGPA 8.98",
        "Minor in Artificial Intelligence, IIT Ropar · 100% academic scholarship",
        "250+ DSA problems · ACM problem setter & workshop lead for 100+ juniors"
      ]
    },
    {
      level: 1,
      badge: "Side quest",
      title: "Software Detailed Design Engineer Intern",
      short: "Intern · Airbus",
      org: "Airbus India",
      place: "Bengaluru",
      period: "Jan 2025 – Jul 2025",
      points: [
        "Wrote 65+ Python scripts (pandas, NumPy, Tkinter) automating Single Aisle aircraft Excel workflows: 100+ hours of manual work down to 1 day",
        "Improved the CDI-CMI tool and supported LRU validation & verification of technical documentation"
      ]
    },
    {
      level: 2,
      badge: "New region unlocked",
      title: "Business Intelligence Developer Intern",
      short: "BI Intern · Americana",
      org: "Americana Restaurants",
      place: "Mohali",
      period: "Jan 2026 – May 2026",
      points: [
        "Led an RDBMS-to-graph-database migration for relationship-aware retrieval in LLM integrations",
        "Applied relational deep learning to build recommendation and forecasting engines",
        "SQL/Python pipelines and Power BI dashboards for campaign ROI; automated recurring reports"
      ]
    },
    {
      level: 3,
      badge: "Class upgrade",
      title: "Software Engineer I",
      short: "SE I · Americana",
      org: "Americana Restaurants",
      place: "Mohali",
      period: "May 2026 – Oct 2026",
      points: [
        "Built a custom MCP server on Zoho Creator that runs the backend of the Peet's Coffee & Krispy Kreme loyalty apps",
        "Exposed loyalty data and operations as tools LLM agents can call",
        "Integrated it with Microsoft Azure services and the business systems behind both apps"
      ]
    },
    {
      level: 4,
      badge: "Current level",
      title: "AI Software Engineer II",
      short: "AI SE II · Americana",
      org: "Americana Restaurants",
      place: "Mohali",
      period: "Oct 2026 – Present",
      current: true,
      points: [
        "Taking ownership of the Americana Loyalty Platform (ALP) for KFC, Pizza Hut & Hardee's, live in 13+ countries",
        "Own the production MCP loyalty backend for Peet's Coffee & Krispy Kreme, improving it from user feedback"
      ]
    }
  ],

  /* Skills (from the resume's Technical Skills section) */
  skills: {
    ml:  { title: "Machine Learning", blurb: "Neural networks that solve real problems, from MRI scans to recommendation engines.", chips: ["TensorFlow / Keras", "PyTorch", "scikit-learn", "Neural Networks", "CNNs", "Transfer Learning", "Grad-CAM", "Relational DL"] },
    dev: { title: "Software Development", blurb: "Clean, scalable systems from API to UI.", chips: ["Python", "SQL", "JavaScript", "C++", "Flask", "REST APIs", "HTML / CSS", "Git"] },
    app: { title: "App Development", blurb: "Loyalty-app backends for global brands, on Zoho Creator and Azure.", chips: ["Zoho Creator", "Microsoft Azure", "MySQL", "SQLite", "Graph Databases", "Power BI"] },
    ai:  { title: "AI & LLM Engineering", blurb: "MCP servers, agents and embeddings that connect LLMs to live systems, plus the AI tools I use every day.", chips: ["MCP Servers", "LLM Tool Integration", "AI Agents", "Embeddings", "Hugging Face Transformers", "Model Evaluation"] }
  },

  marquee: [
    "Python", "LLM Applications", "MCP Servers", "AI Agents", "Embeddings", "Hugging Face", "Neural Networks",
    "TensorFlow", "PyTorch", "Grad-CAM", "Flask", "REST APIs", "Zoho Creator", "Microsoft Azure", "SQL",
    "Graph Databases", "Power BI", "C++", "JavaScript", "Loyalty Platforms"
  ],

  aiTools: ["Claude", "ChatGPT", "GitHub Copilot", "MCP Servers", "Custom Agents", "REST / Webhooks"],

  /* Nodes in the animated MCP graph */
  mcp: [
    { id: "zoho",    short: "ZC",  label: "Zoho Creator", call: "zoho.records.fetch" },
    { id: "azure",   short: "AZ",  label: "Azure",        call: "azure.functions.invoke" },
    { id: "mail",    short: "@",   label: "Mail",         call: "mail.inbox.triage" },
    { id: "power",   short: "⚡",  label: "Power Agent",  call: "power.flow.run" },
    { id: "loyalty", short: "★",   label: "Loyalty API",  call: "loyalty.points.accrue" },
    { id: "rest",    short: "{ }", label: "REST APIs",    call: "http.request" },
    { id: "db",      short: "DB",  label: "Databases",    call: "sql.query" },
    { id: "jobs",    short: "JP",  label: "Job Pilot",    call: "jobs.match" }
  ],

  /* Projects.
     category: ai | ml | apps | enterprise | dev | hackathon
     visual:   "sorter" | "scan" | (omit to use the glyph)
     details:  extra paragraphs in the project pop-up (no details = "case study soon")
     links:    [{ label, url }] buttons in the pop-up                         */
  projects: [
    {
      id: "loyalty", title: "Americana Loyalty Platform", subtitle: "KFC · Pizza Hut · Hardee's",
      category: "enterprise", status: "Current role", featured: true, glyph: "★",
      tags: ["Loyalty", "Enterprise", "13+ countries"],
      blurb: "Taking ownership of the loyalty platform (ALP) behind Americana's highest-revenue loyalty brands, live in 13+ countries.",
      details: [
        "ALP runs loyalty for KFC, Pizza Hut and Hardee's, Americana's highest-revenue loyalty brands, across 13+ countries.",
        "I'm taking ownership of the platform as AI Software Engineer II, after building the MCP loyalty backend for Peet's Coffee and Krispy Kreme."
      ]
    },
    {
      id: "sorting", title: "Sorting Visualiser", subtitle: "Watch algorithms think",
      category: "dev", status: "Live demo", featured: true, visual: "sorter", demo: "sorter",
      tags: ["Algorithms", "DSA", "Visualisation"],
      blurb: "An interactive visualiser for classic sorting algorithms. Open the card to run one."
    },
    {
      id: "brain", title: "Brain Tumour Detection", subtitle: "4-class MRI classifier · 91.5% accuracy",
      category: "ml", status: "Deep learning", visual: "scan",
      tags: ["TensorFlow / Keras", "CNNs", "Transfer Learning", "Grad-CAM", "Flask"],
      blurb: "An ensemble of a from-scratch CNN and fine-tuned VGG19, ResNet50 and EfficientNetB0 that reads an MRI scan as no tumour, glioma, meningioma or pituitary.",
      details: [
        "91.5% test accuracy on 402 held-out scans.",
        "Leakage-free evaluation: a patient-level 70/15/15 split (a random split was leaking 164 test patients into training) and 10,000-sample bootstrap confidence intervals.",
        "A Flask web app shows each model's answer, how many models agree, and Grad-CAM heatmaps, in about 2 seconds per scan."
      ],
      links: [{ label: "GitHub", url: "https://github.com/krrishna-gulati/Brain_tumour_detection" }]
    },
    {
      id: "zoho-mcp", title: "Zoho MCP", subtitle: "Loyalty data as LLM tools",
      category: "ai", status: "Production", glyph: "MCP", featured: true,
      tags: ["MCP", "Zoho Creator", "LLM Agents", "Azure"],
      blurb: "A custom Model Context Protocol server on Zoho Creator that exposes loyalty data and operations as tools LLM agents can call.",
      details: [
        "It handles the backend of the Peet's Coffee and Krispy Kreme loyalty apps.",
        "Integrated with Microsoft Azure services and the business systems behind both apps."
      ]
    },
    {
      id: "job-pilot", title: "Job Pilot", subtitle: "AI job-discovery agent",
      category: "ai", status: "Agent", glyph: "✈",
      tags: ["Python", "PyTorch", "Hugging Face", "Embeddings", "SQLite"],
      blurb: "An agent that scrapes job boards with JobSpy, ranks new roles with embeddings and emails a daily digest of the matches.",
      details: [
        "No paid LLM API: ranking runs on sentence-transformer embeddings and two local Hugging Face models.",
        "SQLite hash-based de-duplication means each alert only contains roles you haven't seen.",
        "Runs unattended every night via Task Scheduler and sends the digest over Gmail SMTP."
      ],
      links: [{ label: "GitHub", url: "https://github.com/krrishna-gulati/Job_pilot" }]
    },
    {
      id: "peets-kk", title: "Peet's & Krispy Kreme Loyalty", subtitle: "Loyalty apps for global brands",
      category: "apps", status: "Production", glyph: "◉",
      tags: ["Loyalty Apps", "MCP", "Zoho Creator"],
      blurb: "The loyalty apps for Peet's Coffee and Krispy Kreme. I built the MCP backend behind both and now own it in production.",
      details: [
        "As Software Engineer I, built the custom MCP server on Zoho Creator that handles the backend of both loyalty apps.",
        "As AI Software Engineer II, I own that production backend and keep improving it from user feedback."
      ]
    },
    {
      id: "united", title: "Flight Difficulty Score", subtitle: "United Airlines Hackathon",
      category: "hackathon", status: "Hackathon", glyph: "✦",
      tags: ["Python", "Pandas", "scikit-learn", "Plotly"],
      blurb: "A flight difficulty scoring model built for the United Airlines hackathon.",
      details: [
        "Engineered 7 features from 5 datasets (1.4M+ records).",
        "Hybrid Linear Regression + Random Forest model: R² = 0.91, Spearman ρ = 0.878."
      ]
    },
    {
      id: "cloud", title: "Azure × Zoho Creator", subtitle: "Cloud services + low-code backend",
      category: "enterprise", status: "Enterprise", glyph: "☁",
      tags: ["Microsoft Azure", "Zoho Creator", "Integration"],
      blurb: "Integrating the Zoho Creator loyalty backend with Microsoft Azure services and the business systems behind the Peet's Coffee and Krispy Kreme apps."
    },
    {
      id: "triage", title: "Customer Complaint Triage", subtitle: "AI that reads the room",
      category: "ai", status: "AI", glyph: "⚑",
      tags: ["AI", "NLP", "Automation"],
      blurb: "AI-assisted triage that classifies and routes customer complaints."
    },
    {
      id: "mail-agent", title: "Mail Agent", subtitle: "Inbox on autopilot",
      category: "ai", status: "Agent", glyph: "@",
      tags: ["AI Agent", "Email", "Automation"],
      blurb: "An AI agent that automates email workflows."
    },
    {
      id: "power-agent", title: "Power Agent", subtitle: "Case study loading…",
      category: "ai", status: "Agent", glyph: "⚡",
      tags: ["AI Agent"],
      blurb: ""
    }
  ],

  /* Certificates (the "Trophy case"). Fields:
     title, issuer, date, award, badge (optional highlight), file (PDF), image (preview JPG),
     verify + code (optional credential check). Files live in assets/certificates/. */
  certificates: [
    {
      title: "Introduction to C++", issuer: "Coding Ninjas", date: "Jan – Mar 2024",
      award: "Certificate of Excellence", badge: "Top Performer",
      file: "assets/certificates/coding-ninjas-intro-cpp-excellence.pdf",
      image: "assets/certificates/coding-ninjas-intro-cpp-excellence.jpg"
    },
    {
      title: "Data Structures in C++", issuer: "Coding Ninjas", date: "Jan – May 2024",
      award: "Certificate of Completion",
      file: "assets/certificates/coding-ninjas-data-structures-cpp.pdf",
      image: "assets/certificates/coding-ninjas-data-structures-cpp.jpg"
    },
    {
      title: "Advanced C++", issuer: "Spoken Tutorial · IIT Bombay", date: "Dec 2022",
      award: "Certificate of Completion",
      file: "assets/certificates/iit-bombay-advanced-cpp.pdf",
      image: "assets/certificates/iit-bombay-advanced-cpp.jpg",
      verify: "https://spoken-tutorial.in/csc/verify-test-certificate/", code: "2e414b0390"
    }
  ]
};
