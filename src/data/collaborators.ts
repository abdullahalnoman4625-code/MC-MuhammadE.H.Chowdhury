/**
 * COLLABORATORS DATA — verified
 * Source: https://sites.google.com/view/mchowdhury/research-collaboration
 *
 * All collaborator information extracted from the source site's
 * Research Collaboration page.
 */

export interface Collaborator {
  id: string;
  name: string;
  title?: string;
  institution: string;
  department?: string;
  location: CollaboratorRegion;
  field?: string;
}

export type CollaboratorRegion =
  | "qatar-other"
  | "malaysia"
  | "qatar-university"
  | "qatar-hmc-sidra"
  | "bangladesh"
  | "international";

export const collaboratorRegionLabels: Record<CollaboratorRegion, string> = {
  "qatar-other": "Other Universities in Qatar",
  malaysia: "Universiti Kebangsaan Malaysia (UKM)",
  "qatar-university": "Qatar University",
  "qatar-hmc-sidra": "Hamad Medical Corporation & Sidra, Qatar",
  bangladesh: "Bangladesh",
  international: "International — UK, Finland, Japan, Pakistan, USA",
};

export const collaborators: Collaborator[] = [
  // Qatar — Other Universities
  {
    id: "co-001",
    name: "Prof. Rayaz Malik",
    institution: "Weill Cornell Medicine Qatar",
    location: "qatar-other",
    field: "Medicine",
  },
  {
    id: "co-002",
    name: "Dr. Ioannis Petropoulos",
    institution: "Weill Cornell Medicine Qatar",
    location: "qatar-other",
    field: "Medicine",
  },
  {
    id: "co-003",
    name: "Dr. Tanvir Alam",
    title: "Assistant Professor",
    institution: "Hamad Bin Khalifa University",
    location: "qatar-other",
    field: "Computational Biology",
  },

  // Malaysia — UKM
  {
    id: "co-004",
    name: "Prof. Mamun Bin Ibne Reaz",
    institution: "Universiti Kebangsaan Malaysia (UKM)",
    location: "malaysia",
    field: "Electrical Engineering",
  },
  {
    id: "co-005",
    name: "Prof. Mohammad Tariqul Islam",
    institution: "Universiti Kebangsaan Malaysia (UKM)",
    location: "malaysia",
    field: "Antenna Engineering",
  },
  {
    id: "co-006",
    name: "Prof. Md. Sawal Ali",
    institution: "Universiti Kebangsaan Malaysia (UKM)",
    location: "malaysia",
    field: "Electrical Engineering",
  },
  {
    id: "co-007",
    name: "Prof. Ahmad Ashrif Bakar",
    institution: "Universiti Kebangsaan Malaysia (UKM)",
    location: "malaysia",
    field: "Electrical Engineering",
  },
  {
    id: "co-008",
    name: "Prof. Mariyam Jameelah",
    institution: "Universiti Kebangsaan Malaysia (UKM)",
    location: "malaysia",
    field: "Electrical Engineering",
  },

  // Qatar University
  {
    id: "co-009",
    name: "Prof. Serkan Kiranyaz",
    title: "Professor of Electrical Engineering",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Electrical Engineering / Signal Processing",
  },
  {
    id: "co-010",
    name: "Dr. Farayi Musharavati",
    title: "Associate Professor of Industrial System Engineering",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Industrial Engineering",
  },
  {
    id: "co-011",
    name: "Dr. Mubarak Bidmos",
    title: "Associate Dean for Academic Affairs, College of Medicine",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Medicine",
  },
  {
    id: "co-012",
    name: "Dr. Susu Zughaier",
    title: "Associate Professor of College of Medicine",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Medicine",
  },
  {
    id: "co-013",
    name: "Dr. Nasser Al-Emadi",
    title: "Associate Vice President for Faculty Affairs",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Engineering Education",
  },
  {
    id: "co-014",
    name: "Dr. Md Anwarul Hasan",
    title: "Associate Professor of Mechanical Engineering",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Mechanical Engineering",
  },
  {
    id: "co-015",
    name: "Dr. Huseyin C. Yalcin",
    title: "Associate Professor of Biomedical Research Centre",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Biomedical Research",
  },
  {
    id: "co-016",
    name: "Prof. Sumaya Al-Maadeed",
    title: "Professor, CSE",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Computer Science & Engineering",
  },
  {
    id: "co-017",
    name: "Dr. Arslan Ayari",
    title: "Assistant Professor, College of Engineering",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Engineering",
  },
  {
    id: "co-018",
    name: "Prof. Farid Touati",
    title: "Professor of Electrical Engineering",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Electrical Engineering",
  },
  {
    id: "co-019",
    name: "Prof. Ridha Hamila",
    title: "Professor of Electrical Engineering",
    institution: "Qatar University",
    location: "qatar-university",
    field: "Electrical Engineering",
  },

  // HMC & Sidra
  {
    id: "co-020",
    name: "Dr. Tareq O Abbas",
    title: "Pediatric Urology",
    institution: "Sidra Medicine",
    location: "qatar-hmc-sidra",
    field: "Pediatric Urology",
  },
  {
    id: "co-021",
    name: "Dr. Ahmed Mounir Elsayed",
    title: "Orthopedic Division",
    institution: "Hamad General Hospital (HMC)",
    location: "qatar-hmc-sidra",
    field: "Orthopedics",
  },
  {
    id: "co-022",
    name: "Dr. Rashad Alfkey",
    title: "MD, PhD, FACS — Assistant Professor of Surgery",
    institution: "Hamad Medical Corporation (HMC)",
    location: "qatar-hmc-sidra",
    field: "Surgery",
  },
  {
    id: "co-023",
    name: "Dr. Mohammed Alhatou",
    title: "Head of Neurology division, Al Khor Hospital",
    institution: "Hamad Medical Corporation (HMC)",
    location: "qatar-hmc-sidra",
    field: "Neurology",
  },
  {
    id: "co-024",
    name: "Dr. Tahir Hamid",
    institution: "Hamad Medical Corporation (HMC)",
    location: "qatar-hmc-sidra",
  },
  {
    id: "co-025",
    name: "Prof. Guillaume Alinier",
    institution: "Hamad Medical Corporation (HMC)",
    location: "qatar-hmc-sidra",
  },
  {
    id: "co-026",
    name: "Dr. Rashid Mazhar",
    institution: "Hamad Medical Corporation (HMC)",
    location: "qatar-hmc-sidra",
  },

  // Bangladesh
  {
    id: "co-027",
    name: "Dr. Mohammad Abdul Kadir",
    institution: "University of Dhaka",
    location: "bangladesh",
  },
  {
    id: "co-028",
    name: "Prof. M. Sohel Rahman",
    institution: "Bangladesh University of Engineering and Technology (BUET)",
    location: "bangladesh",
  },
  {
    id: "co-029",
    name: "Dr. Zaid Bin Mahbub",
    institution: "North South University",
    location: "bangladesh",
  },
  {
    id: "co-030",
    name: "Dr. Mohammad Monir Uddin",
    institution: "North South University",
    location: "bangladesh",
  },
  {
    id: "co-031",
    name: "Prof. Dr. Rumana Habib",
    title: "MBBS, FCPS (Neurology) — Neurology Specialist",
    institution: "Birdem General Hospital & Ibrahim Medical College",
    location: "bangladesh",
    field: "Neurology",
  },
  {
    id: "co-032",
    name: "Dr. Md Munjure Mowla",
    institution: "Rajshahi University of Engineering and Technology",
    location: "bangladesh",
  },
  {
    id: "co-033",
    name: "Prof. Dr. M Shamim Kaiser",
    institution: "Institute of Information Technology, Jahangirnagar University",
    location: "bangladesh",
    field: "Information Technology / AI",
  },

  // International
  {
    id: "co-034",
    name: "Dr. Erfan Zal Nezhad",
    institution: "UTSA, San Antonio, USA",
    location: "international",
  },
  {
    id: "co-035",
    name: "Dr. Mufti Mahmud",
    institution: "Nottingham Trent University, UK",
    location: "international",
    field: "Computer Science / AI",
  },
  {
    id: "co-036",
    name: "Prof. Syoji Kobashi",
    institution: "University of Hyogo, Japan",
    location: "international",
    field: "Biomedical Engineering",
  },
  {
    id: "co-037",
    name: "Dr. Karen Mullinger",
    institution: "University of Nottingham, UK",
    location: "international",
    field: "Neuroimaging",
  },
  {
    id: "co-038",
    name: "Prof. Moncef Gabbouj",
    institution: "Tampere University, Finland",
    location: "international",
    field: "Signal Processing",
  },
  {
    id: "co-039",
    name: "Prof. Richard Bowtell",
    institution: "University of Nottingham, UK",
    location: "international",
    field: "Physics / Neuroimaging",
  },
  {
    id: "co-040",
    name: "Dr. Ali Roula",
    institution: "University of New South Wales",
    location: "international",
    field: "Biomedical Engineering",
  },
  {
    id: "co-041",
    name: "Dr. Salman Khan",
    institution: "University of Peshawar, Pakistan",
    location: "international",
  },
];

export const collaboratorStats = {
  total: collaborators.length,
  byRegion: (
    Object.keys(collaboratorRegionLabels) as CollaboratorRegion[]
  ).map((region) => ({
    region,
    label: collaboratorRegionLabels[region],
    count: collaborators.filter((c) => c.location === region).length,
  })),
};
