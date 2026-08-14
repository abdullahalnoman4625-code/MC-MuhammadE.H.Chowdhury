"use client";

/**
 * View Router Context
 *
 * Because the sandbox environment only exposes the `/` route, we
 * implement client-side view switching that mimics multi-page
 * navigation. The URL hash is updated so views are deep-linkable
 * (e.g. /#research, /#publications).
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";

export type ViewName =
  | "home"
  | "about"
  | "research"
  | "projects"
  | "publications"
  | "students"
  | "awards"
  | "grants"
  | "academic-service"
  | "cv"
  | "contact";

interface ViewContextValue {
  view: ViewName;
  setView: (view: ViewName) => void;
}

const ViewContext = createContext<ViewContextValue | undefined>(undefined);

const VALID_VIEWS: ViewName[] = [
  "home",
  "about",
  "research",
  "projects",
  "publications",
  "students",
  "awards",
  "grants",
  "academic-service",
  "cv",
  "contact",
];

function parseHash(): ViewName {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (VALID_VIEWS.includes(hash as ViewName)) {
    return hash as ViewName;
  }
  return "home";
}

export function ViewProvider({ children }: { children: ReactNode }) {
  // Initialize from hash lazily — avoids setState-in-effect.
  const [view, setViewState] = useState<ViewName>(() => parseHash());

  // Listen for hash changes (back/forward navigation).
  useEffect(() => {
    const onHashChange = () => {
      setViewState(parseHash());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const setView = useCallback((next: ViewName) => {
    setViewState(next);
    if (typeof window !== "undefined") {
      // Update hash without scrolling
      const newHash = next === "home" ? "" : `#${next}`;
      if (window.location.hash !== newHash) {
        window.history.pushState(null, "", newHash || window.location.pathname);
      }
      // Scroll to top on view change
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <ViewContext.Provider value={{ view, setView }}>
      {children}
    </ViewContext.Provider>
  );
}

export function useView() {
  const ctx = useContext(ViewContext);
  if (!ctx) {
    throw new Error("useView must be used within a ViewProvider");
  }
  return ctx;
}

export const viewNavigation: { id: ViewName; label: string; description: string }[] = [
  { id: "home", label: "Home", description: "Overview and academic identity" },
  { id: "about", label: "About", description: "Detailed academic profile" },
  { id: "research", label: "Research", description: "Research areas and philosophy" },
  { id: "projects", label: "Projects", description: "Research projects and outcomes" },
  { id: "publications", label: "Publications", description: "Scholarly publication database" },
  { id: "students", label: "Students", description: "Student supervision and mentoring" },
  { id: "awards", label: "Awards", description: "Awards and recognitions" },
  { id: "grants", label: "Grants", description: "Research funding and grants" },
  { id: "academic-service", label: "Service", description: "Editorial and academic service" },
  { id: "cv", label: "CV", description: "Complete online academic CV" },
  { id: "contact", label: "Contact", description: "Academic contact and collaboration" },
];
