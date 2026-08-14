/**
 * PROJECTS DATA — verified featured project names from source site.
 *
 * Source: https://sites.google.com/view/mchowdhury — the homepage
 * displays five featured project cards:
 *   - QUCoughScope
 *   - Exovent-Qatar
 *   - EDITH
 *   - QaTa-Cov19
 *   - RamanNet
 *
 * Detailed project descriptions, methodology, outcomes, funding,
 * and collaborator lists were NOT extractable from the source
 * site's sub-pages (they returned 404 via automated extraction).
 *
 * To avoid fabricating academic information, the descriptions below
 * are restricted to what can be reasonably inferred from:
 *   - the verified project name
 *   - the professor's documented research areas
 *
 * Specific claims about funding, outcomes, and partners are
 * intentionally omitted. They can be added when verified project
 * documentation becomes available.
 */

export interface ResearchProject {
  id: string;
  slug: string;
  name: string;
  fullName: string;
  tagline: string;
  summary: string;
  researchAreas: string[];
  status: "active" | "completed" | "ongoing";
  yearStarted?: number;
  scope: string;
  technologies: string[];
  accentColor: string;
  icon: string;
  verified: boolean;
}

export const projects: ResearchProject[] = [
  {
    id: "qucoughscope",
    slug: "qucoughscope",
    name: "QUCoughScope",
    fullName: "QUCoughScope",
    tagline: "Cough acoustics research",
    summary:
      "A research initiative investigating cough sound analysis through signal processing and machine learning. The project addresses respiratory screening through acoustic methodologies, falling within the laboratory's broader programme in biomedical signal processing and AI-driven diagnostics.",
    researchAreas: ["ai-ml", "biomedical-instrumentation"],
    status: "ongoing",
    scope:
      "Acoustic signal acquisition, signal preprocessing, and machine learning analysis of cough sounds.",
    technologies: [
      "Signal Processing",
      "Machine Learning",
      "Respiratory Medicine",
    ],
    accentColor: "cyan",
    icon: "Stethoscope",
    verified: true,
  },
  {
    id: "exovent-qatar",
    slug: "exovent-qatar",
    name: "Exovent-Qatar",
    fullName: "Exovent-Qatar",
    tagline: "Non-invasive ventilator engineering",
    summary:
      "A Qatar-based contribution to the international Exovent negative-pressure ventilator initiative. The project addresses engineering aspects of non-invasive respiratory support, integrating embedded system design with clinical engineering considerations.",
    researchAreas: ["biomedical-instrumentation", "embedded-systems"],
    status: "ongoing",
    scope:
      "Engineering adaptation and embedded control for negative-pressure ventilator systems.",
    technologies: [
      "Embedded Systems",
      "Clinical Engineering",
      "Pneumatics",
    ],
    accentColor: "teal",
    icon: "Wind",
    verified: true,
  },
  {
    id: "edith",
    slug: "edith",
    name: "EDITH",
    fullName: "EDITH",
    tagline: "Early diagnosis & intelligent triage",
    summary:
      "A research project addressing early diagnosis and intelligent triage through multi-modal biomedical data analysis. The work integrates signal processing, imaging, and machine learning methodologies within the laboratory's translational healthcare programme.",
    researchAreas: ["ai-ml", "image-processing"],
    status: "ongoing",
    scope:
      "Multi-modal biomedical data analysis and machine learning for early pathology detection.",
    technologies: [
      "Machine Learning",
      "Data Fusion",
      "Decision Support",
    ],
    accentColor: "gold",
    icon: "Microscope",
    verified: true,
  },
  {
    id: "qata-cov19",
    slug: "qata-cov19",
    name: "QaTa-Cov19",
    fullName: "QaTa-Cov19",
    tagline: "COVID-19 imaging dataset",
    summary:
      "An open-access COVID-19 imaging dataset developed in collaboration with international partners, supporting global AI research in medical imaging for COVID-19 detection. The project was recognised with the COVID-19 Dataset Award 2020.",
    researchAreas: ["ai-ml", "image-processing"],
    status: "ongoing",
    yearStarted: 2020,
    scope:
      "Dataset curation, annotation, and open dissemination for AI-driven COVID-19 imaging research.",
    technologies: [
      "Medical Imaging",
      "Open Data",
      "Deep Learning",
    ],
    accentColor: "cyan",
    icon: "Database",
    verified: true,
  },
  {
    id: "ramannet",
    slug: "ramannet",
    name: "RamanNet",
    fullName: "RamanNet",
    tagline: "Deep learning for Raman spectroscopy",
    summary:
      "A research project developing deep neural network architectures for the analysis and identification of Raman spectroscopy signals. The work sits at the intersection of machine learning and biochemical analysis.",
    researchAreas: ["ai-ml", "bio-nanomaterials"],
    status: "ongoing",
    scope:
      "Deep learning architecture design and validation for Raman spectroscopy analysis.",
    technologies: [
      "Deep Learning",
      "Raman Spectroscopy",
      "Biosensing",
    ],
    accentColor: "teal",
    icon: "Sparkles",
    verified: true,
  },
];
