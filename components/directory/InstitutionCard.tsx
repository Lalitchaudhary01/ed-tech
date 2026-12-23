import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Database, ExternalLink, MapPin } from "lucide-react";
import type { IndianInstitution } from "@/lib/types/institutions";
import WhatsAppEnquiryButton from "@/components/forms/WhatsAppEnquiryButton";

export function VerificationBadge({ item }: { item: IndianInstitution }) {
  if (item.demo) {
    return (
      <span className="inline-flex items-center gap-1 rounded-lg border border-gold/40 bg-gold-tint px-2.5 py-1 text-xs font-medium text-[var(--color-amber-ink)]">
        Demo placeholder
      </span>
    );
  }
  if (item.partner) {
    return (
      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-tint px-2.5 py-1 text-xs font-medium text-emerald-deep">
        <BadgeCheck size={13} aria-hidden="true" /> Official Partner
      </span>
    );
  }
  if (item.verificationTier === "official-verified") {
    return (
      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-tint px-2.5 py-1 text-xs font-medium text-emerald-deep">
        <BadgeCheck size={13} aria-hidden="true" /> Official Website Verified
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-lg border border-line/80 bg-mist px-2.5 py-1 text-xs font-medium text-navy">
      <Database size={12} aria-hidden="true" /> AICTE Directory Source
    </span>
  );
}

export default function InstitutionCard({ item }: { item: IndianInstitution }) {
  const detailHref = item.entityKind === "college" ? `/colleges/${item.slug}` : `/universities/${item.slug}`;
  const initials = item.name
    .split(/\s+/)
    .filter((w) => w.length > 2 && !/^(of|and|the|for|\(Placeholder\))$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <article className="card-surface group relative flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-mist text-xs font-bold text-navy"
            aria-hidden="true"
          >
            {initials || <Building2 size={18} />}
          </div>
          <div>
            <VerificationBadge item={item} />
            <p className="mt-1 text-xs text-slate">{item.category}</p>
          </div>
        </div>
      </div>

      <h3 className="mt-4 text-[17.5px] font-bold leading-snug text-navy">
        <Link href={detailHref} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl">
          {item.name}
        </Link>
      </h3>

      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate">
        <MapPin size={14} className="shrink-0" aria-hidden="true" />
        <span>{item.district === item.state ? item.state : `${item.district}, ${item.state}`}, India</span>
      </p>

      {item.parentUniversity && (
        <p className="mt-1.5 line-clamp-1 text-xs text-slate">
          Affiliated to: <span className="font-medium text-ink/85">{item.parentUniversity}</span>
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-1.5">
        {item.courseCategories.slice(0, 3).map((cat) => (
          <span key={cat} className="inline-flex items-center rounded-lg border border-line/70 bg-mist px-2.5 py-0.5 text-xs font-medium text-ink/85">
            {cat}
          </span>
        ))}
        {item.degreeLevels.slice(0, 2).map((lvl) => (
          <span key={lvl} className="inline-flex items-center rounded-lg bg-emerald-tint px-2.5 py-0.5 text-xs font-medium text-emerald-deep">
            {lvl}
          </span>
        ))}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-mist/80 p-3 text-xs">
        <div>
          <dt className="text-slate">Verified courses</dt>
          <dd className="mt-0.5 font-semibold text-navy">
            {item.programmes.length > 0
              ? `${item.programmes.length} listed`
              : "Confirmed on enquiry"}
          </dd>
        </div>
        <div>
          <dt className="text-slate">Official website</dt>
          <dd className="mt-0.5 truncate font-semibold text-navy">
            {item.websiteUrl ? (
              <span className="inline-flex items-center gap-1 text-emerald-deep">
                {item.websiteUrl.replace(/^https?:\/\//, "")}
                <ExternalLink size={11} aria-hidden="true" />
              </span>
            ) : (
              <span className="font-normal text-slate">Not in AICTE mirror</span>
            )}
          </dd>
        </div>
        <div className="col-span-2 flex items-center justify-between gap-2 pt-1 text-[11px] text-slate">
          <span>Type: {item.institutionType}</span>
          <span>Checked: {item.lastVerified}</span>
        </div>
      </dl>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-sm">
        <span className="inline-flex items-center gap-1 font-semibold text-navy">
          View Details <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
        <WhatsAppEnquiryButton
          kind="university"
          universityName={item.name}
          country="India"
          state={item.state}
          courseName={item.programmes[0]?.name}
          location={item.entityKind === "college" ? "college_card" : "university_card"}
          iconSize={14}
          className="relative z-10 inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-[#128C7E] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0f766a]"
        >
          Enquire on WhatsApp
        </WhatsAppEnquiryButton>
      </div>
    </article>
  );
}
