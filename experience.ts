export type TimelineItem = {
  type: "experience" | "education" | "certification";
  title: string;
  org: string;
  period: string;
  description: string;
};

// TODO: replace with your real timeline. Order: most recent first.
export const timeline: TimelineItem[] = [
  {
    type: "education",
    title: "AI, Data Science & Cybersecurity Training",
    org: "NAVTTC–NETSOL AI Initiative, Lahore",
    period: "2026",
    description:
      "Fully-funded government scholarship program covering artificial intelligence, data science, and cybersecurity fundamentals.",
  },
  {
    type: "education",
    title: "Intermediate (12th Grade)",
    org: "Your College Name", // TODO
    period: "2024 – 2026",
    description: "Pre-engineering / computer science coursework.", // TODO
  },
];

export const certifications: { name: string; issuer: string; year: string }[] = [
  // TODO: add real certifications, e.g.
  // { name: "Google Cybersecurity Certificate", issuer: "Google / Coursera", year: "2026" },
];
