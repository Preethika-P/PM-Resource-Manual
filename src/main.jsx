import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import manual from "./data/manualData.json";
import { landingWorkflows, resourceGroups, thresholds } from "./data/curatedContent";
import {
  allSearchTypes,
  cleanPreview,
  getSection,
  getSectionFocus,
  getSubsection,
  groupedSections,
  manualTitle,
  pageLabel,
  pdfPageUrl,
  pdfPath,
  revisionDisplay,
  searchRecords,
  slugToPath,
  subsectionPath,
} from "./utils";
import "./styles.css";

function useLocationState() {
  const [location, setLocation] = useState({
    path: window.location.pathname,
    search: window.location.search,
  });

  useEffect(() => {
    const onPop = () => setLocation({ path: window.location.pathname, search: window.location.search });
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (href) => {
    window.history.pushState({}, "", href);
    setLocation({ path: window.location.pathname, search: window.location.search });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { ...location, navigate };
}

function Link({ href, navigate, children, className, ...props }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        if (href.startsWith("http") || href.startsWith(pdfPath) || href.includes("#page=")) return;
        event.preventDefault();
        navigate(href);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

function Header({ navigate }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const suggestions = useMemo(() => searchRecords(query).slice(0, 6), [query]);

  function submit(event) {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    setOpen(false);
  }

  return (
    <header className="app-header">
      <div className="usc-bar">
        <Link href="/" navigate={navigate} className="brand">
          <img src="/assets/fpm-usc-logo.svg" alt="USC FPM" />
          <span>Project Management Resource Manual</span>
        </Link>
        <form className="global-search" onSubmit={submit} role="search">
          <label htmlFor="global-search">Search manual</label>
          <input
            id="global-search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(Boolean(event.target.value.trim()));
            }}
            onFocus={() => setOpen(Boolean(query.trim()))}
            placeholder="Search approvals, MOU, Trimble, permits..."
          />
          <button type="submit">Search</button>
          {open && (
            <div className="search-popover">
              {suggestions.length ? (
                suggestions.map((item) => (
                  <Link key={item.id} href={item.href} navigate={navigate} className="suggestion" onClick={() => setOpen(false)}>
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </Link>
                ))
              ) : (
                <p>No quick matches yet.</p>
              )}
            </div>
          )}
        </form>
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/" navigate={navigate}>Home</Link>
        <Link href="/manual" navigate={navigate}>Manual</Link>
        <Link href="/search" navigate={navigate}>Search</Link>
        <Link href="/process-map" navigate={navigate}>Process Map</Link>
        <Link href="/thresholds" navigate={navigate}>Thresholds</Link>
        <Link href="/tools" navigate={navigate}>Tools</Link>
        <Link href="/references" navigate={navigate}>References</Link>
        <Link href="/pdf" navigate={navigate}>Full PDF</Link>
        <label className="section-jump">
          <span>Jump to section</span>
          <select
            defaultValue=""
            onChange={(event) => {
              if (!event.target.value) return;
              navigate(slugToPath(event.target.value));
              event.target.value = "";
            }}
          >
            <option value="">Sections</option>
            {manual.sections.map((section) => (
              <option key={section.id} value={section.id}>{section.title}</option>
            ))}
          </select>
        </label>
      </nav>
    </header>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div>
        <strong>{manualTitle}</strong>
        <span>{revisionDisplay}</span>
      </div>
      <p>
        This website is a navigational companion. Use the attached PDF and current Trimble source
        documents for complete procedure language, exact exhibit links, and active forms.
      </p>
      <div className="footer-links">
        <Link href="/" navigate={navigate}>Home</Link>
        <Link href="/manual" navigate={navigate}>Manual pages</Link>
        <a href={pdfPath} target="_blank" rel="noreferrer">Open PDF</a>
      </div>
    </footer>
  );
}

function NoticePill() {
  return (
    <div className="revision-notice" aria-label="Manual revision">
      <strong>{manualTitle}</strong>
      <span>{revisionDisplay}</span>
    </div>
  );
}

function HomePage({ navigate }) {
  const groups = groupedSections();
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <NoticePill />
          <p className="eyebrow">Facilities Planning & Management Services</p>
          <h1>USC FPM Project Management Manual</h1>
          <p>
            Browse the manual by lifecycle, open section-specific pages, search every section and
            appendix, jump to PDF source pages, and use focused checklists for approvals, design,
            construction, financials, reporting, health-system work, and closeout.
          </p>
          <div className="hero-actions">
            <Link href="/manual" navigate={navigate} className="button primary">Browse manual</Link>
            <Link href="/search" navigate={navigate} className="button secondary">Global search</Link>
            <a href={pdfPath} className="button secondary" target="_blank" rel="noreferrer">Open PDF</a>
          </div>
        </div>
        <div className="hero-panel">
          <div><strong>{manual.pages}</strong><span>PDF pages</span></div>
          <div><strong>{manual.sections.length}</strong><span>major entries</span></div>
          <div><strong>113</strong><span>subsections</span></div>
          <div><strong>4</strong><span>appendix tools</span></div>
        </div>
      </section>

      <section className="band">
        <div className="section-title">
          <p className="eyebrow">How to use this site</p>
          <h2>Designed for fast lookup and deeper reading</h2>
        </div>
        <div className="feature-grid">
          {[
            ["Separate pages", "Every major manual section has its own page with source page ranges, curated summary, checklists, risks, subsections, and PDF links."],
            ["Subsection pages", "Each subsection opens into a focused detail page with extracted source context and a direct link to the relevant PDF page."],
            ["Global search", "The top search bar searches section titles, subsection titles, excerpts, exhibits, resources, acronyms, and participant references."],
            ["Reference hub", "Appendix material is grouped into exhibits, online resources, acronyms, and participant directory lines so the long back matter is easier to scan."],
          ].map(([title, body]) => (
            <article className="feature-card" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band warm">
        <div className="section-title">
          <p className="eyebrow">Project lifecycle</p>
          <h2>From request to reporting</h2>
        </div>
        <ol className="workflow-list">
          {landingWorkflows.map((item) => <li key={item}>{item}</li>)}
        </ol>
      </section>

      <section className="band">
        <div className="section-title">
          <p className="eyebrow">High-use manual tools</p>
          <h2>Fast paths for the work PMs repeat most often</h2>
        </div>
        <div className="feature-grid">
          {[
            ["Approval finder", "Use the thresholds page to check $250K, $500K, $5M, budget-review, permit, and procurement triggers before preparing the MOU."],
            ["Process map", "Scan the lifecycle page to see which manual sections matter at request, design, permit, construction, financial, closeout, and reporting moments."],
            ["Subsection articles", "Open any subsection to see source notes, requirements, systems, and source-page links without hunting through the PDF."],
            ["Reference drawer", "Use the references page for exhibits, Trimble library folders, acronyms, and participant-directory lines."],
          ].map(([title, body]) => (
            <article className="feature-card" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="section-title">
          <p className="eyebrow">Manual map</p>
          <h2>Browse by operating area</h2>
        </div>
        <div className="group-grid">
          {Object.entries(groups).map(([category, sections]) => (
            <article className="group-card" key={category}>
              <h3>{category}</h3>
              {sections.map((section) => (
                <Link key={section.id} href={slugToPath(section.id)} navigate={navigate}>
                  <span>{section.title}</span>
                  <small>{pageLabel(section)}</small>
                </Link>
              ))}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ManualPage({ navigate }) {
  const [area, setArea] = useState("All");
  const [query, setQuery] = useState("");
  const areas = ["All", ...Array.from(new Set(manual.sections.map((section) => getSectionFocus(section).category)))];
  const sections = manual.sections.filter((section) => {
    const focus = getSectionFocus(section);
    const matchesArea = area === "All" || focus.category === area;
    const text = `${section.title} ${focus.summary} ${section.textPreview} ${section.subsections?.map((s) => s.title).join(" ")}`.toLowerCase();
    return matchesArea && text.includes(query.toLowerCase());
  });

  return (
    <section className="page-shell">
      <aside className="page-sidebar">
        <h2>Manual Pages</h2>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter manual pages" />
        <div className="chip-stack">
          {areas.map((item) => (
            <button key={item} className={area === item ? "active" : ""} onClick={() => setArea(item)}>{item}</button>
          ))}
        </div>
      </aside>
      <main className="page-main">
        <div className="page-heading">
          <p className="eyebrow">Manual coverage</p>
          <h1>Detailed section pages</h1>
          <p>Each page combines extracted manual context with practical summaries, checklists, risks, subsections, and source links.</p>
        </div>
        <div className="manual-card-grid">
          {sections.map((section) => {
            const focus = getSectionFocus(section);
            return (
              <article className="manual-card" key={section.id}>
                <div className="card-topline">
                  <span>{focus.category}</span>
                  <span>{pageLabel(section)}</span>
                </div>
                <h2>{section.title}</h2>
                <p>{focus.summary}</p>
                {section.systemsAndTerms?.length ? (
                  <div className="term-row">{section.systemsAndTerms.map((term) => <span key={term}>{term}</span>)}</div>
                ) : null}
                <div className="subsection-count">{section.subsections?.length || 0} subsections · about {section.wordCountApprox} extracted words</div>
                <Link href={slugToPath(section.id)} navigate={navigate} className="text-link">Open page</Link>
              </article>
            );
          })}
        </div>
      </main>
    </section>
  );
}

function SectionPage({ sectionId, navigate }) {
  const section = getSection(sectionId);
  if (!section) return <NotFound navigate={navigate} />;
  const focus = getSectionFocus(section);
  const nextSections = manual.sections.filter((item) => item.id !== section.id).slice(0, 4);

  return (
    <section className="detail-layout">
      <aside className="toc">
        <Link href="/manual" navigate={navigate} className="back-link">Back to manual</Link>
        <h2>{section.title}</h2>
        <a href={pdfPageUrl(section.page)} target="_blank" rel="noreferrer">{pageLabel(section)}</a>
        <nav>
          {section.subsections?.map((subsection) => (
            <Link key={subsection.id} href={subsectionPath(section.id, subsection.id)} navigate={navigate}>
              {subsection.title}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="detail-main">
        <div className="detail-hero">
          <div className="card-topline">
            <span>{focus.category}</span>
            <span>{pageLabel(section)}</span>
          </div>
          <h1>{section.title}</h1>
          <p>{focus.summary}</p>
          <div className="hero-actions compact">
            <a className="button primary" href={pdfPageUrl(section.page)} target="_blank" rel="noreferrer">Open source page</a>
            <button className="button secondary dark" onClick={() => window.print()}>Print page</button>
          </div>
        </div>

        <nav className="section-tabs" aria-label="Section page tabs">
          <a href="#overview">Overview</a>
          <a href="#subsections">Subsections</a>
          <a href="#notes">Source Notes</a>
          <a href="#requirements">Requirements</a>
          <a href="#related">Related</a>
        </nav>

        <div className="insight-grid" id="overview">
          <article className="insight-card">
            <h2>Who uses this</h2>
            <p>{focus.audience}</p>
          </article>
          <article className="insight-card">
            <h2>PM checklist</h2>
            <ul>{focus.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className="insight-card">
            <h2>Risks to watch</h2>
            <ul>{focus.risks.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className="insight-card">
            <h2>Systems and terms</h2>
            {section.systemsAndTerms?.length ? (
              <div className="term-row block">{section.systemsAndTerms.map((term) => <span key={term}>{term}</span>)}</div>
            ) : (
              <p>Open the PDF source for exact forms, systems, and contacts named in this section.</p>
            )}
          </article>
        </div>

        <section className="content-section" id="subsections">
          <h2>Subsections</h2>
          <div className="subsection-list">
            {section.subsections?.length ? section.subsections.map((subsection) => (
              <article key={subsection.id} className="subsection-row">
                <div>
                  <h3>{subsection.title}</h3>
                  <p>{cleanPreview(subsection.textPreview || section.textPreview, 360)}</p>
                  {subsection.systemsAndTerms?.length ? (
                    <div className="term-row">{subsection.systemsAndTerms.map((term) => <span key={term}>{term}</span>)}</div>
                  ) : null}
                  <small>{pageLabel(subsection)} · about {subsection.wordCountApprox} extracted words</small>
                </div>
                <Link href={subsectionPath(section.id, subsection.id)} navigate={navigate} className="button small">Open</Link>
              </article>
            )) : (
              <article className="source-box">
                <h3>Source preview</h3>
                <p>{cleanPreview(section.textPreview, 1200)}</p>
              </article>
            )}
          </div>
        </section>

        <section className="content-section" id="notes">
          <h2>Detailed source notes</h2>
          <div className="note-grid">
            {(section.sourceNotes?.length ? section.sourceNotes : [cleanPreview(section.textPreview, 900)]).map((note, index) => (
              <article className="note-card" key={`${note}-${index}`}>
                <span>{index + 1}</span>
                <p>{note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="requirements">
          <h2>Requirement-style reminders</h2>
          <div className="requirement-list">
            {(section.requirements?.length ? section.requirements : focus.checklist).map((item, index) => (
              <div key={`${item}-${index}`} className="requirement-item">{item}</div>
            ))}
          </div>
        </section>

        <section className="content-section" id="related">
          <h2>Related pages</h2>
          <div className="related-grid">
            {nextSections.map((item) => (
              <Link href={slugToPath(item.id)} navigate={navigate} className="related-card" key={item.id}>
                <strong>{item.title}</strong>
                <span>{pageLabel(item)}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </section>
  );
}

function SubsectionPage({ sectionId, subsectionId, navigate }) {
  const section = getSection(sectionId);
  const subsection = getSubsection(sectionId, subsectionId);
  if (!section || !subsection) return <NotFound navigate={navigate} />;
  const focus = getSectionFocus(section);

  return (
    <section className="article-page">
      <div className="article-heading">
        <Link href={slugToPath(section.id)} navigate={navigate} className="back-link">Back to {section.title}</Link>
        <div className="card-topline">
          <span>{focus.category}</span>
          <span>{pageLabel(subsection)}</span>
        </div>
        <h1>{subsection.title}</h1>
        <p>{cleanPreview(subsection.textPreview || section.textPreview, 520)}</p>
        <div className="hero-actions compact">
          <a className="button primary" href={pdfPageUrl(subsection.page)} target="_blank" rel="noreferrer">Open PDF source</a>
          <Link className="button secondary light" href="/search" navigate={navigate}>Search related terms</Link>
        </div>
      </div>
      <div className="article-grid">
        <article className="source-box large">
          <h2>Manual source notes</h2>
          <div className="note-grid single">
            {(subsection.sourceNotes?.length ? subsection.sourceNotes : [cleanPreview(subsection.textPreview || section.textPreview, 1200)]).map((note, index) => (
              <article className="note-card" key={`${note}-${index}`}>
                <span>{index + 1}</span>
                <p>{note}</p>
              </article>
            ))}
          </div>
        </article>
        <aside className="source-box">
          <h2>Section context</h2>
          <p>{focus.summary}</p>
          {subsection.systemsAndTerms?.length ? (
            <>
              <h3>Systems and terms</h3>
              <div className="term-row block">{subsection.systemsAndTerms.map((term) => <span key={term}>{term}</span>)}</div>
            </>
          ) : null}
          <h3>Requirements surfaced</h3>
          <ul>{(subsection.requirements?.length ? subsection.requirements : focus.checklist).slice(0, 6).map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>Checklist</h3>
          <ul>{focus.checklist.slice(0, 4).map((item) => <li key={item}>{item}</li>)}</ul>
        </aside>
      </div>
    </section>
  );
}

function SearchPage({ search, navigate }) {
  const params = new URLSearchParams(search);
  const initial = params.get("q") || "";
  const [query, setQuery] = useState(initial);
  const [type, setType] = useState("All");
  const results = useMemo(() => searchRecords(query, type), [query, type]);

  return (
    <section className="search-page">
      <div className="page-heading">
        <p className="eyebrow">Global search</p>
        <h1>Search the manual portal</h1>
        <p>Search section pages, subsections, source excerpts, exhibit lines, Trimble resources, acronyms, and participant references.</p>
      </div>
      <div className="search-controls">
        <input value={query} onChange={(event) => setQuery(event.target.value)} autoFocus placeholder="Search anything in the manual..." />
        <select value={type} onChange={(event) => setType(event.target.value)}>
          {allSearchTypes().map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <p className="result-line">{results.length} results</p>
      <div className="result-list">
        {results.map((item) => (
          <Link key={item.id} href={item.href} navigate={navigate} className="result-card">
            <span>{item.type}</span>
            <h2>{item.title}</h2>
            <p>{item.subtitle}</p>
            <small>{cleanPreview(item.body, 260)}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ThresholdsPage() {
  return (
    <section className="standard-page">
      <div className="page-heading">
        <p className="eyebrow">Decision support</p>
        <h1>Thresholds, approvals, and review triggers</h1>
        <p>Use this page as an orientation layer before opening the exact procedure text in the PDF.</p>
      </div>
      <div className="threshold-grid">
        {thresholds.map((item) => (
          <article className="threshold-card" key={item.value + item.title}>
            <strong>{item.value}</strong>
            <h2>{item.title}</h2>
            <p>{item.detail}</p>
            <small>Related sections: {item.related.join(", ")}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProcessMapPage({ navigate }) {
  const stages = [
    {
      title: "1. Intake and Initiation",
      sections: ["1-project-initiation", "revisions-in-version-10-0", "introduction"],
      work: ["Customer request", "Project initiation fee", "Scope scenarios", "Preliminary budget", "Trimble setup"],
    },
    {
      title: "2. Approvals and Funding",
      sections: ["2-project-approvals", "4-estimating-and-budgeting"],
      work: ["SVP/Provost checks", "CPC/Board path", "MOU", "Financial account setup", "Budget worksheet"],
    },
    {
      title: "3. Design and Preconstruction",
      sections: ["3-design-phase", "5-agency-approvals-and-permits"],
      work: ["Professional services", "Design coordination", "Reviews", "Permitting strategy", "Regulatory requirements"],
    },
    {
      title: "4. Construction Delivery",
      sections: ["6-construction-phase"],
      work: ["Contract preparation", "Schedules", "Logistics", "Access", "Shutdowns", "Safety", "Change orders"],
    },
    {
      title: "5. Financial Controls",
      sections: ["7-financial-processes"],
      work: ["Supplier approval", "Commitments", "Procurement", "Invoices", "Forecasts", "Cash flow", "Capitalization"],
    },
    {
      title: "6. Special Facilities and Reporting",
      sections: ["8-special-procedures-for-projects-at-usc-health-system-facilities", "9-project-reports"],
      work: ["HCAi/CDPH", "Licensing", "Trimble reports", "KPI reports", "Risk register", "Board reports"],
    },
  ];

  return (
    <section className="standard-page">
      <div className="page-heading">
        <p className="eyebrow">Lifecycle map</p>
        <h1>Process map across the full manual</h1>
        <p>Use this page when you know where you are in a project but not which manual sections to open.</p>
      </div>
      <div className="process-timeline">
        {stages.map((stage) => (
          <article className="process-card" key={stage.title}>
            <div>
              <h2>{stage.title}</h2>
              <div className="term-row block">{stage.work.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
            <div className="process-links">
              {stage.sections.map((id) => {
                const section = getSection(id);
                return section ? <Link key={id} href={slugToPath(id)} navigate={navigate}>{section.title}</Link> : null;
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ToolsPage({ navigate }) {
  const toolCards = [
    {
      title: "Approval Readiness",
      prompt: "Before an MOU, confirm the Total Project Budget, request signatures, CPC/FCPC route, customer funding, and cash flow.",
      links: ["2-project-approvals", "4-estimating-and-budgeting"],
    },
    {
      title: "Design Readiness",
      prompt: "Before contracting design services, confirm scope, consultant path, procurement threshold, standards, utility needs, reviews, and regulatory strategy.",
      links: ["3-design-phase", "5-agency-approvals-and-permits"],
    },
    {
      title: "Construction Start",
      prompt: "Before work starts, confirm contract vehicle, schedule baseline, logistics, parking, access, IDs, keys, shutdowns, hot work, safety, and campus notices.",
      links: ["6-construction-phase"],
    },
    {
      title: "Financial Control",
      prompt: "Before award or invoice processing, confirm supplier approval, prequalification, procurement path, commitments, invoice rules, retention, amendments, and forecasts.",
      links: ["7-financial-processes"],
    },
    {
      title: "Health-System Work",
      prompt: "For Keck/HCAi/CDPH projects, distinguish HCAi-1 and HCAi-3 needs, plan review, permits, IOR/testing, infection control, utilities, and licensing milestones.",
      links: ["8-special-procedures-for-projects-at-usc-health-system-facilities"],
    },
    {
      title: "Reporting Hygiene",
      prompt: "Keep Trimble details, status comments, KPI data, risk registers, Board reports, construction maps, and supply-chain trackers current.",
      links: ["9-project-reports"],
    },
  ];

  return (
    <section className="standard-page">
      <div className="page-heading">
        <p className="eyebrow">PM tools</p>
        <h1>Practical checklists built from the manual</h1>
        <p>These are not replacements for the PDF. They are fast working surfaces that point back to the relevant manual pages.</p>
      </div>
      <div className="tool-grid">
        {toolCards.map((tool) => (
          <article className="tool-card" key={tool.title}>
            <h2>{tool.title}</h2>
            <p>{tool.prompt}</p>
            <div className="process-links">
              {tool.links.map((id) => {
                const section = getSection(id);
                return section ? <Link key={id} href={slugToPath(id)} navigate={navigate}>{section.title}</Link> : null;
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ReferencesPage({ search }) {
  const params = new URLSearchParams(search);
  const initial = params.get("tab") || "exhibits";
  const [tab, setTab] = useState(manual.appendices[initial] ? initial : "exhibits");
  const [query, setQuery] = useState("");
  const lines = manual.appendices[tab].filter((line) => line.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="reference-page">
      <div className="page-heading">
        <p className="eyebrow">Appendix hub</p>
        <h1>Exhibits, resources, acronyms, and participants</h1>
        <p>The manual back matter is long, so this page turns it into searchable reference lists.</p>
      </div>
      <div className="reference-layout">
        <aside className="reference-nav">
          {Object.keys(manual.appendices).map((key) => (
            <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>
              {key}
            </button>
          ))}
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Filter ${tab}`} />
          <div className="resource-group-list">
            {resourceGroups.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </aside>
        <main className="reference-list">
          <h2>{tab[0].toUpperCase() + tab.slice(1)}</h2>
          <p>{lines.length} matching lines</p>
          {lines.map((line, index) => <div className="reference-line" key={`${line}-${index}`}>{line}</div>)}
        </main>
      </div>
    </section>
  );
}

function PdfPage() {
  return (
    <section className="pdf-page">
      <div className="pdf-heading">
        <div>
          <p className="eyebrow">Source document</p>
          <h1>Full PDF manual</h1>
          <p>Use the embedded PDF for complete procedure language, page numbers, and original formatting.</p>
        </div>
        <a href={pdfPath} target="_blank" rel="noreferrer" className="button primary">Open in new tab</a>
      </div>
      <object className="pdf-viewer" data={pdfPath} type="application/pdf">
        <p>Your browser cannot display the PDF inline. <a href={pdfPath}>Open it here.</a></p>
      </object>
    </section>
  );
}

function NotFound({ navigate }) {
  return (
    <section className="standard-page">
      <div className="page-heading">
        <p className="eyebrow">Not found</p>
        <h1>This page does not exist.</h1>
        <p>Try the manual index or global search.</p>
        <Link href="/manual" navigate={navigate} className="button primary">Back to manual</Link>
      </div>
    </section>
  );
}

function App() {
  const location = useLocationState();
  const { path, search, navigate } = location;
  let page;

  if (path === "/") page = <HomePage navigate={navigate} />;
  else if (path === "/manual") page = <ManualPage navigate={navigate} />;
  else if (path === "/search") page = <SearchPage search={search} navigate={navigate} />;
  else if (path === "/process-map") page = <ProcessMapPage navigate={navigate} />;
  else if (path === "/thresholds") page = <ThresholdsPage />;
  else if (path === "/tools") page = <ToolsPage navigate={navigate} />;
  else if (path === "/references") page = <ReferencesPage search={search} />;
  else if (path === "/pdf") page = <PdfPage />;
  else if (path.startsWith("/sections/")) {
    const parts = path.split("/").filter(Boolean);
    page = parts.length === 2
      ? <SectionPage sectionId={parts[1]} navigate={navigate} />
      : <SubsectionPage sectionId={parts[1]} subsectionId={parts[2]} navigate={navigate} />;
  } else page = <NotFound navigate={navigate} />;

  return (
    <>
      <Header navigate={navigate} />
      {page}
      <Footer navigate={navigate} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
