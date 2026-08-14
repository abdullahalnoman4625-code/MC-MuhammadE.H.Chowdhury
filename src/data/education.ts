/**
 * EDUCATION & EXPERIENCE DATA — verified
 * Source: https://sites.google.com/view/mchowdhury (Education + Career Highlights)
 */

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  classification?: string;
  institution: string;
  institutionShort: string;
  location: string;
  country: string;
  period: string;
  startYear: number;
  endYear: number;
  thesisTitle?: string;
  projectTitle?: string;
  current: boolean;
}

export const education: EducationEntry[] = [
  {
    id: "phd",
    degree: "Ph.D. in Biomedical Instrumentation",
    field: "Biomedical Instrumentation",
    institution: "Sir Peter Mansfield Imaging Centre, University of Nottingham",
    institutionShort: "University of Nottingham, UK",
    location: "Nottingham",
    country: "United Kingdom",
    period: "2010 – 2014",
    startYear: 2010,
    endYear: 2014,
    thesisTitle:
      "Simultaneous EEG-fMRI: Novel methods for EEG artefacts reduction at Source",
    current: false,
  },
  {
    id: "msc",
    degree: "M.Sc. in Engineering",
    field: "Applied Physics, Electronics & Communication Engineering",
    classification: "First class 2nd",
    institution:
      "Department of Applied Physics, Electronics & Communication Engineering, University of Dhaka",
    institutionShort: "University of Dhaka, Bangladesh",
    location: "Dhaka",
    country: "Bangladesh",
    period: "2006 – 2007",
    startYear: 2006,
    endYear: 2007,
    thesisTitle: "A proposed interleaved EPI technique for high resolution fMRI",
    current: false,
  },
  {
    id: "bsc",
    degree: "B.Sc. (Hons.) in Engineering",
    field: "Applied Physics, Electronics & Communication Engineering",
    classification: "First class 1st with historical record marks",
    institution:
      "Department of Applied Physics, Electronics & Communication Engineering, University of Dhaka",
    institutionShort: "University of Dhaka, Bangladesh",
    location: "Dhaka",
    country: "Bangladesh",
    period: "1999 – 2006",
    startYear: 1999,
    endYear: 2006,
    projectTitle:
      "Design and study of a super capacitor based uninterruptible power supply",
    current: false,
  },
];

export interface ExperienceEntry {
  id: string;
  position: string;
  institution: string;
  institutionShort: string;
  department?: string;
  location: string;
  country: string;
  period: string;
  startYear: number;
  endYear?: number;
  responsibilities: string[];
  researchFocus: string[];
  current: boolean;
  type: "academic" | "postdoc" | "phd" | "lecturer";
}

export const experience: ExperienceEntry[] = [
  {
    id: "qu-current",
    position: "Assistant Professor & Program Coordinator (Electrical Engineering)",
    institution: "Qatar University",
    institutionShort: "Qatar University",
    department: "Department of Electrical Engineering, College of Engineering",
    location: "Doha",
    country: "Qatar",
    period: "Present",
    startYear: 2018,
    responsibilities: [
      "Program Coordinator for the Electrical Engineering programme",
      "Leading research in biomedical instrumentation, AI, and signal processing",
      "Supervising PhD, M.Sc., and undergraduate research projects",
      "Teaching across electrical engineering and biomedical engineering topics",
    ],
    researchFocus: [
      "Biomedical instrumentation and AI-driven diagnostics",
      "EEG-fMRI methods and neuroimaging",
      "Wearable sensors and smart healthcare systems",
    ],
    current: true,
    type: "academic",
  },
  {
    id: "nottingham-postdoc",
    position: "Post-doctoral Research Fellow",
    institution: "Sir Peter Mansfield Imaging Centre, School of Physics and Astronomy, University of Nottingham",
    institutionShort: "University of Nottingham, UK",
    department: "School of Physics and Astronomy",
    location: "Nottingham",
    country: "United Kingdom",
    period: "2014 – 2018",
    startYear: 2014,
    endYear: 2018,
    responsibilities: [
      "Post-doctoral research in simultaneous EEG-fMRI methodologies",
      "Development of artefact correction techniques for multimodal neuroimaging",
      "Collaboration with the Sir Peter Mansfield Imaging Centre research group",
    ],
    researchFocus: [
      "EEG-fMRI artefact reduction",
      "Neuroimaging methods development",
      "Biomedical signal processing",
    ],
    current: false,
    type: "postdoc",
  },
  {
    id: "nottingham-phd",
    position: "Ph.D. Researcher — Commonwealth PhD Scholar",
    institution: "Sir Peter Mansfield Imaging Centre, University of Nottingham",
    institutionShort: "University of Nottingham, UK",
    department: "School of Physics and Astronomy",
    location: "Nottingham",
    country: "United Kingdom",
    period: "2010 – 2014",
    startYear: 2010,
    endYear: 2014,
    responsibilities: [
      "Doctoral research on simultaneous EEG-fMRI artefact reduction",
      "Awarded the prestigious Commonwealth PhD Scholarship UK (2010)",
      "Thesis: novel methods for EEG artefact reduction at source",
    ],
    researchFocus: [
      "EEG-fMRI",
      "Signal processing",
      "Neuroimaging",
    ],
    current: false,
    type: "phd",
  },
  {
    id: "dhaka-ap",
    position: "Assistant Professor",
    institution:
      "Department of Applied Physics, Electronics & Communication Engineering (later EEE), University of Dhaka",
    institutionShort: "University of Dhaka, Bangladesh",
    department: "Applied Physics, Electronics & Communication Engineering",
    location: "Dhaka",
    country: "Bangladesh",
    period: "2007 – 2010",
    startYear: 2007,
    endYear: 2010,
    responsibilities: [
      "Teaching and research in applied physics, electronics, and communication engineering",
      "Department later renamed to Electrical and Electronic Engineering (EEE)",
    ],
    researchFocus: [
      "fMRI acquisition techniques",
      "Electronics and communication engineering education",
    ],
    current: false,
    type: "academic",
  },
  {
    id: "ulab-lecturer",
    position: "Lecturer",
    institution:
      "Department of Electronics and Telecommunication Engineering (ETE), University of Liberal Arts Bangladesh",
    institutionShort: "ULAB, Bangladesh",
    department: "Electronics and Telecommunication Engineering",
    location: "Dhaka",
    country: "Bangladesh",
    period: "2006 – 2007",
    startYear: 2006,
    endYear: 2007,
    responsibilities: [
      "Teaching electronics and telecommunication engineering courses",
      "Early-career academic foundation in engineering education",
    ],
    researchFocus: [
      "Telecommunication engineering",
      "Electronics education",
    ],
    current: false,
    type: "lecturer",
  },
];

/**
 * Combined academic timeline — used by the timeline component.
 */
export interface TimelineEntry {
  id: string;
  year: number;
  endYear?: number;
  type: "education" | "position" | "award" | "milestone";
  title: string;
  subtitle: string;
  location: string;
  description?: string;
  highlight?: boolean;
}

export const academicTimeline: TimelineEntry[] = [
  {
    id: "t1",
    year: 1999,
    endYear: 2006,
    type: "education",
    title: "B.Sc. Engineering — First class 1st (historical record marks)",
    subtitle: "University of Dhaka, Bangladesh",
    location: "Dhaka, Bangladesh",
    description:
      "Applied Physics, Electronics & Communication Engineering. Project: super capacitor based UPS.",
  },
  {
    id: "t2",
    year: 2006,
    endYear: 2007,
    type: "position",
    title: "Lecturer, Electronics & Telecommunication Engineering",
    subtitle: "University of Liberal Arts Bangladesh",
    location: "Dhaka, Bangladesh",
  },
  {
    id: "t3",
    year: 2006,
    endYear: 2007,
    type: "education",
    title: "M.Sc. Engineering — First class 2nd",
    subtitle: "University of Dhaka, Bangladesh",
    location: "Dhaka, Bangladesh",
    description: "Thesis: interleaved EPI technique for high resolution fMRI.",
  },
  {
    id: "t4",
    year: 2007,
    endYear: 2010,
    type: "position",
    title: "Assistant Professor, APECE (later EEE)",
    subtitle: "University of Dhaka, Bangladesh",
    location: "Dhaka, Bangladesh",
  },
  {
    id: "t5",
    year: 2010,
    type: "award",
    title: "Commonwealth PhD Scholarship UK",
    subtitle: "Prestigious and highly competitive award",
    location: "United Kingdom",
    highlight: true,
  },
  {
    id: "t6",
    year: 2010,
    endYear: 2014,
    type: "education",
    title: "Ph.D. in Biomedical Instrumentation",
    subtitle: "University of Nottingham, UK",
    location: "Nottingham, UK",
    description:
      "Sir Peter Mansfield Imaging Centre. Thesis: simultaneous EEG-fMRI artefact reduction at source.",
  },
  {
    id: "t7",
    year: 2014,
    endYear: 2018,
    type: "position",
    title: "Post-doctoral Research Fellow",
    subtitle: "Sir Peter Mansfield Imaging Centre, University of Nottingham",
    location: "Nottingham, UK",
  },
  {
    id: "t8",
    year: 2018,
    type: "position",
    title: "Assistant Professor & Program Coordinator, EE",
    subtitle: "Qatar University, College of Engineering",
    location: "Doha, Qatar",
    description:
      "Current position. Leading research in biomedical instrumentation, AI, and signal processing.",
    highlight: true,
  },
  {
    id: "t9",
    year: 2022,
    type: "award",
    title: "Top 2% of Scientists in the World",
    subtitle: "Stanford / Elsevier list — first recognition",
    location: "Global",
    highlight: true,
  },
  {
    id: "t10",
    year: 2023,
    type: "award",
    title: "Top 2% of Scientists in the World — Second consecutive year",
    subtitle: "Stanford / Elsevier list",
    location: "Global",
  },
  {
    id: "t11",
    year: 2024,
    type: "award",
    title: "Top 2% of Scientists in the World — Third consecutive year",
    subtitle: "Stanford / Elsevier list",
    location: "Global",
  },
];
