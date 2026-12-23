import { SectionHead } from "@/components/ui";

const STEPS = [
  {
    step: "01",
    title: "Discover your course & state",
    description:
      "Search across UG, PG, online and diploma courses at Indian universities and colleges matched to your stream.",
  },
  {
    step: "02",
    title: "Compare suitable universities",
    description:
      "Review eligibility, curriculum format, learning mode and partner disclosures side by side before applying.",
  },
  {
    step: "03",
    title: "Connect with an education advisor",
    description:
      "Talk through trade-offs, intake deadlines and realistic entry routes on a 1-on-1 guidance call or WhatsApp.",
  },
  {
    step: "04",
    title: "Apply and track your admission",
    description:
      "Prepare required academic documents, submit applications accurately and follow through until offer confirmation.",
  },
] as const;

export default function HowItWorksSection() {
  return (
    <section className="py-16 md:py-22" aria-labelledby="how-it-works-h">
      <div className="wrap">
        <SectionHead
          eyebrow="How It Works"
          title="From exploring options to submitting your application"
          intro="Four clear steps designed to remove guesswork without rushing your decision."
        />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.step} className="relative rounded-2xl border border-line bg-white p-6">
              <span className="inline-flex h-9 items-center rounded-lg bg-gold-tint px-3 text-xs font-bold tracking-wider text-navy">
                STEP {s.step}
              </span>
              <h3 className="mt-4 text-[18px] font-bold text-navy">{s.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
