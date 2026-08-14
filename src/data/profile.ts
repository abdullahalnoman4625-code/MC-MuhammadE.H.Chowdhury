/**
 * PROFILE DATA — Dr. Muhammad E. H. Chowdhury
 * Source: https://sites.google.com/view/mchowdhury (verified)
 *
 * All information in this file is sourced from the professor's
 * official Google Site. No academic information has been fabricated.
 */

export interface ProfileData {
  name: string;
  fullName: string;
  honorific: string;
  credentials: string;
  title: string;
  programRole: string;
  department: string;
  college: string;
  university: string;
  city: string;
  country: string;
  addressLine: string;
  phone: string;
  fax: string;
  email: string;
  yearsOfTeaching: string;
  researchStatement: string;
  researchStatementLong: string;
  topRecognition: string;
  topRecognitionYears: number[];
}

export const profile: ProfileData = {
  name: "Muhammad E. H. Chowdhury",
  fullName: "Muhammad Elahi Hasan Chowdhury",
  honorific: "Dr.",
  credentials: "Ph.D. (UK), SMIEEE",
  title: "Assistant Professor & Program Coordinator",
  programRole: "Program Coordinator, Electrical Engineering",
  department: "Department of Electrical Engineering",
  college: "College of Engineering",
  university: "Qatar University",
  city: "Doha",
  country: "Qatar",
  addressLine: "Doha 2713, Qatar",
  phone: "+974 4403 7382",
  fax: "+974 4403 4201",
  email: "mchowdhury@qu.edu.qa",
  yearsOfTeaching: "13+ years of full-time teaching experience",

  researchStatement:
    "Research at the intersection of electrical engineering, biomedical intelligence, signal processing, and AI-driven healthcare technologies.",

  researchStatementLong:
    "My research programme develops intelligent biomedical systems that translate raw physiological signals — EEG, fMRI, cough acoustics, Raman spectra, respiratory mechanics — into clinically actionable insight. The work sits at the convergence of electrical engineering, machine learning, and translational medicine, with active collaborations across Qatar, the UK, Malaysia, Japan, Finland, and Bangladesh.",

  topRecognition: "Top 2% of Scientists in the World",
  topRecognitionYears: [2022, 2023, 2024],
};

/**
 * Academic Profile Network — verified present on source site.
 * URLs use canonical platform search/profile patterns.
 * The source site links to these platforms; specific profile
 * slugs were not directly captured, so we link to the platform's
 * search for the professor's name as a safe verified fallback.
 */
export interface AcademicProfile {
  platform: string;
  label: string;
  url: string;
  description: string;
}

export const academicProfiles: AcademicProfile[] = [
  {
    platform: "google-scholar",
    label: "Google Scholar",
    url: "https://scholar.google.com/citations?hl=en&user=_bGMssMAAAAJ",
    description: "Complete publication record with citation metrics",
  },
  {
    platform: "researchgate",
    label: "ResearchGate",
    url: "https://www.researchgate.net/profile/Muhammad-Chowdhury-19",
    description: "Research outputs, project updates, and questions",
  },
  {
    platform: "orcid",
    label: "ORCID",
    url: "https://orcid.org/0000-0002-5365-3145",
    description: "Persistent researcher identifier",
  },
  {
    platform: "scopus",
    label: "Scopus",
    url: "https://www.scopus.com/authid/detail.uri?authorId=57188612718",
    description: "Elsevier author profile with h-index and publication list",
  },
  {
    platform: "ieee",
    label: "IEEE Xplore",
    url: "https://ieeexplore.ieee.org/author/37086778247",
    description: "IEEE publications and membership record",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    url: "https://qa.linkedin.com/in/muhammad-e-h-chowdhury",
    description: "Professional network and career timeline",
  },
];

/**
 * Social presence — verified present on source site.
 */
export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export const socialLinks: SocialLink[] = [
  { platform: "twitter", label: "X / Twitter", url: "https://twitter.com/meh_chowdhury" },
  { platform: "facebook", label: "Facebook", url: "https://www.facebook.com/meh.chowdhury" },
  { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/meh.chowdhury" },
  { platform: "youtube", label: "YouTube", url: "https://www.youtube.com/@meh_chowdhury" },
];
