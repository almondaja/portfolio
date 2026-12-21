export const siteUrl = "https://website-audrey-raymond.vercel.app";

export const personalInfo = {
  name: "Audrey Raymond",
  role: "Informatics Student / Software Developer",
  tagline: "Still learning, still building, always exploring.",
  bio: "I'm an Informatics student who enjoys exploring technology, experimenting with new tools, and building things with code. I'm particularly interested in software development, AI, automation, and IoT.",
  interests: ["Software Development", "Web Development", "Artificial Intelligence", "Automation", "IoT"],
  personality: ["Curious", "Experimental", "Technology-oriented", "Continuously learning"],
  email: "audreyraymond14@gmail.com",
  github: "https://github.com/almondaja",
  linkedin: "https://www.linkedin.com/in/audrey-raymond-2126a6418/",
  location: "Indonesia",
  availability: "Open to opportunities",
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
    name: "PromptForge",
    description: "A playground for testing, comparing, and evaluating AI prompts.",
    technologies: ["Next.js", "TypeScript", "Prisma", "OpenAI", "Anthropic", "Gemini"],
    github: "https://github.com/almondaja/PromptForge",
    demo: "https://promptforge-iota-five.vercel.app",
    featured: true,
    problems: [
      "Manual, step-by-step prompt testing makes it hard to compare results across models.",
      "No consistent quality metrics.",
    ],
    solutions: [
      "Place multiple models side by side with the same prompt and parameters.",
      "Real-time streaming responses plus an eval button with a simple rubric.",
      "Save test history to compare prompt versions.",
    ],
    timeline: [
      { title: "Playground", detail: "Two-column UI + streaming to a local model." },
      { title: "Evaluator", detail: "Quick scoring rubric, log per trial." },
      { title: "History", detail: "Save prompt/parameter combinations for comparison." },
    ],
  },
  {
    id: 3,
    slug: "flowstate",
    name: "FlowState",
    description: "Interactive visualization of code execution flow.",
    technologies: ["TypeScript", "React", "Graph", "Canvas"],
    github: null,
    demo: null,
    featured: false,
    status: "Concept",
    problems: [
      "Complex logic execution flow is hard to trace from code alone.",
      "Traditional debuggers repeat steps and do not show the full flow.",
    ],
    solutions: [
      "Parse code into block graphs and show execution points in real time.",
      "Interactive: click a node to inspect variables and state at that moment.",
      "Step/reset mode to replay the flow.",
    ],
    timeline: [
      { title: "Parser", detail: "Convert control flow (if/loop/func) into graph nodes." },
      { title: "Runner", detail: "Light execution + record state at each step." },
      { title: "Viewer", detail: "Highlight active node, show variables, replay." },
    ],
  },
  {
    id: 4,
    slug: "ghostping",
    name: "GhostPing",
    description: "Server monitoring dashboard with fault simulation and uptime analysis.",
    technologies: ["JavaScript", "Node.js", "WebSocket", "Chart.js", "Docker"],
    github: null,
    demo: null,
    featured: false,
    status: "Concept",
    problems: [
      "Server monitoring usually requires heavy setup.",
      "Faults are hard to reproduce, making alerting systems hard to test.",
    ],
    solutions: [
      "Simulate faults (latency, packet loss, downtime) without a real server.",
      "Calculate uptime and automatically analyze fault patterns.",
      "Real-time dashboard with history and alert log.",
    ],
    timeline: [
      { title: "Probe", detail: "Periodic checks with configurable intervals." },
      { title: "Simulator", detail: "Selected fault injection scenarios." },
      { title: "Dashboard", detail: "Uptime, charts, and real-time alerts." },
    ],
  },
  {
    id: 5,
    slug: "datapulse",
    name: "DataPulse",
    description: "Real-time analytics dashboard with data generator and anomaly detection.",
    technologies: ["React", "WebSocket", "PostgreSQL", "Chart.js", "Docker"],
    github: null,
    demo: null,
    featured: false,
    status: "Concept",
    problems: [
      "Raw real-time data is hard to evaluate and anomalies are often missed.",
      "Static dashboards do not give quick signals when deviations occur.",
    ],
    solutions: [
      "Synthetic data generator for simulation without external sources.",
      "Pattern-based anomaly detection (threshold/deviation) with flags.",
      "Real-time dashboard with filters and data history.",
    ],
    timeline: [
      { title: "Generator", detail: "Data sink with measurable patterns and variation." },
      { title: "Detector", detail: "Calculate time-window statistics and flag anomalies." },
      { title: "Dashboard", detail: "Real-time charts + anomaly list + filters." },
    ],
  },
  {
    id: 9,
    slug: "smartcharge",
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
  technologies: string[];
  status: string;
  slug: string;
  notes?: string[];
};

export const experiments: Experiment[] = [
  {
    id: 1,
    name: "Neural Network Visualizer",
    description: "Interactive 3D visualization of neural network training — watch weights adjust in real-time with WebGL.",
    technologies: ["Three.js", "TensorFlow.js", "WebGL"],
    status: "In Progress",
    slug: "nn-visualizer",
  },
  {
    id: 2,
    name: "Generative Art Engine",
    description: "Procedural art generator using noise functions and particle systems. Export as SVG or PNG.",
    technologies: ["Canvas API", "Perlin Noise", "TypeScript"],
    status: "Complete",
    slug: "generative-art",
  },
  {
    id: 3,
    name: "LLM Prompt Playground",
    description: "Test and compare prompts across multiple local models side-by-side with parameter tuning.",
    technologies: ["Ollama", "Next.js", "Streaming API"],
    status: "Prototype",
    slug: "prompt-playground",
  },
  {
    id: 4,
    name: "Mesh Network Simulator",
    description: "Simulate ESP-MESH networks with configurable topologies, packet loss, and latency visualization.",
    technologies: ["React", "Canvas", "Graph Theory"],
    status: "Research",
    slug: "mesh-simulator",
  },
];