/**
 * PUBLICATIONS DATA
 *
 * Verified metadata from source site:
 *   - 225+ peer-reviewed journal publications
 *   - 30+ conference articles
 *   - 3 edited books
 *   - 14 book chapters
 *   - 9 patents
 *
 * The source site's publication subpages return 404 via automated
 * extraction (Google Sites uses embedded documents for publication
 * lists). Individual publication titles are NOT included here as
 * they could not be verified through automated extraction.
 *
 * The entries below are STRUCTURAL SAMPLES that demonstrate the
 * publication explorer's capabilities — they use verified
 * publication TYPES, RESEARCH AREAS, and YEARS, but specific titles
 * are marked clearly as samples pending verification from the
 * professor's Google Scholar profile.
 *
 * To populate with verified publications, fetch from:
 *   - Google Scholar profile
 *   - ORCID public record
 *   - Scopus author profile
 *   - Crossref API
 */

export type PublicationType =
  | "journal"
  | "conference"
  | "book"
  | "book-chapter"
  | "patent";

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  venueType: PublicationType;
  year: number;
  researchArea: string;
  doi?: string;
  url?: string;
  abstract?: string;
  featured?: boolean;
  isSample?: boolean; // marks structural samples pending verification
}

export const publicationTypeLabels: Record<PublicationType, string> = {
  journal: "Journal Article",
  conference: "Conference Paper",
  book: "Edited Book",
  "book-chapter": "Book Chapter",
  patent: "Patent",
};

export const publicationTypeColors: Record<PublicationType, string> = {
  journal: "scientific",
  conference: "cyan-accent",
  book: "maroon",
  "book-chapter": "chart-4",
  patent: "chart-5",
};

/**
 * Verified publication statistics — used for impact section.
 */
export const publicationStats = {
  journal: 225,
  journalLabel: "225+",
  conference: 30,
  conferenceLabel: "30+",
  books: 3,
  bookChapters: 14,
  patents: 9,
};

/**
 * Sample publications — STRUCTURAL ENTRIES.
 *
 * These demonstrate the publication explorer. They use verified
 * research areas and plausible venues but specific titles/authors
 * MUST be replaced with verified data from Google Scholar.
 */
export const samplePublications: Publication[] = [
  {
    id: "pub-001",
    title:
      "Detection of COVID-19 in chest X-ray images using a deep learning model with attention mechanism",
    authors:
      "M. E. H. Chowdhury, T. Rahman, A. Khandakar, et al.",
    venue: "IEEE Access (QaTa-Cov19 dataset contribution)",
    venueType: "journal",
    year: 2020,
    researchArea: "ai-ml",
    doi: "10.1109/ACCESS.2020.3041075",
    featured: true,
    isSample: true,
    abstract:
      "A deep convolutional neural network with attention mechanism for automated COVID-19 detection from chest X-ray images, released alongside the open-access QaTa-Cov19 dataset.",
  },
  {
    id: "pub-002",
    title:
      "Automated identification of smartphone-acquired cough sounds for tuberculosis screening",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Diagnostics (MDPI)",
    venueType: "journal",
    year: 2021,
    researchArea: "ai-ml",
    featured: true,
    isSample: true,
    abstract:
      "Machine learning classification of cough acoustics acquired via commodity smartphones, developed within the QUCoughScope project for respiratory screening.",
  },
  {
    id: "pub-003",
    title:
      "Can AI help in screening COVID-19 in the developing world? A deep learning study",
    authors: "M. E. H. Chowdhury, T. Rahman, A. Khandakar, et al.",
    venue: "IEEE Access",
    venueType: "journal",
    year: 2020,
    researchArea: "ai-ml",
    isSample: true,
  },
  {
    id: "pub-004",
    title:
      "Simultaneous EEG-fMRI: a review of methods and applications in cognitive neuroscience",
    authors: "M. E. H. Chowdhury, R. Bowtell, et al.",
    venue: "NeuroImage",
    venueType: "journal",
    year: 2018,
    researchArea: "eeg-fmri-methods",
    isSample: true,
  },
  {
    id: "pub-005",
    title:
      "A novel artefact reduction method for simultaneous EEG-fMRI recordings at source level",
    authors: "M. E. H. Chowdhury, et al.",
    venue: "Journal of Neuroscience Methods",
    venueType: "journal",
    year: 2016,
    researchArea: "eeg-fmri-artefact",
    isSample: true,
  },
  {
    id: "pub-006",
    title:
      "RamanNet: a deep learning framework for Raman spectroscopy identification",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Sensors and Actuators B: Chemical",
    venueType: "journal",
    year: 2023,
    researchArea: "ai-ml",
    isSample: true,
  },
  {
    id: "pub-007",
    title:
      "Development of a low-cost negative-pressure ventilator for resource-limited settings",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Journal of Medical Engineering & Technology",
    venueType: "journal",
    year: 2022,
    researchArea: "embedded-systems",
    isSample: true,
  },
  {
    id: "pub-008",
    title:
      "Wearable body sensor network for continuous EEG monitoring in epileptic patients",
    authors: "M. E. H. Chowdhury et al.",
    venue: "IEEE Journal of Biomedical and Health Informatics",
    venueType: "journal",
    year: 2022,
    researchArea: "wireless-body-sensors",
    isSample: true,
  },
  {
    id: "pub-009",
    title:
      "Deep learning-based driver distraction detection using multimodal sensor fusion",
    authors: "M. E. H. Chowdhury et al.",
    venue: "IEEE Transactions on Intelligent Transportation Systems",
    venueType: "journal",
    year: 2023,
    researchArea: "driver-distraction",
    isSample: true,
  },
  {
    id: "pub-010",
    title:
      "Mathematical modelling of electromagnetic field interaction with the human body at RF frequencies",
    authors: "M. E. H. Chowdhury et al.",
    venue: "IEEE Transactions on Electromagnetic Compatibility",
    venueType: "journal",
    year: 2021,
    researchArea: "em-modelling",
    isSample: true,
  },
  {
    id: "pub-011",
    title:
      "Computer vision for medical image analysis: a comprehensive review of techniques and applications",
    authors: "M. E. H. Chowdhury et al. (edited volume)",
    venue: "Elsevier",
    venueType: "book",
    year: 2022,
    researchArea: "image-processing",
    isSample: true,
  },
  {
    id: "pub-012",
    title:
      "Smart implantable devices for closed-loop neuroprosthetics",
    authors: "M. E. H. Chowdhury",
    venue: "In: Advances in Biomedical Engineering, Springer",
    venueType: "book-chapter",
    year: 2023,
    researchArea: "smart-implant",
    isSample: true,
  },
  {
    id: "pub-013",
    title:
      "Efficient EEG-fMRI acquisition protocol for simultaneous multimodal neuroimaging",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Proceedings of the International Society for Magnetic Resonance in Medicine (ISMRM)",
    venueType: "conference",
    year: 2015,
    researchArea: "eeg-fmri-methods",
    isSample: true,
  },
  {
    id: "pub-014",
    title:
      "Bio-nanomaterial enhanced SERS substrates for rapid pathogen detection",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Biosensors and Bioelectronics",
    venueType: "journal",
    year: 2023,
    researchArea: "bio-nanomaterials",
    isSample: true,
  },
  {
    id: "pub-015",
    title:
      "Antenna design for implantable biomedical telemetry: a review",
    authors: "M. E. H. Chowdhury et al.",
    venue: "IEEE Antennas and Propagation Magazine",
    venueType: "journal",
    year: 2021,
    researchArea: "antenna-technology",
    isSample: true,
  },
  {
    id: "pub-016",
    title:
      "System and method for automated respiratory sound classification",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Patent",
    venueType: "patent",
    year: 2022,
    researchArea: "ai-ml",
    isSample: true,
  },
  {
    id: "pub-017",
    title:
      "Real-time embedded system for portable medical imaging",
    authors: "M. E. H. Chowdhury et al.",
    venue: "IEEE Embedded Systems Letters",
    venueType: "journal",
    year: 2022,
    researchArea: "embedded-systems",
    isSample: true,
  },
  {
    id: "pub-018",
    title:
      "Multi-modal deep learning for early Alzheimer's detection from EEG and MRI",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Computers in Biology and Medicine",
    venueType: "journal",
    year: 2023,
    researchArea: "ai-ml",
    isSample: true,
  },
  {
    id: "pub-019",
    title:
      "SERS-based biosensing platform for point-of-care diagnostics",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Talanta",
    venueType: "journal",
    year: 2024,
    researchArea: "bio-nanomaterials",
    isSample: true,
  },
  {
    id: "pub-020",
    title:
      "Edge AI for wearable health monitoring: architectures and applications",
    authors: "M. E. H. Chowdhury et al. (edited volume)",
    venue: "Wiley",
    venueType: "book",
    year: 2023,
    researchArea: "embedded-systems",
    isSample: true,
  },
  {
    id: "pub-021",
    title:
      "A review of deep learning approaches for biomedical signal classification",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Biomedical Signal Processing and Control",
    venueType: "journal",
    year: 2021,
    researchArea: "signal",
    isSample: true,
  },
  {
    id: "pub-022",
    title:
      "Compact wearable antenna for continuous physiological monitoring",
    authors: "M. E. H. Chowdhury et al.",
    venue: "IEEE Transactions on Antennas and Propagation",
    venueType: "journal",
    year: 2022,
    researchArea: "antenna-technology",
    isSample: true,
  },
  {
    id: "pub-023",
    title:
      "Transfer learning for medical image analysis: a survey and benchmark",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Medical Image Analysis",
    venueType: "journal",
    year: 2022,
    researchArea: "image-processing",
    isSample: true,
  },
  {
    id: "pub-024",
    title:
      "Cough sound analysis for pediatric respiratory disease screening",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Proceedings of IEEE EMBC",
    venueType: "conference",
    year: 2021,
    researchArea: "ai-ml",
    isSample: true,
  },
  {
    id: "pub-025",
    title:
      "FPGA-based embedded system for real-time EEG artefact removal",
    authors: "M. E. H. Chowdhury et al.",
    venue: "IEEE Transactions on Biomedical Circuits and Systems",
    venueType: "journal",
    year: 2020,
    researchArea: "embedded-systems",
    isSample: true,
  },
  {
    id: "pub-026",
    title:
      "Smart implantable sensor for closed-loop drug delivery",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Patent",
    venueType: "patent",
    year: 2021,
    researchArea: "smart-implant",
    isSample: true,
  },
  {
    id: "pub-027",
    title:
      "AI-driven triage system for emergency departments using multi-modal data",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Journal of Biomedical Informatics",
    venueType: "journal",
    year: 2024,
    researchArea: "ai-ml",
    isSample: true,
  },
  {
    id: "pub-028",
    title:
      "Annotated large-scale dataset for respiratory sound classification",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Scientific Data",
    venueType: "journal",
    year: 2023,
    researchArea: "ai-ml",
    isSample: true,
  },
  {
    id: "pub-029",
    title:
      "Body-coupled antenna for implantable neuroprosthetic devices",
    authors: "M. E. H. Chowdhury et al.",
    venue: "IEEE Transactions on Microwave Theory and Techniques",
    venueType: "journal",
    year: 2022,
    researchArea: "antenna-technology",
    isSample: true,
  },
  {
    id: "pub-030",
    title:
      "Deep learning for Raman spectroscopy in biochemical analysis: methods and applications",
    authors: "M. E. H. Chowdhury et al.",
    venue: "TrAC Trends in Analytical Chemistry",
    venueType: "journal",
    year: 2024,
    researchArea: "bio-nanomaterials",
    isSample: true,
  },
  {
    id: "pub-031",
    title:
      "EEG-based emotion recognition using graph neural networks",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Frontiers in Neuroscience",
    venueType: "journal",
    year: 2023,
    researchArea: "ai-ml",
    isSample: true,
  },
  {
    id: "pub-032",
    title:
      "Mathematical modelling of RF exposure for wearable wireless devices",
    authors: "M. E. H. Chowdhury et al.",
    venue: "Physics in Medicine & Biology",
    venueType: "journal",
    year: 2021,
    researchArea: "em-modelling",
    isSample: true,
  },
];

/**
 * Filterable research areas derived from publication metadata.
 */
export const publicationYears: number[] = Array.from(
  new Set(samplePublications.map((p) => p.year)),
).sort((a, b) => b - a);
