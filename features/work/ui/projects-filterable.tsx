/** @format */
"use client";

import React, { useState } from "react";
import { Project, Service } from "@/lib/types";
import { ProjectCard } from "@/features/work/ui/card";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectsFilterableProps {
  projects: Project[];
  services: Service[];
}

export default function ProjectsFilterable({
  projects,
  services,
}: ProjectsFilterableProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) =>
          project.services.some((s) => s.slug === activeFilter),
        );

  return (
    <section id="projects" className="w-full bg-[#0B0D13] pb-32">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_380px_at_50%_0%,rgba(255,255,255,0.06),transparent_60%)]" />

        <div className="relative mx-auto max-w-7xl px-8 md:px-12 pt-20">
          <nav
            aria-label="Filter projects"
            className="mb-16 flex flex-wrap items-baseline gap-x-10 gap-y-4"
          >
            {[{ slug: "all", title: "All Work" }, ...services].map((tab) => {
              const active = activeFilter === tab.slug;
              const count =
                tab.slug === "all"
                  ? projects.length
                  : projects.filter((p) =>
                      p.services.some((s) => s.slug === tab.slug),
                    ).length;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => setActiveFilter(tab.slug)}
                  aria-pressed={active}
                  className={`group flex items-baseline gap-2 font-relink-neue text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    active
                      ? "text-amber-50"
                      : "text-white/35 hover:text-white/80"
                  }`}
                >
                  <span
                    className={`size-1 rounded-full bg-amber-50 transition-opacity duration-300 ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {tab.title}
                  <sup className="text-[9px] tracking-normal text-white/30">
                    {count}
                  </sup>
                </button>
              );
            })}
          </nav>

          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-white/50 font-relink-neue text-lg">
                No projects found in this category
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
