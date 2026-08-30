export type SkillCategory = {
  label: string;
  eyebrow: string;
  skills: { name: string; level: number }[]; // level: 0-100
};

// TODO: adjust skill names/levels to match your actual proficiency
export const skillCategories: SkillCategory[] = [
  {
    label: "Frontend",
    eyebrow: "layer_01",
    skills: [
      { name: "React / Next.js", level: 85 },
      { name: "TypeScript", level: 75 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Flutter", level: 80 },
    ],
  },
  {
    label: "Backend",
    eyebrow: "layer_02",
    skills: [
      { name: "Node.js / Express", level: 75 },
      { name: "Firebase", level: 80 },
      { name: "REST APIs", level: 80 },
      { name: "Python", level: 70 },
    ],
  },
  {
    label: "AI & Data",
    eyebrow: "layer_03",
    skills: [
      { name: "Machine Learning Basics", level: 60 },
      { name: "Data Analysis", level: 60 },
      { name: "Prompt Engineering", level: 80 },
    ],
  },
  {
    label: "Security & Tools",
    eyebrow: "layer_04",
    skills: [
      { name: "Cybersecurity Fundamentals", level: 60 },
      { name: "Git / GitHub", level: 85 },
      { name: "Linux / CLI", level: 70 },
    ],
  },
];
