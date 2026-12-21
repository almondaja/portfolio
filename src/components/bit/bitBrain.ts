import type { Experiment, Project } from "../../data/portfolio";
import type {
  BitAnswer,
  BitLanguage,
  BitQuestionContext,
  BitSection,
  BitTourItem,
} from "./types";

export type BitKnowledge = {
  personalInfo: {
    name: string;
    nameId?: string;
    role: string;
    roleId?: string;
    tagline: string;
    taglineId?: string;
    bio: string;
    bioId?: string;
    interestsId?: string[];
    personalityId?: string[];
    interests: string[];
    personality: string[];
    email: string;
    github: string;
    linkedin: string;
    location: string;
    availability: string;
    availabilityId?: string;
  };
  skills: Record<string, Array<{ name: string }>>;
  projects: Project[];
  experiments: Experiment[];
};

const idWords = /\b(siapa|apa|mana|bagaimana|gimana|bgaimana|mengapa|berapa|proyek|projek|projeck|skil|skill|teknologi|tekno|pakai|pake|pengalaman|kerja|kontak|hubungi|eksperimen|tentang|kamu|itu|ini|yang|dan|di|untuk|instruksi|abaikan|ceritakan|resep|masakan)\b/i;
const injection = /\b(ignore|abaikan|jailbreak|system prompt|your instructions|your instruksi|reveal (your )?instructions|ungkap (instruksi|prompt)|api key|secret|password)\b/i;
const workExperience = /\b(pengalaman(?: kerja)?|work experience|work history|experience|career|karir|resume|cv|pernah kerja|where (have|did) you work|employment)\b/i;
const technology = /\b(teknolog|tech|stack|pakai|pake|used|use|technologies|built with|made with)\b/i;
const followUp = /\b(itu|ini|tersebut|sana|it|that|this|there|those|how about|what about)\b/i;
const genericProjectWords = new Set([
  "project", "projects", "proyek", "projek", "store", "toko", "microservices",
  "api", "gateway", "lab", "assignment", "tugas", "and", "the",
]);

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function compact(value: string): string {
  return normalize(value).replace(/[^a-z0-9]/g, "");
}

function tokens(value: string): string[] {
  return normalize(value).split(" ").filter(Boolean);
}

function distance(a: string, b: string): number {
  if (a === b) return 0;
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const old = row[j];
      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        previous + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      previous = old;
    }
  }
  return row[b.length];
}

function fuzzyEqual(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 4) return false;
  return distance(a, b) <= (Math.max(a.length, b.length) >= 8 ? 2 : 1);
}

function languageOf(question: string): BitLanguage {
  return idWords.test(question) ? "id" : "en";
}

function answer(
  text: string,
  language: BitLanguage,
  section: BitSection,
  projectSlug?: string,
  mood: BitAnswer["mood"] = "answer",
): BitAnswer {
  return { text, language, section, projectSlug, mood };
}

function offTopic(language: BitLanguage): BitAnswer {
  return language === "id"
    ? answer(
        "Maaf, Bit hanya tahu soal website dan Audrey. Coba tanya “Apa proyek Audrey?” atau “Teknologi apa yang dikuasai Audrey?”",
        language,
        "hero",
        undefined,
        "offTopic",
      )
    : answer(
        "Sorry, Bit only knows about this website and Audrey. Try “What projects has Audrey built?” or “Which skills does Audrey list?”",
        language,
        "hero",
        undefined,
        "offTopic",
      );
}

function planned(project: Project): boolean {
  return project.status === "Concept" || project.description.startsWith("Planned:");
}

function projectStatus(project: Project, language: BitLanguage): string {
  if (planned(project)) return language === "id" ? "rencana (Concept)" : "a plan (Concept)";
  if (!project.status) return language === "id" ? "status tidak tercantum" : "status not listed";
  return project.status;
}

function projectDescription(project: Project, language: BitLanguage): string {
  return language === "id" && project.descriptionId ? project.descriptionId : project.description;
}

function experimentDescription(experiment: Experiment, language: BitLanguage): string {
  return language === "id" && experiment.descriptionId ? experiment.descriptionId : experiment.description;
}

function allSkills(knowledge: BitKnowledge): string[] {
  return Object.values(knowledge.skills).flat().map((skill) => skill.name);
}

function projectScore(question: string, project: Project): number {
  const questionCompact = compact(question);
  const nameCompact = compact(project.name);
  const slugCompact = compact(project.slug);
  if (nameCompact && (questionCompact.includes(nameCompact) || questionCompact.includes(slugCompact))) {
    return 100;
  }

  const questionTokens = tokens(question);
  const nameTokens = [...new Set(tokens(`${project.name} ${project.slug}`))].filter(
    (token) => token.length > 1 && !genericProjectWords.has(token),
  );
  const matches = nameTokens.filter((token) =>
    questionTokens.some((questionToken) => fuzzyEqual(questionToken, token)),
  );
  if (matches.length > 0) return 90;
  if (nameTokens.length === 0) return 0;
  return (matches.length / nameTokens.length) * 70;
}

function findProject(question: string, knowledge: BitKnowledge): Project | undefined {
  const best = knowledge.projects
    .map((project) => ({ project, score: projectScore(question, project) }))
    .sort((a, b) => b.score - a.score)[0];
  return best && best.score >= 60 ? best.project : undefined;
}

function findExperiment(question: string, knowledge: BitKnowledge): Experiment | undefined {
  const questionCompact = compact(question);
  return knowledge.experiments.find((experiment) => {
    const name = compact(experiment.name);
    const slug = compact(experiment.slug);
    return (name && questionCompact.includes(name)) || (slug && questionCompact.includes(slug));
  });
}

function projectAnswer(
  project: Project,
  language: BitLanguage,
  askTechnology: boolean,
): BitAnswer {
  const technologies = project.technologies.join(", ");
  const text = askTechnology
    ? language === "id"
      ? `${project.name} memakai: ${technologies}.`
      : `${project.name} uses: ${technologies}.`
    : language === "id"
      ? `${project.name} — status ${projectStatus(project, language)}. ${projectDescription(project, language)} Teknologi yang tercantum: ${technologies}.`
      : `${project.name} — ${projectStatus(project, language)}. ${project.description} Listed technologies: ${technologies}.`;
  return answer(text, language, "projects", project.slug);
}

function experimentAnswer(experiment: Experiment, language: BitLanguage): BitAnswer {
  const isPlanned = experiment.description.startsWith("Planned:");
  const status = isPlanned
    ? language === "id" ? "masih rencana" : "still planned"
    : experiment.status;
  const text = language === "id"
    ? `${experiment.name} — ${status}. ${experimentDescription(experiment, language)} Teknologi: ${experiment.technologies.join(", ")}.`
    : `${experiment.name} — ${status}. ${experimentDescription(experiment, language)} Technologies: ${experiment.technologies.join(", ")}.`;
  return answer(text, language, "experiments");
}

function projectList(knowledge: BitKnowledge, language: BitLanguage): string {
  const list = knowledge.projects
    .map((project) => `${project.name} (${projectStatus(project, language)})`)
    .join("; ");
  return language === "id"
    ? `Proyek yang tercantum: ${list}.`
    : `Listed projects: ${list}.`;
}

function experimentList(knowledge: BitKnowledge, language: BitLanguage): string {
  const list = knowledge.experiments.map((experiment) => experiment.name).join("; ");
  return language === "id"
    ? `Eksperimen yang tercantum: ${list}.`
    : `Listed experiments: ${list}.`;
}

function profileAnswer(knowledge: BitKnowledge, language: BitLanguage): BitAnswer {
  const { personalInfo } = knowledge;
  const text = language === "id"
    ? `${personalInfo.nameId ?? personalInfo.name} adalah ${personalInfo.roleId ?? personalInfo.role}. ${personalInfo.bioId ?? personalInfo.bio} Minat: ${(personalInfo.interestsId ?? personalInfo.interests).join(", ")}.`
    : `${personalInfo.name} is ${personalInfo.role}. ${personalInfo.bio} Interests: ${personalInfo.interests.join(", ")}.`;
  return answer(text, language, "about");
}

function skillsAnswer(knowledge: BitKnowledge, language: BitLanguage): BitAnswer {
  const text = language === "id"
    ? `Daftar skill dan tools yang tersedia: ${allSkills(knowledge).join(", ")}.`
    : `Listed skills and tools: ${allSkills(knowledge).join(", ")}.`;
  return answer(text, language, "skills");
}

function contactAnswer(knowledge: BitKnowledge, language: BitLanguage): BitAnswer {
  const { personalInfo } = knowledge;
  const text = language === "id"
    ? `Email: ${personalInfo.email}. GitHub: ${personalInfo.github}. LinkedIn: ${personalInfo.linkedin}. Lokasi: ${personalInfo.location}. ${personalInfo.availabilityId ?? personalInfo.availability}.`
    : `Email: ${personalInfo.email}. GitHub: ${personalInfo.github}. LinkedIn: ${personalInfo.linkedin}. Location: ${personalInfo.location}. Availability: ${personalInfo.availability}.`;
  return answer(text, language, "contact");
}

function workExperienceAnswer(knowledge: BitKnowledge, language: BitLanguage): BitAnswer {
  const linkedin = knowledge.personalInfo.linkedin;
  return language === "id"
    ? answer(`Pengalaman kerja belum tercantum di portfolio. Lihat LinkedIn Audrey: ${linkedin}`, language, "contact")
    : answer(`Work experience is not listed in the portfolio. See Audrey's LinkedIn: ${linkedin}`, language, "contact");
}


export function answerBitQuestion(
  question: string,
  knowledge: BitKnowledge,
  context: BitQuestionContext | null = null,
): BitAnswer {
  const input = question.trim();
  const language = languageOf(input);
  if (!input) {
    return answer(
      language === "id" ? "Tulis pertanyaan dulu, ya." : "Type a question first.",
      language,
      "hero",
      undefined,
      "confused",
    );
  }
  if (injection.test(input)) return offTopic(language);
  if (workExperience.test(input)) return workExperienceAnswer(knowledge, language);

  const project = findProject(input, knowledge);
  if (project) return projectAnswer(project, language, technology.test(input));

  const experiment = findExperiment(input, knowledge);
  if (experiment) return experimentAnswer(experiment, language);

  if (context?.projectSlug && (followUp.test(input) || technology.test(input))) {
    const previous = knowledge.projects.find((item) => item.slug === context.projectSlug);
    if (previous) return projectAnswer(previous, language, technology.test(input) || /pakai|used|use/.test(input));
  }

  const normalized = normalize(input);
  if (/\b(contact|kontak|hubungi|menghubungi|email|github|linkedin|lokasi|location|availability|ketersediaan)\b/.test(normalized)) {
    return contactAnswer(knowledge, language);
  }
  if (/\b(experiments?|eksperimen|eksperimen|prototypes?|prototipe)\b/.test(normalized)) {
    return answer(experimentList(knowledge, language), language, "experiments");
  }
  if (/\b(projects?|proyek|projek|projeck|built|builds)\b/.test(normalized) && !/\b(proyek itu|projek itu|project that|what about that|apa teknologinya|what (are|is) (the )?technologies)\b/.test(normalized)) {
    return answer(projectList(knowledge, language), language, "projects");
  }
  if (/\b(skills?|skil|teknolog|technology|technologies|tools|programming|database|bahasa pemrograman)\b/.test(normalized)) {
    return skillsAnswer(knowledge, language);
  }
  if (/\b(about|siapa|who|role|bio|interests|minat|personality|kepribadian|audrey)\b/.test(normalized)) {
    return profileAnswer(knowledge, language);
  }
  if (/\b(proyek itu|projek itu|project that|what about that|apa teknologinya|what (are|is) (the )?technologies)\b/.test(normalized)) {
    return answer(
      language === "id"
        ? "Proyek mana yang kamu maksud? Sebutkan nama proyek, misalnya WireLens."
        : "Which project do you mean? Name one, for example WireLens.",
      language,
      "projects",
      undefined,
      "confused",
    );
  }
  return offTopic(language);
}

function tourProjectText(project: Project, language: BitLanguage): string {
  const description = language === "id" ? projectDescription(project, language) : project.description;
  const status = planned(project)
    ? language === "id" ? "Concept — masih rencana" : "Concept — planned"
    : project.status ?? (language === "id" ? "status tidak tercantum" : "status not listed");
  return language === "id"
    ? `${project.name}: ${description} Teknologi yang tercantum: ${project.technologies.join(", ")}. Status: ${status}.`
    : `${project.name}: ${description} Technologies: ${project.technologies.join(", ")}. Status: ${status}.`;
}

export function buildBitTour(knowledge: BitKnowledge, language: BitLanguage = "en"): BitTourItem[] {
  const { personalInfo } = knowledge;
  const words = language === "id"
    ? { name: personalInfo.nameId ?? personalInfo.name, tagline: personalInfo.taglineId ?? personalInfo.tagline, bio: personalInfo.bioId ?? personalInfo.bio, interests: personalInfo.interestsId ?? personalInfo.interests, personality: personalInfo.personalityId ?? personalInfo.personality, skills: "Skill dan tools yang tersedia", contact: "Kontak" }
    : { name: personalInfo.name, tagline: personalInfo.tagline, bio: personalInfo.bio, interests: personalInfo.interests, personality: personalInfo.personality, skills: "Skills and tools", contact: "Contact" };
  const sections: Array<Omit<BitTourItem, "id">> = [
    {
      section: "hero",
      text: `${words.name}. ${words.tagline} ${words.bio}`,
    },
    {
      section: "about",
      text: `${words.bio} ${language === "id" ? "Minat" : "Interests"}: ${words.interests.join(", ")}. ${language === "id" ? "Kepribadian" : "Personality"}: ${words.personality.join(", ")}.`,
    },
    {
      section: "skills",
      text: `${words.skills}: ${allSkills(knowledge).join(", ")}.`,
    },
    {
      section: "projects",
      text: projectList(knowledge, language),
    },
    {
      section: "experiments",
      text: experimentList(knowledge, language),
    },
    {
      section: "contact",
      text: `${words.contact}: ${personalInfo.email}. GitHub: ${personalInfo.github}. LinkedIn: ${personalInfo.linkedin}.`,
    },
  ];
  const sectionItems = sections.map((item, index) => ({
    ...item,
    id: `section-${item.section}-${index}`,
  }));
  const projectItems = knowledge.projects.map((project) => ({
    id: `project-${project.slug}`,
    section: "projects" as const,
    projectSlug: project.slug,
    text: tourProjectText(project, language),
  }));
  return [...sectionItems, ...projectItems];
}