import manual from "./data/manualData.json";
import { sectionFocus } from "./data/curatedContent";

export const revisionLine = manual.revision;
export const revisionDisplay = "Revision Number: 10.0 | Revision Date: 03/31/2026";
export const manualTitle = manual.manualTitle;
export const pdfPath = manual.pdfPath;

export function slugToPath(slug) {
  return `/sections/${slug}`;
}

export function subsectionPath(sectionId, subsectionId) {
  return `/sections/${sectionId}/${subsectionId}`;
}

export function cleanPreview(text = "", max = 420) {
  const cleaned = text
    .replace(/\s+/g, " ")
    .replace(/▪/g, "•")
    .trim();
  if (cleaned.length <= max) return cleaned;
  return `${cleaned.slice(0, max).replace(/\s+\S*$/, "")}...`;
}

export function pageLabel(item) {
  if (!item) return "";
  if (item.endPage && item.endPage !== item.page) return `PDF pages ${item.page}-${item.endPage}`;
  return `PDF page ${item.page}`;
}

export function getSection(id) {
  return manual.sections.find((section) => section.id === id);
}

export function getSubsection(sectionId, subsectionId) {
  const section = getSection(sectionId);
  return section?.subsections?.find((subsection) => subsection.id === subsectionId);
}

export function getSectionFocus(section) {
  return sectionFocus[section?.id] || {
    category: inferCategory(section),
    audience: "Project teams using this part of the manual",
    summary: cleanPreview(section?.textPreview, 360),
    checklist: buildChecklist(section),
    risks: [
      "Confirm current forms, templates, contacts, and procedures in the PDF or source system before acting.",
      "When a threshold or approval path is unclear, escalate early to the appropriate FPM lead.",
    ],
  };
}

export function inferCategory(section) {
  const title = section?.title || "";
  if (/revision/i.test(title)) return "Update Log";
  if (/introduction/i.test(title)) return "Foundations";
  if (/approval|board|mou/i.test(title)) return "Governance";
  if (/design/i.test(title)) return "Design";
  if (/budget|financial|invoice|procurement/i.test(title)) return "Finance";
  if (/permit|agency|regulatory/i.test(title)) return "Compliance";
  if (/construction|close/i.test(title)) return "Delivery";
  if (/health|hcai/i.test(title)) return "Special";
  if (/report/i.test(title)) return "Reporting";
  return "Reference";
}

export function buildChecklist(section) {
  const subs = section?.subsections || [];
  if (!subs.length) return ["Read the source excerpt, note the decision points, and open the PDF for complete wording."];
  return subs.slice(0, 5).map((subsection) => `Review ${subsection.title.replace(/^\d+(\.\d+)*\.\s*/, "")}.`);
}

export function getAllSearchRecords() {
  const records = [];
  manual.sections.forEach((section) => {
    const focus = getSectionFocus(section);
    records.push({
      id: `section-${section.id}`,
      type: "Section",
      title: section.title,
      subtitle: `${focus.category} · ${pageLabel(section)}`,
      body: [
        focus.summary,
        section.textPreview,
        section.sourceNotes?.join(" "),
        section.requirements?.join(" "),
        section.systemsAndTerms?.join(" "),
        focus.checklist.join(" "),
        focus.risks.join(" "),
      ].join(" "),
      href: slugToPath(section.id),
      sectionId: section.id,
    });
    section.subsections?.forEach((subsection) => {
      records.push({
        id: `sub-${section.id}-${subsection.id}`,
        type: "Subsection",
        title: subsection.title,
        subtitle: `${section.title} · ${pageLabel(subsection)}`,
        body: [
          subsection.textPreview || section.textPreview,
          subsection.sourceNotes?.join(" "),
          subsection.requirements?.join(" "),
          subsection.systemsAndTerms?.join(" "),
        ].join(" "),
        href: subsectionPath(section.id, subsection.id),
        sectionId: section.id,
      });
    });
  });

  Object.entries(manual.appendices).forEach(([key, lines]) => {
    lines.forEach((line, index) => {
      records.push({
        id: `appendix-${key}-${index}`,
        type: key[0].toUpperCase() + key.slice(1),
        title: line,
        subtitle: "Appendix reference",
        body: line,
        href: `/references?tab=${key}`,
        sectionId: key,
      });
    });
  });

  return records;
}

export function searchRecords(query, type = "All") {
  const normalized = query.trim().toLowerCase();
  const records = getAllSearchRecords().filter((record) => type === "All" || record.type === type);
  if (!normalized) return records.slice(0, 40);

  return records
    .map((record) => {
      const haystack = `${record.title} ${record.subtitle} ${record.body}`.toLowerCase();
      if (!haystack.includes(normalized)) return null;
      const titleHit = record.title.toLowerCase().includes(normalized) ? 5 : 0;
      const subtitleHit = record.subtitle.toLowerCase().includes(normalized) ? 2 : 0;
      return { ...record, score: titleHit + subtitleHit + Math.max(1, 1200 - haystack.indexOf(normalized)) };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 80);
}

export function allSearchTypes() {
  return ["All", ...Array.from(new Set(getAllSearchRecords().map((record) => record.type)))];
}

export function pdfPageUrl(page) {
  return `${pdfPath}#page=${page}`;
}

export function groupedSections() {
  return manual.sections.reduce((groups, section) => {
    const category = getSectionFocus(section).category;
    groups[category] ||= [];
    groups[category].push(section);
    return groups;
  }, {});
}

export default manual;
