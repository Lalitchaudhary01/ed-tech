import type { Metadata } from "next";
import CourseDiscoverySection from "@/components/home/CourseDiscoverySection";
import ExploreByStateSection from "@/components/home/ExploreByStateSection";
import FeaturedUniversitiesSection from "@/components/home/FeaturedUniversitiesSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";
import HeroSection from "@/components/home/HeroSection";
import HomeFaqSection, { HOME_FAQS } from "@/components/home/HomeFaqSection";
import HomeResourcesSection from "@/components/home/HomeResourcesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import IndiaSearchSection from "@/components/home/IndiaSearchSection";
import OnlineAndDistanceSection from "@/components/home/OnlineAndDistanceSection";
import PartnerB2BSection from "@/components/home/PartnerB2BSection";
import PopularCollegesSection from "@/components/home/PopularCollegesSection";
import ProfessionalsSection from "@/components/home/ProfessionalsSection";
import UniversityCategoriesSection from "@/components/home/UniversityCategoriesSection";
import WhyYuktaroSection from "@/components/home/WhyYuktaroSection";
import { getStoreMeta } from "@/lib/services/institutions-store";
import { faqPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Indian Universities, Colleges & Courses` },
  description:
    "Explore Indian universities, colleges and courses. Compare your options across every state and get honest admission guidance.",
  alternates: { canonical: "/" },
};

const homeFaqSchema = faqPageJsonLd(HOME_FAQS);

export default function Home() {
  const meta = getStoreMeta();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <HeroSection />
      <IndiaSearchSection
        universitiesCount={meta.universitiesCount}
        collegesCount={meta.collegesCount}
        statesCount={meta.statesCount}
      />
      <ExploreByStateSection />
      <CourseDiscoverySection />
      <UniversityCategoriesSection />
      <FeaturedUniversitiesSection />
      <PopularCollegesSection />
      <OnlineAndDistanceSection />
      <WhyYuktaroSection />
      <HowItWorksSection />
      <ProfessionalsSection />
      <HomeResourcesSection />
      <PartnerB2BSection />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  );
}
