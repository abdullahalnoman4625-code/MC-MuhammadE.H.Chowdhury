/**
 * ACADEMIC SERVICE DATA — verified
 * Source: https://sites.google.com/view/mchowdhury (Career Highlights)
 *
 * Verified editorial and review positions.
 */

export interface EditorialPosition {
  id: string;
  role: EditorialRole;
  journal: string;
  publisher?: string;
  field: string;
  scope?: string;
  current: boolean;
}

export type EditorialRole =
  | "associate-editor"
  | "guest-associate-editor"
  | "guest-editor"
  | "review-editor";

export const editorialRoleLabels: Record<EditorialRole, string> = {
  "associate-editor": "Associate Editor",
  "guest-associate-editor": "Guest Associate Editor",
  "guest-editor": "Guest Editor",
  "review-editor": "Review Editor",
};

export const editorialPositions: EditorialPosition[] = [
  {
    id: "ed-001",
    role: "associate-editor",
    journal: "Computers and Electrical Engineering",
    publisher: "Elsevier",
    field: "Computer Engineering / Electrical Engineering",
    scope:
      "Handling peer review and editorial decisions for the journal's scope spanning computing and electrical engineering.",
    current: true,
  },
  {
    id: "ed-002",
    role: "associate-editor",
    journal: "IEEE Access",
    publisher: "IEEE",
    field: "Multidisciplinary Engineering",
    scope:
      "Editorial board member handling multidisciplinary engineering submissions across IEEE's open-access flagship journal.",
    current: true,
  },
  {
    id: "ed-003",
    role: "guest-associate-editor",
    journal: "Frontiers in Neuroscience — Section: Neuroprosthetics",
    publisher: "Frontiers",
    field: "Neuroprosthetics",
    scope:
      "Guest associate editor for the Neuroprosthetics section of Frontiers in Neuroscience.",
    current: true,
  },
  {
    id: "ed-004",
    role: "guest-editor",
    journal: "Polymers — Special Issue",
    publisher: "MDPI",
    field: "Polymers / Bio-nanomaterials",
    scope: "Guest editor for a special issue of Polymers (MDPI).",
    current: true,
  },
  {
    id: "ed-005",
    role: "review-editor",
    journal: "Frontiers in Neuroimaging & Neuroscience",
    publisher: "Frontiers",
    field: "Neuroimaging",
    scope:
      "Review editor for Frontiers in Neuroimaging & Neuroscience, handling review articles in neuroimaging methods and applications.",
    current: true,
  },
  {
    id: "ed-006",
    role: "review-editor",
    journal: "Frontiers in Artificial Intelligence",
    publisher: "Frontiers",
    field: "Artificial Intelligence",
    scope:
      "Review editor for Frontiers in Artificial Intelligence, handling review articles across AI methods and applications.",
    current: true,
  },
  {
    id: "ed-007",
    role: "review-editor",
    journal: "Frontiers in Big Data",
    publisher: "Frontiers",
    field: "Big Data",
    scope:
      "Review editor for Frontiers in Big Data, handling review articles in big data methods and applications.",
    current: true,
  },
];

/**
 * Professional memberships — verified.
 */
export interface ProfessionalMembership {
  id: string;
  organization: string;
  grade: string;
  field: string;
}

export const professionalMemberships: ProfessionalMembership[] = [
  {
    id: "pm-001",
    organization: "IEEE — Institute of Electrical and Electronics Engineers",
    grade: "Senior Member (SMIEEE)",
    field: "Electrical and Electronics Engineering",
  },
];

/**
 * Academic service summary statistics.
 */
export const academicServiceStats = {
  editorialPositions: editorialPositions.length,
  journals: new Set(editorialPositions.map((e) => e.journal.split(" — ")[0])).size,
  publishers: new Set(
    editorialPositions.map((e) => e.publisher).filter(Boolean) as string[],
  ).size,
  fields: new Set(editorialPositions.map((e) => e.field)).size,
};
