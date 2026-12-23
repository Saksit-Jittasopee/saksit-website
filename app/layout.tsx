import "./globals.css";
import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import ScrollToTopButton from "../components/ScrollToTopButton";
import ChatWidget from "../components/ChatWidget";
import { Providers } from "../components/providers";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Saksit Jittasopee — Portfolio",
  description:
    "Personal portfolio of Saksit Jittasopee: Data Science, Machine Learning, and Software Engineering at Faculty of ICT, Mahidol University.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans bg-[#F4F3EF] text-[#111111] dark:bg-[#09090B] dark:text-[#F4F4F5] selection:bg-[#FF4D1C]/20 selection:text-[#E03E00] dark:selection:bg-[#FF5522]/30 dark:selection:text-[#FF8559] transition-colors duration-200 antialiased">
        <Providers>
          {children}
          <ChatWidget />
          <div className="fixed bottom-5 right-5 z-[9998]">
            <ScrollToTopButton />
          </div>
        </Providers>
      </body>
    </html>
  );
}
