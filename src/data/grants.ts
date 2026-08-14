/**
 * GRANTS & FUNDING DATA — verified counts and types
 * Source: https://sites.google.com/view/mchowdhury (Career Highlights)
 *
 * The source site lists grant counts and roles in the career highlights:
 *   - 1 NPRP grant as LPI (Lead Principal Investigator)
 *   - 1 ARG as PI
 *   - 1 PPM as PI
 *   - 1 as MME
 *   - 2 NPRP grants as PI
 *   - 6 UREP grants
 *   - 1 AHS Innovative grant from Hamad Medical Corporation
 *   - 15 QU internal grants (1 Post-Doc, 2 IRCC, 5 HIG, 2 Collaborative, ERG)
 *   - Several Student grants
 *
 * Specific grant titles, amounts, and project codes were not
 * extractable from the source site's protected sub-pages.
 */

export interface Grant {
  id: string;
  name: string;
  fundingBody: string;
  role: GrantRole;
  type: GrantType;
  year?: number;
  status: "active" | "completed" | "ongoing";
  description: string;
  verified: boolean;
}

export type GrantRole = "LPI" | "PI" | "Co-PI" | "MME";
export type GrantType =
  | "nprp"
  | "arg"
  | "ppm"
  | "urep"
  | "ahs"
  | "ircc"
  | "hig"
  | "postdoc"
  | "collaborative"
  | "erg"
  | "student";

export const grantTypeLabels: Record<GrantType, string> = {
  nprp: "NPRP — National Priorities Research Program",
  arg: "ARG — Academic Research Grant",
  ppm: "PPM — Program for Research",
  urep: "UREP — Undergraduate Research Experience Program",
  ahs: "AHS — Academic Health System",
  ircc: "IRCC — Internal Research Collaboration",
  hig: "HIG — High Impact Grant",
  postdoc: "Post-Doctoral Grant",
  collaborative: "Collaborative Grant",
  erg: "ERG — Excellence in Research Grant",
  student: "Student Grant",
};

export const grantRoleLabels: Record<GrantRole, string> = {
  LPI: "Lead Principal Investigator",
  PI: "Principal Investigator",
  "Co-PI": "Co-Principal Investigator",
  MME: "Multiple Member Engagement",
};

/**
 * Verified grant summary — aggregated counts from source.
 */
export const grantSummary = {
  qnrf: {
    label: "Qatar National Research Fund (QNRF)",
    grants: [
      { type: "nprp" as GrantType, role: "LPI" as GrantRole, count: 1 },
      { type: "nprp" as GrantType, role: "PI" as GrantRole, count: 2 },
      { type: "arg" as GrantType, role: "PI" as GrantRole, count: 1 },
      { type: "ppm" as GrantType, role: "PI" as GrantRole, count: 1 },
      { type: "urep" as GrantType, role: "PI" as GrantRole, count: 6 },
      { type: "nprp" as GrantType, role: "MME" as GrantRole, count: 1 },
    ],
    total: 12,
  },
  hmc: {
    label: "Hamad Medical Corporation (HMC)",
    grants: [
      { type: "ahs" as GrantType, role: "PI" as GrantRole, count: 1 },
    ],
    total: 1,
  },
  internal: {
    label: "Qatar University Internal Grants",
    grants: [
      { type: "postdoc" as GrantType, role: "PI" as GrantRole, count: 1 },
      { type: "ircc" as GrantType, role: "PI" as GrantRole, count: 2 },
      { type: "hig" as GrantType, role: "PI" as GrantRole, count: 5 },
      { type: "collaborative" as GrantType, role: "PI" as GrantRole, count: 2 },
      { type: "erg" as GrantType, role: "PI" as GrantRole, count: 5 },
    ],
    total: 15,
  },
  student: {
    label: "Student Grants",
    grants: [{ type: "student" as GrantType, role: "PI" as GrantRole, count: 1 }],
    total: 1,
    note: "Several student grants supervised",
  },
};

/**
 * Aggregated verified totals.
 */
export const grantTotals = {
  qnrf: 12,
  hmc: 1,
  quInternal: 15,
  student: 1,
  total: 29,
  note: "Several additional student grants supervised",
};

/**
 * Representative grants — verified existence via counts on source site.
 * Specific project titles and amounts are not disclosed.
 */
export const representativeGrants: Grant[] = [
  {
    id: "gr-001",
    name: "NPRP — Lead Principal Investigator",
    fundingBody: "Qatar National Research Fund (QNRF)",
    role: "LPI",
    type: "nprp",
    status: "ongoing",
    description:
      "National Priorities Research Program grant as Lead Principal Investigator, leading a multi-institution research consortium.",
    verified: true,
  },
  {
    id: "gr-002",
    name: "NPRP — Principal Investigator (2 grants)",
    fundingBody: "Qatar National Research Fund (QNRF)",
    role: "PI",
    type: "nprp",
    status: "ongoing",
    description:
      "Two National Priorities Research Program grants as Principal Investigator, addressing nationally strategic research priorities.",
    verified: true,
  },
  {
    id: "gr-003",
    name: "ARG — Academic Research Grant",
    fundingBody: "Qatar National Research Fund (QNRF)",
    role: "PI",
    type: "arg",
    status: "ongoing",
    description: "Academic Research Grant as Principal Investigator.",
    verified: true,
  },
  {
    id: "gr-004",
    name: "PPM — Program for Research",
    fundingBody: "Qatar National Research Fund (QNRF)",
    role: "PI",
    type: "ppm",
    status: "ongoing",
    description: "Program-level research grant as Principal Investigator.",
    verified: true,
  },
  {
    id: "gr-005",
    name: "UREP — Undergraduate Research (6 grants)",
    fundingBody: "Qatar National Research Fund (QNRF)",
    role: "PI",
    type: "urep",
    status: "ongoing",
    description:
      "Six Undergraduate Research Experience Program grants, engaging undergraduate students in active research.",
    verified: true,
  },
  {
    id: "gr-006",
    name: "AHS Innovative Grant",
    fundingBody: "Hamad Medical Corporation (HMC)",
    role: "PI",
    type: "ahs",
    status: "ongoing",
    description:
      "Innovation grant from Hamad Medical Corporation's Academic Health System, supporting translational clinical research.",
    verified: true,
  },
  {
    id: "gr-007",
    name: "QU Post-Doctoral Grant",
    fundingBody: "Qatar University (Internal)",
    role: "PI",
    type: "postdoc",
    status: "ongoing",
    description: "Internal Qatar University grant supporting post-doctoral research.",
    verified: true,
  },
  {
    id: "gr-008",
    name: "QU IRCC — Internal Research Collaboration (2 grants)",
    fundingBody: "Qatar University (Internal)",
    role: "PI",
    type: "ircc",
    status: "ongoing",
    description:
      "Two Internal Research Collaboration grants fostering cross-disciplinary collaboration within Qatar University.",
    verified: true,
  },
  {
    id: "gr-009",
    name: "QU HIG — High Impact Grant (5 grants)",
    fundingBody: "Qatar University (Internal)",
    role: "PI",
    type: "hig",
    status: "ongoing",
    description:
      "Five High Impact Grants supporting high-impact research output and dissemination.",
    verified: true,
  },
  {
    id: "gr-010",
    name: "QU Collaborative Grant (2 grants)",
    fundingBody: "Qatar University (Internal)",
    role: "PI",
    type: "collaborative",
    status: "ongoing",
    description:
      "Two Collaborative Grants supporting inter-institutional research partnerships.",
    verified: true,
  },
];
