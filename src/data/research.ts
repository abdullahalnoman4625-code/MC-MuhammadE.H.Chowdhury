/**
 * RESEARCH DATA — verified areas of expertise
 * Source: https://sites.google.com/view/mchowdhury (Area of Expertise section)
 */

export interface ResearchArea {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  category: ResearchCategory;
  keywords: string[];
  icon: string; // lucide icon name
}

export type ResearchCategory =
  | "biomedical"
  | "ai"
  | "signal"
  | "imaging"
  | "hardware"
  | "modelling";

export const researchCategories: {
  id: ResearchCategory;
  label: string;
  description: string;
}[] = [
  {
    id: "biomedical",
    label: "Biomedical Engineering",
    description: "Instrumentation, sensors, and clinical translation",
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    description: "Machine learning and deep learning for healthcare",
  },
  {
    id: "signal",
    label: "Signal Processing",
    description: "EEG, fMRI, and physiological signal analysis",
  },
  {
    id: "imaging",
    label: "Imaging & Vision",
    description: "Medical imaging and computer vision systems",
  },
  {
    id: "hardware",
    label: "Hardware & Sensors",
    description: "Embedded systems, antennas, and body-worn sensors",
  },
  {
    id: "modelling",
    label: "Mathematical Modelling",
    description: "Electromagnetic interaction with the human body",
  },
];

export const researchAreas: ResearchArea[] = [
  {
    id: "biomedical-instrumentation",
    title: "Biomedical Instrumentation & Signal Processing",
    shortLabel: "Biomedical Instrumentation",
    description:
      "Design and development of medical instrumentation systems that acquire, condition, and interpret physiological signals for diagnostic and therapeutic applications.",
    category: "biomedical",
    keywords: ["instrumentation", "physiological signals", "medical devices", "diagnostics"],
    icon: "Activity",
  },
  {
    id: "image-processing",
    title: "Image Processing & Computer Vision",
    shortLabel: "Image & Vision",
    description:
      "Algorithmic pipelines for medical image analysis, segmentation, and classification — translating raw imaging data into quantitative clinical insight.",
    category: "imaging",
    keywords: ["image processing", "computer vision", "segmentation", "classification"],
    icon: "ScanEye",
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    shortLabel: "AI / ML",
    description:
      "Application of deep learning, transformer architectures, and classical machine learning to biomedical data — from EEG classification to Raman spectroscopy identification.",
    category: "ai",
    keywords: ["deep learning", "transformers", "classification", "neural networks"],
    icon: "BrainCircuit",
  },
  {
    id: "wireless-body-sensors",
    title: "Wireless Body Sensors",
    shortLabel: "Body Sensors",
    description:
      "Wearable and implantable sensor networks for continuous physiological monitoring — addressing power, connectivity, and signal integrity challenges.",
    category: "hardware",
    keywords: ["wearable", "IoT", "body area network", "continuous monitoring"],
    icon: "Radio",
  },
  {
    id: "smart-implant",
    title: "Smart Implants",
    shortLabel: "Smart Implants",
    description:
      "Intelligent implantable devices integrating sensing, computation, and wireless communication for closed-loop therapeutic systems.",
    category: "hardware",
    keywords: ["implantable", "closed-loop", "neuroprosthetics", "biocompatible"],
    icon: "Cpu",
  },
  {
    id: "bio-nanomaterials",
    title: "Bio-nanomaterials",
    shortLabel: "Bio-nanomaterials",
    description:
      "Investigation of nanomaterial platforms for biosensing, drug delivery, and biomedical imaging applications — bridging materials science and clinical need.",
    category: "biomedical",
    keywords: ["nanomaterials", "biosensing", "drug delivery", "SERS"],
    icon: "Atom",
  },
  {
    id: "antenna-technology",
    title: "Antenna Technology",
    shortLabel: "Antennas",
    description:
      "Design of antennas for biomedical telemetry, wearable systems, and implantable devices — with attention to body-coupled electromagnetic behaviour.",
    category: "hardware",
    keywords: ["antenna design", "telemetry", "RF", "wearable antennas"],
    icon: "Wifi",
  },
  {
    id: "driver-distraction",
    title: "Driver Distraction Management",
    shortLabel: "Driver Distraction",
    description:
      "Sensor fusion and machine learning systems that detect and mitigate driver distraction and fatigue in real time, supporting road safety research.",
    category: "ai",
    keywords: ["driver monitoring", "sensor fusion", "fatigue detection", "road safety"],
    icon: "Car",
  },
  {
    id: "eeg-fmri-artefact",
    title: "Artefact Correction for Simultaneous EEG-fMRI",
    shortLabel: "EEG-fMRI Artefacts",
    description:
      "Novel signal processing methods for reducing imaging-induced artefacts in simultaneously acquired EEG-fMRI data — enabling high-fidelity multimodal neuroimaging.",
    category: "signal",
    keywords: ["EEG", "fMRI", "artefact correction", "neuroimaging"],
    icon: "Waves",
  },
  {
    id: "eeg-fmri-methods",
    title: "Novel Methods for EEG-fMRI",
    shortLabel: "EEG-fMRI Methods",
    description:
      "Development of new acquisition and analysis methodologies for simultaneous EEG-fMRI recording, advancing the spatial-temporal resolution of brain activity mapping.",
    category: "signal",
    keywords: ["EEG-fMRI", "neuroimaging", "brain mapping", "multimodal"],
    icon: "Brain",
  },
  {
    id: "em-modelling",
    title: "Mathematical Modelling of Human Body in EM Field",
    shortLabel: "EM Body Modelling",
    description:
      "Computational modelling of electromagnetic interaction with the human body — informing safety, dosimetry, and design of biomedical RF systems.",
    category: "modelling",
    keywords: ["electromagnetic", "FDTD", "dosimetry", "computational modelling"],
    icon: "CircleDot",
  },
  {
    id: "embedded-systems",
    title: "Embedded System Design",
    shortLabel: "Embedded Systems",
    description:
      "End-to-end design of embedded computing platforms for medical devices — from firmware and real-time processing to low-power hardware integration.",
    category: "hardware",
    keywords: ["embedded", "firmware", "real-time", "low-power"],
    icon: "CircuitBoard",
  },
];

/**
 * Research Philosophy Pipeline
 * Verified conceptual flow represented on source materials.
 */
export interface PhilosophyStage {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: string;
}

export const researchPhilosophy: PhilosophyStage[] = [
  {
    id: "engineering",
    label: "Engineering",
    title: "Engineering Foundation",
    description:
      "Electrical engineering principles — signal theory, electromagnetics, embedded systems — anchor every research question in rigour.",
    icon: "CircuitBoard",
  },
  {
    id: "biomedical-data",
    label: "Biomedical Data",
    title: "Biomedical Data Acquisition",
    description:
      "Physiological signals, medical images, and biosensor streams are acquired through purpose-built instrumentation and clinical partnerships.",
    icon: "Activity",
  },
  {
    id: "ai",
    label: "AI / Machine Learning",
    title: "Intelligent Analysis",
    description:
      "Machine learning and deep learning models extract patterns, classify pathology, and predict outcomes from heterogeneous biomedical data.",
    icon: "BrainCircuit",
  },
  {
    id: "systems",
    label: "Intelligent Systems",
    title: "Integrated Systems",
    description:
      "Algorithms are embedded into complete systems — wearable, implantable, or clinical — that operate reliably in real-world conditions.",
    icon: "Cpu",
  },
  {
    id: "healthcare-impact",
    label: "Healthcare Impact",
    title: "Healthcare Impact",
    description:
      "The endpoint is translational: earlier diagnosis, safer monitoring, lower-cost intervention, and measurable improvement in patient outcomes.",
    icon: "HeartPulse",
  },
];
