/**
 * STUDENT SUPERVISION DATA — verified counts
 * Source: https://sites.google.com/view/mchowdhury (Career Highlights)
 *
 * Verified totals:
 *   - 8 PhD students supervised
 *   - 15 MS students supervised
 *   - 53 Undergraduate students supervised
 *
 * Individual student names were not extractable from the source site's
 * protected sub-pages. The structure below supports verified profiles
 * when names become available, and clearly marks unverified entries.
 */

export interface StudentSupervision {
  id: string;
  name: string;
  degree: StudentDegree;
  researchArea?: string;
  thesisTitle?: string;
  graduationYear?: number;
  status: "current" | "graduated" | "ongoing";
  verified: boolean;
}

export type StudentDegree = "phd" | "ms" | "undergraduate";

export const studentDegreeLabels: Record<StudentDegree, string> = {
  phd: "Ph.D.",
  ms: "M.Sc.",
  undergraduate: "Undergraduate",
};

export const supervisionStats = {
  phd: { count: 8, label: "Ph.D. Students", description: "Doctoral researchers supervised" },
  ms: { count: 15, label: "M.Sc. Students", description: "Master's researchers supervised" },
  undergraduate: {
    count: 53,
    label: "Undergraduate Students",
    description: "Final-year and research-project students",
  },
  total: 76,
};

/**
 * Student records — VERIFIED COUNTS ONLY.
 *
 * Individual names are not listed here as they could not be verified
 * through automated extraction. The component displays the verified
 * aggregate counts and a clear note that individual profiles are
 * available on request.
 */
export const students: StudentSupervision[] = [];

/**
 * Research Assistant positions — verified present on source site
 * navigation, but individual names not extractable.
 */
export const researchAssistants = {
  count: 0, // not verified numerically
  note: "Research assistants are listed on the source site's Research Team section. Individual records pending verification.",
};
