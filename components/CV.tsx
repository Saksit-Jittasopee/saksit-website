import { Download, ArrowUpRight } from "lucide-react";

const CV = () => {
  return (
    <div className="flex flex-wrap items-center gap-3 mt-7">
      <a
        href="/assets/Home/Saksit_CV.pdf"
        download="Saksit_CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-lg font-medium text-sm bg-[#111111] text-white dark:bg-white dark:text-[#09090B] hover:bg-[#0055FF] dark:hover:bg-[#2563EB] dark:hover:text-white transition-all duration-200 cursor-pointer"
      >
        <Download size={15} className="transition-transform group-hover:translate-y-0.5" />
        <span>Download CV</span>
      </a>

      <a
        href="/assets/Home/Saksit_CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm text-[#111111] dark:text-zinc-200 bg-white/80 dark:bg-zinc-900/80 border border-zinc-300 dark:border-zinc-700/90 hover:border-[#111111] dark:hover:border-zinc-400 transition-all duration-200 cursor-pointer"
      >
        <span>Preview CV</span>
        <ArrowUpRight
          size={15}
          className="text-zinc-500 group-hover:text-[#0055FF] dark:group-hover:text-[#60A5FA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
        />
      </a>
    </div>
  );
};

export default CV;
