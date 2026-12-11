import { testimonials } from "@/lib/data/content";

export default function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((t) => (
        <figure key={t.name} className="flex flex-col rounded-xl border border-dashed border-slate/40 bg-white p-6">
          {t.placeholder && <p className="mb-4 w-fit rounded-md bg-mist px-2 py-1 text-xs font-medium text-slate">Placeholder content</p>}
          <blockquote className="flex-1 text-[16px] leading-relaxed text-ink/80">{t.quote}</blockquote>
          <figcaption className="mt-5 text-sm">
            <span className="font-semibold text-navy">{t.name}</span>
            <span className="block text-slate">{t.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
