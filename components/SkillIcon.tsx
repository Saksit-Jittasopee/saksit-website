import React from "react";

interface SkillIconProps {
  name: string;
  href: string;
  icon: React.ReactNode;
  colorClass?: string;
}

const SkillIcon: React.FC<SkillIconProps> = ({
  name,
  href,
  icon,
  colorClass = "hover:text-[#0055FF] dark:text-[#4F8BFF]",
}) => {
  return (
    <div className="relative group flex items-center justify-center">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        className={`w-11 h-11 rounded-lg border border-zinc-200/90 dark:border-zinc-800/90 bg-[#F7F6F2] dark:bg-[#141418] text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:bg-white dark:hover:bg-zinc-800/80 ${colorClass} transition-all duration-150 hover:-translate-y-0.5 flex items-center justify-center cursor-pointer`}
      >
        {icon}
      </a>

      {/* Floating Tooltip Box */}
      <div
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-1 group-hover:translate-y-0 transition-all duration-150 z-30 flex flex-col items-center"
      >
        <span className="whitespace-nowrap rounded-md bg-[#111111] dark:bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-white dark:text-[#09090B] shadow-lg">
          {name}
        </span>
        <span className="w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#111111] dark:border-t-white -mt-[1px]" />
      </div>
    </div>
  );
};

export default SkillIcon;
