import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <article className="py-24">
      <div className="section-shell max-w-3xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-mist-dim transition-colors hover:text-teal"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>

        <h1 className="mt-6 text-3xl font-semibold text-mist sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 text-base text-mist-dim">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-mist-dim"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="stack-panel relative mt-10 aspect-video w-full overflow-hidden">
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 768px, 100vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-teal">
              Role
            </span>
            <p className="mt-1 text-sm text-mist">{project.role}</p>
          </div>
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-teal">
              Year
            </span>
            <p className="mt-1 text-sm text-mist">{project.year}</p>
          </div>
          <div className="flex gap-4">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-mist-dim hover:text-teal"
              >
                <Github className="h-4 w-4" /> Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-mist-dim hover:text-teal"
              >
                <ExternalLink className="h-4 w-4" /> Live
              </a>
            )}
          </div>
        </div>

        <p className="mt-10 text-base leading-relaxed text-mist-dim">
          {project.description}
        </p>
      </div>
    </article>
  );
}
