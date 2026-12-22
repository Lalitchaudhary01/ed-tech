import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/geist";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EnquiryProvider from "@/components/forms/EnquiryProvider";
import { CompareProvider } from "@/components/directory/CompareContext";
import CompareTray from "@/components/directory/CompareTray";
import FloatingWhatsAppChat from "@/components/layout/FloatingWhatsAppChat";
import MobileEnquiryBar from "@/components/layout/MobileEnquiryBar";
import ConsentBanner from "@/components/privacy/ConsentBanner";
import { websiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.descriptor}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = { themeColor: "#173B5B", width: "device-width", initialScale: 1 };

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: "Career and admissions guidance for students, parents and working professionals across India.",
  url: site.url,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, websiteJsonLd()]) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
        >
          Skip to content
        </a>
        <CompareProvider>
          <EnquiryProvider>
            <Header />
            <main id="main" className="max-lg:pb-16">
              {children}
            </main>
            <Footer />
            <CompareTray />
            <FloatingWhatsAppChat />
            <MobileEnquiryBar />
            <ConsentBanner />
          </EnquiryProvider>
        </CompareProvider>
      </body>
    </html>
  );
}
