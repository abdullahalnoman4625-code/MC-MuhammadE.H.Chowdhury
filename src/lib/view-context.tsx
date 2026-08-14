"use client";

/**
 * View Router Context
 *
 * Single-route SPA view switching with URL hash deep-linking.
 * Navigation is grouped: primary items + "More" mega-menu.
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
  | "contact"
  | "timeline";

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
  "timeline",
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
  const [view, setViewState] = useState<ViewName>(() => parseHash());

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
      const newHash = next === "home" ? "" : `#${next}`;
      if (window.location.hash !== newHash) {
        window.history.pushState(null, "", newHash || window.location.pathname);
      }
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

/**
 * Primary navigation — only the most important destinations.
 * Secondary items live inside the "More" mega-menu.
 */
export const primaryNavigation: { id: ViewName; label: string; description: string }[] = [
  { id: "home", label: "Home", description: "Overview and academic identity" },
  { id: "about", label: "About", description: "Detailed academic profile" },
  { id: "research", label: "Research", description: "Research areas and philosophy" },
  { id: "projects", label: "Projects", description: "Research projects and outcomes" },
  { id: "publications", label: "Publications", description: "Scholarly publication database" },
];

/**
 * "More" mega-menu groups — premium grouped navigation.
 */
export interface MoreMenuItem {
  id: ViewName;
  label: string;
  description: string;
}

export interface MoreMenuGroup {
  id: string;
  label: string;
  items: MoreMenuItem[];
}

export const moreMenuGroups: MoreMenuGroup[] = [
  {
    id: "academic",
    label: "Academic",
    items: [
      {
        id: "students",
        label: "Student Supervision",
        description: "Doctoral, master's & undergraduate mentoring",
      },
      {
        id: "awards",
        label: "Awards & Recognition",
        description: "Honours and scientific rankings",
      },
      {
        id: "grants",
        label: "Grants & Funding",
        description: "QNRF, HMC & internal research grants",
      },
      {
        id: "academic-service",
        label: "Academic Service",
        description: "Editorial positions and memberships",
      },
      {
        id: "timeline",
        label: "Academic Journey",
        description: "Education and career timeline",
      },
    ],
  },
  {
    id: "scholarly",
    label: "Scholarly Work",
    items: [
      {
        id: "publications",
        label: "All Publications",
        description: "Search the complete publication database",
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      {
        id: "cv",
        label: "Curriculum Vitae",
        description: "Complete online CV — print-ready",
      },
      {
        id: "contact",
        label: "Contact & Collaboration",
        description: "Academic contact and collaboration",
      },
    ],
  },
];

/** All views inside the "More" menu — used to detect active state. */
export const moreMenuViewIds: ViewName[] = moreMenuGroups.flatMap((g) =>
  g.items.map((i) => i.id),
);
