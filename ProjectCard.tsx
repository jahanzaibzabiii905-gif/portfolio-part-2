import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group stack-panel flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-teal/40"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-mist">{project.title}</h3>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-mist-dim transition-colors group-hover:text-teal"
            aria-hidden="true"
          />
        </div>
        <p className="text-sm leading-relaxed text-mist-dim">
          {project.summary}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-mist-dim"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
