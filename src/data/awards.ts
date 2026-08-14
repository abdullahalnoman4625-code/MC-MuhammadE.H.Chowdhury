/**
 * AWARDS & RECOGNITION DATA — verified
 * Source: https://sites.google.com/view/mchowdhury (Career Highlights + Awards section)
 */

export interface Award {
  id: string;
  title: string;
  issuer?: string;
  year: number;
  category: AwardCategory;
  description: string;
  highlight?: boolean;
}

export type AwardCategory =
  | "scientific-ranking"
  | "best-paper"
  | "best-poster"
  | "competition"
  | "innovation"
  | "scholarship";

export const awardCategoryLabels: Record<AwardCategory, string> = {
  "scientific-ranking": "Scientific Recognition",
  "best-paper": "Best Paper",
  "best-poster": "Best Poster",
  competition: "Competition",
  innovation: "Innovation",
  scholarship: "Scholarship",
};

export const awards: Award[] = [
  {
    id: "aw-001",
    title: "Top 2% of Scientists in the World",
    issuer: "Stanford University / Elsevier",
    year: 2024,
    category: "scientific-ranking",
    description:
      "Listed among the top 2% of scientists worldwide in the Stanford-Elsevier composite citation index — third consecutive year of recognition.",
    highlight: true,
  },
  {
    id: "aw-002",
    title: "Top 2% of Scientists in the World",
    issuer: "Stanford University / Elsevier",
    year: 2023,
    category: "scientific-ranking",
    description:
      "Second consecutive year listed in the top 2% of scientists worldwide by Stanford-Elsevier.",
    highlight: true,
  },
  {
    id: "aw-003",
    title: "Top 2% of Scientists in the World",
    issuer: "Stanford University / Elsevier",
    year: 2022,
    category: "scientific-ranking",
    description:
      "First recognition among the top 2% of scientists worldwide by Stanford-Elsevier composite citation index.",
    highlight: true,
  },
  {
    id: "aw-004",
    title: "2nd Prize — UREP-16 Competition",
    issuer: "Qatar National Research Fund (QNRF)",
    year: 2024,
    category: "competition",
    description:
      "Second prize in the Undergraduate Research Experience Program (UREP) 16th cycle competition.",
  },
  {
    id: "aw-005",
    title: "Second Place Poster Presentation Award — Faculty Member Section",
    issuer: "8th QU Health Sector Annual Research Symposium",
    year: 2024,
    category: "best-poster",
    description:
      "Second place poster presentation in the faculty member section at the Eighth Qatar University Health Sector Annual Research Symposium, 27 April 2024.",
  },
  {
    id: "aw-006",
    title: "SDP Contest Award — 2nd Position",
    issuer: "Software Development Practice Contest",
    year: 2024,
    category: "competition",
    description: "Second position in the Software Development Practice contest.",
  },
  {
    id: "aw-007",
    title: "Best Poster Award — ICT Discipline, Faculty & Postdoc Category",
    issuer: "Qatar University Annual Research Forum & Exhibition (QUARFE 2023)",
    year: 2023,
    category: "best-poster",
    description:
      "Best poster award in the Information and Communications Technologies discipline, presented at QUARFE 2023.",
    highlight: true,
  },
  {
    id: "aw-008",
    title: "Best Paper Award 2023",
    issuer:
      "International Conference on Recent Advances in Engineering and Computer Applications",
    year: 2023,
    category: "best-paper",
    description:
      "Best paper award at the International Conference on Recent Advances in Engineering and Computer Applications 2023.",
  },
  {
    id: "aw-009",
    title: "Diagnostics 2021 Best Paper Award",
    issuer: "Diagnostics (MDPI)",
    year: 2021,
    category: "best-paper",
    description:
      "Best paper award from the Diagnostics journal (MDPI) for contributions to diagnostic research.",
    highlight: true,
  },
  {
    id: "aw-010",
    title: "National AI Competition — 2nd & 3rd Positions",
    issuer: "National AI Competition, Qatar",
    year: 2021,
    category: "competition",
    description:
      "Second and third positions in the National AI Competition, recognising contributions to applied artificial intelligence.",
  },
  {
    id: "aw-011",
    title: "COVID-19 Dataset Award",
    issuer: "Research community recognition",
    year: 2020,
    category: "innovation",
    description:
      "Award for contribution to open COVID-19 datasets supporting global AI research, including the QaTa-Cov19 dataset.",
  },
  {
    id: "aw-012",
    title: "MRC Innovation Award",
    issuer: "Medical Research Council (MRC)",
    year: 2020,
    category: "innovation",
    description: "Medical Research Council innovation award recognising translational biomedical research.",
  },
  {
    id: "aw-013",
    title: "SDP Contest Award — 1st Position",
    issuer: "Software Development Practice Contest",
    year: 2021,
    category: "competition",
    description: "First position in the Software Development Practice contest.",
  },
  {
    id: "aw-014",
    title: "SDP Contest Award — 2nd Position",
    issuer: "Software Development Practice Contest",
    year: 2019,
    category: "competition",
    description: "Second position in the Software Development Practice contest.",
  },
  {
    id: "aw-015",
    title: "Commonwealth PhD Scholarship UK",
    issuer: "UK Commonwealth Scholarship Commission",
    year: 2010,
    category: "scholarship",
    description:
      "Prestigious and highly competitive Commonwealth PhD Scholarship UK (2010), funding doctoral research at the University of Nottingham.",
    highlight: true,
  },
];
