export const siteUrl = "https://audrey-raymond.vercel.app";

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
  twitter: "",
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
  image: string;
  github: string;
  demo: string | null;
  featured: boolean;
  problems?: string[];
  solutions?: string[];
  timeline?: TimelineStep[];
  screenshots?: string[];
  status?: string;
  coursework?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "wirelens",
    name: "WireLens",
    description: "Visual analyzer untuk membaca dan menganalisis data serial RS485/HEX.",
    technologies: ["TypeScript", "Web Serial API", "Canvas", "Dijkstra"],
    image: "/images/project-1.svg",
    github: "https://github.com/almondaja/wirelens",
    demo: null,
    featured: true,
    status: "In Progress",
    problems: [
      "Data serial RS485 mentah berupa hex susah dibaca dan dipahami.",
      "Tidak ada alat untuk memvisualisasikan alur paket dan menemukan anomali.",
    ],
    solutions: [
      "Terima input serial hex, tampilkan sebagai headered HEX + daftar register.",
      "Analisis otomatis: cek pola frame, checksum, dan panjang paket.",
      "Visualizer timeline untuk melihat alur komunikasi dan mendeteksi packet yang terlewat.",
    ],
    timeline: [
      { title: "Parser", detail: "Parse hex string menjadi frame RS485 dengan validasi panjang & checksum." },
      { title: "Analyzer", detail: "Deteksi pola, break frame, dan susun data ke tabel register." },
      { title: "Visualizer", detail: "Canvas timeline paket + pemicu warning untuk frame rusak." },
    ],
  },
  {
    id: 2,
    slug: "promptforge",
    name: "PromptForge",
    description: "Playground untuk menguji, membandingkan, dan mengevaluasi prompt AI.",
    technologies: ["TypeScript", "React", "Ollama", "Streaming API"],
    image: "/images/project-2.svg",
    github: "https://github.com/almondaja/promptforge",
    demo: null,
    featured: true,
    problems: [
      "Uji prompt manual bertahap, sulit bandingkan hasil antar model.",
      "Tidak ada metrik kualitas yang konsisten.",
    ],
    solutions: [
      "Tempatkan beberapa model di sisi-sisi, prompt dan parameter sama.",
      "Streaming respons real-time, plus tombol eval dengan rubrik sederhana.",
      "Simpan history uji untuk bandingkan versi prompt.",
    ],
    timeline: [
      { title: "Playground", detail: "UI dua kolom + streaming ke model lokal." },
      { title: "Evaluator", detail: "Rubrik skor cepat, log per percobaan." },
      { title: "History", detail: "Simpan kombinasi prompt/parameter untuk perbandingan." },
    ],
  },
  {
    id: 3,
    slug: "flowstate",
    name: "FlowState",
    description: "Visualisasi alur eksekusi kode secara interaktif.",
    technologies: ["TypeScript", "React", "Graph", "Canvas"],
    image: "/images/project-3.svg",
    github: "https://github.com/almondaja/flowstate",
    demo: null,
    featured: true,
    problems: [
      "Alur eksekusi logika kompleks sulit dilacak dengan kode saja.",
      "Debugger tradisional berulang dan tidak menampilkan alur utuh.",
    ],
    solutions: [
      "Parse kode menjadi graph blok, tampilkan titik eksekusi real-time.",
      "Interaktif: klik node untuk lihat variabel & state saat itu.",
      "Mode step/reset untuk replay alur.",
    ],
    timeline: [
      { title: "Parser", detail: "Konversi kontrol flow (if/loop/func) ke graph node." },
      { title: "Runner", detail: "Eksekusi ringan + rekam state tiap langkah." },
      { title: "Viewer", detail: "Highlight aktif node, tampilkan variabel, replay." },
    ],
  },
  {
    id: 4,
    slug: "ghostping",
    name: "GhostPing",
    description: "Dashboard monitoring server dengan simulasi gangguan dan analisis uptime.",
    technologies: ["JavaScript", "Node.js", "WebSocket", "Chart.js", "Docker"],
    image: "/images/project-4.svg",
    github: "https://github.com/almondaja/ghostping",
    demo: null,
    featured: false,
    status: "In Progress",
    problems: [
      "Monitoring server biasanya butuh setup berat.",
      "Gangguan sulit direproduksi sehingga sulit menguji sistem alerting.",
    ],
    solutions: [
      "Simulasi gangguan (latency, packet loss, downtime) tanpa server asli.",
      "Hitung uptime & analisis pola gangguan otomatis.",
      "Dashboard real-time dengan histori dan alert log.",
    ],
    timeline: [
      { title: "Probe", detail: "Pengecekan berkala dengan configurable interval." },
      { title: "Simulator", detail: "Skenario gangguan (fault injection) terpilih." },
      { title: "Dashboard", detail: "Uptime, grafik, dan alert real-time." },
    ],
  },
  {
    id: 5,
    slug: "datapulse",
    name: "DataPulse",
    description: "Dashboard analitik data real-time dengan generator data dan deteksi anomali.",
    technologies: ["React", "WebSocket", "PostgreSQL", "Chart.js", "Docker"],
    image: "/images/project-5.svg",
    github: "https://github.com/almondaja/datapulse",
    demo: null,
    featured: false,
    status: "In Progress",
    problems: [
      "Data real-time mentah sulit dinilai dan anomali sering tak terdeteksi.",
      "Dashboard statis tidak memberi sinyal cepat saat terjadi penyimpangan.",
    ],
    solutions: [
      "Generator data sintetis untuk simulasi tanpa sumber eksternal.",
      "Deteksi anomali berbasis pola (threshold/deviasi) dan tampilkan flag.",
      "Dashboard real-time dengan filter dan histori data.",
    ],
    timeline: [
      { title: "Generator", detail: "Sink data dengan pola & variasi terukur." },
      { title: "Detector", detail: "Hitung statistik jendela waktu, tandai anomali." },
      { title: "Dashboard", detail: "Grafik real-time + daftar anomali + filter." },
    ],
  },
  {
    id: 9,
    slug: "smartcharge",
    name: "SmartCharge",
    description: "Aplikasi web untuk monitoring & simulasi pengisian daya (charging) dengan status & riwayat.",
    technologies: ["JavaScript", "Node.js", "React"],
    image: "/images/project-6.svg",
    github: "https://github.com/almondaja/SmartCharge",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["Monitoring pengisian daya biasanya manual & tanpa riwayat."],
    solutions: ["Dashboard status + riwayat pengisian.", "Simulasi kondisi untuk uji tanpa perangkat keras."],
    timeline: [
      { title: "Backend", detail: "API status & simpan riwayat." },
      { title: "Frontend", detail: "Dashboard status & grafik." },
    ],
  },
  {
    id: 10,
    slug: "ecommerce-microservices",
    name: "E-commerce Microservices",
    description: "E-commerce microservices: api-gateway, order/product/payment/user service, frontend, docker-compose & deploy.",
    technologies: ["JavaScript", "Node.js", "Docker", "REST"],
    image: "/images/project-7.svg",
    github: "https://github.com/almondaja/ecommerce-microservices",
    demo: null,
    featured: false,
    status: "In Progress",
    coursework: true,
    problems: ["Monolit sulit diskalakan & di-deploy terpisah per layanan."],
    solutions: ["Pisahkan layanan (user/product/order/payment) + gateway."],
    timeline: [
      { title: "Service", detail: "Tiap service punya API sendiri." },
      { title: "Gateway", detail: "Entry point & routing." },
      { title: "Deploy", detail: "docker-compose + Dockerfile + docs." },
    ],
  },
  {
    id: 11,
    slug: "toko-microservices-rabbitmq",
    name: "Toko Microservices + RabbitMQ",
    description: "Microservices toko (gateway, order/product/service) dengan RabbitMQ untuk antrean pesan + smoke test.",
    technologies: ["JavaScript", "Node.js", "RabbitMQ", "Docker"],
    image: "/images/project-8.svg",
    github: "https://github.com/almondaja/toko-microservices-rabbitmq",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["Koneksi langsung antar service sulit dijadwalkan & relay pesan."],
    solutions: ["Pesan antar service lewat RabbitMQ.", "Smoke test otomatis untuk verifikasi koneksi."],
    timeline: [
      { title: "Service", detail: "order/product/service + gateway." },
      { title: "Broker", detail: "RabbitMQ untuk pesan antar service." },
      { title: "Test", detail: "smoke-test.js verifikasi alur." },
    ],
  },
  {
    id: 12,
    slug: "grpclab6",
    name: "gRPC Lab 6",
    description: "Lab gRPC: definisi proto, server, dan client dengan product.proto.",
    technologies: ["JavaScript", "Node.js", "gRPC", "Protocol Buffers"],
    image: "/images/project-8.svg",
    github: "https://github.com/almondaja/grpclab6",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["REST berlebihan untuk komunikasi internal berkinerja tinggi."],
    solutions: ["Pakai gRPC + proto schema untuk call terdefinisi."],
    timeline: [
      { title: "Proto", detail: "Definisi service & message di product.proto." },
      { title: "Server", detail: "Implementasi server gRPC." },
      { title: "Client", detail: "Client pemanggil method." },
    ],
  },
  {
    id: 13,
    slug: "tugas-graphql",
    name: "GraphQL Tugas",
    description: "Tugas GraphQL: schema, resolver, dan frontend (graphql-vercel) untuk query data.",
    technologies: ["JavaScript", "GraphQL", "Node.js"],
    image: "/images/project-8.svg",
    github: "https://github.com/almondaja/tugas-graphql",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["REST sering ambil data berlebih atau butuh banyak request."],
    solutions: ["Satu schema GraphQL dengan resolver per jenis data."],
    timeline: [
      { title: "Schema", detail: "Definisi tipe & query." },
      { title: "Resolver", detail: "Pengambilan data per field." },
      { title: "Frontend", detail: "Konsumsi GraphQL di graphql-vercel." },
    ],
  },
  {
    id: 14,
    slug: "toko-microservices-api-gateway",
    name: "Toko Microservices + API Gateway",
    description: "Microservices toko dengan api-gateway (gateway/order/product/service) + smoke test.",
    technologies: ["JavaScript", "Node.js", "REST"],
    image: "/images/project-8.svg",
    github: "https://github.com/almondaja/toko-microservices-api-gateway",
    demo: null,
    featured: false,
    status: "Complete",
    coursework: true,
    problems: ["Client harus tahu alamat tiap service."],
    solutions: ["Satu gateway sebagai titik masuk & routing."],
    timeline: [
      { title: "Gateway", detail: "Routing ke service backend." },
      { title: "Service", detail: "order/product/service." },
      { title: "Test", detail: "smoke-test.js." },
    ],
  },
];

export const experiments = [
  {
    id: 1,
    name: "Neural Network Visualizer",
    description: "Interactive 3D visualization of neural network training — watch weights adjust in real-time with WebGL.",
    technologies: ["Three.js", "TensorFlow.js", "WebGL"],
    status: "In Progress",
    link: "/experiments/nn-visualizer",
  },
  {
    id: 2,
    name: "Generative Art Engine",
    description: "Procedural art generator using noise functions and particle systems. Export as SVG or PNG.",
    technologies: ["Canvas API", "Perlin Noise", "TypeScript"],
    status: "Complete",
    link: "/experiments/generative-art",
  },
  {
    id: 3,
    name: "LLM Prompt Playground",
    description: "Test and compare prompts across multiple local models side-by-side with parameter tuning.",
    technologies: ["Ollama", "Next.js", "Streaming API"],
    status: "Prototype",
    link: "/experiments/prompt-playground",
  },
  {
    id: 4,
    name: "Mesh Network Simulator",
    description: "Simulate ESP-MESH networks with configurable topologies, packet loss, and latency visualization.",
    technologies: ["React", "Canvas", "Graph Theory"],
    status: "Research",
    link: "/experiments/mesh-simulator",
  },
];