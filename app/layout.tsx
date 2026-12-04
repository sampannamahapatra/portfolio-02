import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter, JetBrains_Mono, Playfair_Display, Sora } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const SITE_URL = "https://sam.haorgrix.com";
const title = "Sampanna Mahapatra | Software Engineer & Bassist";
const description =
  "Sampanna Mahapatra is a full-stack and machine learning engineer, Co-Founder & COO of HaorGrix, and a bassist in the Bangladeshi underground music scene (WARSITE, Strive Bangladesh). Portfolio, work and music.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Sampanna Mahapatra",
  authors: [{ name: "Sampanna Mahapatra", url: SITE_URL }],
  creator: "Sampanna Mahapatra",
  keywords: [
    "Sampanna Mahapatra",
    "Sampanna",
    "HaorGrix",
    "HaorGrix COO",
    "software engineer",
    "machine learning engineer",
    "full-stack engineer",
    "bassist",
    "WARSITE",
    "Strive Bangladesh",
    "Northern University Bangladesh",
    "Bangladesh",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Sampanna Mahapatra",
    type: "profile",
    firstName: "Sampanna",
    lastName: "Mahapatra",
    locale: "en_US",
    images: [{ url: "/images/engineer-profile.png", alt: "Sampanna Mahapatra" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/engineer-profile.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sampanna Mahapatra",
      givenName: "Sampanna",
      familyName: "Mahapatra",
      url: SITE_URL,
      image: `${SITE_URL}/images/engineer-profile.png`,
      jobTitle: "Co-Founder & Chief Operating Officer",
      description,
      worksFor: { "@type": "Organization", name: "HaorGrix", url: "https://haorgrix.com" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Northern University Bangladesh" },
      knowsAbout: ["Software engineering", "Machine learning", "Full-stack development", "Bass guitar", "Music"],
      address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
      sameAs: [
        "https://haorgrix.com/team/sampanna-mahapatra",
        "https://github.com/sampannamahapatra",
        "https://www.linkedin.com/in/sampanna-mahapatra-9901853aa/",
        "https://www.facebook.com/sampanna.mahapatra.2024",
        "https://www.instagram.com/_brain_damage__/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sampanna Mahapatra",
      about: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: title,
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#020203",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${sora.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
