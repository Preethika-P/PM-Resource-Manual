export const sectionFocus = {
  "revisions-in-version-10-0": {
    category: "Update Log",
    audience: "Anyone checking what changed in version 10.0",
    summary:
      "Version 10.0 captures procurement threshold changes, updated forms, vendor prequalification guidance, updated contract request materials, new health-system references, invoice and retention changes, and reporting updates.",
    checklist: [
      "Review the new $50K competitive-bidding threshold for professional services.",
      "Use the updated professional-services and construction procurement posting forms.",
      "Check whether vendor prequalification or supplier approval can begin while a bid is underway.",
      "Use current capitalization, task-order, short-form, and Trimble work-instruction exhibits.",
    ],
    risks: [
      "Using older templates can delay contract processing.",
      "Changes that push commitments beyond thresholds may require after-the-fact sole-source justification.",
    ],
  },
  introduction: {
    category: "Foundations",
    audience: "New PMs, sponsors, and cross-functional project teams",
    summary:
      "The introduction defines FPM project management as disciplined work across scope, schedule, cost, quality, governance, procurement, delivery, controls, and risk.",
    checklist: [
      "Confirm the business case, scope, success criteria, stakeholders, and governance model.",
      "Establish a project budget, schedule, delivery strategy, RACI, change process, and risk register.",
      "Align customer expectations with the practical constraints of scope, time, cost, and quality.",
    ],
    risks: [
      "Unclear success criteria can create late-stage disagreement.",
      "A project can become infeasible if scope, schedule, cost, and quality are not balanced together.",
    ],
  },
  "1-project-initiation": {
    category: "Lifecycle",
    audience: "PMs starting a new customer request",
    summary:
      "Initiation turns a customer request into an organized FPM project record with defined scope, known funding sources, early budget and schedule assumptions, and Trimble setup.",
    checklist: [
      "Confirm the request form, signatures, customer value assessment, funding sources, and project initiation fee.",
      "Verify space ownership, change-of-use implications, studies needed, and whether the work belongs in FPM or another process.",
      "Create or update the Trimble record with scope, forecast, schedule, cash flow, and document naming discipline.",
    ],
    risks: [
      "Missing signatures or unclear funding sources can stall approvals.",
      "Change-of-use or space ownership issues can alter code, egress, environmental, and permit requirements.",
    ],
  },
  "2-project-approvals": {
    category: "Governance",
    audience: "PMs preparing approval packages and MOUs",
    summary:
      "Approvals determine whether the project can proceed, who must authorize it, and what funding and governance record must exist before FPM begins the next phase.",
    checklist: [
      "Recheck the total project budget against the $250K, $500K, and $5M thresholds.",
      "Prepare CPC or FCPC topline materials with location, scope, value assessment, funding, and cash flow.",
      "Prepare the MOU only after the correct financial approvals are in place.",
      "Coordinate financial account setup so commitments and invoices have the right structure.",
    ],
    risks: [
      "Design-only or feasibility work does not avoid CPC review when the full anticipated project exceeds the threshold.",
      "Board-level budget increases require Board committee attention.",
    ],
  },
  "3-design-phase": {
    category: "Design",
    audience: "PMs managing design professionals and reviews",
    summary:
      "The design phase covers professional services procurement, contract paths, design coordination, utility and commissioning needs, document reviews, standards, regulatory planning, and the Project Management Plan.",
    checklist: [
      "Select the correct professional-services contract path and confirm current templates.",
      "Coordinate architect, consultant, utility, commissioning, sustainability, accessibility, and regulatory inputs early.",
      "Use design document reviews to surface customer, operations, code, constructability, and standards issues.",
      "Maintain a living Project Management Plan covering governance, budget, schedule, risk, and delivery strategy.",
    ],
    risks: [
      "Late utility, signage, artwork, hazmat, or site-investigation issues can disrupt design and procurement.",
      "Uncoordinated design reviews can miss operational or regulatory requirements.",
    ],
  },
  "4-estimating-and-budgeting": {
    category: "Finance",
    audience: "PMs building or revising project budgets",
    summary:
      "Estimating and budgeting translate scope into cost expectations, review gates, worksheet approvals, and budget-change documentation.",
    checklist: [
      "Choose the correct estimate source and level of estimate detail for the project stage.",
      "Route non-FPM estimates for Senior Project Estimator review.",
      "Prepare the budget worksheet and secure Director, Executive Director, AVP CFA, or VPED review as required.",
      "Document current budget, pending increase, proposed budget, commitments, estimate to complete, and completion date for increases.",
    ],
    risks: [
      "Estimates that do not match the design stage can appear more certain than they are.",
      "Budget increases for Board-level projects need Finance Committee approval.",
    ],
  },
  "5-agency-approvals-and-permits": {
    category: "Compliance",
    audience: "PMs coordinating permits, agencies, and jurisdictional approvals",
    summary:
      "This section helps PMs plan for LADBS, HCAi, methane, stormwater, parking, SCAQMD, right-of-way work, construction hours, insurance, bond, and annual reporting requirements.",
    checklist: [
      "Develop a permit strategy during design with the design team and permit expediter.",
      "Identify required permits, plan checks, reports, legal documents, and agency approvals.",
      "Track methane, stormwater, air-quality, traffic, street-use, parking, ADA, and right-of-way obligations.",
      "Keep agency discussions, approvals, testing documents, and modification forms ready for final inspections.",
    ],
    risks: [
      "Permit closeout can be delayed if field inspectors request documents that were not retained.",
      "Methane, stormwater, right-of-way, and construction-hour limits can affect scope and schedule.",
    ],
  },
  "6-construction-phase": {
    category: "Delivery",
    audience: "PMs moving from contract award through closeout",
    summary:
      "The construction phase is the operational heart of the manual, covering contract types, contractor selection, contract preparation, schedule management, site logistics, campus coordination, safety, change orders, final inspections, closeout, and vendor deficiencies.",
    checklist: [
      "Confirm the correct construction contract vehicle and procurement path for the project value and risk.",
      "Baseline and update schedules, procurement, FF&E, general requirements, signage, parking, storage, access, keys, shutdowns, fire impairments, and hot work needs.",
      "Coordinate hazardous materials, job-site safety, campus notifications, landscaping, utilities, restricted work periods, labs, and special facilities.",
      "Manage change orders, final inspections, closeout documents, and vendor deficiency reporting.",
    ],
    risks: [
      "Access, shutdowns, fire impairments, and hot work require careful lead time and campus coordination.",
      "Closeout quality depends on records being gathered throughout construction, not only at the end.",
    ],
  },
  "7-financial-processes": {
    category: "Finance",
    audience: "PMs managing suppliers, commitments, invoices, forecasts, and closeout",
    summary:
      "Financial processes cover supplier approval, insurance and bonds, commitments, procurement thresholds, invoice processing, amendments, Workday, financial closeout, Trimble forecasts, cash flow, year-end, capitalization, conflicts, and GMP tracking.",
    checklist: [
      "Search Jaggaer Marketplace and Workday before requesting a new supplier.",
      "Start supplier registration and FPM prequalification early enough for award timing.",
      "Track commitments, invoices, retention, allowances, amendments, cash flow, forecasts, and year-end activity.",
      "Use capitalization, conflict-of-interest, Trimble transaction, and Widget GMP procedures when applicable.",
    ],
    risks: [
      "A vendor cannot be awarded until registration and approval are complete.",
      "Inaccurate forecasts and cash-flow projections weaken reporting and budget control.",
    ],
  },
  "8-special-procedures-for-projects-at-usc-health-system-facilities": {
    category: "Special",
    audience: "PMs working in Keck, hospital, clinic, HCAi, or CDPH contexts",
    summary:
      "Health-system work has different administration, standards, IT, maintenance, procurement, permitting, inspection, HCAi, infection-control, utility, and CDPH licensing requirements.",
    checklist: [
      "Coordinate early with Keck Medicine administration and facility-specific contacts.",
      "Confirm whether HCAi-1 or HCAi-3 requirements apply and reflect them in design, plan review, permitting, and inspections.",
      "Plan for IOR, testing, infection control, utility shutdowns, contractor handbook requirements, and CDPH licensing.",
      "Separate occupancy milestones from open-for-patients milestones in the schedule.",
    ],
    risks: [
      "Licensing can take six weeks to three months and may require security or infection-control protocols while punchlist work continues.",
      "Keck vendor, IT, facilities, and design-standard expectations may differ from broader USC processes.",
    ],
  },
  "9-project-reports": {
    category: "Reporting",
    audience: "PMs responsible for Trimble updates, leadership reporting, and dashboards",
    summary:
      "Reporting depends on accurate Trimble Project Details, status narratives, KPI reports, risk registers, construction map updates, Board reports, success stories, supply-chain issue tracking, and critical information reporting.",
    checklist: [
      "Keep Project Details current enough for customer, FPM leadership, Provost, KSOM, Keck, FMS, and senior administration reporting.",
      "Write status comments with date, author, concrete tasks, actual or anticipated dates, risks, and next actions.",
      "Update risk registers, KPI reports, project views, Board status materials, campus construction maps, and supply-chain trackers as required.",
    ],
    risks: [
      "Vague status notes like construction underway do not provide enough management visibility.",
      "Dates in comments and Project Details fields should remain consistent.",
    ],
  },
};

export const thresholds = [
  {
    value: "$250K",
    title: "Request-stage senior approval",
    detail:
      "Concept studies, feasibility studies, or projects expected to have a Total Project Budget at or above this amount need Provost, SVP, or Hospital CEO signature on the request form.",
    related: ["1.1", "2.1", "2.4"],
  },
  {
    value: "$500K",
    title: "Capital Planning Committee review",
    detail:
      "Projects at or above this estimated Total Project Budget generally require CPC approval before the MOU is prepared. Feasibility and design-only phases are not a workaround when the full anticipated project crosses the threshold.",
    related: ["2.2", "2.4"],
  },
  {
    value: "$5M",
    title: "Board-level governance",
    detail:
      "Non-hospital projects with a Total Project Budget of $5M or more require Finance and Campus Planning Committee review after CPC. Keck Medicine projects coordinate with the USC Health System Board.",
    related: ["2.3", "9.6"],
  },
  {
    value: "$50K",
    title: "Professional services competitive bidding",
    detail:
      "Version 10.0 changes the threshold for requiring competitive bidding for professional services from $150K to $50K.",
    related: ["3.2", "7.4"],
  },
  {
    value: "$500",
    title: "General LADBS permit trigger",
    detail:
      "The manual notes that LADBS permits are generally required for new construction, additions, alterations, and demolition/removal work valued over $500.",
    related: ["5.1"],
  },
  {
    value: "$203,611",
    title: "2025 ADA path-of-travel valuation",
    detail:
      "For 2025, this alteration/addition valuation threshold is used to determine the extent of ADA upgrades along the exit path of travel and is adjusted annually.",
    related: ["5.1"],
  },
  {
    value: "$1M-$4M",
    title: "Budget worksheet executive review",
    detail:
      "Project budget worksheets in this range need review by the PM's Director plus the PM's Executive Director or the AVP CFA.",
    related: ["4.2"],
  },
  {
    value: ">$4M",
    title: "VPED budget worksheet review",
    detail:
      "Project budget worksheets above $4M need VPED review in addition to PM Director review.",
    related: ["4.2"],
  },
];

export const resourceGroups = [
  {
    title: "Start and Approve",
    items: [
      "Capital Project Request Form",
      "Space Request Form",
      "Services Matrix",
      "Self-Managed Project Request Guidelines",
      "CPC and FCPC topline templates",
      "MOU master and header instructions",
    ],
  },
  {
    title: "Design and Documents",
    items: [
      "Professional services procurement posting form",
      "Master architect and consultant agreement samples",
      "Meridian Explorer and mMobile quick references",
      "Facility design guidelines",
      "Sustainability, signage, artwork, hazmat, and site investigation references",
    ],
  },
  {
    title: "Build and Close",
    items: [
      "Construction contract request materials",
      "General requirements submittals",
      "Site logistics and safety plan references",
      "Shutdown, fire impairment, hot work, key, ID, and access forms",
      "Closeout checklist and vendor deficiency process",
    ],
  },
  {
    title: "Finance and Reporting",
    items: [
      "Supplier registration and sole-source forms",
      "Insurance and bond references",
      "Capitalization spreadsheets",
      "Trimble forecast and transaction instructions",
      "Risk register and project status report materials",
    ],
  },
];

export const landingWorkflows = [
  "Start with a customer request, project initiation fee, scope conversations, and Trimble setup.",
  "Check the approval path based on Total Project Budget, funding source, and customer leadership.",
  "Select design and construction contract paths that match scope, risk, size, and procurement requirements.",
  "Build the estimate, budget worksheet, cash flow, schedule baseline, and reporting structure.",
  "Plan permits, agency reviews, campus logistics, safety, access, utility shutdowns, and special facility requirements.",
  "Manage commitments, invoices, amendments, forecasts, capitalization, closeout, and final reporting.",
];
