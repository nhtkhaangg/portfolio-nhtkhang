"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
];

function NavLinks() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {NAV_LINKS.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative rounded-md px-3.5 py-1.5 text-sm transition-colors",
              isActive
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="navbar-active-pill"
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 32 }
                }
                className="absolute inset-0 rounded-md bg-secondary"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </Link>
        );
      })}
    </>
  );
}

function NavLinksFallback() {
  return (
    <>
      {NAV_LINKS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="relative rounded-md px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="relative z-10">{item.label}</span>
        </Link>
      ))}
    </>
  );
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="w-full pt-8 pb-6">
      <div className="mx-auto flex max-w-[624px] items-center justify-between px-6">
        <Link
          href="/"
          aria-label="nhtkhang home"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <Image
            width={32}
            height={32}
            loading="eager"
            src="/images/avatar.png"
            alt="nhtkhang avatar"
            className="size-8 rounded-full border border-border/80 object-cover shadow-xs"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1"
        >
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="size-8 rounded-full text-muted-foreground hover:text-foreground"
        >
          {theme === "dark" ? (
            <Sun className="size-4" />
          ) : (
            <Moon className="size-4" />
          )}
        </Button>
      </div>
    </header>
  );
}
