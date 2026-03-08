// This file will contain the SocialSync landing page, refactored for Next.js, Tailwind CSS, and shadcn/ui where possible.
// The structure will be split into React components for maintainability.

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function LandingPage() {
  return (
    <>
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-primary size-8">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">SocialSync</span>
          </div>
          <nav className="hidden md:flex items-center gap-10">
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="#">Features</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="#">Solutions</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="#">Pricing</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors" href="#">Resources</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link className="hidden sm:block text-sm font-bold px-4 py-2" href="#">Log In</Link>
            <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg shadow-primary/20">
              Get Started
            </Button>
          </div>
        </div>
      </header>
      {/* ...rest of the landing page sections as React components... */}
    </>
  );
}
