import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactMapLoader from "@/components/ContactMapLoader";
import { FaFacebook, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact — Saksit Jittasopee",
  description:
    "Get in touch with Saksit Jittasopee via email, social platforms, or campus location.",
};

export default function Contact() {
  const emails = [
    {
      label: "UNIVERSITY OUTLOOK",
      address: "saksit.jit@student.mahidol.ac.th",
    },
    {
      label: "UNIVERSITY GMAIL",
      address: "saksit.jit@student.mahidol.edu",
    },
    {
      label: "PERSONAL GMAIL",
      address: "saksitjittasopee@gmail.com",
    },
  ];

  const socialLinks = [
    {
      title: "GitHub",
      handle: "@Saksit-Jittasopee",
      icon: FaGithub,
      href: "https://github.com/Saksit-Jittasopee",
    },
    {
      title: "LinkedIn",
      handle: "Saksit Jittasopee",
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/saksit-jittasopee-743981382/",
    },
    {
      title: "Facebook",
      handle: "Saksit Jittasopee",
      icon: FaFacebook,
      href: "https://www.facebook.com/saksit.jittasopee.1",
    },
    {
      title: "Instagram",
      handle: "@saksitjittasopee",
      icon: FaInstagram,
      href: "https://www.instagram.com/saksitjittasopee",
    },
    {
      title: "X (Twitter)",
      handle: "@theshockedxd",
      icon: FaXTwitter,
      href: "https://x.com/theshockedxd",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] dark:bg-[#09090B] text-[#111111] dark:text-[#F4F4F5]">
      <Navbar />

      {/* Editorial Header */}
      <section className="relative pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-zinc-300/70 dark:border-zinc-800/80 bg-studio-grid">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F4F3EF] dark:from-[#09090B] to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-2">
            06 // Channels
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] dark:text-white">
            Contact<span className="text-[#0055FF] dark:text-[#4F8BFF]">.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Open for internship discussions, collaborative projects, data science work, or a quick hello.
          </p>
        </div>
      </section>

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-10">
        {/* Email + Social Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Email Block */}
          <div className="lg:col-span-5 rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-200/80 dark:border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-[#0055FF] dark:text-[#4F8BFF]" />
                  <h2 className="font-display text-lg font-bold text-[#111111] dark:text-white">
                    Direct Email
                  </h2>
                </div>
                <span className="font-mono text-[10px] text-zinc-500">
                  3 ADDRESSES
                </span>
              </div>

              <div className="space-y-3">
                {emails.map((item) => (
                  <a
                    key={item.address}
                    href={`mailto:${item.address}`}
                    className="group block p-3.5 rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-[#F7F6F2] dark:bg-[#16161A] hover:border-[#0055FF] dark:hover:border-[#3B82F6] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] tracking-wider text-zinc-500 block mb-0.5">
                          {item.label}
                        </span>
                        <span className="text-sm font-medium text-[#111111] dark:text-zinc-100 group-hover:text-[#0055FF] dark:group-hover:text-[#60A5FA] transition-colors break-all">
                          {item.address}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="shrink-0 text-zinc-400 group-hover:text-[#0055FF] dark:text-[#4F8BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] hover:border-[#0055FF] dark:hover:border-[#3B82F6] p-5 sm:p-6 flex flex-col justify-between transition-all duration-150"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-11 h-11 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#F7F6F2] dark:bg-[#17171B] text-[#111111] dark:text-zinc-200 group-hover:bg-[#111111] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#09090B] flex items-center justify-center transition-colors">
                      <Icon size={20} />
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-zinc-400 group-hover:text-[#0055FF] dark:text-[#4F8BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#111111] dark:text-white group-hover:text-[#0055FF] dark:group-hover:text-[#60A5FA] transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-zinc-500 mt-0.5">
                      {item.handle}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Map Frame */}
        <section className="rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-5 border-b border-zinc-200/80 dark:border-zinc-800/80">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] mb-1">
                <MapPin size={13} />
                <span>CAMPUS LOCATION</span>
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111111] dark:text-white">
                Faculty of ICT, Mahidol University
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-500">
              SALAYA, NAKHON PATHOM · 13.7945° N, 100.3245° E
            </p>
          </div>
          <ContactMapLoader />
        </section>
      </main>

      <Footer />
    </div>
  );
}
