"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  useView,
  primaryNavigation,
  moreMenuGroups,
  moreMenuViewIds,
  ViewName,
} from "@/lib/view-context";
import { ThemeToggle } from "./theme-toggle";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { view, setView } = useView();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const moreCloseTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Click-outside to close the More menu
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const handleNav = (next: ViewName) => {
    setView(next);
    setMobileOpen(false);
    setMoreOpen(false);
  };

  const isMoreActive = moreMenuViewIds.includes(view);

  // Delayed close for the More menu (allows moving into the panel)
  const scheduleClose = () => {
    moreCloseTimer.current = window.setTimeout(() => setMoreOpen(false), 150);
  };
  const cancelClose = () => {
    if (moreCloseTimer.current) {
      window.clearTimeout(moreCloseTimer.current);
      moreCloseTimer.current = null;
    }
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
                  "bg-navy text-navy-foreground",
                )}
              >
                MC
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-gold ring-2 ring-background" />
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

            {/* Desktop nav — primary + More + Contact */}
            <div className="hidden items-center gap-1 lg:flex">
              {primaryNavigation.map((item) => (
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

              {/* More mega-menu trigger */}
              <div
                ref={moreRef}
                className="relative"
                onMouseEnter={() => {
                  cancelClose();
                  setMoreOpen(true);
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  onClick={() => setMoreOpen((v) => !v)}
                  className={cn(
                    "flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                    isMoreActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-expanded={moreOpen}
                  aria-haspopup="true"
                >
                  More
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      moreOpen && "rotate-180",
                    )}
                  />
                  {isMoreActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-px h-px bg-foreground"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                <AnimatePresence>
                  {moreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 top-full mt-2 w-[560px] overflow-hidden rounded-2xl border border-line bg-popover shadow-2xl"
                      role="menu"
                    >
                      <div className="grid grid-cols-3 gap-0">
                        {moreMenuGroups.map((group, gIdx) => (
                          <div
                            key={group.id}
                            className={cn(
                              "p-4",
                              gIdx > 0 && "border-l border-line",
                            )}
                          >
                            <p className="px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                              {group.label}
                            </p>
                            <ul className="mt-2 space-y-0.5">
                              {group.items.map((item) => (
                                <li key={item.id}>
                                  <button
                                    onClick={() => handleNav(item.id)}
                                    className={cn(
                                      "group flex w-full flex-col items-start gap-0.5 rounded-lg px-2.5 py-2 text-left transition-colors",
                                      view === item.id
                                        ? "bg-accent text-accent-foreground"
                                        : "hover:bg-muted",
                                    )}
                                    role="menuitem"
                                  >
                                    <span className="flex w-full items-center justify-between">
                                      <span className="text-[13px] font-medium text-foreground">
                                        {item.label}
                                      </span>
                                      <ChevronRight
                                        className={cn(
                                          "h-3 w-3 shrink-0 text-muted-foreground transition-transform",
                                          "opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100",
                                        )}
                                      />
                                    </span>
                                    <span className="text-[11px] leading-snug text-muted-foreground">
                                      {item.description}
                                    </span>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      {/* Footer band of the mega menu */}
                      <div className="flex items-center justify-between border-t border-line bg-muted/40 px-4 py-2.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {profile.credentials}
                        </span>
                        <button
                          onClick={() => handleNav("contact")}
                          className="font-mono text-[10px] uppercase tracking-wider text-cyan hover:underline"
                          role="menuitem"
                        >
                          Contact &rarr;
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Contact — kept visible as a CTA */}
              <button
                onClick={() => handleNav("contact")}
                className={cn(
                  "relative ml-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  view === "contact"
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Contact
                {view === "contact" && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-2 -bottom-px h-px bg-foreground"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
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
                  className="w-full max-w-sm overflow-y-auto border-l border-line bg-background p-0"
                >
                  <SheetHeader className="border-b border-line px-6 py-5">
                    <SheetTitle className="flex items-center gap-3 text-left">
                      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy font-mono text-xs font-semibold text-navy-foreground">
                        MC
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-semibold">{profile.name}</span>
                        <span className="text-[11px] font-normal uppercase tracking-wider text-muted-foreground">
                          {profile.university}
                        </span>
                      </span>
                      <button
                        onClick={() => setMobileOpen(false)}
                        className="ml-auto rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="Close menu"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col px-2 py-4">
                    {/* Primary items */}
                    {primaryNavigation.map((item) => (
                      <MobileNavItem
                        key={item.id}
                        label={item.label}
                        description={item.description}
                        active={view === item.id}
                        onClick={() => handleNav(item.id)}
                      />
                    ))}

                    {/* More groups — flat list with group labels */}
                    <div className="mt-4 px-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                        More
                      </p>
                    </div>
                    {moreMenuGroups.map((group) => (
                      <div key={group.id} className="mt-2">
                        <p className="px-4 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
                          {group.label}
                        </p>
                        {group.items.map((item) => (
                          <MobileNavItem
                            key={item.id}
                            label={item.label}
                            description={item.description}
                            active={view === item.id}
                            onClick={() => handleNav(item.id)}
                          />
                        ))}
                      </div>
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

      <div className="h-16 lg:h-18" aria-hidden="true" />
    </>
  );
}

function MobileNavItem({
  label,
  description,
  active,
  onClick,
}: {
  label: string;
  description: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group flex items-center justify-between rounded-lg px-4 py-2.5 text-left transition-colors",
        active ? "bg-accent text-accent-foreground" : "hover:bg-muted",
      )}
    >
      <span className="flex flex-col">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-[11px] text-muted-foreground">{description}</span>
      </span>
      <ChevronRight
        className={cn(
          "h-4 w-4 transition-transform",
          active
            ? "text-foreground"
            : "text-muted-foreground group-hover:translate-x-0.5",
        )}
      />
    </button>
  );
}
