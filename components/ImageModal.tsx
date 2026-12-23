"use client";

import { useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string | StaticImageData;
  title: string;
  subtitle?: string;
}

export default function ImageModal({
  isOpen,
  onClose,
  imageSrc,
  title,
  subtitle,
}: ImageModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  const imageUri = typeof imageSrc === "string" ? imageSrc : imageSrc.src;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100000] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col bg-[#0E0E11] border border-zinc-800 rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-zinc-800/90 bg-[#121216]">
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#3B82F6] dark:text-[#60A5FA] block mb-0.5">
                  // INSPECT VIEW
                </span>
                <h3 className="font-display font-semibold text-base sm:text-lg text-white truncate">
                  {title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={imageUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700/80 hover:border-zinc-500 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
                  title="Open raw image in new tab"
                >
                  <span className="hidden sm:inline">RAW</span>
                  <ArrowUpRight size={14} />
                </a>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700/80 hover:border-[#2563EB] hover:bg-[#2563EB] text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Close (Esc)"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Full Resolution Image Stage */}
            <div className="relative w-full h-[54vh] sm:h-[64vh] bg-[#08080A] flex items-center justify-center p-4 sm:p-6">
              <div className="relative w-full h-full">
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  sizes="92vw"
                  priority
                  style={{ objectFit: "contain" }}
                  className="select-none"
                />
              </div>
            </div>

            {/* Caption & Controls */}
            <div className="px-5 py-3.5 bg-[#121216] border-t border-zinc-800/90 flex flex-col gap-2">
              {subtitle && (
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-h-24 overflow-y-auto card-scroll pr-2">
                  {subtitle}
                </p>
              )}
              <div className="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase text-zinc-500 pt-1">
                <span>FULL UNCROPPED RESOLUTION</span>
                <span className="hidden sm:inline">ESC OR CLICK OUTSIDE TO CLOSE</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
