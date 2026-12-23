"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 320);
    };
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
      className="w-11 h-11 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#111111] dark:bg-white text-white dark:text-[#09090B] hover:bg-[#0055FF] dark:hover:bg-[#2563EB] dark:hover:text-white hover:border-[#0055FF] shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center cursor-pointer"
    >
      <ArrowUp size={18} strokeWidth={2.25} />
    </button>
  );
};

export default ScrollToTopButton;
