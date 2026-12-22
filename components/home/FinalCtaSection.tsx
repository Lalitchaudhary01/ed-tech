import EnquiryButton from "@/components/forms/EnquiryButton";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";

export default function FinalCtaSection() {
  return (
    <section className="wrap pb-4 pt-6" aria-labelledby="final-cta-h">
      <div className="rounded-3xl bg-gradient-to-br from-navy via-navy to-navy-sec px-7 py-12 text-white md:px-14 md:py-16">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
            Free Personalised Guidance
          </p>
          <h2 id="final-cta-h" className="mt-3 text-[30px] font-bold leading-[1.12] !text-white md:text-[42px]">
            Your Next Chapter Starts With the Right Decision.
          </h2>
          <p className="mx-auto mt-4 max-w-[54ch] text-[16.5px] leading-relaxed text-white/80">
            Speak with a Yuktaro advisor or start a WhatsApp chat to review courses, compare universities across India and abroad, and clarify admission steps.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <EnquiryButton className="btn btn-gold !min-h-12 !px-7 text-[15px]">
              Get Personalised Guidance
            </EnquiryButton>
            <WhatsAppEnquiryButton
              kind="general"
              location="final_cta"
              className="btn !min-h-12 !px-6 bg-[#128C7E] text-white hover:bg-[#0f766a] text-[15px]"
            >
              Chat on WhatsApp for Guidance
            </WhatsAppEnquiryButton>
          </div>
          <p className="mt-5 text-xs text-white/60">
            Honest guidance only. We never guarantee admissions, visas, placements or salary increases.
          </p>
        </div>
      </div>
    </section>
  );
}
