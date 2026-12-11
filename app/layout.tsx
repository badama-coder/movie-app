import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import {Clapperboard, ScanLine, Sun, Moon} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "Box Office - Make it a movie night",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `
          try {
            const saved = localStorage.getItem("theme");
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            const dark = saved ? saved === "dark" : prefersDark;
            document.documentElement.classList.toggle("dark", dark);
          } catch (_) {}`,
        }}/>
      </head>
      <body className="min-h-full flex flex-col items-center bg-[var(--bg-page)] text-[var(--text-main)] transition-colors">
        <header className=" w-full h-16 border-b border-[#D6D3D1] dark:border-[#525252] flex justify-center">
          <div className="flex justify-between items-center w-full h-full max-w-7xl px-10">
          <Link href="/">
            <div className="flex gap-2 items-center">
              <div className="bg-[#9F0712] size-9 rounded-lg flex justify-center items-center">
                <Clapperboard className="text-white size-6" />
              </div>
              <span className="text-2xl font-black">Box Office</span>
            </div>
          </Link>
          <div className="flex gap-7">
            <span className="text-sm">Now showing</span>
            <button ><ScanLine className="size-4"/></button>
            <ThemeToggle/>
          </div>
          </div>
        </header>
        {children}
        </body>
    </html>
  );
}
