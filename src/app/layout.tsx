import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { profile } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-serif-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

const siteUrl = "https://mehchowdhury.qu.edu.qa";
const ogImage = `${siteUrl}/og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.title} | ${profile.university}`,
    template: `%s — ${profile.name} | ${profile.university}`,
  },
  description: profile.researchStatement,
  keywords: [
    profile.name,
    "Muhammad E. H. Chowdhury",
    "Qatar University",
    "Electrical Engineering",
    "Biomedical Engineering",
    "Biomedical Instrumentation",
    "Artificial Intelligence",
    "Machine Learning",
    "Signal Processing",
    "EEG-fMRI",
    "Medical Imaging",
    "Computer Vision",
    "Biomedical Signal Processing",
    "Smart Healthcare",
    "Wireless Body Sensors",
    "SMIEEE",
    "Top 2% Scientist",
    "Doha Qatar",
    "College of Engineering Qatar University",
    "Commonwealth PhD Scholarship",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.university,
  applicationName: "Dr. Chowdhury — Academic Website",
  category: "Academic",
  classification: "Academic / Research",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profile.name} — Academic Website`,
    title: `${profile.name}, ${profile.credentials}`,
    description: profile.researchStatement,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.title}, ${profile.university}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.title}`,
    description: profile.researchStatement,
    images: [ogImage],
    creator: "@meh_chowdhury",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

// Schema.org structured data
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.fullName,
  givenName: "Muhammad",
  familyName: "Chowdhury",
  honorificPrefix: profile.honorific,
  honorificSuffix: profile.credentials,
  jobTitle: profile.title,
  description: profile.researchStatement,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  faxNumber: profile.fax,
  address: {
    "@type": "PostalAddress",
    streetAddress: profile.department,
    addressLocality: profile.city,
    addressCountry: "QA",
    postalCode: "2713",
  },
  worksFor: {
    "@type": "CollegeOrUniversity",
    name: profile.university,
    department: profile.department,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.city,
      addressCountry: "QA",
    },
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "University of Nottingham",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nottingham",
        addressCountry: "GB",
      },
    },
    {
      "@type": "CollegeOrUniversity",
      name: "University of Dhaka",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
    },
  ],
  knowsAbout: [
    "Biomedical Instrumentation",
    "Biomedical Signal Processing",
    "Image Processing",
    "Computer Vision",
    "Artificial Intelligence",
    "Machine Learning",
    "Wireless Body Sensors",
    "Smart Implants",
    "Bio-nanomaterials",
    "Antenna Technology",
    "EEG-fMRI",
    "Embedded System Design",
  ],
  award: [
    "Top 2% of Scientists in the World — Stanford/Elsevier 2022",
    "Top 2% of Scientists in the World — Stanford/Elsevier 2023",
    "Top 2% of Scientists in the World — Stanford/Elsevier 2024",
    "Commonwealth PhD Scholarship UK — 2010",
    "Diagnostics 2021 Best Paper Award",
  ],
  memberOf: {
    "@type": "Organization",
    name: "IEEE — Institute of Electrical and Electronics Engineers",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${profile.name} — Academic Website`,
  url: siteUrl,
  description: profile.researchStatement,
  inLanguage: "en",
  author: {
    "@type": "Person",
    name: profile.name,
  },
  publisher: {
    "@type": "CollegeOrUniversity",
    name: profile.university,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
