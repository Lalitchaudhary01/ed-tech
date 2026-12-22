import type { Metadata } from "next";
import CourseDiscoverySection from "@/components/home/CourseDiscoverySection";
import DestinationSection from "@/components/home/DestinationSection";
import FeaturedUniversitiesSection from "@/components/home/FeaturedUniversitiesSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";
import HeroSection from "@/components/home/HeroSection";
import HomeFaqSection, { HOME_FAQS } from "@/components/home/HomeFaqSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import PartnerB2BSection from "@/components/home/PartnerB2BSection";
import ProfessionalsSection from "@/components/home/ProfessionalsSection";
import StudyAbroadShowcaseSection from "@/components/home/StudyAbroadShowcaseSection";
import WhyYuktaroSection from "@/components/home/WhyYuktaroSection";
import { faqPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | ${site.tagline}` },
  description:
    "Discover courses, compare universities and receive personalised admission guidance for India and international education opportunities.",
  alternates: { canonical: "/" },
};

const homeFaqSchema = faqPageJsonLd(HOME_FAQS);

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <HeroSection />
      <DestinationSection />
      <CourseDiscoverySection />
      <FeaturedUniversitiesSection />
      <WhyYuktaroSection />
      <HowItWorksSection />
      <ProfessionalsSection />
      <StudyAbroadShowcaseSection />
      <PartnerB2BSection />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  );
}
