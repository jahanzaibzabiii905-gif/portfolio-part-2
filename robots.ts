import { MetadataRoute } from "next";

const SITE_URL = "https://your-domain.vercel.app"; // TODO: match app/layout.tsx

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
