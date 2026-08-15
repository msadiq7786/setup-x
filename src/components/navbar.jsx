import React from "react";
import Logo from "../assets/logo.svg";
import { BriefcaseBusiness, Github, Loader2 } from "lucide-react";
import { useGitHubStars } from "@/hooks/use-github";

export default function Navbar() {
  const { stars, loading } = useGitHubStars("msadiq7786/readme-git");
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-neutral-950/50 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img
            src={Logo}
            alt="setup-x logo"
            className="h-6 w-6 opacity-90 transition-opacity duration-200 hover:opacity-100"
          />
        </a>
        {/* Socials */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/msadiq7786/readme-git"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5  p-1.5 font-mono text-sm rounded-lg border transition-all cursor-pointer bg-transparent text-neutral-400 border-white/10 hover:bg-white/5 hover:text-white"
          >
            <Github className="h-4.5 w-4.5" />
            <span className="inline-flex min-w-5 items-center justify-center">
              {loading ? (
                <Loader2 className="text-muted-foreground h-3.5 w-3.5 animate-spin" />
              ) : (
                <>
                  <span className="block group-hover:hidden">⭐</span>
                  <span className="hidden group-hover:block">{stars}</span>
                </>
              )}
            </span>
          </a>
          <a
            href="https://msadiq7786.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className=" text-sm rounded-lg border transition-all cursor-pointer bg-transparent text-neutral-400 border-white/10 hover:bg-white/5 hover:text-white  border-stroke  hover:bg-placeholder/10 inline-flex  items-center gap-1.5   p-1.5 font-mono text-[12px] dark:hover:bg-neutral-900"
          >
            <BriefcaseBusiness className="h-4.5 w-4.5" />
          </a>
        </div>
      </div>
    </nav>
  );
}
