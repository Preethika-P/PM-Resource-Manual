const manualChapters = [
  {
    id: "initiation",
    number: "1",
    title: "Project Initiation",
    page: "PDF p. 17",
    area: "Planning",
    summary:
      "How customer requests enter FPM, how projects are assigned, how early scope is developed, and how initial Trimble setup begins.",
    keyPoints: [
      "Capital project requests begin through FPM service request intake and require scope justification, funding sources, and customer approvals.",
      "Concept studies, feasibility studies, and projects with anticipated total budgets of $250K or more require Provost, SVP, or Hospital CEO signature at request stage.",
      "PMs refine scope, update project details in Trimble, prepare preliminary forecasts, schedules, and cash flow, and capture critical communications in the project record.",
    ],
    sections: ["Customer Requests", "Assignment to FPM Staff", "Scope Development", "Project Set-Up in Trimble"],
  },
  {
    id: "approvals",
    number: "2",
    title: "Project Approvals",
    page: "PDF p. 21",
    area: "Governance",
    summary:
      "Approval gates for SVP verification, CPC review, Board-level review, the MOU, and financial account setup.",
    keyPoints: [
      "If a project grows past $250K after request intake, the customer must obtain Provost or SVP signature before proceeding.",
      "Projects under $500K can move toward an MOU; projects at or above $500K require Capital Planning Committee approval first.",
      "Board-facing projects require extra attention to Finance and Campus Planning Committee requirements, budget amendments, and status reporting.",
    ],
    sections: [
      "Verification of SVP Approval",
      "Capital Planning Committee Approval",
      "Board of Trustees Approvals",
      "MOU Between FPM and Customer",
      "Financial Account Set-Up",
    ],
  },
  {
    id: "design",
    number: "3",
    title: "Design Phase",
    page: "PDF p. 33",
    area: "Design",
    summary:
      "Professional services contracts, consultant selection, design coordination, reviews, site work, regulatory requirements, and the Project Management Plan.",
    keyPoints: [
      "Professional services may use Master Architect Service Orders, Master Consultant Task Orders, short-form agreements, or design-build-related structures depending on scope.",
      "The manual emphasizes consultant selection, current contract templates, Meridian use, USC standards, utility coordination, commissioning, sustainability, accessibility, and document reviews.",
      "PMs should keep the Project Management Plan current so stakeholders understand business case, governance, risks, budget, schedule, deliverables, and controls.",
    ],
    sections: [
      "Professional Services Contracts",
      "Architect and Consultant Selection",
      "Design Coordination",
      "Utility Services",
      "Commissioning",
      "Sustainability Goals",
      "Regulatory Requirements",
      "Project Management Plan",
    ],
  },
  {
    id: "budgeting",
    number: "4",
    title: "Estimating and Budgeting",
    page: "PDF p. 67",
    area: "Finance",
    summary:
      "How estimates are sourced, reviewed, formatted, carried into project budgets, and escalated for approval.",
    keyPoints: [
      "Estimates can come from FPM estimating staff, general contractors, estimating consultants, or FMS Construction Project Services for smaller suitable work.",
      "Non-FPM estimates should be reviewed by the Senior Project Estimator, and the format should match the project definition stage.",
      "Budget worksheets receive escalating internal review, with Director review for all projects, executive review for $1M-$4M projects, and VPED review above $4M.",
    ],
    sections: ["Construction Cost Estimates", "Project Budgets", "Budget Worksheets", "Budget Increases"],
  },
  {
    id: "permits",
    number: "5",
    title: "Agency Approvals and Permits",
    page: "PDF p. 75",
    area: "Compliance",
    summary:
      "Permit strategy, methane, legal documents, parking compliance, air quality, stormwater, right-of-way work, insurance, and annual reporting.",
    keyPoints: [
      "LADBS has jurisdiction over most UPC and HSC projects, while HCAi governs many USC healthcare-facility projects.",
      "PMs should build a permitting strategy during design, including who manages permits, what documents are needed, and what agency risks could affect occupancy.",
      "The manual calls out methane zones, stormwater mitigation, public right-of-way work, construction-hour constraints, SCAQMD permits, and annual ADA reporting.",
    ],
    sections: [
      "General Permit Requirements",
      "Methane Mitigation",
      "Legal Documents",
      "SCAQMD Permits",
      "Stormwater Mitigation",
      "Traffic Closures",
      "Annual ADA Report",
    ],
  },
  {
    id: "construction",
    number: "6",
    title: "Construction Phase",
    page: "PDF p. 85",
    area: "Delivery",
    summary:
      "The largest section: construction contract types, contractor selection, schedules, logistics, access, safety, campus notifications, change orders, inspections, and closeout.",
    keyPoints: [
      "Contract structures include Master Stipulated Sum Task Orders, Short Form Contract Riders, GMP with preconstruction, long-form stipulated sum, and design-build paths.",
      "Construction preparation includes procurement, schedules and baselines, FF&E, signs, parking, site facilities, Trimble access, IDs, keys, shutdowns, impairments, and hot work permits.",
      "Execution guidance covers hazardous materials, job-site safety, notifications, landscaping, private roads, research labs, utilities, restricted work days, change orders, final inspections, closeout, and vendor deficiencies.",
    ],
    sections: [
      "Construction Contracts",
      "Contractor Selection",
      "Contract Preparation",
      "Schedules",
      "Site Logistics",
      "Access and Shutdowns",
      "Safety and Notifications",
      "Change Orders",
      "Final Inspections",
      "Closeout",
    ],
  },
  {
    id: "financial",
    number: "7",
    title: "Financial Processes",
    page: "PDF p. 131",
    area: "Finance",
    summary:
      "Supplier registration, insurance, commitments, procurement, invoices, amendments, Workday, closeout, forecasts, cash flow, year-end, capitalization, and GMP tracking.",
    keyPoints: [
      "Suppliers must be checked in Jaggaer Marketplace and Workday, registered through the supplier system, and approved before award.",
      "Architects, consultants, and general contractors must also be prequalified through FPM's monthly RFQ process when applicable.",
      "The manual covers invoice routing, retention, contract amendments, Workday financial management, Trimble cost forecasts, cash-flow projections, capitalization, conflict-of-interest suppliers, and Widget GMP tracking.",
    ],
    sections: [
      "Vendor Registration",
      "Insurance and Bonds",
      "Financial Commitments",
      "Procurement",
      "Invoice Processing",
      "Contract Amendments",
      "Financial Closeout",
      "Forecasts and Cash Flow",
      "Capitalization",
    ],
  },
  {
    id: "health",
    number: "8",
    title: "USC Health System Facilities",
    page: "PDF p. 157",
    area: "Special",
    summary:
      "Special coordination, design standards, HCAi facility types, plan review, permitting, construction, HCAi-3 projects, and CDPH licensing.",
    keyPoints: [
      "Health-system work coordinates through Keck Medicine administration and may use different maintenance, IT, design-standard, procurement, and vendor processes.",
      "HCAi-1 and HCAi-3 projects have distinct jurisdictional, review, inspection, and closeout requirements.",
      "Licensing through CDPH can take six weeks to three months, so schedules should distinguish occupancy from open-for-patients milestones.",
    ],
    sections: [
      "Health System Administration",
      "HCAi-1 vs HCAi-3",
      "Design and Plan Review",
      "Permitting",
      "Construction",
      "Licensing Requirements",
    ],
  },
  {
    id: "reports",
    number: "9",
    title: "Project Reports",
    page: "PDF p. 165",
    area: "Reporting",
    summary:
      "Trimble project reports, KPI reports, risk registers, special tracking, construction-map updates, Board status reports, success stories, supply-chain tracking, and critical information reporting.",
    keyPoints: [
      "Trimble Project Details should stay current because the data feeds internal reviews, customer meetings, senior administration updates, and reports.",
      "Current Status/Comments should be brief, dated, specific, and informative enough to show progress, upcoming work, risks, and actions.",
      "The reporting section also covers KPIs, risk registers, special views, campus construction maps, Board status, success stories, and supply-chain issue tracking.",
    ],
    sections: [
      "Trimble Project Reports",
      "KPI Reports",
      "Risk Register",
      "Campus Construction Map",
      "Board Status Reports",
      "Supply Chain Issue Tracker",
      "Critical Information Reporting",
    ],
  },
  {
    id: "appendices",
    number: "10-13",
    title: "Exhibits, Resources, Acronyms, and Participants",
    page: "PDF p. 173",
    area: "Reference",
    summary:
      "The reference back half of the manual: exhibit links, Trimble library folder map, acronym glossary, and project participant directory.",
    keyPoints: [
      "The exhibit index is the fastest route to forms, templates, process guides, checklists, contract samples, project controls references, and reporting tools.",
      "Online resources are organized around the USC General Information (Library) Project in Trimble.",
      "The acronym and participant glossaries help new PMs decode roles, departments, systems, and contacts used throughout the manual.",
    ],
    sections: ["Index of Exhibits", "Online Resources", "Glossary of Acronyms", "Glossary of Project Participants"],
  },
];

const principles = [
  ["Defined Scope", "Projects are temporary efforts with a defined beginning, end, scope, funding, schedule, quality expectations, and resource constraints."],
  ["PM as Driver", "The PM engages customers, internal teams, designers, contractors, suppliers, and leadership to keep project objectives realistic and achievable."],
  ["Recorded Decisions", "Trimble details, forecasts, schedules, cash flow, communications, and documents should stay current enough for reporting and continuity."],
  ["Source of Truth", "This website is a readable guide. The attached PDF and the current Trimble library remain the authority for full procedure text and exhibit links."],
];

const thresholds = [
  ["$250K", "Project request approval", "Concept studies, feasibility studies, or projects expected to reach this total project budget require Provost, SVP, or Hospital CEO signature at request stage."],
  ["$500K", "CPC approval", "Projects at or above this estimated total project budget generally require Capital Planning Committee approval before the MOU is prepared."],
  ["$5M", "Board committee level", "Projects at this level enter Finance and Campus Planning Committee territory and need additional Board-facing governance."],
  ["$50K", "Competitive bidding", "Version 10.0 changed the threshold for requiring competitive bidding for professional services from $150K to $50K."],
  ["$500", "LADBS permits", "In general, LADBS permits are required for new construction, additions, alterations, and demolition/removal valued over this amount."],
  ["$203,611", "2025 ADA valuation", "The manual lists this 2025 alteration/addition threshold for determining the extent of ADA path-of-travel upgrades."],
  ["$1M-$4M", "Budget review", "Project budget worksheets in this range require PM Director review plus Executive Director or AVP CFA review."],
  [">$4M", "VPED review", "Project budget worksheets above this amount require VPED review in addition to the PM Director review."],
];

const exhibitGroups = [
  ["Project Start", "Capital Project Request Form, Space Request Form, Services Matrix, self-managed project guidelines, Trimble basic navigation, feasibility-study guide, document naming conventions."],
  ["Approvals", "New and returning project topline templates for CPC and FCPC, MOU master, MOU header instructions, funding references, schedule rebaseline guide."],
  ["Design Contracts", "Master architect and consultant samples, service order and task order forms, procurement posting form for professional services, contract request process guides."],
  ["Construction Contracts", "Stipulated sum, short-form, design-build, GMP, general requirements, cost breakdown, job-walk, pre-bid, and closeout materials."],
  ["Financial Tools", "Supplier registration, insurance certificates, financial forms, purchasing forms, sole-source justification, capitalization spreadsheets, check-request instructions."],
  ["Special and Reporting", "HCAi references, Keck contractor handbook, infection-control materials, Trimble status guide, KPI scorecard, risk register instructions, FCPC report templates."],
];

const resources = [
  ["00", "Reference Materials by Building"],
  ["01.02.01", "UPC Entitlements Documents"],
  ["04.01", "Engineering and Energy Services utility requests, substitution and deviation materials"],
  ["04.04", "Lockshop key request form"],
  ["04.06", "Shutdown notices"],
  ["05.26", "Close out resources"],
  ["05.28.01", "Site specific safety plan"],
  ["06.00", "AEC prequalified vendors and CCD signature authority documents"],
  ["06.01", "Contracts, insurance, OCIP, checklists, master contracts, and agreement templates"],
  ["06.02", "Amendments and change orders"],
  ["06.05", "Preliminary budgets, escalation calculator, and MOU templates"],
  ["06.08", "Bidding and procurement"],
  ["08", "Customer and USC communications, project request forms, lease request policy"],
  ["10.02", "Trimble/e-Builder work instructions, Workday QRGs, videos, trainings, onboarding, and Coffee Talk materials"],
];

const acronyms = [
  ["A/E", "Architect/Engineer"],
  ["AEC", "Architect, Engineer, Contractor"],
  ["CPC", "Capital Planning Committee"],
  ["FCPC", "Finance & Campus Planning Committee"],
  ["FPM CCD", "Capital Construction Development"],
  ["FPM FMS", "Facilities Management Services"],
  ["GMP", "Guaranteed Maximum Price"],
  ["HCAi", "Department of Health Care Access and Information"],
  ["LADBS", "Los Angeles Department of Building and Safety"],
  ["MOU", "Memorandum of Understanding"],
  ["PMIS", "Project Management Information System"],
  ["TPB", "Total Project Budget"],
];

const state = {
  query: "",
  area: "All",
};

const chapterGrid = document.querySelector("#chapterGrid");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#manualSearch");

function normalize(value) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function chapterText(chapter) {
  return normalize([
    chapter.number,
    chapter.title,
    chapter.page,
    chapter.area,
    chapter.summary,
    chapter.keyPoints.join(" "),
    chapter.sections.join(" "),
  ].join(" "));
}

function highlight(text) {
  const query = state.query.trim();
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`(${escaped})`, "ig"), "<mark>$1</mark>");
}

function renderChapters() {
  const query = normalize(state.query);
  const filtered = manualChapters.filter((chapter) => {
    const areaMatch = state.area === "All" || chapter.area === state.area;
    const queryMatch = !query || chapterText(chapter).includes(query);
    return areaMatch && queryMatch;
  });

  chapterGrid.innerHTML = filtered.map((chapter) => `
    <article class="chapter-card" id="${chapter.id}">
      <div class="chapter-card__top">
        <div class="chapter-meta">
          <span class="tag">Section ${chapter.number}</span>
          <span class="tag">${chapter.area}</span>
          <span class="tag">${chapter.page}</span>
        </div>
        <h3>${highlight(chapter.title)}</h3>
        <p>${highlight(chapter.summary)}</p>
      </div>
      <div class="chapter-card__body">
        <h4>Key guidance</h4>
        <ul>
          ${chapter.keyPoints.map((point) => `<li>${highlight(point)}</li>`).join("")}
        </ul>
      </div>
      <details>
        <summary>Subsections covered</summary>
        <ul>
          ${chapter.sections.map((section) => `<li>${highlight(section)}</li>`).join("")}
        </ul>
      </details>
    </article>
  `).join("");

  resultCount.textContent = `${filtered.length} of ${manualChapters.length} sections shown`;
  emptyState.hidden = filtered.length !== 0;
}

function renderFilters() {
  const areas = ["All", ...Array.from(new Set(manualChapters.map((chapter) => chapter.area)))];
  const filterWrap = document.querySelector("#categoryFilters");
  filterWrap.innerHTML = areas.map((area) => `
    <button class="chip" type="button" data-area="${area}" aria-pressed="${area === state.area}">
      ${area}
    </button>
  `).join("");

  filterWrap.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-area]");
    if (!button) return;
    state.area = button.dataset.area;
    renderFilters();
    renderChapters();
  }, { once: true });
}

function renderStaticSections() {
  document.querySelector("#principles").innerHTML = principles.map(([title, body]) => `
    <article class="principle-card">
      <h3>${title}</h3>
      <p>${body}</p>
    </article>
  `).join("");

  document.querySelector("#jumpList").innerHTML = manualChapters.map((chapter) => `
    <a class="jump-link" href="#${chapter.id}">${chapter.number}. ${chapter.title}</a>
  `).join("");

  document.querySelector("#thresholdGrid").innerHTML = thresholds.map(([value, title, body]) => `
    <article class="threshold-card">
      <strong>${value}</strong>
      <h3>${title}</h3>
      <p>${body}</p>
    </article>
  `).join("");

  document.querySelector("#exhibitGrid").innerHTML = exhibitGroups.map(([title, body]) => `
    <article class="resource-card">
      <h3>${title}</h3>
      <p>${body}</p>
    </article>
  `).join("");

  document.querySelector("#resourceList").innerHTML = resources.map(([folder, description]) => `
    <div class="stack-item">
      <span>${folder}</span>
      <span>${description}</span>
    </div>
  `).join("");

  document.querySelector("#acronymList").innerHTML = acronyms.map(([term, definition]) => `
    <div class="acronym">
      <strong>${term}</strong>
      <span>${definition}</span>
    </div>
  `).join("");
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderChapters();
});

renderStaticSections();
renderFilters();
renderChapters();
