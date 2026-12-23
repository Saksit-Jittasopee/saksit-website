"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const navLinks = [
    { num: "01", name: "Home", href: "/" },
    { num: "02", name: "Projects", href: "/projects" },
    { num: "03", name: "Certificate", href: "/certificate" },
    { num: "04", name: "Activity", href: "/activity" },
    { num: "05", name: "Education", href: "/education" },
    { num: "06", name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-[9999] border-b border-zinc-300/70 dark:border-zinc-800/80 bg-[#F4F3EF]/85 dark:bg-[#09090B]/85 backdrop-blur-xl transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Mark */}
          <Link href="/" className="group flex items-center gap-3">
            <span className="relative w-8 h-8 rounded-lg bg-[#111111] dark:bg-white text-white dark:text-[#09090B] font-display font-bold text-sm tracking-tight flex items-center justify-center transition-transform duration-200 group-hover:-rotate-3">
              SJ
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#0055FF] ring-2 ring-[#F4F3EF] dark:ring-[#09090B]" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base tracking-tight text-[#111111] dark:text-white">
                SAKSIT<span className="text-[#0055FF] dark:text-[#4F8BFF]">.</span>
              </span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
                DST // MUICT
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 flex items-center gap-1.5 ${
                    active
                      ? "text-[#111111] dark:text-white bg-zinc-200/80 dark:bg-zinc-800/90"
                      : "text-zinc-600 hover:text-[#111111] dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200/40 dark:hover:bg-zinc-800/40"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      active
                        ? "text-[#0055FF] dark:text-[#4F8BFF]"
                        : "text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-600 dark:group-hover:text-zinc-400"
                    }`}
                  >
                    {link.num}
                  </span>
                  <span>{link.name}</span>
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0055FF] ml-0.5" />
                  )}
                </Link>
              );
            })}
            <div className="ml-3 pl-3 border-l border-zinc-300/80 dark:border-zinc-800">
              <ThemeToggle />
            </div>
          </nav>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-9 h-9 rounded-lg border border-zinc-300/80 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 text-[#111111] dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-700 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-zinc-300/70 dark:border-zinc-800/80 flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
                    active
                      ? "bg-[#111111] text-white dark:bg-white dark:text-[#09090B]"
                      : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs ${
                        active ? "text-[#60A5FA] dark:text-[#0055FF]" : "text-zinc-400 dark:text-zinc-500"
                      }`}
                    >
                      {link.num}
                    </span>
                    <span>{link.name}</span>
                  </span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] dark:bg-[#0055FF]" />}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
