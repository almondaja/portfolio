export const siteUrl = "https://website-audrey-raymond.vercel.app";

export const personalInfo = {
  name: "Audrey Raymond",
  nameId: "Audrey Raymond",
  role: "Informatics Student / Software Developer",
  roleId: "Mahasiswa Informatika / Pengembang Perangkat Lunak",
  tagline: "Still learning, still building, always exploring.",
  taglineId: "Terus belajar, terus berkarya, selalu bereksplorasi.",
  bio: "I'm an Informatics student who enjoys exploring technology, experimenting with new tools, and building things with code. I'm particularly interested in software development, AI, automation, and IoT.",
  bioId: "Saya mahasiswa Informatika yang senang menjelajahi teknologi, bereksperimen dengan alat baru, dan membuat berbagai hal dengan kode. Minat saya terutama pada pengembangan perangkat lunak, AI, otomasi, dan IoT.",
  interestsId: ["Pengembangan Perangkat Lunak", "Pengembangan Web", "Kecerdasan Buatan", "Otomasi", "IoT"],
  personalityId: ["Penuh rasa ingin tahu", "Eksperimental", "Berorientasi teknologi", "Terus belajar"],
  interests: ["Software Development", "Web Development", "Artificial Intelligence", "Automation", "IoT"],
  personality: ["Curious", "Experimental", "Technology-oriented", "Continuously learning"],
  email: "audreyraymond14@gmail.com",
  github: "https://github.com/almondaja",
  linkedin: "https://www.linkedin.com/in/audrey-raymond-2126a6418/",
  location: "Indonesia",
  availability: "Open to opportunities",
  availabilityId: "Terbuka untuk peluang",
};

export const skills = {
  programming: [
    { name: "Python", icon: "code" },
    { name: "JavaScript", icon: "code" },
    { name: "HTML", icon: "code" },
    { name: "CSS", icon: "code" },
    { name: "SQL", icon: "database" },
  ],
  development: [
    { name: "Frontend Development", icon: "layout" },
    { name: "Backend Development", icon: "server" },
    { name: "REST API", icon: "git-branch" },
    { name: "PHP", icon: "code" },
    { name: "Google Apps Script", icon: "file-code" },
  ],
  database: [
    { name: "MySQL", icon: "database" },
    { name: "PostgreSQL", icon: "database" },
    { name: "MongoDB", icon: "database" },
  ],
  tools: [
    { name: "Git", icon: "git-branch" },
    { name: "GitHub", icon: "github" },
    { name: "VS Code", icon: "code" },
    { name: "Linux", icon: "terminal" },
    { name: "MQTT", icon: "wifi" },
    { name: "ESP32", icon: "cpu" },
  ],
  specializations: [
    { name: "IoT Development", icon: "cpu" },
    { name: "Automation", icon: "zap" },
    { name: "API Integration", icon: "plug" },
    { name: "Debugging", icon: "bug" },
    { name: "AI-Assisted Development", icon: "bot" },
  ],
};

export type TimelineStep = {
  title: string;
  detail: string;
};

export type Project = {
  id: number;
  slug: string;
  name: string;
  description: string;
  descriptionId?: string;
  technologies: string[];
  github: string | null;
  demo: string | null;
  featured: boolean;
  problems?: string[];
  solutions?: string[];
  timeline?: TimelineStep[];
  status?: string;
  coursework?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "wirelens",
    descriptionId: "Toolkit berbasis browser untuk menganalisis data serial/HEX: parser HEX, inspector byte, deteksi pola, visualizer stream, pembanding capture, decoder, dan kalkulator checksum.",
    name: "WireLens",
    description:
      "A browser-only toolkit for analyzing serial/HEX data: HEX parser, byte inspector, pattern detection, stream visualizer, capture comparison, decoder, and checksum calculator.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Web Worker", "Vitest"],
    github: "https://github.com/almondaja/WireLens",
    demo: "https://wirelens-steel.vercel.app",
    featured: true,
    status: "Live",
    problems: [
      "Raw serial/HEX data is hard to read and understand without tooling.",
      "Existing analysis tools usually require installation or uploading data to a server.",
    ],
    solutions: [
      "Strict HEX parser with error position validation, HEX/DEC/BIN/ASCII/UTF-8 output, and file import/export.",
      "Automatic pattern analysis: byte frequency, repeated runs, repeated sequences, Shannon entropy (Web Worker).",
      "Virtualized byte inspector and stream visualizer, capture comparison (LCS), DataView decoder, CRC/XOR/SUM checksums.",
      "Static export without a backend — all data stays on the user's device; demo runs directly in the browser.",
    ],
    timeline: [
      { title: "Parser", detail: "Parse all HEX formats (spaces, colons, stripped, continuous, 0x) with strict validation." },
      { title: "Analyzer", detail: "Byte frequency, repeated runs, sequence detection, entropy, and checksums in a Web Worker." },
      { title: "Workspace", detail: "Byte inspector, stream visualizer, capture comparison, decoder, sample lab, local sessions." },
    ],
  },
  {
    id: 2,
    slug: "promptforge",
    descriptionId: "Digunakan dengan Google Gemini. Codebase juga memiliki adapter OpenAI dan Anthropic, streaming generation, perbandingan model berdampingan, analisis prompt heuristik, dan riwayat eksperimen tersimpan.",
    name: "PromptForge",
    description:
      "Used successfully with Google Gemini. The codebase also includes OpenAI and Anthropic adapters, streaming generation, side-by-side model comparisons, heuristic prompt analysis, and saved experiment history.",
    technologies: ["Next.js", "TypeScript", "Prisma", "Gemini", "OpenAI adapter", "Anthropic adapter"],
    github: "https://github.com/almondaja/PromptForge",
    demo: "https://promptforge-iota-five.vercel.app",
    featured: true,
    problems: [
      "Manual, step-by-step prompt testing makes it hard to compare results across models.",
      "No consistent quality metrics.",
    ],
    solutions: [
      "Place multiple models side by side with the same prompt and parameters.",
      "Stream provider responses, compare model runs, analyze prompts with heuristic checks, and save experiments.",
      "Manually score responses during the current session; scores are not saved.",
    ],
    timeline: [
      { title: "Playground", detail: "Provider-backed prompt runs, variable substitution, and streamed responses; Gemini was tested by the owner." },
      { title: "Comparison", detail: "Run 2–4 models concurrently through the same provider and compare responses and usage." },
      { title: "Analysis & history", detail: "Heuristic prompt analysis and saved run history; manual response scores are session-only." },
    ],
  },
  {
    id: 3,
    slug: "flowstate",
    descriptionId: "Visualizer eksekusi JavaScript interaktif yang mengubah kode yang didukung menjadi papan sirkuit, dengan playback per langkah, state scoped, narasi Bit, osiloskop numerik, mode Predict, dan tautan kode yang dapat dibagikan.",
    name: "FlowState",
    description:
      "An interactive JavaScript execution visualizer that turns supported code into a circuit board, with step playback, scoped state, Bit narration, a numeric oscilloscope, Predict mode, and shareable code links.",
    technologies: ["Next.js", "TypeScript", "Acorn", "CodeMirror 6", "XYFlow + Dagre", "Canvas 2D", "Web Worker", "Vitest + Playwright"],
    github: "https://github.com/almondaja/flowstate",
    demo: "https://flowstate-mu.vercel.app/",
    featured: true,
    status: "Live",
    problems: [
      "Complex JavaScript control flow is difficult to understand from source lines alone.",
      "Step-through debugging does not show which path was taken or how values changed.",
    ],
    solutions: [
      "Parse a safe JavaScript subset with Acorn and interpret it in a Web Worker without eval or new Function.",
      "Map statements, branches, loops, function modules, and console output to an interactive circuit board with lit traversal paths.",
      "Record scoped variables, call stack, output, and per-step snapshots for forward/back playback and component visit inspection.",
      "Add Bit narration, a Canvas 2D numeric oscilloscope, Predict mode, and hash-based share links, verified with Vitest and Playwright.",
    ],
    timeline: [
      { title: "Parser & interpreter", detail: "Strict AST subset, safe object access, Web Worker limits, and trace snapshots." },
      { title: "Circuit workspace", detail: "CodeMirror editor, Dagre/XYFlow board, state panels, playback controls, and responsive layouts." },
      { title: "Learning tools", detail: "Bit narration, Canvas oscilloscope, Predict mode, component visits, and share links." },
      { title: "Verification & publish", detail: "Vitest, Playwright, static export, Vercel deployment, and live checks for all four examples." },
    ],
  },
  {
    id: 4,
    slug: "ghostping",
    descriptionId: "Laboratorium deteksi gangguan jaringan berbasis browser: inject latency, packet loss, downtime, flapping, dan memory leak ke topologi simulasi, atur aturan alert, dan tangkap ghost tanpa memonitor server nyata.",
    name: "GhostPing",
    description:
      "A browser-only network fault detection lab: inject latency, packet loss, downtime, flapping, and memory leaks into a simulated topology, tune alert rules, and catch the ghost without monitoring real servers.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Web Worker", "Chart.js", "Vitest", "Playwright"],
    github: "https://github.com/almondaja/ghostping",
    demo: "https://ghostping-eta.vercel.app/",
    featured: false,
    status: "Live",
    problems: [
      "Repeatable network-fault scenarios are hard to explore without real infrastructure or a backend.",
      "Alert thresholds, consecutive failures, and detection windows are difficult to tune without immediate feedback.",
    ],
    solutions: [
      "Deterministic seeded simulation with five fault types, dependency cascades, and play/pause, speed, and reset controls.",
      "Editable alert rules with uptime, latency percentiles, error rate, MTTD, and MTTR metrics.",
      "Four scored missions, bounded incident replay, template postmortems, and a responsive topology dashboard.",
    ],
    timeline: [
      { title: "Simulation core", detail: "Seeded deterministic engine, five fault types, dependency cascades, alert rules, and Vitest coverage." },
      { title: "Dashboard & missions", detail: "Responsive topology map, Chart.js metrics, four missions, replay, postmortems, and Bit hints." },
      { title: "Verification & publish", detail: "Static export, lint/typecheck, unit tests, Playwright flows and soak test, GitHub, and Vercel production deployment." },
    ],
  },
  {
    id: 5,
    slug: "datapulse",
    descriptionId: "Workspace analitik sepenuhnya di browser: impor CSV/TSV/TXT/JSON, jelajahi dan profilkan data, buat grafik, deteksi anomali, bandingkan dataset berdasarkan key, bersihkan data dengan undo, dan pantau stream simulasi.",
    name: "DataPulse",
    description: "A browser-only analytics workspace: import CSV/TSV/TXT/JSON, profile and explore datasets, build charts, detect anomalies, compare datasets by key, clean data with undo, and monitor a bounded simulated stream.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts", "Papa Parse", "TanStack Virtual", "Web Worker", "IndexedDB", "Vitest", "Playwright"],
    github: "https://github.com/almondaja/datapulse",
    demo: "https://datapulse-ruddy-two.vercel.app",
    featured: false,
    status: "Live",
    problems: [
      "Quickly inspecting a local dataset usually requires sending it to an external service or writing ad-hoc scripts.",
      "Large tables become slow and hard to filter, sort, or profile without virtualization and a clear type model.",
      "Statistical anomalies and data-quality issues are easy to misread without visible methods, thresholds, and a preview before cleanup.",
    ],
    solutions: [
      "A fully local import pipeline for CSV, TSV, TXT, and JSON with a 20-row preview, delimiter/flatten controls, a Web Worker parser, progress, cancel, and a 50 MB cap.",
      "A virtualized explorer with search, typed filters, sorting, column hide/rename, row details, plus overview and descriptive statistics using documented rules (R type 7 percentiles, sample variance by default).",
      "Recharts-based line/area/bar/scatter/pie/donut/histogram views, three anomaly detectors, key-based comparison, quality fixes with preview/apply/undo, and explicit IndexedDB save/restore.",
      "A bounded simulated live stream and CSV/JSON export that neutralizes spreadsheet formula injection.",
    ],
    timeline: [
      { title: "Local data foundation", detail: "Static Next.js export, strict TypeScript, pure parser/statistics module, seeded samples, and Vitest reference checks." },
      { title: "Analysis workspace", detail: "Import preview, overview, virtualized explorer, analytics, charts with brush zoom and downsampling, anomaly scan, quality cleanup, and dataset comparison." },
      { title: "Live, persistence & export", detail: "Bounded stream simulator with lifecycle cleanup, explicit IndexedDB dataset management, CSV/JSON export, and a dataset lab." },
      { title: "Verification & publish", detail: "Lint, typecheck, unit and Playwright suites locally and against the Vercel production URL; public GitHub repository." },
    ],
  },
  {
    id: 9,
    slug: "smartcharge",
    descriptionId: "Web app untuk memonitor dan mensimulasikan pengisian baterai dengan status dan riwayat.",
    name: "SmartCharge",
    description: "Web app for monitoring and simulating battery charging with status and history.",
    technologies: ["JavaScript", "Node.js", "React"],
    github: "https://github.com/almondaja/SmartCharge",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["Charging monitoring is usually manual and has no history."],
    solutions: ["Status dashboard + charging history.", "Simulate conditions for testing without hardware."],
    timeline: [
      { title: "Backend", detail: "Status API + save history." },
      { title: "Frontend", detail: "Status dashboard + charts." },
    ],
  },
  {
    id: 10,
    slug: "ecommerce-microservices",
    descriptionId: "Microservices e-commerce: API gateway, layanan order/product/payment/user, frontend, docker-compose, dan deployment.",
    name: "E-commerce Microservices",
    description: "E-commerce microservices: API gateway, order/product/payment/user services, frontend, docker-compose, and deployment.",
    technologies: ["JavaScript", "Node.js", "Docker", "REST"],
    github: "https://github.com/almondaja/ecommerce-microservices",
    demo: null,
    featured: false,
    status: "In Progress",
    coursework: true,
    problems: ["Monolith is hard to scale and deploy separately per service."],
    solutions: ["Split services (user/product/order/payment) + gateway."],
    timeline: [
      { title: "Service", detail: "Each service has its own API." },
      { title: "Gateway", detail: "Entry point and routing." },
      { title: "Deploy", detail: "docker-compose, Dockerfile, and docs." },
    ],
  },
  {
    id: 11,
    slug: "toko-microservices-rabbitmq",
    descriptionId: "Microservices store (gateway, order/product/service) dengan RabbitMQ untuk antrean pesan plus smoke tests.",
    name: "Store Microservices + RabbitMQ",
    description: "Store microservices (gateway, order/product/service) with RabbitMQ for message queuing plus smoke tests.",
    technologies: ["JavaScript", "Node.js", "RabbitMQ", "Docker"],
    github: "https://github.com/almondaja/toko-microservices-rabbitmq",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["Direct service-to-service connections are hard to schedule and relay messages."],
    solutions: ["Service messages via RabbitMQ.", "Automatic smoke tests to verify connections."],
    timeline: [
      { title: "Service", detail: "Order/product/service + gateway." },
      { title: "Broker", detail: "RabbitMQ for service-to-service messages." },
      { title: "Test", detail: "smoke-test.js verifies the flow." },
    ],
  },
  {
    id: 12,
    slug: "grpclab6",
    descriptionId: "Lab gRPC: definisi proto, server, dan client menggunakan product.proto.",
    name: "gRPC Lab 6",
    description: "gRPC lab: proto definitions, server, and client using product.proto.",
    technologies: ["JavaScript", "Node.js", "gRPC", "Protocol Buffers"],
    github: "https://github.com/almondaja/grpclab6",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["REST is excessive for high-performance internal communication."],
    solutions: ["Use gRPC + proto schemas for defined calls."],
    timeline: [
      { title: "Proto", detail: "Define service and messages in product.proto." },
      { title: "Server", detail: "gRPC server implementation." },
      { title: "Client", detail: "Client calling methods." },
    ],
  },
  {
    id: 13,
    slug: "tugas-graphql",
    descriptionId: "Tugas GraphQL: schema, resolvers, dan frontend (graphql-vercel) untuk query data.",
    name: "GraphQL Assignment",
    description: "GraphQL assignment: schema, resolvers, and frontend (graphql-vercel) for data queries.",
    technologies: ["JavaScript", "GraphQL", "Node.js"],
    github: "https://github.com/almondaja/tugas-graphql",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["REST often fetches excess data or requires many requests."],
    solutions: ["One GraphQL schema with resolvers per data type."],
    timeline: [
      { title: "Schema", detail: "Type and query definitions." },
      { title: "Resolver", detail: "Data fetching per field." },
      { title: "Frontend", detail: "GraphQL consumption in graphql-vercel." },
    ],
  },
  {
    id: 14,
    slug: "toko-microservices-api-gateway",
    descriptionId: "Microservices store dengan API gateway (gateway/order/product/service) plus smoke tests.",
    name: "Store Microservices + API Gateway",
    description: "Store microservices with an API gateway (gateway/order/product/service) plus smoke tests.",
    technologies: ["JavaScript", "Node.js", "REST"],
    github: "https://github.com/almondaja/toko-microservices-api-gateway",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["Clients must know each service address."],
    solutions: ["One gateway as the entry point and router."],
    timeline: [
      { title: "Gateway", detail: "Routing to backend services." },
      { title: "Service", detail: "order/product/service." },
      { title: "Test", detail: "smoke-test.js." },
    ],
  },
];

export type Experiment = {
  id: number;
  name: string;
  description: string;
  descriptionId?: string;
  technologies: string[];
  status: string;
  slug: string;
  notes?: string[];
};

export const experiments: Experiment[] = [
  {
    id: 1,
    name: "Neural Network Visualizer",
    description: "Planned: explore an interactive 3D neural-network visualization; investigate ways to depict training and changing weights.",
    technologies: ["Three.js", "TensorFlow.js", "WebGL"],
    status: "In Progress",
    slug: "nn-visualizer",
    descriptionId: "Rencana: menjelajahi visualisasi neural network 3D interaktif; menyelidiki cara menggambarkan training dan perubahan weights.",
  },
  {
    id: 2,
    name: "Generative Art Engine",
    description: "Planned: experiment with generative art using procedural noise and particles, with potential export options.",
    technologies: ["Canvas API", "Perlin Noise", "TypeScript"],
    status: "In Progress",
    slug: "generative-art",
    descriptionId: "Rencana: bereksperimen dengan seni generatif menggunakan noise prosedural dan partikel, dengan opsi export potensial.",
  },
  {
    id: 3,
    name: "LLM Prompt Playground",
    description: "Planned: explore prompt testing and side-by-side response comparison with adjustable generation parameters.",
    technologies: ["Next.js", "LLM API"],
    status: "In Progress",
    slug: "prompt-playground",
    descriptionId: "Rencana: menjelajahi pengujian prompt dan perbandingan respons berdampingan dengan parameter generasi yang dapat diatur.",
  },
  {
    id: 4,
    name: "Mesh Network Simulator",
    description: "Planned: investigate an ESP-MESH simulation with configurable topologies and visualized network conditions.",
    technologies: ["React", "Canvas", "Graph Theory"],
    status: "In Progress",
    slug: "mesh-simulator",
    descriptionId: "Rencana: menyelidiki simulasi ESP-MESH dengan topologi yang dapat dikonfigurasi dan kondisi jaringan yang divisualisasikan.",
  },
];