"use client";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import type { Demo, InsightDetail, ServiceDetail } from "@/lib/demos";

export type DemoQuery = {
  topic?: string;
  checkin?: string;
  checkout?: string;
  guests?: string;
  q?: string;
};

const navLabelsByIndustry: Record<string, Record<string, string>> = {
  finance: { about: "Firm", services: "Advisory", insights: "Perspectives", contact: "Contact" },
  dental: { about: "Our Team", services: "Treatments", insights: "Patient Guide", contact: "Book Visit" },
  manufacturing: { about: "Facility", services: "Capabilities", insights: "Engineering", contact: "RFQ" },
  hardware: { about: "Company", services: "Catalog", insights: "Playbooks", contact: "Get Quote" },
  fmcg: { about: "Growers", services: "Our Range", insights: "Journal", contact: "Stockists" },
  hotel: { about: "The House", services: "Stay & Dine", insights: "Local Guide", contact: "Reserve" },
};

const arrow = <span aria-hidden="true">&rarr;</span>;
const roman = ["I", "II", "III", "IV"];

function telUrl(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

/* ============================================================================
   SHARED SMALL HELPERS
   ============================================================================ */
function ContactFormCore({
  demo: d,
  industry,
  query,
  heading,
  subcopy,
  submitLabel,
  className = "",
}: {
  demo: Demo;
  industry: string;
  query: DemoQuery;
  heading: string;
  subcopy: string;
  submitLabel: string;
  className?: string;
}) {
  const [sent, setSent] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(query.topic ?? "");
  const initialMessage = [
    query.checkin || query.checkout
      ? `Dates: ${query.checkin || "flexible"} to ${query.checkout || "flexible"} (${query.guests || "2 guests"}).`
      : "",
    query.q ? `Part / reference inquiry: ${query.q}` : "",
    query.topic && !d.services.some((s) => s.title === query.topic)
      ? `Regarding: ${query.topic}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <form className={`xform xform-${industry} ${className}`} onSubmit={handleSubmit}>
      <div className="xform-head">
        <h3>{heading}</h3>
        <p>{subcopy}</p>
      </div>
      <div className="xform-pair">
        <label>
          Full name
          <input required placeholder="Your name" />
        </label>
        <label>
          Email address
          <input required type="email" placeholder="you@company.com" />
        </label>
      </div>
      <div className="xform-pair">
        <label>
          Phone (optional)
          <input type="tel" placeholder="+1 (555) 000-0000" />
        </label>
        <label>
          Area of interest
          <select value={selectedTopic} onChange={(e) => setSelectedTopic(e.target.value)}>
            <option value="">Select an offering</option>
            {d.services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="General inquiry">General inquiry</option>
          </select>
        </label>
      </div>
      <label>
        Message
        <textarea
          rows={5}
          required
          defaultValue={initialMessage}
          placeholder="Tell us about your timeline, goals, or questions..."
        />
      </label>
      <button type="submit" className="xbtn-primary">
        {submitLabel} {arrow}
      </button>
      {sent && (
        <div className="sent-banner" role="status">
          <strong>Thank you.</strong> Your inquiry for {d.brand} has been recorded in this demo.
        </div>
      )}
    </form>
  );
}

function FaqAccordion({ faqs, variant = "line" }: { faqs: ServiceDetail["faqs"]; variant?: "line" | "card" | "box" }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className={`xfaq xfaq-${variant}`}>
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div className={`xfaq-item ${isOpen ? "open" : ""}`} key={faq.q}>
            <button
              type="button"
              className="xfaq-q"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
            >
              <span>{faq.q}</span>
              <b aria-hidden="true">{isOpen ? "−" : "+"}</b>
            </button>
            {isOpen && <p className="xfaq-a">{faq.a}</p>}
          </div>
        );
      })}
    </div>
  );
}

function SpecTable({
  columns,
  rows,
  className = "",
}: {
  columns: string[];
  rows: string[][];
  className?: string;
}) {
  return (
    <div className={`detail-table-wrap ${className}`}>
      <table className="detail-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((cell, ci) => (
                <td key={ci} className={ci === 0 ? "primary-cell" : ""}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RelatedGrid({
  industry,
  items,
  kind,
  heading,
  eyebrow,
}: {
  industry: string;
  items: { slug: string; image: string; alt: string; meta: string; title: string; copy: string }[];
  kind: "services" | "insights";
  heading: string;
  eyebrow: string;
}) {
  return (
    <section className={`xrelated xrelated-${industry}`}>
      <div className="section-bar">
        <div>
          <span className="demo-eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
        </div>
        <Link className="demo-text-link" href={`/demo/${industry}/${kind}`}>
          View all {arrow}
        </Link>
      </div>
      <div className="xrelated-grid">
        {items.map((r) => (
          <Link className="xrelated-card" href={`/demo/${industry}/${kind}/${r.slug}`} key={r.slug}>
            <img src={r.image} alt={r.alt} />
            <div>
              <small>{r.meta}</small>
              <h3>{r.title}</h3>
              <p>{r.copy}</p>
              <b>Read more {arrow}</b>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
   1. FINANCE — ALDER & ROWE (Editorial Navy & Brass · Ledgers · Monograph)
   ============================================================================ */
function FinanceInner({ demo: d, page, query }: { demo: Demo; page: string; query: DemoQuery }) {
  if (page === "about") {
    return (
      <div className="xp xp-finance">
        <header className="fin-masthead">
          <div className="fin-masthead-meta">
            <span>DOSSIER / THE FIRM</span>
            <span>{d.established.toUpperCase()}</span>
          </div>
          <h1>
            Independent stewardship,
            <br />
            <em>measured in decades.</em>
          </h1>
          <div className="fin-masthead-cols">
            <p>{d.about[0]}</p>
            <p>{d.about[1]}</p>
          </div>
        </header>

        <section className="fin-stat-wall">
          {d.stats.map(([val, label, note]) => (
            <div key={label}>
              <strong>{val}</strong>
              <b>{label}</b>
              <small>{note}</small>
            </div>
          ))}
        </section>

        <section className="fin-principles">
          <div className="fin-section-label">01 / FIDUCIARY CHARTER</div>
          <div className="fin-principles-list">
            {d.values.map(([num, title, copy]) => (
              <article key={num} className="fin-principle-row">
                <span className="fin-num">{num}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="fin-roster">
          <div className="fin-section-label">02 / SENIOR PARTNERS</div>
          <div className="fin-roster-rows">
            {d.team.map((m) => (
              <article className="fin-roster-row" key={m.name}>
                <span className="fin-initials">{m.initials}</span>
                <div>
                  <h3>{m.name}</h3>
                  <small>{m.role}</small>
                </div>
                <span className="fin-specialty">{m.specialty}</span>
                <p>{m.bio}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (page === "services") {
    return (
      <div className="xp xp-finance">
        <header className="fin-masthead">
          <div className="fin-masthead-meta">
            <span>ADVISORY MANDATES</span>
            <span>FEE-ONLY RIA</span>
          </div>
          <h1>
            Disciplined counsel for
            <br />
            <em>complex balance sheets.</em>
          </h1>
        </header>

        <section className="fin-ledger-wrap">
          <div className="fin-ledger-head">
            <span>CODE</span>
            <span>DISCIPLINE</span>
            <span>OVERVIEW</span>
            <span>MANDATE</span>
            <span />
          </div>
          {d.services.map((s) => (
            <Link href={`/demo/finance/services/${s.slug}`} className="fin-ledger-row" key={s.slug}>
              <span className="ledger-code">{s.code}</span>
              <h2>{s.title}</h2>
              <p>{s.tagline}</p>
              <span className="fin-ledger-meta">{s.metaValue}</span>
              <b className="fin-ledger-arr">{arrow}</b>
            </Link>
          ))}
        </section>

        <section className="fin-dark-band">
          <div>
            <span className="demo-eyebrow light-eyebrow">TRANSPARENT ALIGNMENT</span>
            <h2>Zero commissions. Zero proprietary products.</h2>
          </div>
          <Link href="/demo/finance/contact" className="xbtn-brass">
            Request fee schedule {arrow}
          </Link>
        </section>
      </div>
    );
  }

  if (page === "insights") {
    const [lead, ...rest] = d.insights;
    return (
      <div className="xp xp-finance">
        <header className="fin-dark-masthead">
          <span>ALDER &amp; ROWE JOURNAL</span>
          <h1>
            Perspectives &amp; <em>Market Letters.</em>
          </h1>
          <p>Research notes, liquidity planning essays, and generational governance frameworks.</p>
        </header>

        <section className="fin-broadsheet">
          <Link href={`/demo/finance/insights/${lead.slug}`} className="fin-lead-story">
            <img src={lead.image} alt={lead.title} />
            <div>
              <small>{lead.category} &middot; {lead.date}</small>
              <h2>{lead.title}</h2>
              <p>{lead.excerpt}</p>
              <span>Read lead essay {arrow}</span>
            </div>
          </Link>

          <div className="fin-archive-list">
            {rest.map((ins, i) => (
              <Link href={`/demo/finance/insights/${ins.slug}`} className="fin-archive-row" key={ins.slug}>
                <span className="fin-num">0{i + 2}</span>
                <div>
                  <small>{ins.category} &middot; {ins.date} &middot; {ins.readTime}</small>
                  <h3>{ins.title}</h3>
                  <p>{ins.excerpt}</p>
                </div>
                <b className="fin-archive-author">{ins.author}</b>
              </Link>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="xp xp-finance">
      <header className="fin-masthead">
        <div className="fin-masthead-meta">
          <span>PRIVATE INQUIRY</span>
          <span>CONFIDENTIAL</span>
        </div>
        <h1>
          Begin a measured
          <br />
          <em>conversation.</em>
        </h1>
      </header>
      <section className="fin-contact-grid">
        <aside className="fin-offices">
          <div className="fin-office-card dark">
            <small>BOSTON HEADQUARTERS</small>
            <strong>One Beacon Street</strong>
            <p>Boston, MA 02108</p>
            <a href={telUrl(d.phone)}>{d.phone}</a>
          </div>
          <div className="fin-office-card">
            <small>NEW YORK OFFICE</small>
            <strong>Midtown Manhattan</strong>
            <p>By private appointment</p>
            <a href={`mailto:${d.email}`}>{d.email}</a>
          </div>
          <div className="fin-office-hours">
            <small>HOURS</small>
            <span>{d.hours}</span>
          </div>
        </aside>
        <ContactFormCore
          demo={d}
          industry="finance"
          query={query}
          heading="Confidential inquiry"
          subcopy="All correspondence is handled directly by a senior partner."
          submitLabel="Send private inquiry"
        />
      </section>
    </div>
  );
}

/* ============================================================================
   2. DENTAL — WILLOW CREEK (Calm Mint · Pills · Friendly Wellness)
   ============================================================================ */
function DentalInner({ demo: d, page, query }: { demo: Demo; page: string; query: DemoQuery }) {
  const [catFilter, setCatFilter] = useState("ALL");

  if (page === "about") {
    return (
      <div className="xp xp-dental">
        <section className="den-welcome-hero">
          <span className="den-pill">👋 WELCOME TO {d.brand.toUpperCase()}</span>
          <h1>
            Dentistry built around
            <br />
            <em>calm, unhurried care.</em>
          </h1>
          <p>{d.about[0]}</p>
          <div className="den-trust-bubbles">
            {d.stats.map(([v, t, s]) => (
              <div key={t}>
                <strong>{v}</strong>
                <span>{t}</span>
                <small>{s}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="den-team-section">
          <div className="den-center-head">
            <span className="den-pill soft">YOUR CARE TEAM</span>
            <h2>Friendly faces you&apos;ll actually look forward to seeing.</h2>
          </div>
          <div className="den-team-grid">
            {d.team.map((m) => (
              <article className="den-team-card" key={m.name}>
                <div className="den-avatar">{m.initials}</div>
                <span className="den-spec-chip">{m.specialty}</span>
                <h3>{m.name}</h3>
                <div className="den-role">{m.role}</div>
                <p>{m.bio}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="den-comfort-band">
          <div className="den-comfort-inner">
            <h2>Every comfort comes standard.</h2>
            <div className="den-comfort-grid">
              {d.values.map(([num, title, body]) => (
                <article key={num}>
                  <b>✓</b>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (page === "services") {
    return (
      <div className="xp xp-dental">
        <section className="den-welcome-hero compact">
          <span className="den-pill">COMPREHENSIVE CARE MENU</span>
          <h1>
            Gentle treatments for <em>every age.</em>
          </h1>
          <p>Upfront pricing, digital low-dose imaging, and clear options before we begin.</p>
        </section>

        <section className="den-cards-grid">
          {d.services.map((s) => (
            <article className="den-service-card" key={s.slug}>
              <Link href={`/demo/dental/services/${s.slug}`} className="den-service-img">
                <img src={s.image} alt={s.imageAlt} />
                <span>{s.metaValue}</span>
              </Link>
              <div className="den-service-body">
                <h2>
                  <Link href={`/demo/dental/services/${s.slug}`}>{s.title}</Link>
                </h2>
                <p>{s.tagline}</p>
                <div className="den-service-foot">
                  <Link className="xbtn-pill" href={`/demo/dental/services/${s.slug}`}>
                    Explore visit {arrow}
                  </Link>
                  <Link href={`/demo/dental/contact?topic=${encodeURIComponent(s.title)}`}>Book</Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="den-helper-banner">
          <div>
            <h3>Not sure which visit you need?</h3>
            <p>Start with a calm 75-minute New Patient Wellness Visit and we&apos;ll map everything clearly.</p>
          </div>
          <Link href="/demo/dental/contact" className="xbtn-pill">
            Book consultation {arrow}
          </Link>
        </section>
      </div>
    );
  }

  if (page === "insights") {
    const categories = ["ALL", ...Array.from(new Set(d.insights.map((i) => i.category)))];
    const shown = catFilter === "ALL" ? d.insights : d.insights.filter((i) => i.category === catFilter);
    return (
      <div className="xp xp-dental">
        <section className="den-welcome-hero compact">
          <span className="den-pill">PATIENT LIBRARY</span>
          <h1>
            Helpful guides for <em>healthier smiles.</em>
          </h1>
          <div className="den-filter-tabs">
            {categories.map((c) => (
              <button
                type="button"
                key={c}
                className={catFilter === c ? "active" : ""}
                onClick={() => setCatFilter(c)}
              >
                {c === "ALL" ? "All Guides" : c}
              </button>
            ))}
          </div>
        </section>

        <section className="den-cards-grid">
          {shown.map((ins) => (
            <Link href={`/demo/dental/insights/${ins.slug}`} className="den-service-card" key={ins.slug}>
              <div className="den-service-img">
                <img src={ins.image} alt={ins.title} />
                <span>{ins.readTime}</span>
              </div>
              <div className="den-service-body">
                <small className="den-cat-label">{ins.category}</small>
                <h2>{ins.title}</h2>
                <p>{ins.excerpt}</p>
                <span className="den-read-link">Read guide {arrow}</span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="xp xp-dental">
      <section className="den-welcome-hero compact">
        <span className="den-pill">ACCEPTING NEW PATIENTS</span>
        <h1>
          Book a <em>stress-free visit.</em>
        </h1>
        <div className="den-slot-strip">
          <span>Morning slots</span>
          <span>Saturday 9 am – 2 pm</span>
          <span>Same-week urgent care</span>
        </div>
      </section>

      <section className="den-contact-grid">
        <ContactFormCore
          demo={d}
          industry="dental"
          query={query}
          heading="Request an appointment"
          subcopy="Let us know your preferred day or any comfort notes."
          submitLabel="Request visit"
        />
        <aside className="den-clinic-card">
          <img src={d.gallery[0].src} alt={d.gallery[0].alt} />
          <div className="den-clinic-info">
            <h3>{d.brand}</h3>
            <p>{d.location}</p>
            <div className="den-info-line">
              <small>PHONE</small>
              <a href={telUrl(d.phone)}>{d.phone}</a>
            </div>
            <div className="den-info-line">
              <small>EMAIL</small>
              <a href={`mailto:${d.email}`}>{d.email}</a>
            </div>
            <div className="den-info-line">
              <small>HOURS</small>
              <span>{d.hours}</span>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

/* ============================================================================
   3. MANUFACTURING — DARK STEEL BRUTALIST INDUSTRIAL
   ============================================================================ */
function ManufacturingInner({ demo: d, page, query }: { demo: Demo; page: string; query: DemoQuery }) {
  if (page === "about") {
    return (
      <div className="xp xp-mfg">
        <section className="mfg-dark-hero">
          <div className="mfg-dark-hero-inner">
            <span className="mfg-tag">ISO 9001:2015 // FACILITY DOSSIER</span>
            <h1>
              VERTICAL FOUNDRY.
              <br />
              <em>ZERO HANDOFFS.</em>
            </h1>
            <p>{d.about[0]}</p>
          </div>
          <div className="mfg-big-stamp" aria-hidden="true">
            38<span>YRS</span>
          </div>
        </section>

        <section className="mfg-metrics-bar">
          {d.stats.map(([v, l, n]) => (
            <div key={l}>
              <strong>{v}</strong>
              <span>{l}</span>
              <small>{n}</small>
            </div>
          ))}
        </section>

        <section className="mfg-spec-matrix">
          <div className="mfg-matrix-head">
            <span>01 // OPERATING STANDARDS</span>
            <h2>ENGINEERED FOR REPEATABILITY.</h2>
          </div>
          <div className="mfg-matrix-grid">
            {d.values.map(([num, title, body]) => (
              <article key={num}>
                <span className="mfg-idx">{num}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mfg-team-band">
          <span className="mfg-tag dark">02 // ENGINEERING LEADERSHIP</span>
          <div className="mfg-team-grid">
            {d.team.map((m) => (
              <article key={m.name}>
                <div className="mfg-team-top">
                  <span>{m.initials}</span>
                  <div>
                    <h3>{m.name}</h3>
                    <small>{m.role}</small>
                  </div>
                </div>
                <div className="mfg-team-spec">{m.specialty}</div>
                <p>{m.bio}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (page === "services") {
    return (
      <div className="xp xp-mfg mfg-dark-canvas">
        <section className="mfg-dark-hero compact">
          <div className="mfg-dark-hero-inner">
            <span className="mfg-tag">PRODUCTION CAPABILITIES</span>
            <h1>
              CAST. MACHINE. <em>INSPECT.</em>
            </h1>
            <p>Full-envelope metallurgical production with serialized QA traceability.</p>
          </div>
        </section>

        <section className="mfg-cap-grid">
          {d.services.map((s) => (
            <article className="mfg-cap-card" key={s.slug}>
              <div className="mfg-cap-img">
                <img src={s.image} alt={s.imageAlt} />
                <span>{s.code}</span>
              </div>
              <div className="mfg-cap-body">
                <small>{s.metaLabel.toUpperCase()}: {s.metaValue}</small>
                <h2>{s.title}</h2>
                <p>{s.tagline}</p>
                <Link className="xbtn-orange" href={`/demo/manufacturing/services/${s.slug}`}>
                  INSPECT SPECS {arrow}
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    );
  }

  if (page === "insights") {
    return (
      <div className="xp xp-mfg">
        <section className="mfg-dark-hero compact">
          <div className="mfg-dark-hero-inner">
            <span className="mfg-tag">TECHNICAL BRIEFINGS</span>
            <h1>
              ENGINEERING NOTES &amp; <em>DFM GUIDES.</em>
            </h1>
          </div>
        </section>

        <section className="mfg-briefings">
          {d.insights.map((ins, i) => (
            <Link href={`/demo/manufacturing/insights/${ins.slug}`} className="mfg-brief-row" key={ins.slug}>
              <span className="mfg-brief-num">0{i + 1}</span>
              <div className="mfg-brief-body">
                <div className="mfg-brief-meta">
                  <b>{ins.category}</b>
                  <span>{ins.date}</span>
                  <span>{ins.readTime}</span>
                  <span>{ins.author}</span>
                </div>
                <h2>{ins.title}</h2>
                <p>{ins.excerpt}</p>
              </div>
              <span className="mfg-brief-open">READ {arrow}</span>
            </Link>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="xp xp-mfg mfg-dark-canvas">
      <section className="mfg-rfq-grid">
        <aside className="mfg-rfq-side">
          <span className="mfg-tag">48-HOUR RFQ DESK</span>
          <h1>
            SEND DRAWINGS.
            <br />
            <em>GET DFM + QUOTE.</em>
          </h1>
          <p>{d.summary}</p>
          <ul>
            <li>Accepted formats: STEP, IGES, SolidWorks, PDF</li>
            <li>Batch volumes: Prototype to 25,000+ units</li>
            <li>Certifications: EN 10204 3.1 MTR &amp; CMM</li>
          </ul>
          <div className="mfg-rfq-meta">
            <div>
              <small>PLANT LINE</small>
              <a href={telUrl(d.phone)}>{d.phone}</a>
            </div>
            <div>
              <small>ESTIMATING</small>
              <a href={`mailto:${d.email}`}>{d.email}</a>
            </div>
            <div>
              <small>FACILITY</small>
              <span>{d.location}</span>
            </div>
          </div>
        </aside>
        <div className="mfg-rfq-form-wrap">
          <ContactFormCore
            demo={d}
            industry="manufacturing"
            query={query}
            heading="SUBMIT RFQ"
            subcopy="Include alloy, quantity, and target delivery window."
            submitLabel="Transmit RFQ"
          />
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   4. HARDWARE — APEX SUPPLY (Cobalt & Safety Amber · B2B Portal)
   ============================================================================ */
function HardwareInner({ demo: d, page, query }: { demo: Demo; page: string; query: DemoQuery }) {
  const [filterQ, setFilterQ] = useState(query.q ?? "");
  const partsFiltered = useMemo(() => {
    const items = d.partsSample ?? [];
    const q = filterQ.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (p) =>
        p.sku.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q)
    );
  }, [d.partsSample, filterQ]);

  if (page === "about") {
    return (
      <div className="xp xp-hw">
        <header className="hw-portal-bar">
          <div>
            <span className="hw-badge">98.7% CORE FILL RATE</span>
            <h1>Built for uptime, stocked for speed.</h1>
            <p>{d.about[0]}</p>
          </div>
          <div className="hw-kpi-box">
            {d.stats.map(([v, l]) => (
              <div key={l}>
                <strong>{v}</strong>
                <small>{l}</small>
              </div>
            ))}
          </div>
        </header>

        <section className="hw-hubs-grid">
          {d.values.map(([num, title, body]) => (
            <article className="hw-hub-card" key={num}>
              <span>HUB {num}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </section>

        <section className="hw-team-strip">
          <h2>Account &amp; Technical Specialists</h2>
          <div className="hw-team-list">
            {d.team.map((m) => (
              <article key={m.name}>
                <span className="hw-avatar">{m.initials}</span>
                <div>
                  <h3>{m.name}</h3>
                  <b>{m.role}</b>
                  <p>{m.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (page === "services") {
    return (
      <div className="xp xp-hw">
        <header className="hw-catalog-head">
          <div>
            <span className="hw-badge">STOCKED CATALOG PORTAL</span>
            <h1>Browse industrial lines &amp; live SKUs.</h1>
          </div>
          <div className="hw-search-panel">
            <input
              type="search"
              placeholder="Search SKU, bearing, 316, valve..."
              aria-label="Filter SKU directory"
              value={filterQ}
              onChange={(e) => setFilterQ(e.target.value)}
            />
            <small>{partsFiltered.length} of {(d.partsSample ?? []).length} high-velocity SKUs shown</small>
          </div>
        </header>

        <section className="hw-cat-grid">
          {d.services.map((s) => (
            <Link href={`/demo/hardware/services/${s.slug}`} className="hw-cat-tile" key={s.slug}>
              <img src={s.image} alt={s.imageAlt} />
              <div>
                <span className="hw-sku">{s.code}</span>
                <h2>{s.title}</h2>
                <small>{s.metaValue}</small>
                <b>View category {arrow}</b>
              </div>
            </Link>
          ))}
        </section>

        {d.partsSample && (
          <section className="hw-table-section">
            <div className="section-bar">
              <div>
                <span className="demo-eyebrow">QUICK-REFERENCE INVENTORY</span>
                <h2>Stocked SKU directory.</h2>
              </div>
            </div>
            <div className="detail-table-wrap">
              <table className="detail-table">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Specification</th>
                    <th>Stock</th>
                    <th>Unit Price</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {partsFiltered.map((p) => (
                    <tr key={p.sku}>
                      <td className="mono-cell">{p.sku}</td>
                      <td><strong>{p.name}</strong></td>
                      <td>{p.category}</td>
                      <td>{p.spec}</td>
                      <td>
                        <span className={p.stock.includes("Low") ? "stock-pill low" : "stock-pill ok"}>
                          {p.stock}
                        </span>
                      </td>
                      <td className="mono-cell">{p.price}</td>
                      <td>
                        <Link
                          className="table-rfq-link"
                          href={`/demo/hardware/contact?q=${encodeURIComponent(p.sku + " — " + p.name)}`}
                        >
                          Quote
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  if (page === "insights") {
    return (
      <div className="xp xp-hw">
        <header className="hw-portal-bar compact">
          <div>
            <span className="hw-badge">MRO PLAYBOOKS</span>
            <h1>Maintenance guides &amp; procurement SOPs.</h1>
          </div>
        </header>
        <section className="hw-playbook-grid">
          {d.insights.map((ins) => (
            <Link href={`/demo/hardware/insights/${ins.slug}`} className="hw-playbook-card" key={ins.slug}>
              <img src={ins.image} alt={ins.title} />
              <div>
                <div className="hw-pb-meta">
                  <span>{ins.category}</span>
                  <small>{ins.readTime}</small>
                </div>
                <h2>{ins.title}</h2>
                <p>{ins.excerpt}</p>
                <b>Open playbook {arrow}</b>
              </div>
            </Link>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="xp xp-hw">
      <div className="hw-urgent-banner">
        <div>
          <strong>24/7 LINE-DOWN DESK</strong>
          <span>Emergency same-day dispatch cutoff 4:00 pm CST across 3 Midwest hubs.</span>
        </div>
        <a href={telUrl(d.phone)}>{d.phone} {arrow}</a>
      </div>
      <section className="hw-contact-grid">
        <ContactFormCore
          demo={d}
          industry="hardware"
          query={query}
          heading="Request a parts quote"
          subcopy="Include SKU numbers, quantities, or cross-reference photos."
          submitLabel="Submit quote request"
        />
        <aside className="hw-desk-panel">
          <h3>Fulfillment Desk Details</h3>
          <div className="hw-desk-rows">
            <div><small>PHONE</small><a href={telUrl(d.phone)}>{d.phone}</a></div>
            <div><small>QUOTES EMAIL</small><a href={`mailto:${d.email}`}>{d.email}</a></div>
            <div><small>HUBS</small><span>{d.location}</span></div>
            <div><small>HOURS</small><span>{d.hours}</span></div>
          </div>
        </aside>
      </section>
    </div>
  );
}

/* ============================================================================
   5. FMCG — FIELD & FOUNDRY (Organic Oat, Olive & Terracotta · Arches)
   ============================================================================ */
function FmcgInner({ demo: d, page, query }: { demo: Demo; page: string; query: DemoQuery }) {
  if (page === "about") {
    return (
      <div className="xp xp-fmcg">
        <section className="fmcg-arch-hero">
          <div className="fmcg-arch-wrap">
            <img src={d.gallery[0].src} alt={d.gallery[0].alt} />
          </div>
          <div>
            <span className="demo-eyebrow">ROOTED IN THE VALLEY</span>
            <h1>
              Good food starts with
              <br />
              <em>named growers.</em>
            </h1>
            <p>{d.about[0]}</p>
            <p>{d.about[1]}</p>
          </div>
        </section>

        <section className="fmcg-olive-band">
          {d.values.map(([num, title, body]) => (
            <article key={num}>
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </section>

        <section className="fmcg-growers">
          <div className="fmcg-center-head">
            <span className="demo-eyebrow">THE PEOPLE BEHIND THE JAR</span>
            <h2>Small-batch makers &amp; farm partners.</h2>
          </div>
          <div className="fmcg-grower-grid">
            {d.team.map((m) => (
              <article key={m.name}>
                <span className="fmcg-avatar">{m.initials}</span>
                <h3>{m.name}</h3>
                <small>{m.role} &middot; {m.specialty}</small>
                <p>{m.bio}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (page === "services") {
    return (
      <div className="xp xp-fmcg">
        <header className="fmcg-center-hero">
          <span className="demo-eyebrow">OUR PANTRY RANGE</span>
          <h1>
            Harvested close. <em>Packed honestly.</em>
          </h1>
          <p>Explore our small-batch staple lines crafted for grocers, cafes, and everyday kitchens.</p>
        </header>

        <section className="fmcg-spreads">
          {d.services.map((s, idx) => (
            <article className={`fmcg-spread ${idx % 2 === 1 ? "flip" : ""}`} key={s.slug}>
              <div className="fmcg-spread-img">
                <img src={s.image} alt={s.imageAlt} />
                <span>{s.code}</span>
              </div>
              <div className="fmcg-spread-body">
                <small>{s.metaValue}</small>
                <h2>{s.title}</h2>
                <p className="fmcg-tagline">{s.tagline}</p>
                <p>{s.copy}</p>
                <Link className="xbtn-terra" href={`/demo/fmcg/services/${s.slug}`}>
                  Explore range {arrow}
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    );
  }

  if (page === "insights") {
    const [lead, ...rest] = d.insights;
    return (
      <div className="xp xp-fmcg">
        <header className="fmcg-center-hero">
          <span className="demo-eyebrow">FIELD JOURNAL</span>
          <h1>
            Stories from the <em>harvest table.</em>
          </h1>
        </header>

        <section className="fmcg-journal">
          <Link href={`/demo/fmcg/insights/${lead.slug}`} className="fmcg-lead-card">
            <img src={lead.image} alt={lead.title} />
            <div>
              <span className="fmcg-pill">{lead.category}</span>
              <h2>{lead.title}</h2>
              <p>{lead.excerpt}</p>
              <b>Read the feature {arrow}</b>
            </div>
          </Link>
          <div className="fmcg-story-grid">
            {rest.map((ins) => (
              <Link href={`/demo/fmcg/insights/${ins.slug}`} className="fmcg-story-card" key={ins.slug}>
                <img src={ins.image} alt={ins.title} />
                <div>
                  <small>{ins.category} &middot; {ins.readTime}</small>
                  <h3>{ins.title}</h3>
                  <p>{ins.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="xp xp-fmcg">
      <section className="fmcg-contact-wrap">
        <div className="fmcg-contact-card">
          <span className="demo-eyebrow">WHOLESALE &amp; STOCKISTS</span>
          <h1>
            Stock {d.brand} <em>on your shelves.</em>
          </h1>
          <p>{d.summary}</p>
          <div className="fmcg-contact-details">
            <div><small>EMAIL</small><a href={`mailto:${d.email}`}>{d.email}</a></div>
            <div><small>PHONE</small><a href={telUrl(d.phone)}>{d.phone}</a></div>
            <div><small>REGION</small><span>{d.location}</span></div>
          </div>
        </div>
        <ContactFormCore
          demo={d}
          industry="fmcg"
          query={query}
          heading="Become a stockist"
          subcopy="Tell us about your store, cafe, or hospitality pantry."
          submitLabel="Send wholesale inquiry"
        />
      </section>
    </div>
  );
}

/* ============================================================================
   6. HOTEL — THE MERCER HOUSE (Candlelit Luxury · Ivory & Gold)
   ============================================================================ */
function HotelInner({ demo: d, page, query }: { demo: Demo; page: string; query: DemoQuery }) {
  if (page === "about") {
    return (
      <div className="xp xp-hotel">
        <header className="hot-masthead">
          <span>{d.location.toUpperCase()} &middot; {d.established.toUpperCase()}</span>
          <h1>
            A house kept for
            <br />
            <em>good company.</em>
          </h1>
          <div className="hot-diamond" aria-hidden="true"><i /></div>
          <p className="hot-lead">{d.about[0]}</p>
        </header>

        <figure className="hot-wide-plate">
          <img src={d.gallery[0].src} alt={d.gallery[0].alt} />
          <figcaption>{d.gallery[0].caption}</figcaption>
        </figure>

        <section className="hot-roman-grid">
          {d.values.map(([, title, body], i) => (
            <article key={title}>
              <span>{roman[i] ?? i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </section>

        <section className="hot-hosts">
          <div className="hot-mini-title">OUR HOSTS</div>
          <div className="hot-hosts-grid">
            {d.team.map((m) => (
              <article key={m.name}>
                <div className="hot-monogram">{m.initials}</div>
                <h3>{m.name}</h3>
                <small>{m.role}</small>
                <p>{m.bio}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (page === "services") {
    return (
      <div className="xp xp-hotel">
        <header className="hot-masthead">
          <span>STAY &amp; DINE</span>
          <h1>
            Suites, courtyard &amp; <em>table.</em>
          </h1>
          <div className="hot-diamond" aria-hidden="true"><i /></div>
        </header>

        <section className="hot-folio-grid">
          {d.services.map((s) => (
            <Link href={`/demo/hotel/services/${s.slug}`} className="hot-folio-card" key={s.slug}>
              <div className="hot-folio-img">
                <img src={s.image} alt={s.imageAlt} />
              </div>
              <small>{s.code} &middot; {s.metaValue}</small>
              <h2>{s.title}</h2>
              <p>{s.tagline}</p>
              <span>Explore details {arrow}</span>
            </Link>
          ))}
        </section>
      </div>
    );
  }

  if (page === "insights") {
    return (
      <div className="xp xp-hotel">
        <header className="hot-masthead">
          <span>CHARLESTON JOURNAL</span>
          <h1>
            Notes from <em>Juniper Lane.</em>
          </h1>
          <div className="hot-diamond" aria-hidden="true"><i /></div>
        </header>

        <section className="hot-essays">
          {d.insights.map((ins, i) => (
            <Link
              href={`/demo/hotel/insights/${ins.slug}`}
              className={`hot-essay ${i === 0 ? "featured" : ""}`}
              key={ins.slug}
            >
              <img src={ins.image} alt={ins.title} />
              <div>
                <small>{ins.category} &middot; {ins.date}</small>
                <h2>{ins.title}</h2>
                <p>{ins.excerpt}</p>
                <span>Read the note {arrow}</span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="xp xp-hotel">
      <header className="hot-masthead">
        <span>CONCIERGE &amp; RESERVATIONS</span>
        <h1>
          Make a little room for <em>something lovely.</em>
        </h1>
        <div className="hot-diamond" aria-hidden="true"><i /></div>
      </header>
      <section className="hot-contact-wrap">
        <div className="hot-concierge-strip">
          <div><small>TELEPHONE</small><a href={telUrl(d.phone)}>{d.phone}</a></div>
          <div><small>CONCIERGE</small><a href={`mailto:${d.email}`}>{d.email}</a></div>
          <div><small>ADDRESS</small><span>{d.location}</span></div>
        </div>
        <ContactFormCore
          demo={d}
          industry="hotel"
          query={query}
          heading="Write to our concierge"
          subcopy="For suites, private dining, or weekend itineraries."
          submitLabel="Send reservation note"
        />
      </section>
    </div>
  );
}

/* ============================================================================
   PUBLIC EXPORT: INNER PAGES DISPATCHER
   ============================================================================ */
export function IndustryInnerPage({
  demo,
  industry,
  page,
  query,
}: {
  demo: Demo;
  industry: string;
  page: string;
  query: DemoQuery;
}) {
  if (industry === "dental") return <DentalInner demo={demo} page={page} query={query} />;
  if (industry === "manufacturing") return <ManufacturingInner demo={demo} page={page} query={query} />;
  if (industry === "hardware") return <HardwareInner demo={demo} page={page} query={query} />;
  if (industry === "fmcg") return <FmcgInner demo={demo} page={page} query={query} />;
  if (industry === "hotel") return <HotelInner demo={demo} page={page} query={query} />;
  return <FinanceInner demo={demo} page={page} query={query} />;
}

/* ============================================================================
   PUBLIC EXPORT: 6 DISTINCT SERVICE DETAIL PAGES
   ============================================================================ */
export function IndustryServiceDetail({
  demo: d,
  industry,
  service: s,
}: {
  demo: Demo;
  industry: string;
  service: ServiceDetail;
}) {
  const related = d.services
    .filter((x) => x.slug !== s.slug)
    .map((r) => ({
      slug: r.slug,
      image: r.image,
      alt: r.imageAlt,
      meta: `${r.code} · ${r.metaValue}`,
      title: r.title,
      copy: r.tagline,
    }));
  const backLabel = navLabelsByIndustry[industry]?.services ?? "Services";

  if (industry === "finance") {
    return (
      <div className="xd xd-finance">
        <div className="detail-breadcrumb">
          <Link href="/demo/finance">Home</Link><span>/</span>
          <Link href="/demo/finance/services">{backLabel}</Link><span>/</span>
          <strong>{s.title}</strong>
        </div>
        <header className="fin-masthead">
          <div className="fin-masthead-meta">
            <span>{s.code}</span>
            <span>{s.metaLabel.toUpperCase()}: {s.metaValue.toUpperCase()}</span>
          </div>
          <h1>{s.title}</h1>
          <p className="fin-detail-lead">{s.tagline}</p>
        </header>
        <div className="fin-detail-banner">
          <img src={s.image} alt={s.imageAlt} />
        </div>
        <section className="fin-detail-matrix">
          {s.highlights.map((h) => (
            <div key={h.label}>
              <small>{h.label}</small>
              <strong>{h.value}</strong>
              {h.note && <span>{h.note}</span>}
            </div>
          ))}
        </section>
        <section className="fin-detail-body">
          <div className="fin-detail-prose">
            <span className="demo-eyebrow">MANDATE OVERVIEW</span>
            {s.overview.map((p, i) => <p key={i}>{p}</p>)}
            <div className="fin-deliv-box">
              <h3>Key deliverables</h3>
              <ul>{s.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
          <div className="fin-detail-table-col">
            <span className="demo-eyebrow">{s.catalogTitle}</span>
            <SpecTable columns={s.catalogColumns} rows={s.catalogRows} />
            <Link className="xbtn-brass full" href={`/demo/finance/contact?topic=${encodeURIComponent(s.title)}`}>
              Schedule mandate review {arrow}
            </Link>
          </div>
        </section>
        <section className="fin-process-row">
          {s.steps.map((st) => (
            <article key={st.num}>
              <span>{st.num}</span>
              <h3>{st.title}</h3>
              <p>{st.copy}</p>
            </article>
          ))}
        </section>
        <section className="fin-faq-wrap">
          <span className="demo-eyebrow">COMMON QUESTIONS</span>
          <FaqAccordion faqs={s.faqs} variant="line" />
        </section>
        <RelatedGrid industry="finance" items={related} kind="services" eyebrow="OTHER MANDATES" heading="Continue exploring." />
      </div>
    );
  }

  if (industry === "dental") {
    return (
      <div className="xd xd-dental">
        <div className="detail-breadcrumb">
          <Link href="/demo/dental">Home</Link><span>/</span>
          <Link href="/demo/dental/services">{backLabel}</Link><span>/</span>
          <strong>{s.title}</strong>
        </div>
        <section className="den-detail-hero">
          <div>
            <span className="den-pill">{s.metaValue}</span>
            <h1>{s.title}</h1>
            <p>{s.tagline}</p>
            <div className="den-hero-actions">
              <Link className="xbtn-pill" href={`/demo/dental/contact?topic=${encodeURIComponent(s.title)}`}>
                Book this visit {arrow}
              </Link>
              <a href={telUrl(d.phone)}>{d.phone}</a>
            </div>
          </div>
          <div className="den-detail-photo">
            <img src={s.image} alt={s.imageAlt} />
          </div>
        </section>
        <section className="den-hl-pills">
          {s.highlights.map((h) => (
            <div key={h.label}>
              <small>{h.label}</small>
              <strong>{h.value}</strong>
            </div>
          ))}
        </section>
        <section className="den-detail-overview">
          <h2>What makes this visit calm &amp; clear.</h2>
          {s.overview.map((p, i) => <p key={i}>{p}</p>)}
        </section>
        <section className="den-timeline">
          <div className="den-center-head">
            <span className="den-pill soft">STEP BY STEP</span>
            <h2>Your visit walkthrough</h2>
          </div>
          <div className="den-steps-grid">
            {s.steps.map((st) => (
              <article key={st.num}>
                <span>{st.num}</span>
                <h3>{st.title}</h3>
                <p>{st.copy}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="den-table-wrap">
          <h2>{s.catalogTitle}</h2>
          <SpecTable columns={s.catalogColumns} rows={s.catalogRows} />
        </section>
        <section className="den-faq-section">
          <h2>Good-to-know questions</h2>
          <FaqAccordion faqs={s.faqs} variant="card" />
        </section>
        <section className="den-helper-banner">
          <div>
            <h3>Ready to feel right at home?</h3>
            <p>Reserve {s.title.toLowerCase()} with our gentle team on Willow Avenue.</p>
          </div>
          <Link className="xbtn-pill" href={`/demo/dental/contact?topic=${encodeURIComponent(s.title)}`}>
            Book appointment {arrow}
          </Link>
        </section>
        <RelatedGrid industry="dental" items={related} kind="services" eyebrow="MORE TREATMENTS" heading="Other ways we care for smiles." />
      </div>
    );
  }

  if (industry === "manufacturing") {
    return (
      <div className="xd xd-mfg">
        <div className="detail-breadcrumb">
          <Link href="/demo/manufacturing">Home</Link><span>/</span>
          <Link href="/demo/manufacturing/services">{backLabel}</Link><span>/</span>
          <strong>{s.code}</strong>
        </div>
        <header className="mfg-detail-hero">
          <div>
            <span className="mfg-tag">{s.code} {"//"} {s.metaValue.toUpperCase()}</span>
            <h1>{s.title}</h1>
            <p>{s.tagline}</p>
          </div>
          <img src={s.image} alt={s.imageAlt} />
        </header>
        <section className="mfg-detail-layout">
          <aside className="mfg-spec-sidebar">
            <span className="mfg-tag">QUICK SPECS</span>
            {s.highlights.map((h) => (
              <div className="mfg-spec-row" key={h.label}>
                <small>{h.label}</small>
                <strong>{h.value}</strong>
              </div>
            ))}
            <h4>DELIVERABLES</h4>
            <ul>{s.deliverables.map((x) => <li key={x}>{"//"} {x}</li>)}</ul>
            <Link className="xbtn-orange full" href={`/demo/manufacturing/contact?topic=${encodeURIComponent(s.title)}`}>
              REQUEST RFQ {arrow}
            </Link>
          </aside>
          <div className="mfg-detail-main">
            <div className="mfg-block">
              <h2>TECHNICAL OVERVIEW</h2>
              {s.overview.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="mfg-block">
              <h2>{s.catalogTitle}</h2>
              <SpecTable columns={s.catalogColumns} rows={s.catalogRows} />
            </div>
            <div className="mfg-block">
              <h2>PRODUCTION SEQUENCE</h2>
              <div className="mfg-seq">
                {s.steps.map((st) => (
                  <article key={st.num}>
                    <b>{st.num}</b>
                    <div>
                      <h3>{st.title}</h3>
                      <p>{st.copy}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="mfg-block">
              <h2>SPECIFICATION FAQ</h2>
              <FaqAccordion faqs={s.faqs} variant="box" />
            </div>
          </div>
        </section>
        <RelatedGrid industry="manufacturing" items={related} kind="services" eyebrow="OTHER CAPABILITIES" heading="RELATED PROCESSES." />
      </div>
    );
  }

  if (industry === "hardware") {
    return (
      <div className="xd xd-hw">
        <div className="detail-breadcrumb">
          <Link href="/demo/hardware">Home</Link><span>/</span>
          <Link href="/demo/hardware/services">{backLabel}</Link><span>/</span>
          <strong>{s.title}</strong>
        </div>
        <section className="hw-detail-grid">
          <div className="hw-detail-main">
            <div className="hw-detail-head">
              <span className="hw-sku">{s.code}</span>
              <h1>{s.title}</h1>
              <p>{s.tagline}</p>
            </div>
            <div className="hw-hl-bar">
              {s.highlights.map((h) => (
                <div key={h.label}>
                  <small>{h.label}</small>
                  <strong>{h.value}</strong>
                </div>
              ))}
            </div>
            <SpecTable columns={s.catalogColumns} rows={s.catalogRows} />
            <div className="hw-prose">
              <h2>Category overview</h2>
              {s.overview.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="hw-steps-bar">
              {s.steps.map((st) => (
                <article key={st.num}>
                  <span>{st.num}</span>
                  <h3>{st.title}</h3>
                  <p>{st.copy}</p>
                </article>
              ))}
            </div>
            <FaqAccordion faqs={s.faqs} variant="line" />
          </div>
          <aside className="hw-order-box">
            <img src={s.image} alt={s.imageAlt} />
            <div className="hw-order-body">
              <span className="hw-badge">QUOTE &amp; DISPATCH</span>
              <h3>Order or cross-reference</h3>
              <ul>{s.deliverables.map((item) => <li key={item}>✓ {item}</li>)}</ul>
              <a className="hw-order-phone" href={telUrl(d.phone)}>{d.phone}</a>
              <Link className="xbtn-amber full" href={`/demo/hardware/contact?topic=${encodeURIComponent(s.title)}`}>
                Request bulk quote {arrow}
              </Link>
            </div>
          </aside>
        </section>
        <RelatedGrid industry="hardware" items={related} kind="services" eyebrow="CATALOG" heading="More stocked categories." />
      </div>
    );
  }

  if (industry === "fmcg") {
    return (
      <div className="xd xd-fmcg">
        <div className="detail-breadcrumb">
          <Link href="/demo/fmcg">Home</Link><span>/</span>
          <Link href="/demo/fmcg/services">{backLabel}</Link><span>/</span>
          <strong>{s.title}</strong>
        </div>
        <section className="fmcg-arch-hero">
          <div className="fmcg-arch-wrap">
            <img src={s.image} alt={s.imageAlt} />
          </div>
          <div>
            <span className="fmcg-pill">{s.code} &middot; {s.metaValue}</span>
            <h1>{s.title}</h1>
            <p className="fmcg-tagline">{s.tagline}</p>
            <p>{s.copy}</p>
            <Link className="xbtn-terra" href={`/demo/fmcg/contact?topic=${encodeURIComponent(s.title)}`}>
              Stock this line {arrow}
            </Link>
          </div>
        </section>
        <section className="fmcg-badges-strip">
          {s.highlights.map((h) => (
            <div key={h.label}>
              <small>{h.label}</small>
              <strong>{h.value}</strong>
            </div>
          ))}
        </section>
        <section className="fmcg-detail-body">
          <div>
            <h2>From soil to shelf.</h2>
            {s.overview.map((p, i) => <p key={i}>{p}</p>)}
            <h3>{s.catalogTitle}</h3>
            <SpecTable columns={s.catalogColumns} rows={s.catalogRows} />
          </div>
          <aside className="fmcg-side-card">
            <span className="demo-eyebrow">PACKED WITH CARE</span>
            <ul>{s.deliverables.map((x) => <li key={x}>✿ {x}</li>)}</ul>
            <Link className="xbtn-terra full" href={`/demo/fmcg/contact?topic=${encodeURIComponent(s.title)}`}>
              Request samples {arrow}
            </Link>
          </aside>
        </section>
        <section className="fmcg-faq-wrap">
          <h2>Questions from stockists</h2>
          <FaqAccordion faqs={s.faqs} variant="card" />
        </section>
        <RelatedGrid industry="fmcg" items={related} kind="services" eyebrow="MORE LINES" heading="More from the pantry." />
      </div>
    );
  }

  return (
    <div className="xd xd-hotel">
      <header className="hot-detail-hero">
        <img src={s.image} alt={s.imageAlt} />
        <div className="hot-detail-shade" />
        <div className="hot-detail-overlay">
          <span>{s.code} &middot; {s.metaValue.toUpperCase()}</span>
          <h1>{s.title}</h1>
          <p>{s.tagline}</p>
        </div>
      </header>
      <div className="hot-meta-strip">
        {s.highlights.map((h) => (
          <div key={h.label}>
            <small>{h.label}</small>
            <strong>{h.value}</strong>
          </div>
        ))}
      </div>
      <section className="hot-detail-body">
        <div className="hot-prose">
          {s.overview.map((p, i) => <p key={i}>{p}</p>)}
          <h3>{s.catalogTitle}</h3>
          <SpecTable columns={s.catalogColumns} rows={s.catalogRows} />
          <FaqAccordion faqs={s.faqs} variant="line" />
        </div>
        <aside className="hot-concierge-box">
          <span>CONCIERGE DESK</span>
          <h3>Included with your stay</h3>
          <ul>{s.deliverables.map((x) => <li key={x}>{x}</li>)}</ul>
          <a href={telUrl(d.phone)}>{d.phone}</a>
          <Link className="xbtn-hotel full" href={`/demo/hotel/contact?topic=${encodeURIComponent(s.title)}`}>
            Reserve {s.title} {arrow}
          </Link>
        </aside>
      </section>
      <RelatedGrid industry="hotel" items={related} kind="services" eyebrow="AT THE HOUSE" heading="Also discover." />
    </div>
  );
}

/* ============================================================================
   PUBLIC EXPORT: 6 DISTINCT INSIGHT / ARTICLE DETAIL PAGES
   ============================================================================ */
export function IndustryInsightDetail({
  demo: d,
  industry,
  insight: ins,
}: {
  demo: Demo;
  industry: string;
  insight: InsightDetail;
}) {
  const related = d.insights
    .filter((x) => x.slug !== ins.slug)
    .map((r) => ({
      slug: r.slug,
      image: r.image,
      alt: r.title,
      meta: `${r.category} · ${r.readTime}`,
      title: r.title,
      copy: r.excerpt,
    }));
  const backLabel = navLabelsByIndustry[industry]?.insights ?? "Insights";

  if (industry === "hotel") {
    return (
      <article className="xa xa-hotel">
        <header className="hot-masthead">
          <span>{ins.category} &middot; {ins.date.toUpperCase()} &middot; {ins.readTime.toUpperCase()}</span>
          <h1>{ins.title}</h1>
          <div className="hot-diamond" aria-hidden="true"><i /></div>
          <p className="hot-lead">{ins.excerpt}</p>
        </header>
        <figure className="hot-wide-plate">
          <img src={ins.image} alt={ins.title} />
          <figcaption>{ins.imageCaption}</figcaption>
        </figure>
        <section className="hot-article-single">
          {ins.sections.map((sec, i) => (
            <div key={i} className="xa-section">
              {sec.heading && <h2>{sec.heading}</h2>}
              {sec.body.map((p, pi) => <p key={pi}>{p}</p>)}
              {sec.bullets && <ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          ))}
          <blockquote className="hot-pullquote">&ldquo;{ins.pullQuote}&rdquo;</blockquote>
          <div className="hot-takeaways">
            <small>NOTES TO REMEMBER</small>
            <ul>{ins.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="hot-article-foot">
            <Link href={`/demo/hotel/insights`}>&larr; All {backLabel}</Link>
            <span>By {ins.author}, {ins.authorRole}</span>
          </div>
        </section>
        <RelatedGrid industry="hotel" items={related} kind="insights" eyebrow="KEEP READING" heading="More from the journal." />
      </article>
    );
  }

  if (industry === "manufacturing") {
    return (
      <article className="xa xa-mfg">
        <header className="mfg-doc-hero">
          <span className="mfg-tag">TECHNICAL MEMO // {ins.category}</span>
          <h1>{ins.title}</h1>
          <div className="mfg-doc-meta">
            <div><small>DATE</small><strong>{ins.date}</strong></div>
            <div><small>READ TIME</small><strong>{ins.readTime}</strong></div>
            <div><small>AUTHOR</small><strong>{ins.author}</strong></div>
            <div><small>ROLE</small><strong>{ins.authorRole}</strong></div>
          </div>
        </header>
        <section className="mfg-article-body">
          <div className="mfg-exec-box">
            <small>EXECUTIVE SUMMARY</small>
            <ul>{ins.takeaways.map((t) => <li key={t}>{"//"} {t}</li>)}</ul>
          </div>
          <img className="mfg-article-img" src={ins.image} alt={ins.title} />
          {ins.sections.map((sec, i) => (
            <div key={i} className="xa-section">
              {sec.heading && <h2>0{i + 1} {"//"} {sec.heading}</h2>}
              {sec.body.map((p, pi) => <p key={pi}>{p}</p>)}
              {sec.bullets && <ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          ))}
          <blockquote className="mfg-pullquote">&ldquo;{ins.pullQuote}&rdquo;</blockquote>
          <Link className="xbtn-orange" href="/demo/manufacturing/contact">Discuss with engineering {arrow}</Link>
        </section>
        <RelatedGrid industry="manufacturing" items={related} kind="insights" eyebrow="ARCHIVE" heading="MORE BRIEFINGS." />
      </article>
    );
  }

  if (industry === "dental") {
    return (
      <article className="xa xa-dental">
        <section className="den-article-top">
          <span className="den-pill">{ins.category} &middot; {ins.readTime}</span>
          <h1>{ins.title}</h1>
          <p>{ins.excerpt}</p>
          <div className="den-takeaway-card">
            <b>Quick takeaways</b>
            <ul>{ins.takeaways.map((t) => <li key={t}>✓ {t}</li>)}</ul>
          </div>
        </section>
        <div className="den-article-cover">
          <img src={ins.image} alt={ins.title} />
        </div>
        <section className="den-article-prose">
          {ins.sections.map((sec, i) => (
            <div key={i} className="xa-section">
              {sec.heading && <h2>{sec.heading}</h2>}
              {sec.body.map((p, pi) => <p key={pi}>{p}</p>)}
              {sec.bullets && <ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          ))}
          <blockquote className="den-pullquote">&ldquo;{ins.pullQuote}&rdquo;</blockquote>
          <div className="den-author-pill">
            <span>{ins.authorInitials}</span>
            <div>
              <strong>{ins.author}</strong>
              <small>{ins.authorRole} &middot; {d.brand}</small>
            </div>
            <Link className="xbtn-pill" href="/demo/dental/contact">Book visit {arrow}</Link>
          </div>
        </section>
        <RelatedGrid industry="dental" items={related} kind="insights" eyebrow="PATIENT LIBRARY" heading="More helpful guides." />
      </article>
    );
  }

  if (industry === "hardware") {
    return (
      <article className="xa xa-hw">
        <header className="hw-article-head">
          <span className="hw-badge">{ins.category}</span>
          <h1>{ins.title}</h1>
          <small>{ins.date} &middot; {ins.readTime} &middot; By {ins.author}</small>
        </header>
        <section className="hw-checklist-box">
          <strong>ACTION CHECKLIST</strong>
          <ul>{ins.takeaways.map((t) => <li key={t}>☐ {t}</li>)}</ul>
        </section>
        <section className="hw-article-grid">
          <div className="hw-article-prose">
            <img src={ins.image} alt={ins.title} />
            {ins.sections.map((sec, i) => (
              <div key={i} className="xa-section">
                {sec.heading && <h2>{sec.heading}</h2>}
                {sec.body.map((p, pi) => <p key={pi}>{p}</p>)}
                {sec.bullets && <ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              </div>
            ))}
            <blockquote className="hw-pullquote">&ldquo;{ins.pullQuote}&rdquo;</blockquote>
          </div>
          <aside className="hw-article-aside">
            <div className="hw-aside-card">
              <span className="hw-badge">PLAYBOOK AUTHOR</span>
              <div className="hw-aside-author">
                <span className="hw-avatar">{ins.authorInitials}</span>
                <div>
                  <strong>{ins.author}</strong>
                  <small>{ins.authorRole}</small>
                </div>
              </div>
              <div className="hw-aside-divider" />
              <small className="hw-aside-label">RELATED PRODUCT LINES</small>
              <ul className="hw-aside-links">
                {d.services.map((svc) => (
                  <li key={svc.slug}>
                    <Link href={`/demo/hardware/services/${svc.slug}`}>
                      <span>{svc.title}</span>
                      <b>{arrow}</b>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="hw-aside-divider" />
              <small className="hw-aside-label">24/7 LINE-DOWN DESK</small>
              <a className="hw-order-phone" href={telUrl(d.phone)}>{d.phone}</a>
              <small className="hw-aside-hours">{d.hours}</small>
              <Link
                className="xbtn-amber full"
                href={`/demo/hardware/contact?topic=${encodeURIComponent(ins.title)}`}
              >
                Request quote or review {arrow}
              </Link>
            </div>
          </aside>
        </section>
        <RelatedGrid industry="hardware" items={related} kind="insights" eyebrow="MRO PLAYBOOKS" heading="More technical guides." />
      </article>
    );
  }

  if (industry === "fmcg") {
    return (
      <article className="xa xa-fmcg">
        <header className="fmcg-center-hero">
          <span className="fmcg-pill">{ins.category} &middot; {ins.readTime}</span>
          <h1>{ins.title}</h1>
          <p>{ins.excerpt}</p>
        </header>
        <figure className="fmcg-article-cover">
          <img src={ins.image} alt={ins.title} />
          <figcaption>{ins.imageCaption}</figcaption>
        </figure>
        <section className="fmcg-article-prose">
          {ins.sections.map((sec, i) => (
            <div key={i} className="xa-section">
              {sec.heading && <h2>{sec.heading}</h2>}
              {sec.body.map((p, pi) => <p key={pi}>{p}</p>)}
              {sec.bullets && <ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          ))}
          <blockquote className="fmcg-pullquote">&ldquo;{ins.pullQuote}&rdquo;</blockquote>
          <div className="fmcg-takeaway-box">
            <small>FROM THE FIELD</small>
            <ul>{ins.takeaways.map((t) => <li key={t}>✿ {t}</li>)}</ul>
          </div>
        </section>
        <RelatedGrid industry="fmcg" items={related} kind="insights" eyebrow="FIELD JOURNAL" heading="More stories." />
      </article>
    );
  }

  return (
    <article className="xa xa-finance">
      <div className="detail-breadcrumb">
        <Link href="/demo/finance">Home</Link><span>/</span>
        <Link href="/demo/finance/insights">{backLabel}</Link><span>/</span>
        <strong>{ins.category}</strong>
      </div>
      <section className="fin-article-layout">
        <aside className="fin-article-rail">
          <small>{ins.category}</small>
          <div className="fin-rail-meta">
            <span>{ins.date}</span>
            <span>{ins.readTime}</span>
          </div>
          <div className="fin-rail-author">
            <strong>{ins.author}</strong>
            <small>{ins.authorRole}</small>
          </div>
          <div className="fin-rail-takeaways">
            <small>KEY POINTS</small>
            <ul>{ins.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </aside>
        <div className="fin-article-main">
          <h1>{ins.title}</h1>
          <p className="fin-detail-lead">{ins.excerpt}</p>
          <img className="fin-article-img" src={ins.image} alt={ins.title} />
          {ins.sections.map((sec, i) => (
            <div key={i} className="xa-section">
              {sec.heading && <h2>{sec.heading}</h2>}
              {sec.body.map((p, pi) => <p key={pi} className={i === 0 && pi === 0 ? "fin-dropcap" : ""}>{p}</p>)}
              {sec.bullets && <ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          ))}
          <blockquote className="fin-pullquote">&ldquo;{ins.pullQuote}&rdquo;</blockquote>
          <Link className="xbtn-brass" href={`/demo/finance/contact?topic=${encodeURIComponent(ins.title)}`}>
            Discuss with a partner {arrow}
          </Link>
        </div>
      </section>
      <RelatedGrid industry="finance" items={related} kind="insights" eyebrow="ARCHIVE" heading="Further reading." />
    </article>
  );
}
