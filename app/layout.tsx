import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/geist";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnquiryProvider from "@/components/EnquiryProvider";
import MobileEnquiryBar from "@/components/MobileEnquiryBar";
import ConsentBanner from "@/components/ConsentBanner";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.descriptor}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = { themeColor: "#173B5B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-navy">
          Skip to content
        </a>
        <EnquiryProvider>
          <Header />
          <main id="main" className="max-lg:pb-16">{children}</main>
          <Footer />
          <MobileEnquiryBar />
          <ConsentBanner />
        </EnquiryProvider>
      </body>
    </html>
  );
}
