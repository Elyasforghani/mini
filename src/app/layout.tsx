import type { Metadata } from "next";
import { Cabin, Vazirmatn } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const cabin = Cabin({
  variable: "--font-cabin",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Elyas — Architectural Practice",
  description:
    "Contemporary minimalist architecture studio exploring adaptive urban morphology, kinetic facades, and quiet spatial clarity.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cabin.variable} ${vazirmatn.variable} h-full`}
    >
      <body className="min-h-full bg-white text-[#4d5854] font-sans antialiased">
        <LanguageProvider>
          <SiteHeader />
          <div
            id="nx-wrapper"
            className="min-h-[100dvh] w-full flex flex-col justify-center items-center pt-[76px] pb-2 bg-white"
          >
            <main className="w-full flex flex-col items-center justify-center">
              {children}
            </main>
            <SiteFooter />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
