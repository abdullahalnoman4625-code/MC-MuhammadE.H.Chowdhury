"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useView, viewNavigation, ViewName } from "@/lib/view-context";
import { ThemeToggle } from "./theme-toggle";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { view, setView } = useView();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (next: ViewName) => {
    setView(next);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-line bg-background/85 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        )}
        style={{
          // Subtle scientific tint at top when not scrolled
          background: scrolled
            ? undefined
            : "linear-gradient(180deg, hsl(var(--background) / 0.6) 0%, transparent 100%)",
        }}
      >
        <div className="container-editorial">
          <nav
            className="flex h-16 items-center justify-between gap-4 lg:h-18"
            aria-label="Main navigation"
          >
            {/* Brand */}
            <button
              onClick={() => handleNav("home")}
              className="group flex items-center gap-3 focus:outline-none"
              aria-label="Go to home"
            >
              <span
                className={cn(
                  "relative flex h-9 w-9 items-center justify-center rounded-md font-mono text-xs font-semibold tracking-tight transition-all",
                  "bg-primary text-primary-foreground",
                )}
              >
                MC
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-scientific ring-2 ring-background" />
              </span>
              <span className="hidden flex-col items-start leading-none sm:flex">
                <span className="text-sm font-semibold tracking-tight text-foreground">
                  {profile.name}
                </span>
                <span className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {profile.university}
                </span>
              </span>
            </button>

            {/* Desktop nav */}
            <div className="hidden items-center gap-0.5 lg:flex">
              {viewNavigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={cn(
                    "relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                    view === item.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  title={item.description}
                >
                  {item.label}
                  {view === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-px h-px bg-foreground"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <Button
                variant="default"
                size="sm"
                className="hidden h-9 rounded-full px-4 text-sm font-medium lg:inline-flex"
                onClick={() => handleNav("contact")}
              >
                Collaborate
              </Button>

              {/* Mobile menu trigger */}
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-full lg:hidden"
                    aria-label="Open menu"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-full max-w-sm border-l border-line bg-background p-0"
                >
                  <SheetHeader className="border-b border-line px-6 py-5">
                    <SheetTitle className="flex items-center gap-3 text-left">
                      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground">
                        MC
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-semibold">{profile.name}</span>
                        <span className="text-[11px] font-normal uppercase tracking-wider text-muted-foreground">
                          {profile.university}
                        </span>
                      </span>
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col px-2 py-4">
                    {viewNavigation.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleNav(item.id)}
                        className={cn(
                          "group flex items-center justify-between rounded-lg px-4 py-3 text-left transition-colors",
                          view === item.id
                            ? "bg-accent text-accent-foreground"
                            : "hover:bg-muted",
                        )}
                      >
                        <span className="flex flex-col">
                          <span className="text-sm font-medium">{item.label}</span>
                          <span className="text-[11px] text-muted-foreground">
                            {item.description}
                          </span>
                        </span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 transition-transform",
                            view === item.id
                              ? "text-foreground"
                              : "text-muted-foreground group-hover:translate-x-0.5",
                          )}
                        />
                      </button>
                    ))}
                  </nav>
                  <div className="mt-auto border-t border-line px-6 py-5">
                    <Button
                      className="w-full rounded-full"
                      onClick={() => handleNav("contact")}
                    >
                      Start a collaboration
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile bottom nav spacer */}
      <div className="h-16 lg:h-18" aria-hidden="true" />
    </>
  );
}
