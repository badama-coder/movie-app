import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Clapperboard, ScanLine, Sun, Moon } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Box Office - Make it a movie night",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body className="min-h-full flex flex-col items-center bg-(--bg-page) text-(--text-main) transition-colors relative">
        <header className=" w-full h-16 border-b border-[#D6D3D1] dark:border-[#525252] flex justify-center fixed top-0 right-0 left-0 z-10 bg-[#FFFFFFCC]">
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
              <button>
                <ScanLine className="size-4" />
              </button>
              <ThemeToggle />
            </div>
          </div>
        </header>
        {children}
        <footer className="mt-10 text-xs text-[#737373] w-full h-20.25 flex items-center border-t pl-6">
          © 2026  Box Office. Made for the big screen.
        </footer>
      </body>
    </html>
  );
}
