import Link from "next/link";
import { FaFacebook, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Certificates", href: "/certificate" },
    { label: "Activities", href: "/activity" },
    { label: "Education", href: "/education" },
    { label: "Contact", href: "/contact" },
  ];

  const socials = [
    { label: "GitHub", href: "https://github.com/Saksit-Jittasopee", icon: FaGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/saksit-jittasopee-743981382/", icon: FaLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/saksit.jittasopee.1", icon: FaFacebook },
    { label: "Instagram", href: "https://www.instagram.com/saksitjittasopee/", icon: FaInstagram },
    { label: "X", href: "https://x.com/theshockedxd", icon: FaXTwitter },
  ];

  return (
    <footer className="mt-20 border-t border-zinc-300/80 dark:border-zinc-800/90 bg-[#ECEAE4] dark:bg-[#0C0C0F] text-zinc-700 dark:text-zinc-400 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-300/80 dark:border-zinc-800/80">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-[#111111] dark:bg-white text-white dark:text-[#09090B] font-display font-bold text-sm flex items-center justify-center">
                SJ
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-[#111111] dark:text-white">
                Saksit Jittasopee<span className="text-[#0055FF] dark:text-[#4F8BFF]">.</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-zinc-600 dark:text-zinc-400">
              3rd Year Digital Science & Technology student at Faculty of ICT, Mahidol University. Building data-driven systems, ML models, and web applications.
            </p>
            <div className="font-mono text-xs text-zinc-500 dark:text-zinc-500 flex items-center gap-2 pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              <span>SALAYA, NAKHON PATHOM · 13.7945° N, 100.3245° E</span>
            </div>
          </div>

          {/* Directory */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-500 mb-4">
              // Index
            </p>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-[#0055FF] dark:hover:text-[#60A5FA] transition-colors font-medium"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels */}
          <div className="md:col-span-4 md:flex md:flex-col md:items-end">
            <div className="w-full md:w-auto">
              <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-500 mb-4 md:text-right">
                // Channels
              </p>
              <div className="flex flex-wrap items-center md:justify-end gap-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-10 h-10 rounded-lg border border-zinc-300/90 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 hover:border-[#0055FF] dark:hover:border-[#3B82F6] hover:text-[#0055FF] dark:hover:text-[#60A5FA] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-150"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
              <a
                href="mailto:saksit.jit@student.mahidol.ac.th"
                className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400 hover:text-[#111111] dark:hover:text-white transition-colors"
              >
                <span>saksit.jit@student.mahidol.ac.th</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
          <p>&copy; {currentYear} SAKSIT JITTASOPEE</p>
          <p>NEXT.JS · TAILWIND CSS · CRAFTED IN SALAYA</p>
        </div>
      </div>
    </footer>
  );
}
