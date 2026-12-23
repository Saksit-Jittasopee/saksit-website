"use client";

import { useState, useMemo } from "react";
import { StaticImageData } from "next/image";
import { Search, X } from "lucide-react";
import ProjectCard from "./ProjectCard";

export interface ProjectItem {
  title: string;
  description: string;
  imageSrc: string | StaticImageData;
  link: string;
  imageFile: string;
  tags: string[];
  category: "AI / ML" | "Web & Mobile" | "Data & Viz" | "Systems & IoT";
}

const CATEGORIES = ["All", "AI / ML", "Web & Mobile", "Data & Viz", "Systems & IoT"] as const;

export default function ProjectsView({ projects }: { projects: ProjectItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchQuery;
    });
  }, [projects, selectedCategory, query]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-300/80 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? "bg-[#111111] text-white dark:bg-white dark:text-[#09090B]"
                    : "border border-zinc-300/80 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-600 dark:text-zinc-400 hover:border-zinc-500 dark:hover:border-zinc-600 hover:text-[#111111] dark:hover:text-white"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? "text-[#60A5FA] dark:text-[#0055FF]" : "text-zinc-400 dark:text-zinc-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by title or stack..."
            className="w-full pl-9 pr-8 py-2 rounded-lg border border-zinc-300/80 dark:border-zinc-800 bg-white dark:bg-[#111114] text-xs text-[#111111] dark:text-white placeholder:text-zinc-400 focus:border-[#0055FF] dark:focus:border-[#3B82F6] outline-none transition-colors"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              aria-label="Clear search"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 dark:border-zinc-800 p-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">
            // NO MATCHES
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No projects matched &ldquo;{query}&rdquo;. Try clearing your filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.title}
              index={index}
              title={project.title}
              description={project.description}
              imageSrc={project.imageSrc}
              link={project.link}
              imageFile={project.imageFile}
              tags={project.tags}
            />
          ))}
        </div>
      )}
    </div>
  );
}
