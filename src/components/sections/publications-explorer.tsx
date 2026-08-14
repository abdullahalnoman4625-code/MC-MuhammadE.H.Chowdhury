"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  FileText,
  BookOpen,
  BookMarked,
  Award,
  X,
  Filter,
  ArrowUpDown,
  ExternalLink,
  Database,
  ArrowUpRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionHeader } from "@/components/ui-custom/section-header";
import { Reveal } from "@/components/ui-custom/reveal";
import {
  publications,
  publicationTypeLabels,
  PublicationType,
  publicationStats,
} from "@/data/publications";
import { researchAreas } from "@/data/research";
import { academicProfiles } from "@/data/profile";
import { cn } from "@/lib/utils";

const typeIcons: Record<PublicationType, React.ComponentType<{ className?: string }>> = {
  journal: FileText,
  conference: BookOpen,
  book: BookMarked,
  "book-chapter": BookOpen,
  patent: Award,
};

const typeColors: Record<PublicationType, string> = {
  journal: "text-teal border-teal/30 bg-teal/10",
  conference: "text-cyan border-cyan/30 bg-cyan/10",
  book: "text-gold border-gold/30 bg-gold/10",
  "book-chapter": "text-maroon border-maroon/30 bg-maroon/10",
  patent: "text-navy border-navy/25 bg-navy/8",
};

type SortOption = "newest" | "oldest";

const ITEMS_PER_PAGE = 8;

export function PublicationsExplorer() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<PublicationType | "all">("all");
  const [areaFilter, setAreaFilter] = useState<string>("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = publications;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.authors.toLowerCase().includes(q) ||
          p.venue.toLowerCase().includes(q),
      );
    }

    if (typeFilter !== "all") {
      result = result.filter((p) => p.venueType === typeFilter);
    }

    if (areaFilter !== "all") {
      result = result.filter((p) => p.researchArea === areaFilter);
    }

    result = [...result].sort((a, b) =>
      sort === "newest" ? b.year - a.year : a.year - b.year,
    );

    return result;
  }, [search, typeFilter, areaFilter, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const resetPage = () => setPage(1);

  return (
    <section
      className="bg-section-ivory relative border-b border-line py-20 sm:py-28"
      aria-labelledby="publications-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Publications"
          title="A scholarly publication database."
          description="The professor's complete publication record spans 225+ peer-reviewed journal articles, 30+ conference papers, 9 patents, 3 edited books, and 14 book chapters. The explorer below will display verified entries once the database is synced with Google Scholar or ORCID."
        />

        {/* Type breakdown — verified totals */}
        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
            <PublicationTypeStat
              type="journal"
              count={publicationStats.journalLabel}
              suffix="+"
            />
            <PublicationTypeStat
              type="conference"
              count={String(publicationStats.conference)}
              suffix="+"
            />
            <PublicationTypeStat type="book" count={String(publicationStats.books)} />
            <PublicationTypeStat
              type="book-chapter"
              count={String(publicationStats.bookChapters)}
            />
            <PublicationTypeStat type="patent" count={String(publicationStats.patents)} />
          </div>
        </Reveal>

        {/* Filter bar */}
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by title, author, or venue…"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  resetPage();
                }}
                className="h-10 rounded-lg border-line bg-background pl-9 pr-9 text-sm"
              />
              {search && (
                <button
                  onClick={() => {
                    setSearch("");
                    resetPage();
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <Select
              value={typeFilter}
              onValueChange={(v) => {
                setTypeFilter(v as PublicationType | "all");
                resetPage();
              }}
            >
              <SelectTrigger className="h-10 w-full rounded-lg border-line bg-background text-sm sm:w-44">
                <Filter className="mr-1.5 h-3.5 w-3.5" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                <SelectItem value="journal">Journal Articles</SelectItem>
                <SelectItem value="conference">Conference Papers</SelectItem>
                <SelectItem value="book">Edited Books</SelectItem>
                <SelectItem value="book-chapter">Book Chapters</SelectItem>
                <SelectItem value="patent">Patents</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={areaFilter}
              onValueChange={(v) => {
                setAreaFilter(v);
                resetPage();
              }}
            >
              <SelectTrigger className="h-10 w-full rounded-lg border-line bg-background text-sm sm:w-48">
                <SelectValue placeholder="Research area" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All research areas</SelectItem>
                {researchAreas.map((a) => (
                  <SelectItem key={a.id} value={a.id}>
                    {a.shortLabel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
              <SelectTrigger className="h-10 w-full rounded-lg border-line bg-background text-sm sm:w-32">
                <ArrowUpDown className="mr-1.5 h-3.5 w-3.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Reveal>

        {/* Results */}
        {publications.length === 0 ? (
          <EmptyPublicationsState />
        ) : filtered.length === 0 ? (
          <NoResultsState
            onReset={() => {
              setSearch("");
              setTypeFilter("all");
              setAreaFilter("all");
              resetPage();
            }}
          />
        ) : (
          <>
            <div className="mt-4 flex items-center justify-between px-1 text-sm text-muted-foreground">
              <span>
                Showing{" "}
                <span className="font-medium text-foreground">
                  {filtered.length === 0
                    ? 0
                    : (currentPage - 1) * ITEMS_PER_PAGE + 1}
                  –{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)}
                </span>{" "}
                of <span className="font-medium text-foreground">{filtered.length}</span>{" "}
                entries
              </span>
              {(search || typeFilter !== "all" || areaFilter !== "all") && (
                <button
                  onClick={() => {
                    setSearch("");
                    setTypeFilter("all");
                    setAreaFilter("all");
                    resetPage();
                  }}
                  className="text-xs font-medium text-teal hover:underline"
                >
                  Reset filters
                </button>
              )}
            </div>

            <ul className="mt-6 space-y-3">
              <AnimatePresence mode="popLayout">
                {paged.map((pub, idx) => {
                  const Icon = typeIcons[pub.venueType];
                  const area = researchAreas.find((a) => a.id === pub.researchArea);
                  return (
                    <motion.li
                      key={pub.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                    >
                      <div className="group flex w-full items-start gap-4 rounded-xl border border-line bg-surface p-5 transition-all hover:border-line-strong hover:shadow-sm">
                        <div
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border",
                            typeColors[pub.venueType],
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={cn(
                                "rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                                typeColors[pub.venueType],
                              )}
                            >
                              {publicationTypeLabels[pub.venueType]}
                            </span>
                            <span className="font-mono text-[11px] text-muted-foreground">
                              {pub.year}
                            </span>
                            {pub.featured && (
                              <span className="rounded-full border border-gold/30 bg-gold/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gold">
                                Featured
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 text-[15px] font-medium leading-snug text-foreground group-hover:text-teal">
                            {pub.title}
                          </h3>
                          <p className="mt-1.5 text-[13px] text-muted-foreground">
                            <span className="line-clamp-1">{pub.authors}</span>
                          </p>
                          <p className="mt-0.5 text-[12px] italic text-muted-foreground/80">
                            {pub.venue}
                          </p>
                        </div>
                        {area && (
                          <span className="hidden shrink-0 rounded-full border border-line bg-muted/40 px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline-block">
                            {area.shortLabel}
                          </span>
                        )}
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>

            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="h-9 rounded-lg"
                >
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors",
                        p === currentPage
                          ? "bg-navy text-navy-foreground"
                          : "text-muted-foreground hover:bg-muted",
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="h-9 rounded-lg"
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function PublicationTypeStat({
  type,
  count,
  suffix,
}: {
  type: PublicationType;
  count: string;
  suffix?: string;
}) {
  const Icon = typeIcons[type];
  return (
    <div className="flex flex-col gap-2 bg-surface p-5 sm:p-6">
      <div
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg border",
          typeColors[type],
        )}
      >
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div>
        <p className="font-numeric text-3xl font-semibold tracking-tight text-navy">
          {count}
          {suffix}
        </p>
        <p className="mt-0.5 text-[11px] font-medium text-muted-foreground">
          {publicationTypeLabels[type]}
        </p>
      </div>
    </div>
  );
}

function EmptyPublicationsState() {
  return (
    <Reveal delay={0.2}>
      <div className="mt-10 overflow-hidden rounded-2xl border border-dashed border-line bg-surface/60">
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center sm:py-20">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/10">
            <Database className="h-6 w-6 text-teal" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-foreground">
            Publication database awaiting verified sync
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            The professor&apos;s verified publication record (225+ journal articles,
            30+ conference papers, 9 patents, 3 books, 14 book chapters) is
            documented on the source site. Individual entries will appear here once
            the database is synced with Google Scholar, ORCID, or Scopus.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {academicProfiles.slice(0, 4).map((p) => (
              <a
                key={p.platform}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-3 py-1.5 text-[12px] font-medium text-foreground transition-all hover:border-teal/40 hover:bg-teal/10 hover:text-teal"
              >
                <span className="h-1 w-1 rounded-full bg-teal" />
                {p.label}
                <ArrowUpRight className="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function NoResultsState({ onReset }: { onReset: () => void }) {
  return (
    <Reveal delay={0.1}>
      <div className="mt-10 overflow-hidden rounded-2xl border border-dashed border-line bg-surface/60">
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center sm:py-20">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <Search className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="mt-5 text-lg font-semibold text-foreground">
            No publications match your filters
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Try a different search term, type, or research area.
          </p>
          <button
            onClick={onReset}
            className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-4 py-2 text-[12px] font-medium text-foreground transition-all hover:border-teal/40 hover:bg-teal/10 hover:text-teal"
          >
            Reset filters
          </button>
        </div>
      </div>
    </Reveal>
  );
}
