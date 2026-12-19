"use client";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  demoList,
  getInsightBySlug,
  getServiceBySlug,
  type Demo,
  type InsightDetail,
  type ServiceDetail,
} from "@/lib/demos";

export type DemoQuery = {
  topic?: string;
  checkin?: string;
  checkout?: string;
  guests?: string;
  q?: string;
};

const navPages = [
  ["About", "about"],
  ["Services", "services"],
  ["Insights", "insights"],
  ["Contact", "contact"],
] as const;

const navLabelsByIndustry: Record<string, Record<string, string>> = {
  finance: { about: "Firm", services: "Advisory", insights: "Perspectives", contact: "Contact" },
  dental: { about: "Our Team", services: "Treatments", insights: "Patient Guide", contact: "Book Visit" },
  manufacturing: { about: "Facility", services: "Capabilities", insights: "Engineering", contact: "RFQ" },
  hardware: { about: "Company", services: "Catalog", insights: "Playbooks", contact: "Get Quote" },
  fmcg: { about: "Growers", services: "Our Range", insights: "Journal", contact: "Stockists" },
  hotel: { about: "The House", services: "Stay & Dine", insights: "Local Guide", contact: "Reserve" },
};

const arrow = <span aria-hidden="true">&rarr;</span>;

function cssVars(d: Demo): CSSProperties {
  return {
    "--ink": d.palette.ink,
    "--muted": d.palette.muted,
    "--paper": d.palette.paper,
    "--surface": d.palette.surface,
    "--accent": d.palette.accent,
    "--accent-alt": d.palette.accentAlt,
    "--soft": d.palette.soft,
    "--line": d.palette.line,
    "--hero": d.palette.hero,
    "--dark": d.palette.dark,
    "--dark-ink": d.palette.darkInk,
    "--on-accent": d.palette.onAccent,
  } as CSSProperties;
}

export function DemoPicker() {
  return (
    <main className="picker">
      <header className="picker-nav">
        <Link className="platform-brand" href="/">
          <span className="platform-mark">S</span>
          <span>
            Studio <em>Showcase</em>
          </span>
        </Link>
        <div className="picker-nav-right">
          <span className="picker-label">
            INDUSTRY SHOWCASE <i /> 06 BESPOKE CONCEPTS
          </span>
        </div>
      </header>

      <section className="picker-intro">
        <div className="picker-kicker">SIX DISTINCT BRAND IDENTITIES · FULL DETAIL PAGES</div>
        <h1>
          Choose an industry.
          <br />
          <em>Experience its world.</em>
        </h1>
        <p>
          Six complete, responsive business website concepts — each crafted with its own
          typography pairing, color architecture, photography, header style, and full
          service &amp; article detail pages.
        </p>
      </section>

      <section className="demo-grid" aria-label="Choose a business website demo">
        {demoList.map((d, i) => (
          <article
            className={`demo-card picker-${d.id}`}
            key={d.id}
            style={
              {
                "--demo-accent": d.palette.accent,
                "--demo-soft": d.palette.soft,
                "--demo-ink": d.palette.ink,
                "--demo-paper": d.palette.paper,
              } as CSSProperties
            }
          >
            <Link href={`/demo/${d.id}`} className="demo-card-image">
              <img src={d.images[0]} alt={d.imageAlt} />
              <span className="demo-number">0{i + 1} / 06</span>
              <span className="demo-style-pill">{d.styleLabel}</span>
              <span className="demo-card-open" aria-hidden="true">
                &#8599;
              </span>
            </Link>

            <div className="demo-card-copy">
              <div className="demo-card-head">
                <div>
                  <span className="demo-card-sector">{d.brand} · {d.short}</span>
                  <h2>
                    <Link href={`/demo/${d.id}`}>{d.name}</Link>
                  </h2>
                </div>
                <span className="demo-swatches" title={d.styleLabel} aria-label={`Palette: ${d.styleLabel}`}>
                  <i style={{ background: d.palette.ink }} />
                  <i style={{ background: d.palette.accent }} />
                  <i style={{ background: d.palette.soft }} />
                </span>
              </div>

              <p>{d.summary}</p>
              <div className="demo-font-note">{d.layoutNote}</div>

              <div className="demo-card-links">
                <Link href={`/demo/${d.id}`} className="demo-primary-link">
                  Open live demo {arrow}
                </Link>
                <div className="demo-sub-links">
                  <Link href={`/demo/${d.id}/services/${d.services[0].slug}`}>
                    Service detail
                  </Link>
                  <Link href={`/demo/${d.id}/insights/${d.insights[0].slug}`}>
                    Article detail
                  </Link>
                  <Link href={`/demo/${d.id}/about`}>About</Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <footer className="picker-footer">
        <span>Six industries · Six unique palettes, type systems &amp; detail experiences.</span>
        <span>CLICK ANY DEMO OR DETAIL PAGE TO EXPLORE</span>
      </footer>
    </main>
  );
}

export function DemoSite({
  demo,
  industry,
  page,
  slug,
  query = {},
}: {
  demo: Demo;
  industry: string;
  page: string;
  slug?: string;
  query?: DemoQuery;
}) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (page !== "home") return;
    const timer = window.setInterval(
      () => setSlide((s) => (s + 1) % demo.gallery.length),
      6500
    );
    return () => window.clearInterval(timer);
  }, [demo.gallery.length, page]);

  const serviceDetail = page === "services" && slug ? getServiceBySlug(demo, slug) : undefined;
  const insightDetail = page === "insights" && slug ? getInsightBySlug(demo, slug) : undefined;

  return (
    <main className={`business-site theme-${industry} site-${industry}`} style={cssVars(demo)}>
      <SiteHeader demo={demo} industry={industry} page={page} initialQuery={query.q ?? ""} />

      {page === "home" ? (
        <HomeExperience
          demo={demo}
          industry={industry}
          slide={slide % demo.gallery.length}
          setSlide={setSlide}
        />
      ) : serviceDetail ? (
        <ServiceDetailPage key={serviceDetail.slug} demo={demo} industry={industry} service={serviceDetail} />
      ) : insightDetail ? (
        <InsightDetailPage key={insightDetail.slug} demo={demo} industry={industry} insight={insightDetail} />
      ) : (
        <InnerExperience
          key={`${industry}-${page}-${query.topic ?? ""}-${query.q ?? ""}`}
          demo={demo}
          industry={industry}
          page={page}
          query={query}
        />
      )}

      <SiteFooter demo={demo} industry={industry} />
    </main>
  );
}

function DemoSwitcher({ industry }: { industry: string }) {
  const router = useRouter();
  return (
    <label className="switcher-wrap">
      <span className="sr-only">Switch industry demo</span>
      <select
        className="demo-switcher"
        aria-label="Choose another demo"
        value={industry}
        onChange={(e) => router.push(`/demo/${e.target.value}`)}
      >
        {demoList.map((x) => (
          <option key={x.id} value={x.id}>
            {x.brand} ({x.id === "fmcg" ? "FMCG" : x.id[0].toUpperCase() + x.id.slice(1)})
          </option>
        ))}
      </select>
    </label>
  );
}

function SiteHeader({
  demo: d,
  industry,
  page,
  initialQuery,
}: {
  demo: Demo;
  industry: string;
  page: string;
  initialQuery: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState(initialQuery);
  const labels = navLabelsByIndustry[industry] ?? {};

  const brand = (
    <Link href={`/demo/${industry}`} className="business-brand">
      <span className="business-mark">{d.monogram}</span>
      <span className="business-brand-text">
        <strong>{d.brand}</strong>
        <small>{d.short}</small>
      </span>
    </Link>
  );

  const links = (
    <nav className="demo-nav" aria-label="Business navigation">
      {navPages.slice(0, 3).map(([fallback, slug]) => (
        <Link
          className={page === slug ? "active" : ""}
          href={`/demo/${industry}/${slug}`}
          key={slug}
        >
          {labels[slug] ?? fallback}
        </Link>
      ))}
    </nav>
  );

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = search.trim();
    router.push(q ? `/demo/${industry}/services?q=${encodeURIComponent(q)}` : `/demo/${industry}/services`);
  };

  if (industry === "hotel") {
    return (
      <div className="site-chrome hotel-chrome">
        <div className="hotel-ribbon">
          <span>{d.location.toUpperCase()}</span>
          <span className="ribbon-sep">&bull;</span>
          <span>A HOUSE FOR GOOD COMPANY · {d.established.toUpperCase()}</span>
          <Link href="/" className="ribbon-home">All Demos</Link>
        </div>
        <header className="hotel-header">
          <div className="header-left">{links}</div>
          <div className="header-center">{brand}</div>
          <div className="header-right">
            <DemoSwitcher industry={industry} />
            <Link className="hotel-reserve" href={`/demo/${industry}/contact`}>
              Reserve
            </Link>
          </div>
        </header>
      </div>
    );
  }

  if (industry === "dental") {
    return (
      <div className="site-chrome clinic-chrome">
        <div className="clinic-top">
          <span>
            <b className="pulse-dot" /> Accepting new patients &nbsp;&middot;&nbsp; {d.hours}
          </span>
          <div className="top-right-group">
            <a href={`tel:${d.phone.replace(/[^+\d]/g, "")}`}>{d.phone}</a>
            <DemoSwitcher industry={industry} />
            <Link href="/" className="top-back">All Demos</Link>
          </div>
        </div>
        <header className="clinic-header">
          {brand}
          {links}
          <Link className="clinic-appointment" href={`/demo/${industry}/contact`}>
            Book appointment <b>+</b>
          </Link>
        </header>
      </div>
    );
  }

  if (industry === "manufacturing") {
    return (
      <div className="site-chrome forge-chrome">
        <div className="forge-top">
          <span>
            <b>{d.brand.toUpperCase()}</b> &nbsp;/&nbsp; PRECISION CASTING {d.established.toUpperCase()}
          </span>
          <div className="top-right-group">
            <span className="mono-badge">ISO 9001:2015</span>
            <span>{d.location}</span>
            <Link href="/" className="top-back">ALL DEMOS</Link>
          </div>
        </div>
        <header className="forge-header">
          {brand}
          <div className="forge-header-links">
            {links}
            <DemoSwitcher industry={industry} />
            <Link className="forge-project" href={`/demo/${industry}/contact`}>
              Request RFQ {arrow}
            </Link>
          </div>
        </header>
      </div>
    );
  }

  if (industry === "hardware") {
    return (
      <div className="site-chrome supply-chrome">
        <div className="supply-top">
          <span>Parts, people, uptime · {d.established}</span>
          <div className="top-right-group">
            <span>24/7 Line-Down Desk:</span>
            <a href={`tel:${d.phone.replace(/[^+\d]/g, "")}`}><strong>{d.phone}</strong></a>
            <DemoSwitcher industry={industry} />
            <Link href="/" className="top-back">All Demos</Link>
          </div>
        </div>
        <header className="supply-header">
          {brand}
          <form className="parts-search" onSubmit={handleSearch}>
            <input
              aria-label="Search parts, brands, or SKUs"
              placeholder="Search SKU or part (e.g. 6205-2RS, valve, M12)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit">Search Catalog</button>
          </form>
          <Link className="supply-quote" href={`/demo/${industry}/contact`}>
            Request Quote
          </Link>
        </header>
        <div className="supply-nav">
          {links}
          <div className="supply-nav-meta">
            <span>Same-day shipping cutoff 4 pm CST</span>
            <span>98.7% core fill rate</span>
          </div>
        </div>
      </div>
    );
  }

  if (industry === "fmcg") {
    return (
      <div className="site-chrome field-chrome">
        <div className="field-top">
          <span>HARVEST LOT FRESHNESS &nbsp;&middot;&nbsp; 120+ PARTNER FARMS</span>
          <div className="top-right-group">
            <span>Willamette Valley, OR</span>
            <Link href="/" className="top-back">All Demos</Link>
          </div>
        </div>
        <header className="field-header">
          <div className="field-header-top">
            <span className="field-tagline">Honest pantry staples</span>
            {brand}
            <DemoSwitcher industry={industry} />
          </div>
          <div className="field-nav">
            {links}
            <Link href={`/demo/${industry}/contact`} className="field-pill-cta">
              Become a stockist {arrow}
            </Link>
          </div>
        </header>
      </div>
    );
  }

  return (
    <div className="site-chrome alder-chrome">
      <div className="alder-top">
        <span>INDEPENDENT FIDUCIARY ADVICE &nbsp;&middot;&nbsp; {d.established.toUpperCase()}</span>
        <div className="top-right-group">
          <span>Boston &middot; New York &middot; Nationwide</span>
          <Link href="/" className="top-back">All Demos</Link>
        </div>
      </div>
      <header className="alder-header">
        {brand}
        {links}
        <div className="alder-actions">
          <DemoSwitcher industry={industry} />
          <Link className="alder-header-cta" href={`/demo/${industry}/contact`}>
            Private inquiry {arrow}
          </Link>
        </div>
      </header>
    </div>
  );
}

function Carousel({
  demo: d,
  slide,
  setSlide,
  className = "",
  hideCaption = false,
}: {
  demo: Demo;
  slide: number;
  setSlide: (n: number) => void;
  className?: string;
  hideCaption?: boolean;
}) {
  const item = d.gallery[slide] ?? d.gallery[0];
  return (
    <div className={`industry-carousel ${className}`}>
      <img key={item.src} src={item.src} alt={item.alt} />
      <div className="carousel-scrim" />
      {!hideCaption && (
        <div className="carousel-caption">
          <span>{d.short}</span>
          <b>{item.caption}</b>
        </div>
      )}
      <div className="carousel-buttons">
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => setSlide((slide + d.gallery.length - 1) % d.gallery.length)}
        >
          &larr;
        </button>
        <span>
          0{slide + 1} / 0{d.gallery.length}
        </span>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => setSlide((slide + 1) % d.gallery.length)}
        >
          &rarr;
        </button>
      </div>
    </div>
  );
}

function HomeExperience({
  demo: d,
  industry,
  slide,
  setSlide,
}: {
  demo: Demo;
  industry: string;
  slide: number;
  setSlide: (n: number) => void;
}) {
  if (industry === "dental") return <ClinicHome demo={d} industry={industry} slide={slide} setSlide={setSlide} />;
  if (industry === "manufacturing") return <ForgeHome demo={d} industry={industry} slide={slide} setSlide={setSlide} />;
  if (industry === "hardware") return <SupplyHome demo={d} industry={industry} slide={slide} setSlide={setSlide} />;
  if (industry === "fmcg") return <FieldHome demo={d} industry={industry} slide={slide} setSlide={setSlide} />;
  if (industry === "hotel") return <HotelHome demo={d} industry={industry} slide={slide} setSlide={setSlide} />;
  return <AlderHome demo={d} industry={industry} slide={slide} setSlide={setSlide} />;
}

/* =========================== 1. FINANCE =========================== */
function AlderHome({ demo: d, industry, slide, setSlide }: { demo: Demo; industry: string; slide: number; setSlide: (n: number) => void }) {
  return (
    <>
      <section className="alder-hero">
        <div className="alder-copy">
          <span className="demo-eyebrow">{d.eyebrow}</span>
          <h1>
            {d.headline}
            <br />
            <em>{d.accentWord}</em>
          </h1>
          <p>{d.summary}</p>
          <div className="alder-cta-row">
            <Link className="alder-button" href={`/demo/${industry}/contact`}>
              {d.cta} {arrow}
            </Link>
            <Link className="demo-text-link" href={`/demo/${industry}/about`}>
              {d.secondaryCta}
            </Link>
          </div>
          <small className="alder-audience">PRIVATE CLIENTS &middot; FOUNDERS &middot; ENDOWMENTS</small>
        </div>
        <Carousel demo={d} slide={slide} setSlide={setSlide} className="alder-carousel" />
      </section>

      <StatRibbon demo={d} label="Stewardship measured in decades" />

      <section className="alder-approach">
        <div className="side-label">01 / PERSPECTIVE</div>
        <div>
          <span className="demo-eyebrow">INDEPENDENT BY DESIGN</span>
          <h2>
            Clarity for the decisions
            <br />
            that shape <em>your future.</em>
          </h2>
        </div>
        <div className="approach-copy">
          <p>{d.about[0]}</p>
          <Link className="demo-text-link" href={`/demo/${industry}/about`}>
            Meet the partners {arrow}
          </Link>
        </div>
      </section>

      <section className="alder-services">
        <div className="section-bar">
          <div>
            <span className="demo-eyebrow">02 / ADVISORY MANDATES</span>
            <h2>Advice that moves with you.</h2>
          </div>
          <Link className="demo-text-link" href={`/demo/${industry}/services`}>
            All advisory mandates {arrow}
          </Link>
        </div>
        <div className="alder-ledger">
          {d.services.map((s) => (
            <Link className="alder-service-row" href={`/demo/${industry}/services/${s.slug}`} key={s.slug}>
              <span className="ledger-code">{s.code}</span>
              <h3>{s.title}</h3>
              <p>{s.copy}</p>
              <span className="ledger-meta">{s.metaValue}</span>
              <b className="ledger-arrow">{arrow}</b>
            </Link>
          ))}
        </div>
      </section>

      <QuoteBlock demo={d} dark />
      <InsightCards demo={d} industry={industry} />
      <ContactBand demo={d} industry={industry} />
    </>
  );
}

/* =========================== 2. DENTAL =========================== */
function ClinicHome({ demo: d, industry, slide, setSlide }: { demo: Demo; industry: string; slide: number; setSlide: (n: number) => void }) {
  return (
    <>
      <section className="clinic-hero">
        <div className="clinic-copy">
          <span className="clinic-tag">
            <b>+</b> KIND, MODERN DENTISTRY
          </span>
          <h1>
            {d.headline}
            <br />
            <em>{d.accentWord}</em>
          </h1>
          <p>{d.summary}</p>
          <div className="clinic-cta-row">
            <Link className="clinic-appointment" href={`/demo/${industry}/contact`}>
              Book your first visit {arrow}
            </Link>
            <Link className="demo-text-link" href={`/demo/${industry}/services`}>
              Explore treatments
            </Link>
          </div>
          <div className="clinic-rating-row">
            <strong>4.9 / 5</strong>
            <span>Patient satisfaction &middot; Welcoming new families</span>
          </div>
        </div>
        <div className="clinic-photo">
          <Carousel demo={d} slide={slide} setSlide={setSlide} className="clinic-carousel" />
          <div className="clinic-hours-card">
            <span className="clinic-hours-dot" />
            <div>
              <b>Same-week visits open</b>
              <small>{d.hours}</small>
            </div>
            <Link href={`/demo/${industry}/contact`}>Schedule {arrow}</Link>
          </div>
        </div>
      </section>

      <div className="clinic-assurances">
        <span><b>&#10003;</b> Gentle patient-first care</span>
        <span><b>&#10003;</b> Digital low-dose X-rays</span>
        <span><b>&#10003;</b> Honest upfront pricing</span>
        <span><b>&#10003;</b> Whole-family welcome</span>
      </div>

      <section className="clinic-care">
        <div className="clinic-care-intro">
          <span className="demo-eyebrow">TREATMENTS DESIGNED AROUND COMFORT</span>
          <h2>
            Care that feels
            <br />
            <em>good to come back to.</em>
          </h2>
          <p>{d.about[0]}</p>
          <Link className="clinic-outline-btn" href={`/demo/${industry}/about`}>
            Meet your care team {arrow}
          </Link>
        </div>
        <div className="clinic-service-list">
          {d.services.map((s) => (
            <Link className="clinic-service-card" href={`/demo/${industry}/services/${s.slug}`} key={s.slug}>
              <img src={s.image} alt={s.imageAlt} />
              <div className="clinic-service-body">
                <span className="service-chip">{s.metaValue}</span>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
                <span className="card-cta-text">View treatment details {arrow}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="clinic-visit">
        <img src={d.gallery[2].src} alt={d.gallery[2].alt} />
        <div>
          <span className="demo-eyebrow">CALM, UNHURRIED APPOINTMENTS</span>
          <h2>
            We make room
            <br />
            for <em>your questions.</em>
          </h2>
          <p>
            From chairside photos that explain everything clearly to comfort blankets and
            gentle ultrasonic cleanings, every detail is shaped to help you feel at ease.
          </p>
          <Link className="clinic-appointment" href={`/demo/${industry}/services/preventive-care`}>
            See a first visit walkthrough {arrow}
          </Link>
        </div>
      </section>

      <QuoteBlock demo={d} />
      <InsightCards demo={d} industry={industry} title="Helpful patient guides." label="PATIENT LIBRARY" />
      <ContactBand demo={d} industry={industry} heading="Your healthiest smile starts here." />
    </>
  );
}

/* =========================== 3. MANUFACTURING =========================== */
function ForgeHome({ demo: d, industry, slide, setSlide }: { demo: Demo; industry: string; slide: number; setSlide: (n: number) => void }) {
  return (
    <>
      <section className="forge-hero">
        <Carousel demo={d} slide={slide} setSlide={setSlide} className="forge-carousel" hideCaption />
        <div className="forge-hero-shade" />
        <div className="forge-hero-content">
          <span className="forge-kicker">{d.eyebrow}</span>
          <h1>
            {d.headline}
            <br />
            <em>{d.accentWord}</em>
          </h1>
          <p>{d.summary}</p>
          <div className="forge-cta-row">
            <Link className="forge-button" href={`/demo/${industry}/contact`}>
              {d.cta} {arrow}
            </Link>
            <Link className="forge-ghost" href={`/demo/${industry}/services`}>
              {d.secondaryCta}
            </Link>
          </div>
          <div className="forge-specs-bar">
            <span>ISO 9001:2015</span>
            <span>±0.0005&quot; CNC</span>
            <span>2–450 LB CAPACITY</span>
          </div>
        </div>
        <div className="forge-stamp">
          38
          <small>
            YEARS OF
            <br />
            FOUNDRY
            <br />
            RIGOR
          </small>
        </div>
      </section>

      <StatRibbon demo={d} label="Vertical integration · Cleveland OH" />

      <section className="forge-capabilities">
        <div className="section-bar">
          <div>
            <span className="demo-eyebrow">INTEGRATED PRODUCTION</span>
            <h2>
              Capabilities that <em>work together.</em>
            </h2>
          </div>
          <Link className="demo-text-link" href={`/demo/${industry}/services`}>
            All capabilities &amp; alloys {arrow}
          </Link>
        </div>
        <div className="forge-capability-list">
          {d.services.map((s) => (
            <Link className="forge-cap-card" href={`/demo/${industry}/services/${s.slug}`} key={s.slug}>
              <div className="forge-cap-img">
                <img src={s.image} alt={s.imageAlt} />
                <span className="mono-chip">{s.code}</span>
              </div>
              <div className="forge-cap-body">
                <div className="forge-cap-meta">{s.metaValue}</div>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
                <span className="forge-card-link">Inspect specs &amp; tolerances {arrow}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="forge-process">
        <div className="forge-process-head">
          <span className="demo-eyebrow light-eyebrow">ONE ACCOUNTABLE PARTNER</span>
          <h2>
            Built into every step of <em>the process.</em>
          </h2>
        </div>
        <div className="forge-process-steps">
          {[
            ["01", "Engineer", "DFM review and MAGMA flow simulation before steel pattern tooling is cut."],
            ["02", "Cast", "Induction-melted iron, steel, stainless, and aluminum poured to certified specs."],
            ["03", "Machine", "Single-setup 5-axis CNC finishing holds tight datum stacks in-house."],
            ["04", "Verify", "Zeiss CMM inspection, ultrasonic NDT, and EN 10204 3.1 MTR packets."],
          ].map((s) => (
            <article key={s[0]}>
              <span className="mono-step">{s[0]}</span>
              <h3>{s[1]}</h3>
              <p>{s[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="forge-quality">
        <img src={d.gallery[1].src} alt={d.gallery[1].alt} />
        <div className="forge-quality-copy">
          <span className="demo-eyebrow">QUALITY IS BUILT IN</span>
          <h2>
            Confidence you can <em>build on.</em>
          </h2>
          <p>{d.about[1]}</p>
          <Link className="forge-button-dark" href={`/demo/${industry}/services/quality-testing`}>
            Explore metallurgy &amp; lab {arrow}
          </Link>
        </div>
        <div className="quality-badge">
          ISO
          <b>9001</b>
          <small>CERTIFIED</small>
        </div>
      </section>

      <QuoteBlock demo={d} dark />
      <InsightCards demo={d} industry={industry} title="Engineering notes & DFM guides." label="TECHNICAL BRIEFINGS" />
      <ContactBand demo={d} industry={industry} heading="Send drawings for a 48-hour DFM quote." />
    </>
  );
}

/* =========================== 4. HARDWARE =========================== */
function SupplyHome({ demo: d, industry, slide, setSlide }: { demo: Demo; industry: string; slide: number; setSlide: (n: number) => void }) {
  const router = useRouter();
  const [heroSearch, setHeroSearch] = useState("");
  const filtered = useMemo(() => {
    const parts = d.partsSample ?? [];
    const q = heroSearch.trim().toLowerCase();
    if (!q) return parts;
    return parts.filter(
      (p) =>
        p.sku.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q)
    );
  }, [heroSearch, d.partsSample]);

  const submitHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    router.push(q ? `/demo/${industry}/services?q=${encodeURIComponent(q)}` : `/demo/${industry}/services`);
  };

  return (
    <>
      <section className="supply-hero">
        <div className="supply-copy">
          <span className="supply-kicker">B2B MRO &amp; PARTS PORTAL</span>
          <h1>
            {d.headline}
            <br />
            <em>{d.accentWord}</em>
          </h1>
          <p>{d.summary}</p>
          <form className="supply-search-hero" onSubmit={submitHeroSearch}>
            <input
              placeholder="Filter SKUs: bearing, 316, valve, V-belt..."
              aria-label="Filter SKUs"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
            />
            <button type="submit">Search {arrow}</button>
          </form>
          <div className="supply-popular">
            <span>Popular:</span>
            <Link href={`/demo/${industry}/services/bearings-power-transmission`}>Bearings</Link>
            <Link href={`/demo/${industry}/services/fasteners-shop-supplies`}>Fasteners</Link>
            <Link href={`/demo/${industry}/services/pumps-valves-fittings`}>Valves</Link>
          </div>
        </div>
        <Carousel demo={d} slide={slide} setSlide={setSlide} className="supply-carousel" />
      </section>

      <div className="supply-promise">
        <span><b>01</b> Same-day dispatch (cutoff 4 pm CST)</span>
        <span><b>02</b> Technical cross-reference specialists</span>
        <span><b>03</b> Three stocked Midwest fulfillment hubs</span>
      </div>

      <section className="supply-categories">
        <div className="section-bar">
          <div>
            <span className="demo-eyebrow">STOCKED PRODUCT LINES</span>
            <h2>Parts for every shift &amp; schedule.</h2>
          </div>
          <Link className="demo-text-link" href={`/demo/${industry}/services`}>
            Browse full catalog {arrow}
          </Link>
        </div>
        <div className="supply-category-grid">
          {d.services.map((s) => (
            <Link className="supply-cat-card" href={`/demo/${industry}/services/${s.slug}`} key={s.slug}>
              <div className="supply-cat-img">
                <img src={s.image} alt={s.imageAlt} />
                <span className="sku-chip">{s.code}</span>
              </div>
              <div className="supply-cat-body">
                <small>{s.metaValue}</small>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
                <b>Explore category &amp; SKUs {arrow}</b>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="supply-table-section">
        <div className="section-bar">
          <div>
            <span className="demo-eyebrow">
              {heroSearch ? `LIVE FILTER RESULTS (${filtered.length})` : "HIGH-VELOCITY INVENTORY"}
            </span>
            <h2>In-stock quick reference.</h2>
          </div>
          {heroSearch && (
            <button type="button" className="clear-filter" onClick={() => setHeroSearch("")}>
              Clear filter &times;
            </button>
          )}
        </div>
        <div className="detail-table-wrap">
          <table className="detail-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Description</th>
                <th>Key Specification</th>
                <th>Availability</th>
                <th>Unit Price</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.length ? (
                filtered.map((p) => (
                  <tr key={p.sku}>
                    <td className="mono-cell">{p.sku}</td>
                    <td><strong>{p.name}</strong></td>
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
                        href={`/demo/${industry}/contact?q=${encodeURIComponent(p.sku + " — " + p.name)}`}
                      >
                        Quote
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="empty-filter">
                    No instant sample match for &ldquo;{heroSearch}&rdquo;.{" "}
                    <Link href={`/demo/${industry}/contact?q=${encodeURIComponent(heroSearch)}`}>
                      Ask our sourcing desk to locate it {arrow}
                    </Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <StatRibbon demo={d} label="Reliable supply · Real people" />
      <QuoteBlock demo={d} />
      <InsightCards demo={d} industry={industry} title="Maintenance & MRO playbooks." label="OPS RESOURCES" />
      <ContactBand demo={d} industry={industry} heading="Line down or need a cross-reference?" />
    </>
  );
}

/* =========================== 5. FMCG =========================== */
function FieldHome({ demo: d, industry, slide, setSlide }: { demo: Demo; industry: string; slide: number; setSlide: (n: number) => void }) {
  return (
    <>
      <section className="field-hero">
        <div className="field-hero-image">
          <div className="field-arch-frame">
            <Carousel demo={d} slide={slide} setSlide={setSlide} className="field-carousel" />
          </div>
          <span className="field-seal">
            SMALL
            <b>BATCH</b>
            HARVEST
          </span>
        </div>
        <div className="field-hero-copy">
          <span className="demo-eyebrow">{d.eyebrow}</span>
          <h1>
            {d.headline}
            <br />
            <em>{d.accentWord}</em>
          </h1>
          <p>{d.summary}</p>
          <div className="field-cta-row">
            <Link className="field-button" href={`/demo/${industry}/services`}>
              {d.cta} {arrow}
            </Link>
            <Link className="demo-text-link" href={`/demo/${industry}/about`}>
              {d.secondaryCta}
            </Link>
          </div>
          <small className="field-badges">NON-GMO &middot; NAMED FARMS &middot; RECYCLABLE GLASS</small>
        </div>
      </section>

      <div className="field-manifesto">
        <span>GOOD FOOD STARTS WITH GOOD PARTNERSHIPS</span>
        <p>Honest ingredients. Regenerative soil. Everyday pantry staples with a whole lot more care.</p>
      </div>

      <section className="field-range">
        <div className="section-bar">
          <div>
            <span className="demo-eyebrow">MADE FOR EVERYDAY TABLES</span>
            <h2>
              A pantry with <em>good roots.</em>
            </h2>
          </div>
          <Link className="demo-text-link" href={`/demo/${industry}/services`}>
            See all ranges {arrow}
          </Link>
        </div>
        <div className="field-product-grid">
          {d.services.map((s) => (
            <Link className="field-product-card" href={`/demo/${industry}/services/${s.slug}`} key={s.slug}>
              <div className="field-card-img">
                <img src={s.image} alt={s.imageAlt} />
                <span className="field-chip">{s.code}</span>
              </div>
              <div className="field-card-body">
                <small>{s.metaValue}</small>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
                <span>Explore line &amp; specs {arrow}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="field-origin">
        <img src={d.gallery[1].src} alt={d.gallery[1].alt} />
        <div>
          <span className="demo-eyebrow">GROWN WITH PEOPLE WE KNOW</span>
          <h2>
            Good partners make <em>good food.</em>
          </h2>
          <p>{d.about[1]}</p>
          <Link className="field-button-olive" href={`/demo/${industry}/about`}>
            Meet our growers {arrow}
          </Link>
        </div>
      </section>

      <StatRibbon demo={d} label="A transparent regional food chain" />
      <QuoteBlock demo={d} />
      <InsightCards demo={d} industry={industry} title="Harvest notes & pantry recipes." label="FIELD JOURNAL" />
      <ContactBand demo={d} industry={industry} heading="Stock Field & Foundry on your shelves." />
    </>
  );
}

/* =========================== 6. HOTEL =========================== */
function HotelHome({ demo: d, industry, slide, setSlide }: { demo: Demo; industry: string; slide: number; setSlide: (n: number) => void }) {
  return (
    <>
      <section className="hotel-hero">
        <Carousel demo={d} slide={slide} setSlide={setSlide} className="hotel-carousel" hideCaption />
        <div className="hotel-hero-shade" />
        <div className="hotel-hero-copy">
          <span className="hotel-kicker">CHARLESTON, SOUTH CAROLINA &middot; 24 ROOMS</span>
          <h1>
            {d.headline}
            <br />
            <em>{d.accentWord}</em>
          </h1>
          <Link className="hotel-ghost-link" href={`/demo/${industry}/about`}>
            {d.secondaryCta} {arrow}
          </Link>
        </div>
        <BookingCard industry={industry} />
      </section>

      <section className="hotel-intro">
        <span className="demo-eyebrow">A PLACE TO LAND · A PLACE TO GATHER</span>
        <p>
          Thoughtfully restored linen suites. A coastal kitchen shaped by the tide and the
          season. Warm Lowcountry hospitality that makes Charleston feel effortlessly yours.
        </p>
        <Link className="demo-text-link" href={`/demo/${industry}/about`}>
          Explore the historic house {arrow}
        </Link>
      </section>

      <section className="hotel-offerings">
        {d.services.map((s) => (
          <Link className="hotel-offering-card" href={`/demo/${industry}/services/${s.slug}`} key={s.slug}>
            <div className="hotel-offering-img">
              <img src={s.image} alt={s.imageAlt} />
            </div>
            <div className="hotel-offering-body">
              <span className="hotel-offering-code">
                {s.code} &middot; {s.metaValue}
              </span>
              <h2>{s.title}</h2>
              <p>{s.tagline}</p>
              <b>Explore details {arrow}</b>
            </div>
          </Link>
        ))}
      </section>

      <section className="hotel-story">
        <div>
          <span className="demo-eyebrow">THE CITY, AT YOUR OWN PACE</span>
          <h2>
            Find your <em>Charleston rhythm.</em>
          </h2>
          <p>{d.about[0]}</p>
          <Link className="demo-text-link" href={`/demo/${industry}/insights/${d.insights[0].slug}`}>
            Read our local weekend guide {arrow}
          </Link>
        </div>
        <img src={d.gallery[0].src} alt={d.gallery[0].alt} />
      </section>

      <QuoteBlock demo={d} dark />
      <InsightCards demo={d} industry={industry} title="Stories from Juniper Lane." label="LOCAL GUIDE & JOURNAL" />
      <ContactBand demo={d} industry={industry} heading="Make a little room for something lovely." />
    </>
  );
}

/* =========================== SHARED BANDS =========================== */
function StatRibbon({ demo: d, label }: { demo: Demo; label: string }) {
  return (
    <section className="stat-ribbon">
      <span className="stat-ribbon-label">{label}</span>
      {d.stats.map(([value, title, detail]) => (
        <div className="stat-item" key={title}>
          <b>{value}</b>
          <strong>{title}</strong>
          <small>{detail}</small>
        </div>
      ))}
    </section>
  );
}

function QuoteBlock({ demo: d, dark = false }: { demo: Demo; dark?: boolean }) {
  return (
    <section className={`industry-quote ${dark ? "quote-dark" : ""}`}>
      <span className="quote-glyph">&ldquo;</span>
      <blockquote>{d.quote}</blockquote>
      <small>{d.quoteBy}</small>
    </section>
  );
}

function InsightCards({
  demo: d,
  industry,
  title = "Worth a closer look.",
  label = "NOTES FROM OUR TEAM",
}: {
  demo: Demo;
  industry: string;
  title?: string;
  label?: string;
}) {
  return (
    <section className="editorial-cards">
      <div className="section-bar">
        <div>
          <span className="demo-eyebrow">{label}</span>
          <h2>{title}</h2>
        </div>
        <Link className="demo-text-link" href={`/demo/${industry}/insights`}>
          View all articles {arrow}
        </Link>
      </div>
      <div className="editorial-grid">
        {d.insights.map((ins) => (
          <Link
            className="editorial-card"
            href={`/demo/${industry}/insights/${ins.slug}`}
            key={ins.slug}
          >
            <div className="editorial-img">
              <img src={ins.image} alt={ins.title} />
              <span className="editorial-cat">{ins.category}</span>
            </div>
            <div className="editorial-body">
              <small>
                {ins.date} &middot; {ins.readTime}
              </small>
              <h3>{ins.title}</h3>
              <p>{ins.excerpt}</p>
              <b>Read full article {arrow}</b>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ContactBand({
  demo: d,
  industry,
  heading = "Let’s make a plan that works for you.",
}: {
  demo: Demo;
  industry: string;
  heading?: string;
}) {
  return (
    <section className="contact-band">
      <div>
        <span className="demo-eyebrow">A GOOD NEXT STEP STARTS HERE</span>
        <h2>{heading}</h2>
      </div>
      <Link className="contact-band-cta" href={`/demo/${industry}/contact`}>
        {d.cta} {arrow}
      </Link>
    </section>
  );
}

function BookingCard({ industry }: { industry: string }) {
  const router = useRouter();
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("2 guests");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (checkin) qs.set("checkin", checkin);
    if (checkout) qs.set("checkout", checkout);
    if (guests) qs.set("guests", guests);
    router.push(`/demo/${industry}/contact?${qs.toString()}`);
  };

  return (
    <form className="booking-card" onSubmit={handleSubmit}>
      <span className="booking-title">RESERVE YOUR STAY</span>
      <label>
        Check in
        <input
          type="date"
          aria-label="Check in date"
          value={checkin}
          onChange={(e) => setCheckin(e.target.value)}
        />
      </label>
      <label>
        Check out
        <input
          type="date"
          aria-label="Check out date"
          value={checkout}
          onChange={(e) => setCheckout(e.target.value)}
        />
      </label>
      <label>
        Guests
        <select value={guests} onChange={(e) => setGuests(e.target.value)}>
          <option>1 guest</option>
          <option>2 guests</option>
          <option>3 guests</option>
          <option>4 guests</option>
        </select>
      </label>
      <button type="submit">Check availability {arrow}</button>
    </form>
  );
}

/* =========================== DETAIL PAGE: SERVICE =========================== */
function ServiceDetailPage({
  demo: d,
  industry,
  service: s,
}: {
  demo: Demo;
  industry: string;
  service: ServiceDetail;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const related = d.services.filter((x) => x.slug !== s.slug);

  return (
    <div className="detail-page service-detail-page">
      <div className="detail-breadcrumb">
        <Link href={`/demo/${industry}`}>Home</Link>
        <span>/</span>
        <Link href={`/demo/${industry}/services`}>
          {navLabelsByIndustry[industry]?.services ?? "Services"}
        </Link>
        <span>/</span>
        <strong>{s.title}</strong>
      </div>

      <section className="detail-hero">
        <div className="detail-hero-copy">
          <div className="detail-code-row">
            <span className="detail-code">{s.code}</span>
            <span className="detail-meta-pill">
              {s.metaLabel}: <strong>{s.metaValue}</strong>
            </span>
          </div>
          <h1>{s.title}</h1>
          <p className="detail-tagline">{s.tagline}</p>
          <p className="detail-summary">{s.copy}</p>
          <div className="detail-hero-actions">
            <Link
              className="detail-primary-btn"
              href={`/demo/${industry}/contact?topic=${encodeURIComponent(s.title)}`}
            >
              {d.cta} {arrow}
            </Link>
            <Link className="demo-text-link" href={`/demo/${industry}/services`}>
              &larr; All offerings
            </Link>
          </div>
        </div>
        <div className="detail-hero-media">
          <img src={s.image} alt={s.imageAlt} />
        </div>
      </section>

      <section className="detail-highlights-strip">
        {s.highlights.map((h) => (
          <div className="highlight-cell" key={h.label}>
            <small>{h.label}</small>
            <strong>{h.value}</strong>
            {h.note && <span>{h.note}</span>}
          </div>
        ))}
      </section>

      <section className="detail-body-grid">
        <div className="detail-main-col">
          <div className="detail-block">
            <span className="demo-eyebrow">OVERVIEW</span>
            <h2>In-depth perspective.</h2>
            {s.overview.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="detail-block">
            <span className="demo-eyebrow">SPECIFICATIONS &amp; OPTIONS</span>
            <h2>{s.catalogTitle}</h2>
            <div className="detail-table-wrap">
              <table className="detail-table">
                <thead>
                  <tr>
                    {s.catalogColumns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.catalogRows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci} className={ci === 0 ? "primary-cell" : ""}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="detail-block">
            <span className="demo-eyebrow">HOW IT WORKS</span>
            <h2>What to expect step by step.</h2>
            <div className="detail-steps">
              {s.steps.map((st) => (
                <article key={st.num}>
                  <span className="step-num">{st.num}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="detail-block">
            <span className="demo-eyebrow">COMMON QUESTIONS</span>
            <h2>Frequently asked.</h2>
            <div className="faq-list">
              {s.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className={`faq-item ${isOpen ? "open" : ""}`} key={faq.q}>
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{faq.q}</span>
                      <b>{isOpen ? "−" : "+"}</b>
                    </button>
                    {isOpen && <p className="faq-a">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <span className="demo-eyebrow">WHAT&apos;S INCLUDED</span>
            <h3>Key deliverables</h3>
            <ul className="deliverable-list">
              {s.deliverables.map((item) => (
                <li key={item}>
                  <span>&#10003;</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="sidebar-divider" />
            <small className="sidebar-label">SPEAK WITH {d.brand.toUpperCase()}</small>
            <a className="sidebar-phone" href={`tel:${d.phone.replace(/[^+\d]/g, "")}`}>
              {d.phone}
            </a>
            <small className="sidebar-hours">{d.hours}</small>
            <Link
              className="detail-primary-btn full"
              href={`/demo/${industry}/contact?topic=${encodeURIComponent(s.title)}`}
            >
              Inquire about {s.title} {arrow}
            </Link>
          </div>
        </aside>
      </section>

      <section className="detail-gallery-band">
        <span className="demo-eyebrow">INSIDE {d.brand.toUpperCase()}</span>
        <div className="detail-gallery-grid">
          {d.gallery.map((g) => (
            <figure key={g.src}>
              <img src={g.src} alt={g.alt} />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="related-section">
        <div className="section-bar">
          <div>
            <span className="demo-eyebrow">EXPLORE FURTHER</span>
            <h2>Related offerings.</h2>
          </div>
          <Link className="demo-text-link" href={`/demo/${industry}/services`}>
            View all {arrow}
          </Link>
        </div>
        <div className="related-grid">
          {related.map((r) => (
            <Link className="related-card" href={`/demo/${industry}/services/${r.slug}`} key={r.slug}>
              <img src={r.image} alt={r.imageAlt} />
              <div>
                <small>{r.code} &middot; {r.metaValue}</small>
                <h3>{r.title}</h3>
                <p>{r.tagline}</p>
                <b>View details {arrow}</b>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

/* =========================== DETAIL PAGE: INSIGHT =========================== */
function InsightDetailPage({
  demo: d,
  industry,
  insight: ins,
}: {
  demo: Demo;
  industry: string;
  insight: InsightDetail;
}) {
  const related = d.insights.filter((x) => x.slug !== ins.slug);

  return (
    <article className="detail-page insight-detail-page">
      <div className="detail-breadcrumb">
        <Link href={`/demo/${industry}`}>Home</Link>
        <span>/</span>
        <Link href={`/demo/${industry}/insights`}>
          {navLabelsByIndustry[industry]?.insights ?? "Insights"}
        </Link>
        <span>/</span>
        <strong>{ins.category}</strong>
      </div>

      <header className="article-hero">
        <div className="article-meta-top">
          <span className="editorial-cat inline">{ins.category}</span>
          <span>
            {ins.date} &middot; {ins.readTime}
          </span>
        </div>
        <h1>{ins.title}</h1>
        <p className="article-excerpt">{ins.excerpt}</p>
        <div className="article-author-bar">
          <span className="author-avatar">{ins.authorInitials}</span>
          <div>
            <strong>{ins.author}</strong>
            <small>{ins.authorRole} · {d.brand}</small>
          </div>
        </div>
      </header>

      <figure className="article-cover">
        <img src={ins.image} alt={ins.title} />
        <figcaption>{ins.imageCaption}</figcaption>
      </figure>

      <section className="article-layout">
        <div className="article-body">
          {ins.sections.map((sec, i) => (
            <div className="article-section" key={i}>
              {sec.heading && <h2>{sec.heading}</h2>}
              {sec.body.map((para, pi) => (
                <p key={pi}>{para}</p>
              ))}
              {sec.bullets && (
                <ul>
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <blockquote className="article-pullquote">&ldquo;{ins.pullQuote}&rdquo;</blockquote>

          <div className="article-back-row">
            <Link className="demo-text-link" href={`/demo/${industry}/insights`}>
              &larr; Back to all articles
            </Link>
            <Link
              className="detail-primary-btn"
              href={`/demo/${industry}/contact?topic=${encodeURIComponent(ins.title)}`}
            >
              Discuss this topic {arrow}
            </Link>
          </div>
        </div>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <span className="demo-eyebrow">KEY TAKEAWAYS</span>
            <h3>Summary points</h3>
            <ul className="deliverable-list">
              {ins.takeaways.map((t) => (
                <li key={t}>
                  <span>&bull;</span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="sidebar-divider" />
            <small className="sidebar-label">AUTHOR</small>
            <strong className="sidebar-author">{ins.author}</strong>
            <small className="sidebar-hours">{ins.authorRole}</small>
            <Link className="detail-primary-btn full" href={`/demo/${industry}/contact`}>
              {d.cta} {arrow}
            </Link>
          </div>
        </aside>
      </section>

      <section className="related-section">
        <div className="section-bar">
          <div>
            <span className="demo-eyebrow">KEEP READING</span>
            <h2>More from {d.brand}.</h2>
          </div>
          <Link className="demo-text-link" href={`/demo/${industry}/insights`}>
            All insights {arrow}
          </Link>
        </div>
        <div className="related-grid">
          {related.map((r) => (
            <Link className="related-card" href={`/demo/${industry}/insights/${r.slug}`} key={r.slug}>
              <img src={r.image} alt={r.title} />
              <div>
                <small>{r.category} &middot; {r.readTime}</small>
                <h3>{r.title}</h3>
                <p>{r.excerpt}</p>
                <b>Read full article {arrow}</b>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

/* =========================== INNER PAGES =========================== */
function InnerExperience({
  demo: d,
  industry,
  page,
  query,
}: {
  demo: Demo;
  industry: string;
  page: string;
  query: DemoQuery;
}) {
  const [sent, setSent] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(query.topic ?? "");
  const [filterQ, setFilterQ] = useState(query.q ?? "");
  const phone = d.phone.replace(/[^+\d]/g, "");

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

  const titles: Record<string, string> = {
    about: `The people & standards behind ${d.brand}.`,
    services: `Explore ${navLabelsByIndustry[industry]?.services?.toLowerCase() ?? "our services"}.`,
    insights: `${navLabelsByIndustry[industry]?.insights ?? "Insights"} & field guides.`,
    contact: `Start a conversation with ${d.brand}.`,
  };

  const descriptions: Record<string, string> = {
    about: d.about[0],
    services: "Select any offering below to view full specifications, options, process steps, FAQs, and deliverables.",
    insights: "Practical guides, industry perspectives, and behind-the-scenes notes written by our team.",
    contact: "Share what you need and our team will respond promptly with clear next steps.",
  };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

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

  return (
    <>
      <section className={`inner-hero inner-${industry}`}>
        <div className="inner-hero-copy">
          <span className="demo-eyebrow">{d.eyebrow}</span>
          <h1>{titles[page]}</h1>
          <p>{descriptions[page]}</p>
        </div>
        {page !== "contact" && (
          <img
            src={d.gallery[page === "services" ? 1 : page === "insights" ? 2 : 0].src}
            alt={d.gallery[page === "services" ? 1 : page === "insights" ? 2 : 0].alt}
          />
        )}
      </section>

      {page === "about" && (
        <>
          <section className="inner-about">
            <div className="inner-about-copy">
              <span className="demo-eyebrow">WHAT GUIDES US</span>
              <h2>
                Thoughtful by nature.
                <br />
                <em>Committed by choice.</em>
              </h2>
              <p>{d.about[0]}</p>
              <p>{d.about[1]}</p>
            </div>
            <div className="inner-statements">
              {d.values.map(([num, heading, body]) => (
                <article key={num}>
                  <span>{num}</span>
                  <h3>{heading}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </section>

          <StatRibbon demo={d} label={`${d.brand} · ${d.established}`} />

          <section className="team-section">
            <div className="section-bar">
              <div>
                <span className="demo-eyebrow">LEADERSHIP &amp; SPECIALISTS</span>
                <h2>Meet the team.</h2>
              </div>
              <Link className="demo-text-link" href={`/demo/${industry}/contact`}>
                Get in touch {arrow}
              </Link>
            </div>
            <div className="team-grid">
              {d.team.map((m) => (
                <article className="team-card" key={m.name}>
                  <span className="team-avatar">{m.initials}</span>
                  <h3>{m.name}</h3>
                  <div className="team-role">{m.role}</div>
                  <small className="team-spec">{m.specialty}</small>
                  <p>{m.bio}</p>
                </article>
              ))}
            </div>
          </section>

          <QuoteBlock demo={d} dark={industry === "finance" || industry === "manufacturing" || industry === "hotel"} />
          <ContactBand demo={d} industry={industry} />
        </>
      )}

      {page === "services" && (
        <>
          <section className="inner-services">
            <div className="inner-service-grid">
              {d.services.map((s) => (
                <article className="inner-service-card" key={s.slug}>
                  <Link href={`/demo/${industry}/services/${s.slug}`} className="inner-service-img">
                    <img src={s.image} alt={s.imageAlt} />
                    <span className="detail-code">{s.code}</span>
                  </Link>
                  <div className="inner-service-body">
                    <small>{s.metaLabel}: <strong>{s.metaValue}</strong></small>
                    <h2>
                      <Link href={`/demo/${industry}/services/${s.slug}`}>{s.title}</Link>
                    </h2>
                    <p className="inner-service-tagline">{s.tagline}</p>
                    <p>{s.copy}</p>
                    <div className="inner-service-actions">
                      <Link className="detail-primary-btn" href={`/demo/${industry}/services/${s.slug}`}>
                        View full details {arrow}
                      </Link>
                      <Link
                        className="demo-text-link"
                        href={`/demo/${industry}/contact?topic=${encodeURIComponent(s.title)}`}
                      >
                        Inquire
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {industry === "hardware" && d.partsSample && (
            <section className="supply-table-section">
              <div className="section-bar">
                <div>
                  <span className="demo-eyebrow">SEARCHABLE SKU DIRECTORY</span>
                  <h2>Quick-reference stocked parts.</h2>
                </div>
                <input
                  className="table-search-input"
                  placeholder="Filter by SKU, material, or name..."
                  value={filterQ}
                  onChange={(e) => setFilterQ(e.target.value)}
                />
              </div>
              <div className="detail-table-wrap">
                <table className="detail-table">
                  <thead>
                    <tr>
                      <th>SKU</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Spec</th>
                      <th>Stock</th>
                      <th>Price</th>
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
                            href={`/demo/${industry}/contact?q=${encodeURIComponent(p.sku + " — " + p.name)}`}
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

          <ContactBand demo={d} industry={industry} />
        </>
      )}

      {page === "insights" && (
        <>
          <section className="inner-insights-list">
            {d.insights.map((ins, i) => (
              <article className={`insight-row ${i === 0 ? "featured" : ""}`} key={ins.slug}>
                <Link href={`/demo/${industry}/insights/${ins.slug}`} className="insight-row-img">
                  <img src={ins.image} alt={ins.title} />
                  <span className="editorial-cat">{ins.category}</span>
                </Link>
                <div className="insight-row-body">
                  <small>
                    {ins.date} &middot; {ins.readTime} &middot; By {ins.author}
                  </small>
                  <h2>
                    <Link href={`/demo/${industry}/insights/${ins.slug}`}>{ins.title}</Link>
                  </h2>
                  <p>{ins.excerpt}</p>
                  <div className="insight-row-actions">
                    <Link className="detail-primary-btn" href={`/demo/${industry}/insights/${ins.slug}`}>
                      Read full article {arrow}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </section>
          <ContactBand demo={d} industry={industry} />
        </>
      )}

      {page === "contact" && (
        <section className="inner-contact">
          <div className="contact-info-col">
            <span className="demo-eyebrow">DIRECT CHANNELS</span>
            <h2>
              We&apos;re ready when
              <br />
              <em>you are.</em>
            </h2>
            <p>{d.summary}</p>
            <div className="contact-card-list">
              <div>
                <small>PHONE</small>
                <a href={`tel:${phone}`}>{d.phone}</a>
              </div>
              <div>
                <small>EMAIL</small>
                <a href={`mailto:${d.email}`}>{d.email}</a>
              </div>
              <div>
                <small>LOCATION</small>
                <span>{d.location}</span>
              </div>
              <div>
                <small>HOURS</small>
                <span>{d.hours}</span>
              </div>
            </div>
          </div>

          <form className="contact-form-card" onSubmit={submit}>
            <h3>Send a message</h3>
            <p>We typically reply within one business day.</p>
            <div className="form-pair">
              <label>
                Full name
                <input required placeholder="Your name" />
              </label>
              <label>
                Email address
                <input required type="email" placeholder="you@company.com" />
              </label>
            </div>
            <label>
              Phone (optional)
              <input type="tel" placeholder="+1 (555) 000-0000" />
            </label>
            <label>
              Area of interest
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
              >
                <option value="">Select an offering</option>
                {d.services.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="General inquiry">General inquiry</option>
              </select>
            </label>
            <label>
              Message
              <textarea
                rows={5}
                required
                defaultValue={initialMessage}
                placeholder="Tell us a bit about your timeline, goals, or questions..."
              />
            </label>
            <button type="submit" className="detail-primary-btn">
              {d.cta} {arrow}
            </button>
            {sent && (
              <div className="sent-banner" role="status">
                <strong>Thank you!</strong> Your inquiry for {d.brand} has been recorded in this demo.
              </div>
            )}
          </form>
        </section>
      )}
    </>
  );
}

/* =========================== FOOTER =========================== */
function SiteFooter({ demo: d, industry }: { demo: Demo; industry: string }) {
  const labels = navLabelsByIndustry[industry] ?? {};
  return (
    <footer className={`industry-footer footer-${industry}`}>
      <div className="footer-grid">
        <div className="footer-brand-col">
          <Link href={`/demo/${industry}`} className="business-brand">
            <span className="business-mark">{d.monogram}</span>
            <span className="business-brand-text">
              <strong>{d.brand}</strong>
              <small>{d.short}</small>
            </span>
          </Link>
          <p>{d.summary}</p>
          <span className="footer-style-tag">{d.styleLabel}</span>
        </div>

        <div className="footer-col">
          <span>EXPLORE</span>
          <Link href={`/demo/${industry}`}>Home</Link>
          {navPages.map(([fallback, slug]) => (
            <Link href={`/demo/${industry}/${slug}`} key={slug}>
              {labels[slug] ?? fallback}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <span>DETAIL PAGES</span>
          {d.services.map((s) => (
            <Link href={`/demo/${industry}/services/${s.slug}`} key={s.slug}>
              {s.title}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <span>CONTACT</span>
          <a href={`tel:${d.phone.replace(/[^+\d]/g, "")}`}>{d.phone}</a>
          <a href={`mailto:${d.email}`}>{d.email}</a>
          <small>{d.location}</small>
          <small>{d.hours}</small>
        </div>
      </div>

      <div className="footer-base">
        <span>&copy; 2026 {d.brand} · Concept Demo</span>
        <Link href="/">Back to all 6 industry demos {arrow}</Link>
        <span>{d.established}</span>
      </div>
    </footer>
  );
}
