import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/providers/MotionProvider";
import CustomCursor from "@/components/motion/CustomCursor";

export const metadata: Metadata = {
  title: "MayaVerse Infotech — Where Digital Meets Domination",
  description:
    "MayaVerse Infotech combines creativity, technology, and marketplace intelligence to turn businesses into high-performing digital brands. E-commerce growth, web development, digital marketing & more.",
  keywords: [
    "digital marketing agency",
    "e-commerce management",
    "web development",
    "marketplace management",
    "Amazon seller management",
    "Shopify development",
    "SEO services",
    "brand scaling",
    "MayaVerse Infotech",
    "Udaipur",
  ],
  openGraph: {
    title: "MayaVerse Infotech — Where Digital Meets Domination",
    description:
      "We combine creativity, technology, and marketplace intelligence to turn businesses into high-performing digital brands.",
    siteName: "MayaVerse Infotech",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <MotionProvider>
          <CustomCursor />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
