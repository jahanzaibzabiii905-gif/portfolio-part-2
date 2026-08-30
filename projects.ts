export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  image: string;
  repoUrl?: string;
  liveUrl?: string;
  year: string;
  role: string;
};

// TODO: replace every field below with your real project details.
// Add or remove entries freely — everything renders dynamically.
export const projects: Project[] = [
  {
    slug: "jz-deutsch",
    title: "JZ Deutsch",
    summary: "Cross-platform German learning app built with Flutter & Firebase.",
    description:
      "A Flutter application for learning German, built on Clean Architecture with flutter_bloc for state management and Firebase for auth and data. Targets Android and Windows with a modular, feature-based structure. Replace this paragraph with your real project story: the problem, your approach, and the outcome.",
    tags: ["Flutter", "Firebase", "Clean Architecture", "flutter_bloc"],
    image: "/images/projects/jz-deutsch.svg", // TODO: replace with a real screenshot/mockup (.png or .jpg) from Canva
    repoUrl: "https://github.com/your-username/jz-deutsch",
    liveUrl: "",
    year: "2026",
    role: "Solo Developer",
  },
  {
    slug: "placeholder-project-2",
    title: "Project Two",
    summary: "One-line summary of what this project does and who it's for.",
    description:
      "Replace with a full case study: the problem you solved, the stack you used, key technical decisions, and measurable outcomes if available.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    image: "/images/projects/placeholder-2.svg", // TODO: replace with a real image
    repoUrl: "",
    liveUrl: "",
    year: "2026",
    role: "Full-Stack Developer",
  },
  {
    slug: "placeholder-project-3",
    title: "Project Three",
    summary: "One-line summary of what this project does and who it's for.",
    description:
      "Replace with a full case study describing the security/AI angle of this project.",
    tags: ["Python", "AI/ML", "Cybersecurity"],
    image: "/images/projects/placeholder-3.svg", // TODO: replace with a real image
    repoUrl: "",
    liveUrl: "",
    year: "2026",
    role: "Developer",
  },
];
