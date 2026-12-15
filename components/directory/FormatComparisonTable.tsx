interface FormatComparisonRow {
  factor: string;
  onCampus: string;
  online: string;
  weekend: string;
}

const FORMAT_ROWS: readonly FormatComparisonRow[] = [
  {
    factor: "Schedule & classes",
    onCampus: "Fixed daytime timetable with in-person lectures and campus labs.",
    online: "Live evening/weekend sessions plus recorded lectures available 24/7.",
    weekend: "Concentrated weekend or hybrid residencies paired with self-study.",
  },
  {
    factor: "Work compatibility",
    onCampus: "Hard to combine with full-time work due to attendance rules.",
    online: "Built for working adults; keep your job and income without relocation.",
    weekend: "Fits most Monday–Friday work schedules with periodic campus visits.",
  },
  {
    factor: "Recognition & approvals",
    onCampus: "Confirm university approval and programme regulator status before enrolling.",
    online: "Check UGC-DEB entitlement for your specific admission cycle and career goal.",
    weekend: "Verify whether the credential is a degree, PG diploma, or executive certificate.",
  },
  {
    factor: "Total cost factors",
    onCampus: "Tuition plus hostel, relocation, commute, and opportunity cost.",
    online: "Tuition and exam fees only; no hostel or relocation expense.",
    weekend: "Tuition plus periodic travel if hybrid campus immersion is required.",
  },
  {
    factor: "Best suited for",
    onCampus: "School leavers, full-time learners, and lab/clinical programmes.",
    online: "Working professionals and learners needing location flexibility.",
    weekend: "Experienced managers seeking peer cohorts alongside a full-time job.",
  },
];

export default function FormatComparisonTable({ compact = false }: { compact?: boolean }) {
  const rows = compact ? FORMAT_ROWS.slice(0, 4) : FORMAT_ROWS;

  return (
    <div>
      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-2xl border border-line bg-white md:block">
        <table className="w-full text-left text-[15px]">
          <caption className="sr-only">Comparison of Full-time On-Campus, Online, and Weekend/Hybrid study formats</caption>
          <thead className="border-b border-line bg-mist text-sm text-navy">
            <tr>
              <th className="w-[18%] px-5 py-4 font-semibold">Factor</th>
              <th className="w-[27%] px-5 py-4 font-semibold">Full-time On-campus</th>
              <th className="w-[28%] bg-emerald-tint/60 px-5 py-4 font-semibold text-emerald-deep">Online degree</th>
              <th className="w-[27%] px-5 py-4 font-semibold">Weekend / Hybrid</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r.factor}>
                <th scope="row" className="px-5 py-4 align-top font-semibold text-navy">{r.factor}</th>
                <td className="px-5 py-4 align-top text-ink/85">{r.onCampus}</td>
                <td className="bg-emerald-tint/25 px-5 py-4 align-top text-ink">{r.online}</td>
                <td className="px-5 py-4 align-top text-ink/85">{r.weekend}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked comparison cards */}
      <div className="grid gap-4 md:hidden">
        {rows.map((r) => (
          <div key={r.factor} className="rounded-xl border border-line bg-white p-4">
            <h3 className="text-base font-semibold text-navy">{r.factor}</h3>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="rounded-lg bg-emerald-tint/50 p-3">
                <dt className="font-semibold text-emerald-deep">Online degree</dt>
                <dd className="mt-0.5 text-ink">{r.online}</dd>
              </div>
              <div className="rounded-lg bg-mist p-3">
                <dt className="font-semibold text-navy">Full-time On-campus</dt>
                <dd className="mt-0.5 text-ink/85">{r.onCampus}</dd>
              </div>
              <div className="rounded-lg bg-mist p-3">
                <dt className="font-semibold text-navy">Weekend / Hybrid</dt>
                <dd className="mt-0.5 text-ink/85">{r.weekend}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
