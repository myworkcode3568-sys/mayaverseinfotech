import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = "https://www.mayaverseinfotech.com";
const description =
  "MayaVerse Infotech combines creativity, technology and marketplace intelligence to turn businesses into high-performing digital brands.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MayaVerse Infotech - Where Digital Meets Domination",
    template: "%s | MayaVerse Infotech",
  },
  description,
  keywords: [
    "digital growth agency",
    "marketplace management",
    "Amazon account management",
    "ecommerce growth",
    "website development",
    "performance marketing",
    "brand design",
    "MayaVerse Infotech",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "MayaVerse Infotech - Where Digital Meets Domination",
    description,
    url: siteUrl,
    siteName: "MayaVerse Infotech",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/base_one.png", width: 1200, height: 630, alt: "MayaVerse Infotech digital growth" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MayaVerse Infotech - Where Digital Meets Domination",
    description,
    images: ["/base_one.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "MayaVerse Infotech",
  url: siteUrl,
  description:
    "MayaVerse Infotech is a digital growth agency combining creativity, technology and marketplace intelligence to turn businesses into high-performing digital brands.",
  logo: `${siteUrl}/mayaverse_logo.png`,
  email: "mayaverseinfotechofficial@gmail.com",
  telephone: "+917424992262",
  contactPoint: {
    "@type": "ContactPoint",
    email: "mayaverseinfotechofficial@gmail.com",
    telephone: "+917424992262",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["en"],
  },
  knowsAbout: [
    "E-Commerce Growth & Marketplace Management",
    "Website Development",
    "Performance Marketing",
    "Creative & Brand Design",
    "Amazon Account Management",
    "Etsy Management",
    "Walmart Marketplace Management",
    "eBay Management",
    "Meesho Seller Management",
    "Flipkart Seller Management",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No. 26, Ground Floor, Ostwal Plaza 1, Airport Road, Sundarwas Main Rd",
    addressLocality: "Udaipur",
    addressRegion: "Rajasthan",
    postalCode: "313003",
    addressCountry: "IN",
  },
  sameAs: [
    "https://instagram.com/mayaverseinfotech",
    "https://www.linkedin.com/company/mayaverse-infotech-private-limited/",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "MayaVerse Infotech",
  alternateName: "MayaVerse Infotech - Where Digital Meets Domination",
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}/#organization` },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#0E7FD6] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Navbar />
        <main id="main-content" className="relative min-h-screen">
          {children}
        </main>
        <Footer />
        {/* Clearance for the fixed mobile bottom navigation */}
        <div aria-hidden="true" className="h-[84px] lg:hidden" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
