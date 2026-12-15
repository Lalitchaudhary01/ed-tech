import type { Metadata } from "next";
import CallbackSection from "@/components/landing/CallbackSection";
import CommitmentsSection from "@/components/landing/CommitmentsSection";
import CounsellorSection from "@/components/landing/CounsellorSection";
import ExploreLinksSection from "@/components/landing/ExploreLinksSection";
import FeaturedCoursesSection from "@/components/landing/FeaturedCoursesSection";
import FormatComparisonSection from "@/components/landing/FormatComparisonSection";
import HelpLedgerSection from "@/components/landing/HelpLedgerSection";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorksFunnel from "@/components/landing/HowItWorksFunnel";
import LandingFaqSection from "@/components/landing/LandingFaqSection";
import { MotionProvider } from "@/components/landing/MotionContext";
import PartnerBand from "@/components/landing/PartnerBand";
import PersonaSplitSection from "@/components/landing/PersonaSplitSection";
import ProgrammeModesBand from "@/components/landing/ProgrammeModesBand";
import UniversityDiscoverySection from "@/components/landing/UniversityDiscoverySection";
import { LANDING_FAQS } from "@/lib/data/landing";
import { faqPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./landing.css";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Career guidance and university admissions in India` },
  description:
    "Honest, personalised guidance for students, parents and working professionals, from your first choice of course to your admission letter.",
};

const landingFaqSchema = faqPageJsonLd(
  LANDING_FAQS.map((f) => ({ q: f.question, a: f.answer })),
);

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(landingFaqSchema) }}
      />
      <MotionProvider>
        <div className="dl">
          <HeroSection />
          <ProgrammeModesBand />
        </div>
        <PersonaSplitSection />
        <FeaturedCoursesSection />
        <UniversityDiscoverySection />
        <div className="dl">
          <CounsellorSection />
          <HowItWorksFunnel />
        </div>
        <FormatComparisonSection />
        <div className="dl">
          <HelpLedgerSection />
          <CommitmentsSection />
          <PartnerBand />
          <LandingFaqSection />
          <CallbackSection />
          <ExploreLinksSection />
        </div>
      </MotionProvider>
    </>
  );
}
