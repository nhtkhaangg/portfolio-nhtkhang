"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { LinkPreview } from "@/components/link-preview";
import { Badge } from "@/components/ui/badge";
import type {
  ProjectItem,
  TimelineItem,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

type SectionKey = "timeline" | "projects";

interface PortfolioSectionsProps {
  timeline: TimelineItem[];
  projects: ProjectItem[];
}

export function PortfolioSections({
  timeline,
  projects,
}: PortfolioSectionsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = React.useState<SectionKey | null>(null);

  function getSectionClass(section: SectionKey) {
    return cn(
      "grid grid-cols-1 gap-5 transition-opacity duration-300 ease-out md:grid-cols-[132px_1fr]",
      activeSection !== null && activeSection !== section
        ? "opacity-35"
        : "opacity-100"
    );
  }

  function getSectionHandlers(section: SectionKey) {
    return {
      onMouseEnter: () => setActiveSection(section),
      onMouseLeave: () => setActiveSection((prev) => (prev === section ? null : prev)),
      onFocusCapture: () => setActiveSection(section),
      onBlurCapture: (e: React.FocusEvent<HTMLElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setActiveSection((prev) => (prev === section ? null : prev));
        }
      },
    };
  }

  return (
    <div className="mt-14 space-y-14">
      {/* Timeline */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, delay: prefersReducedMotion ? 0 : 0.14 }}
      >
        <section
          className={getSectionClass("timeline")}
          {...getSectionHandlers("timeline")}
        >
          <h2 className="text-sm font-medium text-foreground">Timeline</h2>
          <div className="relative space-y-6 border-l border-border/80 pl-2.5">
            {timeline.map((item) => (
              <div
                key={item.org + "-" + item.period}
                className="flex items-start gap-2.5"
              >
                <span
                  className={cn("mt-[14px] size-2 shrink-0 rounded-full", item.dotColor)}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5">
                    <div className="flex w-11 shrink-0 items-center justify-center">
                      <Image
                        src={item.logoSrc}
                        alt={item.logoAlt}
                        width={item.logoWidth}
                        height={item.logoHeight}
                        className={cn(
                          "object-contain",
                          item.logoLayout === "square"
                            ? "size-8"
                            : "h-auto w-full",
                          item.logoTone === "monochrome-white"
                            ? "invert dark:invert-0"
                            : "dark:brightness-125"
                        )}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                        <h3 className="text-sm font-medium text-foreground">
                          {item.org}
                        </h3>
                        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] leading-snug italic text-muted-foreground">
                        {item.role} &middot; {item.location}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-2.5 space-y-1">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden="true">&bull;</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </motion.div>

      {/* Projects */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, delay: prefersReducedMotion ? 0 : 0.22 }}
      >
        <section
          className={getSectionClass("projects")}
          {...getSectionHandlers("projects")}
        >
          <h2 className="text-sm font-medium text-foreground">Projects</h2>
          <div className="space-y-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                <div className="min-w-0 flex-1">
                  <LinkPreview
                    url={project.href}
                    previewSrc={project.previewSrc}
                    previewAlt={project.title + " preview"}
                    className="inline-flex items-center text-sm font-medium text-foreground transition-colors duration-200 hover:text-blue-600 focus-visible:text-blue-600 focus-visible:outline-none dark:hover:text-blue-400 dark:focus-visible:text-blue-400"
                  >
                    <span>{project.title}</span>
                  </LinkPreview>
                  <p className="mt-0.5 text-[11px] tabular-nums text-muted-foreground">
                    {project.period}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:w-[205px] sm:shrink-0">
                  {project.badges.map((badge) => (
                    <Badge
                      key={badge.label}
                      className={cn(
                        "border-0 px-2.5 py-0.5 text-[11px] font-medium",
                        badge.className
                      )}
                    >
                      {badge.label}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </motion.div>
    </div>
  );
}
