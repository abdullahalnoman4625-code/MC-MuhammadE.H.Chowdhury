"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  FileText,
  BookOpen,
  BookMarked,
  Award,
  ExternalLink,
  X,
  Filter,
  ArrowUpDown,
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
  samplePublications,
  publicationTypeLabels,
  PublicationType,
  publicationStats,
  Publication,
} from "@/data/publications";
import { researchAreas } from "@/data/research";
import { cn } from "@/lib/utils";

const typeIcons: Record<PublicationType, React.ComponentType<{ className?: string }>> = {
  journal: FileText,
  conference: BookOpen,
  book: BookMarked,
  "book-chapter": BookOpen,
  patent: Award,
};

const typeColors: Record<PublicationType, string> = {
  journal: "text-scientific border-scientific/30 bg-scientific-muted",
  conference: "text-chart-2 border-chart-2/30 bg-chart-2/10",
  book: "text-maroon border-maroon/30 bg-maroon/10",
  "book-chapter": "text-chart-4 border-chart-4/30 bg-chart-4/10",
  patent: "text-chart-5 border-chart-5/30 bg-chart-5/10",
};

type SortOption = "newest" | "oldest";

const ITEMS_PER_PAGE = 8;

export function PublicationsExplorer() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<PublicationType | "all">("all");
  const [areaFilter, setAreaFilter] = useState<string>("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Publication | null>(null);

  const filtered = useMemo(() => {
    let result = samplePublications;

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
      className="relative border-t border-line bg-surface/30 py-20 sm:py-28"
      aria-labelledby="publications-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          eyebrow="Publications"
          title="A scholarly record spanning 225+ peer-reviewed publications."
          description="Search, filter, and explore the professor's complete publication database. The structural entries below demonstrate the explorer's capabilities; verified titles will be populated from the professor's Google Scholar profile."
        />

        {/* Type breakdown */}
        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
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
          <div className="mt-8 flex flex-col gap-3 rounded-xl border border-line bg-background p-4 sm:flex-row sm:items-center">
            {/* Search */}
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

            {/* Type filter */}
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

            {/* Area filter */}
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

            {/* Sort */}
            <Select
              value={sort}
              onValueChange={(v) => setSort(v as SortOption)}
            >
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

        {/* Results count */}
        <div className="mt-4 flex items-center justify-between px-1 text-sm text-muted-foreground">
          <span>
            Showing{" "}
            <span className="font-medium text-foreground">
              {filtered.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1}–
              {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)}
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
              className="text-xs font-medium text-scientific hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Results list */}
        <div className="mt-6">
          {paged.length === 0 ? (
            <EmptyState search={search} />
          ) : (
            <ul className="space-y-3">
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
                      <button
                        onClick={() => setSelected(pub)}
                        className="group flex w-full items-start gap-4 rounded-xl border border-line bg-background p-4 text-left transition-all hover:border-line-strong hover:shadow-sm sm:p-5"
                      >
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
                              <span className="rounded-full border border-scientific/30 bg-scientific-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-scientific">
                                Featured
                              </span>
                            )}
                            {pub.isSample && (
                              <span className="rounded-full border border-line bg-muted/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                Sample entry
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 text-[15px] font-medium leading-snug text-foreground group-hover:text-scientific">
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
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          )}
        </div>

        {/* Pagination */}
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
                      ? "bg-foreground text-background"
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
      </div>

      {/* Detail dialog */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pub-detail-title"
            onClick={() => setSelected(null)}
          >
            <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-background shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-line bg-surface/40 px-6 py-5">
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = typeIcons[selected.venueType];
                    return (
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-lg border",
                          typeColors[selected.venueType],
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                    );
                  })()}
                  <div>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                        typeColors[selected.venueType],
                      )}
                    >
                      {publicationTypeLabels[selected.venueType]}
                    </span>
                    <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                      {selected.year}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto px-6 py-5">
                <h3
                  id="pub-detail-title"
                  className="text-lg font-semibold leading-snug text-foreground"
                >
                  {selected.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{selected.authors}</p>
                <p className="mt-1 text-sm italic text-muted-foreground/80">
                  {selected.venue}
                </p>

                {selected.abstract && (
                  <div className="mt-5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Abstract
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-foreground/85">
                      {selected.abstract}
                    </p>
                  </div>
                )}

                {selected.doi && (
                  <div className="mt-5 flex items-center gap-2 rounded-lg border border-line bg-muted/30 px-3 py-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      DOI
                    </span>
                    <span className="font-mono text-xs text-foreground">
                      {selected.doi}
                    </span>
                  </div>
                )}

                {selected.isSample && (
                  <div className="mt-5 rounded-lg border border-line bg-muted/30 px-3 py-2">
                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                      This is a structural sample entry demonstrating the publication explorer. Verified titles and metadata will be populated from the professor's Google Scholar profile.
                    </p>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-end gap-2 border-t border-line px-6 py-4">
                <Button variant="outline" size="sm" onClick={() => setSelected(null)}>
                  Close
                </Button>
                {selected.doi && (
                  <Button size="sm" asChild>
                    <a
                      href={`https://doi.org/${selected.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on DOI
                      <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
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
    <div className="flex flex-col gap-2 bg-background p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg border",
            typeColors[type],
          )}
        >
          <Icon className="h-3.5 w-3.5" />
        </div>
      </div>
      <div>
        <p className="text-2xl font-semibold tracking-tight text-foreground">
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

function EmptyState({ search }: { search: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-background/50 px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <Search className="h-5 w-5 text-muted-foreground" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-foreground">
        No publications found
      </h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
        {search
          ? `No entries match "${search}". Try adjusting your search or filters.`
          : "No entries match the current filters. Try widening your criteria."}
      </p>
    </div>
  );
}
