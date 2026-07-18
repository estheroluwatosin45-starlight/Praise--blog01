"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export function SiteHeader() {
  const pathname = usePathname();

  const links = [
    { href: "/#home", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/#blog", label: "Blog" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border shadow-sm bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 transition-colors duration-300">
      <div className="container mx-auto max-w-7xl px-4 md:px-8 flex h-20 items-center justify-between">
        <Link href="/">
          <Logo size="md" />
        </Link>
        
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href} 
                href={link.href} 
                className={cn(
                  "relative transition-colors",
                  isActive ? "text-primary" : "text-foreground hover:text-primary"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-dot"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-primary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 md:gap-6">
          <button className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-muted/50">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </button>
          <Button className="rounded-2xl px-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5">
            Subscribe
          </Button>
        </div>
      </div>
    </header>
  );
}
