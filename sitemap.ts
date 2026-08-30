import { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const SITE_URL = "https://your-domain.vercel.app"; // TODO: match app/layout.tsx

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
  }));

  return [
    { url: SITE_URL, lastModified: new Date() },
    ...projectRoutes,
  ];
}
