import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Briefcase, GraduationCap } from "lucide-react";

export const metadata = {
  title: "Education — Saksit Jittasopee",
  description:
    "Academic background, coursework, and internship experience of Saksit Jittasopee at Mahidol University and Kanchanapisek Wittayalai.",
};

export default function Education() {
  const coursework = [
    "Machine Learning & Deep Learning",
    "Cloud Computing Systems (AWS)",
    "Web & Mobile Development",
    "Applied Statistics & Data Science",
    "Database Management & SQL",
    "IoT & Computer Networks",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] dark:bg-[#09090B] text-[#111111] dark:text-[#F4F4F5]">
      <Navbar />

      {/* Editorial Header */}
      <section className="relative pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-zinc-300/70 dark:border-zinc-800/80 bg-studio-grid">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F4F3EF] dark:from-[#09090B] to-transparent" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0055FF] dark:text-[#4F8BFF] block mb-2">
            05 // Academic &amp; Experience
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111111] dark:text-white">
            Education<span className="text-[#0055FF] dark:text-[#4F8BFF]">.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Academic foundation in Digital Science &amp; Technology alongside industry internship experience.
          </p>
        </div>
      </section>

      <main className="flex-grow py-12 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-12">
        {/* Academic Section */}
        <section>
          <div className="flex items-center justify-between border-b border-zinc-300/80 dark:border-zinc-800 pb-3 mb-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
              <GraduationCap size={14} className="text-[#0055FF] dark:text-[#4F8BFF]" />
              <span>DEGREES &amp; SCHOOLING</span>
            </span>
            <span className="font-mono text-xs text-zinc-500">2018 — PRESENT</span>
          </div>

          <div className="space-y-5">
            {/* Mahidol University */}
            <div className="rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-8 hover:border-zinc-500 dark:hover:border-zinc-600 transition-colors">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-3 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#0055FF] dark:text-[#4F8BFF] block">
                      2024 — PRESENT
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 block mt-1">
                      3RD YEAR UNDERGRAD
                    </span>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block">
                      CUMULATIVE GPA
                    </span>
                    <span className="font-display text-3xl font-bold text-[#111111] dark:text-white">
                      3.63
                    </span>
                    <span className="font-mono text-xs text-zinc-400"> / 4.00</span>
                  </div>
                </div>

                <div className="md:col-span-9 md:border-l md:border-zinc-200/80 md:dark:border-zinc-800/80 md:pl-7">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-white">
                    Mahidol University
                  </h2>
                  <p className="text-base font-medium text-zinc-700 dark:text-zinc-300 mt-1">
                    Bachelor of Science in Digital Science &amp; Technology (B.Sc. DST)
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    Faculty of Information and Communication Technology (MUICT)
                  </p>

                  <p className="font-mono text-xs text-zinc-500 flex items-center gap-1.5 mt-4">
                    <MapPin size={13} className="text-[#0055FF] dark:text-[#4F8BFF]" />
                    <span>Salaya Campus, Nakhon Pathom, Thailand</span>
                  </p>

                  <div className="mt-6 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 block mb-2.5">
                      // KEY COURSEWORK
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {coursework.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[11px] px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800 bg-[#F7F6F2] dark:bg-[#17171B] text-zinc-700 dark:text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* High School */}
            <div className="rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-8 hover:border-zinc-500 dark:hover:border-zinc-600 transition-colors">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-3 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-semibold text-zinc-600 dark:text-zinc-400 block">
                      2018 — 2024
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 block mt-1">
                      HIGH SCHOOL
                    </span>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block">
                      FINAL GPA
                    </span>
                    <span className="font-display text-3xl font-bold text-[#111111] dark:text-white">
                      3.94
                    </span>
                    <span className="font-mono text-xs text-zinc-400"> / 4.00</span>
                  </div>
                </div>

                <div className="md:col-span-9 md:border-l md:border-zinc-200/80 md:dark:border-zinc-800/80 md:pl-7">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-white">
                    Kanchanapisek Wittayalai Nakhon Pathom
                  </h2>
                  <p className="text-base font-medium text-zinc-700 dark:text-zinc-300 mt-1">
                    Mathematics – English Program
                  </p>
                  <p className="font-mono text-xs text-zinc-500 flex items-center gap-1.5 mt-4">
                    <MapPin size={13} className="text-zinc-400" />
                    <span>Salaya, Nakhon Pathom, Thailand</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Internship / Industry Experience */}
        <section>
          <div className="flex items-center justify-between border-b border-zinc-300/80 dark:border-zinc-800 pb-3 mb-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
              <Briefcase size={14} className="text-[#0055FF] dark:text-[#4F8BFF]" />
              <span>INDUSTRY EXPERIENCE</span>
            </span>
            <span className="font-mono text-xs text-zinc-500">INTERNSHIP</span>
          </div>

          <div className="rounded-xl border border-zinc-300/80 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6 sm:p-8 hover:border-zinc-500 dark:hover:border-zinc-600 transition-colors">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-3">
                <span className="font-mono text-xs font-semibold text-[#0055FF] dark:text-[#4F8BFF] block">
                  JUN — JUL 2026
                </span>
                <span className="font-mono text-[11px] text-zinc-500 block mt-1">
                  SUMMER INTERNSHIP
                </span>
              </div>
              <div className="md:col-span-9 md:border-l md:border-zinc-200/80 md:dark:border-zinc-800/80 md:pl-7">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#111111] dark:text-white">
                  Data Analyst Intern
                </h2>
                <p className="text-base font-medium text-zinc-700 dark:text-zinc-300 mt-0.5">
                  Beryl8 Plus Public Company Limited
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mt-3">
                  Worked on enterprise data analysis, data preparation, reporting dashboards, and translating datasets into clear insights for business stakeholders.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
