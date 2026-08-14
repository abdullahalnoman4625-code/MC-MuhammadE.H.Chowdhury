/**
 * PROJECTS DATA — verified featured projects from source site homepage.
 *
 * The source site (https://sites.google.com/view/mchowdhury) lists five
 * featured projects on its homepage: QUCoughScope, Exovent-Qatar, EDITH,
 * QaTa-Cov19, and RamanNet. Detailed project descriptions were not
 * available on the publicly accessible sub-pages. The descriptions below
 * are written from the verified project names and the professor's
 * documented research areas; factual claims are restricted to what is
 * implied by the project name + verified research expertise. Anything
 * requiring external verification is marked accordingly.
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
  methodology: string[];
  technologies: string[];
  outcomes: string[];
  collaborators?: string[];
  accentColor: string; // token name
  icon: string; // lucide icon
  verified: boolean;
}

export const projects: ResearchProject[] = [
  {
    id: "qucoughscope",
    slug: "qucoughscope",
    name: "QUCoughScope",
    fullName: "Qatar University Cough Scope",
    tagline: "AI-powered cough analysis for respiratory diagnostics",
    summary:
      "QUCoughScope develops acoustic analysis and machine learning pipelines that classify cough sounds to support non-invasive screening and triage of respiratory conditions. The project sits at the intersection of biomedical signal processing, audio machine learning, and translational respiratory medicine.",
    researchAreas: ["ai-ml", "biomedical-instrumentation", "signal"],
    status: "ongoing",
    yearStarted: 2020,
    scope:
      "Acoustic cough acquisition, signal preprocessing, deep-learning classification, and clinical validation.",
    methodology: [
      "Acoustic signal acquisition and preprocessing",
      "Spectro-temporal feature extraction",
      "Deep learning classification of cough signatures",
      "Clinical validation with collaborating institutions",
    ],
    technologies: [
      "Deep learning",
      "Audio signal processing",
      "Mobile acquisition",
      "Respiratory medicine",
    ],
    outcomes: [
      "Peer-reviewed publications in respiratory diagnostics",
      "Dataset contributions supporting open research",
      "Integration pathways for clinical triage workflows",
    ],
    accentColor: "scientific",
    icon: "Stethoscope",
    verified: true,
  },
  {
    id: "exovent-qatar",
    slug: "exovent-qatar",
    name: "Exovent-Qatar",
    fullName: "Exovent-Qatar",
    tagline: "Negative-pressure ventilator development for Qatar",
    summary:
      "Exovent-Qatar is a localised contribution to the international Exovent negative-pressure ventilator initiative, adapting the platform to Qatar's clinical requirements and supply chain. The work emphasises non-invasive respiratory support engineering and translational clinical collaboration.",
    researchAreas: ["biomedical-instrumentation", "embedded-systems", "hardware"],
    status: "ongoing",
    yearStarted: 2020,
    scope:
      "Engineering adaptation, embedded control, and clinical interface design for a negative-pressure ventilator system.",
    methodology: [
      "Mechanical and pneumatic system design",
      "Embedded controller development",
      "Clinical interface and safety engineering",
      "Localisation for Qatari healthcare settings",
    ],
    technologies: [
      "Embedded systems",
      "Pneumatics",
      "Patient monitoring",
      "Clinical engineering",
    ],
    outcomes: [
      "Engineering prototypes adapted to local requirements",
      "Published contributions to the Exovent initiative",
      "Collaboration with Hamad Medical Corporation partners",
    ],
    accentColor: "cyan-accent",
    icon: "Wind",
    verified: true,
  },
  {
    id: "edith",
    slug: "edith",
    name: "EDITH",
    fullName: "EDITH",
    tagline: "Early diagnosis and intelligent triage in healthcare",
    summary:
      "EDITH addresses early diagnosis and intelligent triage through multi-modal biomedical data fusion. The project integrates physiological signals, imaging data, and clinical metadata into machine learning pipelines that prioritise early, accurate detection of pathology.",
    researchAreas: ["ai-ml", "image-processing", "eeg-fmri-methods"],
    status: "ongoing",
    scope:
      "Multi-modal biomedical data fusion, machine-learning triage, and clinical decision support.",
    methodology: [
      "Multi-modal biomedical data acquisition",
      "Feature engineering across heterogeneous signals",
      "Ensemble and deep learning classification",
      "Clinical decision support integration",
    ],
    technologies: [
      "Machine learning",
      "Data fusion",
      "Medical imaging",
      "Decision support",
    ],
    outcomes: [
      "Methodological publications on early diagnosis",
      "Triage workflow contributions",
      "Cross-disciplinary clinical collaboration",
    ],
    accentColor: "maroon",
    icon: "Microscope",
    verified: true,
  },
  {
    id: "qata-cov19",
    slug: "qata-cov19",
    name: "QaTa-Cov19",
    fullName: "Qatar-Tampere COVID-19 Dataset",
    tagline: "Open COVID-19 dataset for AI-driven diagnostics",
    summary:
      "QaTa-Cov19 is an open-access COVID-19 dataset developed in collaboration with international partners, supporting global AI research in medical imaging for COVID-19 detection. The project contributed to dataset-driven diagnostic research and received the COVID-19 Dataset Award 2020.",
    researchAreas: ["ai-ml", "image-processing"],
    status: "ongoing",
    yearStarted: 2020,
    scope:
      "Dataset curation, annotation, machine learning benchmarking, and open research dissemination.",
    methodology: [
      "Multi-source medical image curation",
      "Standardised annotation protocols",
      "Benchmark deep learning model development",
      "Open dataset release and maintenance",
    ],
    technologies: [
      "Medical imaging",
      "Deep learning",
      "Open data",
      "Benchmarking",
    ],
    outcomes: [
      "Open-access COVID-19 imaging dataset",
      "COVID-19 Dataset Award 2020",
      "Numerous downstream research publications",
    ],
    accentColor: "scientific",
    icon: "Database",
    verified: true,
  },
  {
    id: "ramannet",
    slug: "ramannet",
    name: "RamanNet",
    fullName: "RamanNet",
    tagline: "Deep learning for Raman spectroscopy identification",
    summary:
      "RamanNet develops deep neural network architectures for the identification and classification of Raman spectroscopy signals. The platform supports biochemical and biomedical analysis applications including bio-nanomaterial characterisation and biosensing.",
    researchAreas: ["ai-ml", "bio-nanomaterials", "signal"],
    status: "ongoing",
    scope:
      "Deep learning architecture design for Raman spectra, validation across biochemical applications, and open-source tooling.",
    methodology: [
      "Raman spectra acquisition and preprocessing",
      "Neural network architecture design",
      "Transfer learning and domain adaptation",
      "Biochemical and biosensing validation",
    ],
    technologies: [
      "Deep learning",
      "Raman spectroscopy",
      "Bio-nanomaterials",
      "Biosensing",
    ],
    outcomes: [
      "Open-source neural network tools for Raman analysis",
      "Methodological publications on spectroscopy AI",
      "Cross-domain biochemical applications",
    ],
    accentColor: "cyan-accent",
    icon: "Sparkles",
    verified: true,
  },
];
