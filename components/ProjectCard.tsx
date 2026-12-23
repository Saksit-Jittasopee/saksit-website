"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { FaGithub } from "react-icons/fa";
import { FileText, Maximize2, ArrowUpRight } from "lucide-react";
import ImageModal from "./ImageModal";

interface ProjectCardProps {
  title: string;
  description: string;
  imageSrc: string | StaticImageData;
  link: string;
  imageFile: string;
  tags: string[];
  index?: number;
}

const ProjectCard = ({
  title,
  description,
  imageSrc,
  link,
  imageFile,
  tags,
  index,
}: ProjectCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formattedIndex =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <>
      <article className="group/card flex flex-col h-full rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-zinc-500 dark:hover:border-zinc-600 transition-all duration-200 overflow-hidden">
        {/* Exhibition Image Stage - 100% uncropped */}
        <div
          onClick={() => setIsModalOpen(true)}
          className="relative h-56 sm:h-60 w-full bg-matte-dots border-b border-zinc-200/90 dark:border-zinc-800/90 p-3.5 cursor-pointer overflow-hidden group/img"
          title="Click to inspect full image"
        >
          {/* Subtle corner register marks */}
          <span className="pointer-events-none absolute top-2 left-2 w-2 h-2 border-t border-l border-zinc-400/60 dark:border-zinc-600/60" />
          <span className="pointer-events-none absolute top-2 right-2 w-2 h-2 border-t border-r border-zinc-400/60 dark:border-zinc-600/60" />
          <span className="pointer-events-none absolute bottom-2 left-2 w-2 h-2 border-b border-l border-zinc-400/60 dark:border-zinc-600/60" />
          <span className="pointer-events-none absolute bottom-2 right-2 w-2 h-2 border-b border-r border-zinc-400/60 dark:border-zinc-600/60" />

          <div className="relative w-full h-full">
            <Image
              src={imageSrc}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: "contain" }}
              className="transition-transform duration-300 ease-out group-hover/img:scale-[1.03]"
            />
          </div>

          {/* Index badge (top-left) */}
          {formattedIndex && (
            <span className="absolute top-3 left-3 font-mono text-[10px] font-medium tracking-wider px-2 py-0.5 rounded bg-white/90 dark:bg-[#09090B]/85 text-zinc-600 dark:text-zinc-400 border border-zinc-200/80 dark:border-zinc-800 backdrop-blur-xs">
              PRJ/{formattedIndex}
            </span>
          )}

          {/* Subtle Expand Trigger (bottom-right) */}
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#111111]/80 dark:bg-zinc-900/90 text-white border border-white/10 font-mono text-[10px] tracking-wide opacity-80 sm:opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 backdrop-blur-xs">
            <Maximize2 size={11} />
            <span>ZOOM</span>
          </span>
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="font-display text-lg sm:text-[19px] font-bold tracking-tight text-[#111111] dark:text-white group-hover/card:text-[#FF4D1C] dark:group-hover/card:text-[#FF5522] transition-colors mb-2.5 leading-snug">
            {title}
          </h3>

          {/* Full Scrollable Description */}
          <div className="h-28 overflow-y-auto card-scroll pr-2 mb-4 text-[13.5px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <p>{description}</p>
          </div>

          {/* Technical Tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="font-mono text-[11px] px-2 py-0.5 rounded border border-zinc-200/90 dark:border-zinc-800 bg-[#F7F6F2] dark:bg-[#17171B] text-zinc-700 dark:text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-zinc-200/80 dark:border-zinc-800/80 mt-auto">
            <div className="flex items-center gap-2 flex-wrap">
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-md bg-[#111111] text-white dark:bg-white dark:text-[#09090B] hover:bg-[#FF4D1C] dark:hover:bg-[#FF5522] dark:hover:text-white transition-colors"
                >
                  <FaGithub size={13} />
                  <span>Code</span>
                  <ArrowUpRight size={12} />
                </a>
              )}

              {imageFile && (
                <a
                  href={imageFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-md border border-zinc-300/90 dark:border-zinc-700/80 text-zinc-700 dark:text-zinc-300 hover:border-[#111111] dark:hover:border-zinc-400 hover:text-[#111111] dark:hover:text-white transition-colors"
                >
                  <FileText size={13} />
                  <span>PDF</span>
                </a>
              )}
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400 hover:text-[#FF4D1C] dark:hover:text-[#FF5522] transition-colors cursor-pointer shrink-0"
            >
              <Maximize2 size={12} />
              <span>View</span>
            </button>
          </div>
        </div>
      </article>

      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        imageSrc={imageSrc}
        title={title}
        subtitle={description}
      />
    </>
  );
};

export default ProjectCard;
