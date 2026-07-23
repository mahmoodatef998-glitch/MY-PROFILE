"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/sections/Cards";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type Project = {
  slug: string;
  title: string;
  subtitle: string;
  coverImage: string;
  industry: string;
  category?: string;
  technologies: string;
};

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category).filter(Boolean) as string[]);
    return ["All", ...Array.from(set)];
  }, [projects]);

  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      {categories.length > 2 ? (
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                active === category
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-foreground/[0.02] text-muted hover:border-primary/30 hover:text-foreground"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      ) : null}

      {filtered.length > 0 ? (
        <Stagger className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </Stagger>
      ) : (
        <p className="mt-12 text-center text-muted">
          No projects in this category yet.
        </p>
      )}
    </>
  );
}
