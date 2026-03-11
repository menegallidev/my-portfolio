import Image from "next/image";

import type { Project } from "@/data/portfolio";

import { ArrowUpRightIcon, CodeBracketIcon } from "./icons";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group surface flex h-full flex-col rounded-[2rem] p-5 sm:p-6">
      <div className="relative mb-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#111111]">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20" />
        <Image
          src={project.image}
          alt={`Placeholder preview for ${project.title}`}
          width={1200}
          height={900}
          className="h-auto w-full transition duration-700 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col">
        <div className="space-y-4">
          <h3 className="font-display text-3xl leading-none text-[var(--foreground)]">
            {project.title}
          </h3>
          <p className="text-sm leading-7 text-[var(--muted)] sm:text-base">
            {project.description}
          </p>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
            className="group/link inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-[var(--background)] transition hover:bg-white/85 focus-visible:bg-white/85"
          >
            <span>Live Preview</span>
            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
          <a
            href={project.repositoryLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
          >
            <CodeBracketIcon className="h-4 w-4" />
            <span>Repository</span>
          </a>
        </div>
      </div>
    </article>
  );
}
