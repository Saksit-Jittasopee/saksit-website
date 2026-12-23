"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { Maximize2, ArrowUpRight } from "lucide-react";
import ImageModal from "./ImageModal";

interface ActivityCardProps {
  title: string;
  description: string;
  imageSrc: string | StaticImageData;
  index?: number;
}

const ActivityCard = ({
  title,
  description,
  imageSrc,
  index,
}: ActivityCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formattedIndex =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <>
      <article className="group/card flex flex-col h-full rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-zinc-500 dark:hover:border-zinc-600 transition-all duration-200 overflow-hidden">
        {/* Photo Stage - 100% uncropped */}
        <div
          onClick={() => setIsModalOpen(true)}
          className="relative h-56 sm:h-60 w-full bg-matte-dots border-b border-zinc-200/90 dark:border-zinc-800/90 p-3.5 cursor-pointer overflow-hidden group/img"
          title="Click to inspect full photo"
        >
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

          {formattedIndex && (
            <span className="absolute top-3 left-3 font-mono text-[10px] font-medium tracking-wider px-2 py-0.5 rounded bg-white/90 dark:bg-[#09090B]/85 text-zinc-600 dark:text-zinc-400 border border-zinc-200/80 dark:border-zinc-800 backdrop-blur-xs">
              ACT/{formattedIndex}
            </span>
          )}

          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#111111]/80 dark:bg-zinc-900/90 text-white border border-white/10 font-mono text-[10px] tracking-wide opacity-80 sm:opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 backdrop-blur-xs">
            <Maximize2 size={11} />
            <span>ZOOM</span>
          </span>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="font-display text-lg sm:text-[19px] font-bold tracking-tight text-[#111111] dark:text-white group-hover/card:text-[#0055FF] dark:group-hover/card:text-[#60A5FA] transition-colors mb-2.5 leading-snug">
            {title}
          </h3>

          {/* Full Scrollable Description */}
          <div className="h-28 overflow-y-auto card-scroll pr-2 mb-5 text-[13.5px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <p>{description}</p>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-3.5 border-t border-zinc-200/80 dark:border-zinc-800/80 mt-auto">
            <button
              onClick={() => setIsModalOpen(true)}
              className="group/btn inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-[#0055FF] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              <span>Inspect full photo</span>
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </button>
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-600">
              PHOTO
            </span>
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

export default ActivityCard;
