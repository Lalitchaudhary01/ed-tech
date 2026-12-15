import { LANDING_FAQS } from "@/lib/data/landing";
import Reveal from "./Reveal";

export default function LandingFaqSection() {
  return (
    <section id="faq">
      <div className="dw faq">
        <Reveal as="h2">Questions</Reveal>
        <Reveal delayIndex={1}>
          {LANDING_FAQS.map((item) => (
            <details key={item.question} open={item.defaultOpen}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
