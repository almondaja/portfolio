export type BitSection = "hero" | "about" | "skills" | "projects" | "experiments" | "contact";
// Temporary compatibility for the section instances being migrated to one global Bit.
export type BitVariant = BitSection;
export type BitLanguage = "id" | "en";
export type BitMood = "idle" | "thinking" | "speaking" | "confused";
export type BitQuestionContext = {
  projectSlug?: string;
  section?: BitSection;
  language?: BitLanguage;
};
export type BitAnswer = {
  text: string;
  language: BitLanguage;
  section: BitSection;
  projectSlug?: string;
  mood: "answer" | "confused" | "offTopic";
};
export type BitTourItem = {
  id: string;
  section: BitSection;
  projectSlug?: string;
  text: string;
};