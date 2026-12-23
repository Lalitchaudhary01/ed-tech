import fs from "node:fs";
import path from "node:path";

const PRIMARY_URL = process.env.INDIAN_INSTITUTIONS_API_URL || "https://indian-colleges-list.vercel.app";
const FALLBACK_URL = "https://all-india-institutions-data.vercel.app";
const OUT_FILE = path.join(process.cwd(), "lib", "data", "generated", "indian-institutions-snapshot.json");

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 76);
}

function titleCase(str) {
  return String(str || "")
    .trim()
    .toLowerCase()
    .replace(/\b([a-z])/g, (_, ch) => ch.toUpperCase())
    .replace(/\b(Iit|Nit|Iiit|Iim|Aiims|Ugc|Aicte|Mba|Mca|Bba|Bca|B\.Tech|M\.Tech|Pgdm)\b/gi, (m) => m.toUpperCase())
    .replace(/\b(Of|And|For|In|The|To|At)\b/g, (m, _, offset) => (offset === 0 ? m : m.toLowerCase()));
}

function classifyEntity(rawType, rawName, programmes) {
  const t = String(rawType || "").toLowerCase();
  const n = String(rawName || "").toLowerCase();
  const progsStr = (programmes || []).map((p) => String(p.programme || "").toLowerCase()).join(" ");

  if (t.includes("central university")) {
    return { entityKind: "university", category: "Central Universities", institutionType: "Central University" };
  }
  if (t.includes("deemed")) {
    return { entityKind: "university", category: "Deemed Universities", institutionType: t.includes("govt") ? "Deemed University (Govt)" : "Deemed University (Private)" };
  }
  if (t.includes("state government university")) {
    return { entityKind: "university", category: "State Universities", institutionType: "State Government University" };
  }
  if (t.includes("state private university")) {
    return { entityKind: "university", category: "Private Universities", institutionType: "State Private University" };
  }

  // College classification
  if (t.includes("autonomous") || n.includes("autonomous")) {
    return { entityKind: "college", category: "Autonomous Colleges", institutionType: rawType || "Autonomous College" };
  }
  if (n.includes("medical") || n.includes("dental") || n.includes("nursing") || n.includes("ayurveda")) {
    return { entityKind: "college", category: "Medical Colleges", institutionType: rawType || "Medical / Health College" };
  }
  if (t === "government" || t.includes("govt aided")) {
    return { entityKind: "college", category: "Government Colleges", institutionType: rawType || "Government College" };
  }
  if (progsStr.includes("engineering") || n.includes("engineering") || n.includes("institute of technology")) {
    return { entityKind: "college", category: "Engineering Colleges", institutionType: rawType || "Private-Self Financing" };
  }
  if (progsStr.includes("management") || n.includes("management") || n.includes("business school")) {
    return { entityKind: "college", category: "Management Institutes", institutionType: rawType || "Private-Self Financing" };
  }
  if (t.includes("private")) {
    return { entityKind: "college", category: "Private Colleges", institutionType: rawType || "Private-Self Financing" };
  }
  return { entityKind: "college", category: "Other Recognized Institutions", institutionType: rawType || "Recognized Institution" };
}

function mapCourseCategory(rawProg, rawCourse) {
  const p = String(rawProg || "").toLowerCase();
  const c = String(rawCourse || "").toLowerCase();
  if (p.includes("engineering") || p.includes("planning")) return "Engineering";
  if (p.includes("management") || p.includes("hotel")) return "Management";
  if (p.includes("computer") || p.includes("mca")) return "Computer Applications";
  if (p.includes("pharmacy") || c.includes("pharm")) return "Pharmacy";
  if (p.includes("design") || p.includes("applied arts")) return "Design";
  if (p.includes("law") || c.includes("llb")) return "Law";
  if (p.includes("agriculture")) return "Agriculture";
  if (p.includes("medical") || p.includes("nursing")) return "Medical and Healthcare";
  return "Other Professional Programmes";
}

function mapDegreeLevel(rawLevel) {
  const l = String(rawLevel || "").toUpperCase();
  if (l.includes("UNDER GRADUATE")) return "Undergraduate";
  if (l.includes("POST GRADUATE CERTIFICATE")) return "Certificate";
  if (l.includes("POST GRADUATE DIPLOMA") || l.includes("DIPLOMA")) return "Diploma";
  if (l.includes("POST GRADUATE") || l.includes("INTEGRATED")) return "Postgraduate";
  if (l.includes("FELLOWSHIP") || l.includes("DOCTORAL")) return "Doctoral";
  return "Professional";
}

function mapMode(rawAvail) {
  const a = String(rawAvail || "").toUpperCase();
  if (a.includes("ONLINE")) return "Online";
  if (a.includes("DISTANCE")) return "Distance";
  if (a.includes("PART")) return "Part-time / Hybrid";
  return "Full-time Campus";
}

function extractPin(address) {
  const m = String(address || "").match(/\b([1-8]\d{5})\b/);
  return m ? m[1] : undefined;
}

async function fetchJsonWithFallback(pathSuffix, timeoutMs = 15000) {
  for (const base of [PRIMARY_URL, FALLBACK_URL]) {
    const endpoint = `${base.replace(/\/$/, "")}${pathSuffix}`;
    try {
      const res = await fetch(endpoint, { signal: AbortSignal.timeout(timeoutMs) });
      if (!res.ok) continue;
      return { endpoint, json: await res.json() };
    } catch (err) {
      console.warn(`Upstream ${endpoint} failed:`, err.message);
    }
  }
  return null;
}

async function fetchUpstream() {
  const statesResp = await fetchJsonWithFallback("/api/institutions/states", 10000);
  const stateList = statesResp?.json?.states || [];
  if (!stateList.length) {
    throw new Error("Could not fetch Indian states directory from upstream API.");
  }

  const allRows = [];
  let sourceUrl = statesResp.endpoint;
  // Fetch per-state datasets in batches of 6 so we get complete state, parent university & programmes arrays
  for (let i = 0; i < stateList.length; i += 6) {
    const batch = stateList.slice(i, i + 6);
    const batchResults = await Promise.all(
      batch.map(async (st) => {
        const res = await fetchJsonWithFallback(`/api/institutions/states/${encodeURIComponent(st.slug)}`, 20000);
        const rows = res?.json?.data || [];
        return rows.map((row) => ({ ...row, state: row.state || st.name, _stateSlug: st.slug }));
      }),
    );
    for (const rows of batchResults) allRows.push(...rows);
  }

  return { endpoint: sourceUrl.replace(/\/states$/, ""), rawRows: allRows };
}

async function main() {
  console.log("Fetching normalized per-state AICTE-listed institutions snapshot...");
  const { endpoint, rawRows } = await fetchUpstream();
  const lastVerified = "2025-10-30";

  const seenIds = new Set();
  const seenKeys = new Set();
  const usedSlugs = new Set();
  const normalized = [];

  for (const row of rawRows) {
    const rawName = String(row.institute_name || "").trim();
    const rawState = String(row.state || "").trim();
    if (!rawName || !rawState) continue;

    const aicteId = row.aicte_id ? String(row.aicte_id).trim() : undefined;
    const district = titleCase(row.district || rawState);
    const dedupeKey = `${rawName.toLowerCase().replace(/\s+/g, " ")}|${rawState.toLowerCase()}|${district.toLowerCase()}`;

    if ((aicteId && seenIds.has(aicteId)) || seenKeys.has(dedupeKey)) continue;
    if (aicteId) seenIds.add(aicteId);
    seenKeys.add(dedupeKey);

    const name = titleCase(rawName);
    const stateSlug = slugify(rawState);
    let slug = slugify(`${rawName}-${district}`);
    if (!slug) slug = slugify(aicteId || `inst-${normalized.length}`);
    if (usedSlugs.has(slug)) {
      slug = `${slug}-${(aicteId || String(normalized.length)).slice(-5).replace(/[^a-z0-9]/gi, "")}`;
    }
    usedSlugs.add(slug);

    const cls = classifyEntity(row.institution_type, rawName, row.programmes);
    const parentUniRaw = String(row.university || "").trim();
    const parentUniversity =
      parentUniRaw && !/^not applicable$/i.test(parentUniRaw) && cls.entityKind === "college"
        ? parentUniRaw
        : undefined;

    const progMap = new Map();
    for (const p of row.programmes || []) {
      const courseName = titleCase(p.course || p.programme || "");
      if (!courseName) continue;
      const level = mapDegreeLevel(p.level);
      const mode = mapMode(p.availability);
      const category = mapCourseCategory(p.programme, p.course);
      const pKey = `${courseName}|${level}|${mode}`;
      const existing = progMap.get(pKey);
      const intakeNum = Number(p.intake);
      const intake = Number.isFinite(intakeNum) && intakeNum > 0 ? intakeNum : undefined;
      if (existing) {
        if (intake) existing.intake = (existing.intake || 0) + intake;
        continue;
      }
      progMap.set(pKey, {
        name: courseName,
        category,
        level,
        mode,
        ...(intake ? { intake } : {}),
      });
    }

    const progs = Array.from(progMap.values()).slice(0, 60);
    const address = String(row.address || "").trim();
    const pinCode = extractPin(address);

    normalized.push({
      id: aicteId ? `aicte-${aicteId}` : `inst-${slug}`,
      ...(aicteId ? { aicteId } : {}),
      name,
      slug,
      k: cls.entityKind === "university" ? "u" : "c",
      t: cls.institutionType,
      cat: cls.category,
      ...(parentUniversity ? { pu: parentUniversity } : {}),
      st: rawState,
      sts: stateSlug,
      dt: district,
      ...(address ? { addr: titleCase(address) } : {}),
      ...(pinCode ? { pin: pinCode } : {}),
      p: progs.map((x) => [x.name, x.category, x.level, x.mode, x.intake || 0]),
    });
  }

  const uniCount = normalized.filter((r) => r.k === "u").length;
  const colCount = normalized.filter((r) => r.k === "c").length;
  const stateCount = new Set(normalized.map((r) => r.sts)).size;

  const payload = {
    meta: {
      syncedAt: new Date().toISOString(),
      upstreamTimestamp: lastVerified,
      sourceName: "AICTE Approval Directory Mirror (all-india-institutions-data / indian-colleges-list)",
      sourceUrl: endpoint,
      rawRecordsReceived: rawRows.length,
      deduplicatedCount: normalized.length,
      universitiesCount: uniCount,
      collegesCount: colCount,
      statesCount: stateCount,
    },
    records: normalized,
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload));
  const mb = (fs.statSync(OUT_FILE).size / (1024 * 1024)).toFixed(2);
  console.log(`Saved ${normalized.length} normalized institutions (${uniCount} universities, ${colCount} colleges across ${stateCount} states) -> ${OUT_FILE} (${mb} MB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
