export type GalleryItem = {
  src: string;
  caption: string;
  alt: string;
};

export type ServiceDetail = {
  slug: string;
  code: string;
  icon: string;
  title: string;
  tagline: string;
  copy: string;
  image: string;
  imageAlt: string;
  metaLabel: string;
  metaValue: string;
  overview: string[];
  highlights: { label: string; value: string; note?: string }[];
  steps: { num: string; title: string; copy: string }[];
  deliverables: string[];
  catalogTitle: string;
  catalogColumns: string[];
  catalogRows: string[][];
  faqs: { q: string; a: string }[];
};

export type InsightDetail = {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  authorInitials: string;
  title: string;
  excerpt: string;
  image: string;
  imageCaption: string;
  takeaways: string[];
  pullQuote: string;
  sections: { heading?: string; body: string[]; bullets?: string[] }[];
};

export type TeamMember = {
  initials: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
};

export type DemoPalette = {
  ink: string;
  muted: string;
  paper: string;
  surface: string;
  accent: string;
  accentAlt: string;
  soft: string;
  line: string;
  hero: string;
  dark: string;
  darkInk: string;
  onAccent: string;
};

export type Demo = {
  id: "finance" | "dental" | "manufacturing" | "hardware" | "fmcg" | "hotel";
  name: string;
  short: string;
  brand: string;
  monogram: string;
  styleLabel: string;
  layoutNote: string;
  palette: DemoPalette;
  eyebrow: string;
  headline: string;
  accentWord: string;
  summary: string;
  cta: string;
  secondaryCta: string;
  image: string;
  images: string[];
  gallery: GalleryItem[];
  imageAlt: string;
  location: string;
  hours: string;
  phone: string;
  email: string;
  established: string;
  stats: [string, string, string][];
  values: [string, string, string][];
  team: TeamMember[];
  services: ServiceDetail[];
  about: string[];
  quote: string;
  quoteBy: string;
  insights: InsightDetail[];
  insightTitles: string[];
  partsSample?: { sku: string; name: string; category: string; spec: string; stock: string; price: string }[];
};

const photo = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export const demos: Record<string, Demo> = {
  finance: {
    id: "finance",
    name: "Financial Agency Demo",
    short: "Wealth & Private Advisory",
    brand: "Alder & Rowe",
    monogram: "A",
    styleLabel: "Editorial Navy & Brass",
    layoutNote: "Playfair Display · Sharp grid · Private banking tone",
    palette: {
      ink: "#0f1f33",
      muted: "#58687c",
      paper: "#f6f4ef",
      surface: "#ffffff",
      accent: "#a88446",
      accentAlt: "#1e3a5f",
      soft: "#ebe6dc",
      line: "#d7d1c5",
      hero: "#eae5da",
      dark: "#0f1f33",
      darkInk: "#f4efe6",
      onAccent: "#ffffff",
    },
    eyebrow: "INDEPENDENT WEALTH & ADVISORY",
    headline: "A clearer view of your",
    accentWord: "wealth.",
    summary:
      "Fiduciary advice for founders, executives, and multigenerational families. Independent perspective, disciplined stewardship, and a plan built to endure.",
    cta: "Plan a conversation",
    secondaryCta: "Our approach",
    image: "/demos/finance-hero.jpg",
    images: [
      "/demos/finance-hero.jpg",
      photo("photo-1497366811353-6870744d04b2"),
      photo("photo-1486406146926-c627a92ad1ab"),
    ],
    gallery: [
      {
        src: "/demos/finance-hero.jpg",
        caption: "Private Banking House · Beacon Hill & Midtown",
        alt: "Timeless stone and glass private banking headquarters at dusk reflected in calm water",
      },
      {
        src: photo("photo-1497366811353-6870744d04b2"),
        caption: "Partner Consultation Suite · Client Reviews",
        alt: "Contemporary glass executive boardroom bathed in natural light",
      },
      {
        src: photo("photo-1486406146926-c627a92ad1ab"),
        caption: "Long-Horizon Architecture · Boston Financial District",
        alt: "Contemporary steel and glass towers representing institutional perspective",
      },
    ],
    imageAlt: "Alder & Rowe private banking headquarters at dusk",
    location: "One Beacon Street, Boston · Midtown NYC",
    hours: "Mon–Fri · 8:00 am – 6:00 pm EST",
    phone: "+1 (212) 555-0184",
    email: "hello@alderrowe.example",
    established: "Est. 1998",
    stats: [
      ["$2.4B", "Assets advised", "Fee-only fiduciary mandate"],
      ["24 yrs", "Partner experience", "Cross-cycle leadership"],
      ["94%", "Client retention", "Over trailing 10 years"],
    ],
    values: [
      ["01", "Fiduciary clarity", "We accept zero commissions or proprietary product fees. Our only compensation comes directly from the families we serve."],
      ["02", "Tax-aware precision", "Every allocation, rebalance, and liquidity plan is evaluated after taxes, inflation, and generational transfer impact."],
      ["03", "Quiet continuity", "Each household works directly with a senior partner and planning team — capped at 35 relationships per partner."],
    ],
    team: [
      { initials: "MA", name: "Mara Alder", role: "Managing Partner", specialty: "Business exits & family governance", bio: "Former institutional strategist with 26 years guiding founders through M&A liquidity and multi-entity wealth structures." },
      { initials: "DR", name: "David Rowe", role: "Chief Investment Officer", specialty: "Global allocation & tax alpha", bio: "Leads our investment committee across public equities, municipal fixed income, and private credit mandates." },
      { initials: "SC", name: "Simone Chen", role: "Director of Estate Strategy", specialty: "Trusts & philanthropy", bio: "Partners closely with outside legal counsel and CPAs to design donor-advised funds, GRATs, and legacy charters." },
    ],
    services: [
      {
        slug: "wealth-planning",
        code: "01 / ADV",
        icon: "◈",
        title: "Wealth planning",
        tagline: "A living balance sheet aligned to family milestones and tax efficiency.",
        copy: "A coordinated roadmap spanning cash flow, tax strategy, risk protection, estate structure, and philanthropic intent.",
        image: photo("photo-1454165804606-c3d57bc86b40"),
        imageAlt: "Financial advisors reviewing a wealth planning strategy",
        metaLabel: "Typical mandate",
        metaValue: "$2M+ investable",
        overview: [
          "True financial planning looks far beyond retirement calculators. We synthesize every holding, equity grant, real estate asset, trust document, and liability into a single living architecture updated quarterly.",
          "Working alongside your CPA and estate attorney, our partners stress-test decisions before they become irreversible — whether funding a second home, exercising incentive stock options, or structuring annual family gifting.",
        ],
        highlights: [
          { label: "Review cadence", value: "Semi-annual + on-demand", note: "Direct partner access year-round" },
          { label: "Tax coordination", value: "CPA-integrated", note: "Annual return review & harvesting" },
          { label: "Estate alignment", value: "Attorney collaboration", note: "Beneficiary & trust mapping" },
          { label: "Reporting portal", value: "Consolidated live view", note: "Public, private & held-away assets" },
        ],
        steps: [
          { num: "01", title: "Discovery & balance sheet", copy: "We gather existing statements, tax returns, estate docs, and goals to establish your true baseline." },
          { num: "02", title: "Scenario stress testing", copy: "We model market drawdowns, tax law shifts, career transitions, and gifting horizons." },
          { num: "03", title: "Integrated blueprint", copy: "You receive a prioritized 12-month action plan coordinated directly with your CPA and counsel." },
          { num: "04", title: "Ongoing stewardship", copy: "Proactive monitoring adapts your strategy as tax rules, markets, and family life evolve." },
        ],
        deliverables: [
          "Consolidated family net-worth & liquidity map",
          "Multi-year tax projection & Roth conversion modeling",
          "Executive equity / RSU / ISO exercise schedule",
          "Trust, titling, and beneficiary audit report",
          "Charitable giving & DAF optimization plan",
        ],
        catalogTitle: "Advisory Planning Modules",
        catalogColumns: ["Module", "Primary Focus", "Cadence", "Typical Outcome"],
        catalogRows: [
          ["Tax Architecture", "Capital gains, AMT, municipal laddering", "Quarterly", "Lower lifetime tax drag"],
          ["Retirement Cashflow", "Withdrawal sequencing & longevity reserve", "Annual", "Resilient income stream"],
          ["Estate & Legacy", "Trust structure, gifting & education", "Bi-annual", "Smooth generational transfer"],
          ["Risk & Insurance", "Umbrella, life & key-person audit", "Annual", "Eliminated coverage gaps"],
        ],
        faqs: [
          { q: "Are you a fee-only fiduciary?", a: "Yes. Alder & Rowe is an independent RIA bound to a fiduciary standard at all times. We never sell commissioned products." },
          { q: "Do you work with our existing CPA and attorney?", a: "Absolutely. We coordinate directly with your trusted professionals so tax, legal, and investment decisions stay synchronized." },
          { q: "How frequently will we meet?", a: "Most households meet formally twice a year for comprehensive reviews, with ad-hoc sessions whenever a life or business decision arises." },
        ],
      },
      {
        slug: "investment-counsel",
        code: "02 / INV",
        icon: "↗",
        title: "Investment counsel",
        tagline: "Disciplined, tax-managed portfolios constructed for durability.",
        copy: "Custom asset allocations built around your real spending needs, drawdown tolerance, and after-tax compounding horizon.",
        image: photo("photo-1460925895917-afdab827c52f"),
        imageAlt: "Portfolio performance analytics displayed on a desk",
        metaLabel: "Fee structure",
        metaValue: "Tiered, transparent",
        overview: [
          "Every portfolio at Alder & Rowe starts from an Investment Policy Statement tailored to your household — never a rigid one-size model. We focus relentlessly on asset location, low underlying expense ratios, and disciplined rebalancing.",
          "Our investment committee combines institutional core allocations with custom municipal bond ladders, direct indexing for tax-loss harvesting, and selective access to private credit and real assets where appropriate.",
        ],
        highlights: [
          { label: "Custody partners", value: "Schwab & Fidelity", note: "Independent third-party safekeeping" },
          { label: "Rebalancing", value: "Threshold-based", note: "Automated tax-lot optimization" },
          { label: "Direct indexing", value: "Available $500k+", note: "Year-round tax-loss harvesting" },
          { label: "Fixed income", value: "Individual ladders", note: "Custom Treasury & muni maturity" },
        ],
        steps: [
          { num: "01", title: "Risk & liquidity audit", copy: "We distinguish near-term cash commitments from true multi-decade compounding capital." },
          { num: "02", title: "Policy statement design", copy: "Written target weights, guardrails, and benchmark expectations approved together." },
          { num: "03", title: "Tax-smart transition", copy: "Existing positions are phased carefully to avoid unnecessary realized gains." },
          { num: "04", title: "Quarterly oversight", copy: "Continuous drift monitoring, dividend management, and transparent fee reporting." },
        ],
        deliverables: [
          "Bespoke Investment Policy Statement (IPS)",
          "Tax-aware transition & gain-budget schedule",
          "Quarterly performance & attribution commentary",
          "Custom municipal & Treasury bond ladder management",
          "Annual fee & underlying fund cost audit",
        ],
        catalogTitle: "Core Portfolio Mandates",
        catalogColumns: ["Mandate", "Allocation Profile", "Liquidity", "Best Suited For"],
        catalogRows: [
          ["Capital Preservation", "30% Equity · 70% Fixed Income", "High", "Post-exit reserves & foundations"],
          ["Balanced Stewardship", "60% Equity · 40% Fixed Income", "High", "Multigenerational households"],
          ["Tax-Aware Growth", "80% Equity · 20% Muni/Cash", "High", "Accumulating executives & founders"],
          ["Endowment Plus", "Public Core + Private Credit", "Blended", "Qualified long-horizon families"],
        ],
        faqs: [
          { q: "Where are my assets actually held?", a: "All client assets are held directly in your name at independent institutional custodians such as Charles Schwab or Fidelity Institutional." },
          { q: "Can you manage concentrated stock positions?", a: "Yes. We build staged diversification, exchange fund, and charitable remainder strategies to manage single-stock risk tax-efficiently." },
          { q: "Do you charge performance fees?", a: "No. Our advisory fee is a straightforward, tiered percentage of managed assets — clearly disclosed on every quarterly statement." },
        ],
      },
      {
        slug: "business-transition",
        code: "03 / EXIT",
        icon: "⌂",
        title: "Business transition",
        tagline: "Strategic clarity before, during, and after a liquidity event.",
        copy: "Guide your company exit, recapitalization, or family succession with tax planning started well before term sheets arrive.",
        image: photo("photo-1554469384-e58fac16e23a"),
        imageAlt: "Architectural view of a financial district tower",
        metaLabel: "Ideal runway",
        metaValue: "12–36 months prior",
        overview: [
          "Most of the tax and lifestyle decisions that define a business exit happen months before the closing table. We partner with founders alongside their investment banker and M&A attorney to ensure the personal balance sheet is prepared.",
          "From QSBS eligibility audits and pre-sale charitable trusts to designing the first 18 months of post-exit cash flow, we help you turn enterprise value into enduring family independence.",
        ],
        highlights: [
          { label: "Founder exits led", value: "45+ transactions", note: "Manufacturing, SaaS & healthcare" },
          { label: "QSBS reviews", value: "Section 1202", note: "Coordinated with tax counsel" },
          { label: "Deal-team sync", value: "Weekly during LOI", note: "Working beside banker & lawyer" },
          { label: "Post-exit pacing", value: "12-month staging", note: "Measured capital deployment" },
        ],
        steps: [
          { num: "01", title: "Readiness & valuation", copy: "Translate expected enterprise value into actual after-tax personal net proceeds." },
          { num: "02", title: "Pre-LOI structuring", copy: "Evaluate entity trusts, QSBS stacking, and charitable contributions before binding offers." },
          { num: "03", title: "Transaction close support", copy: "Coordinate escrow liquidity, rollover equity exposure, and tax reserve set-asides." },
          { num: "04", title: "Next-chapter architecture", copy: "Design your post-exit income policy, angel budget, and family foundation framework." },
        ],
        deliverables: [
          "After-tax deal proceeds sensitivity matrix",
          "Pre-exit trust & charitable gifting blueprint",
          "Rollover equity concentration risk evaluation",
          "Treasury ladder for 18-month closing reserves",
          "Post-exit personal cashflow & identity roadmap",
        ],
        catalogTitle: "Transition Advisory Windows",
        catalogColumns: ["Phase", "Timeline", "Key Decisions", "Primary Collaborators"],
        catalogRows: [
          ["Preparation", "18–36 mos out", "Clean cap table, QSBS, personal spending", "CPA & Corporate Counsel"],
          ["Pre-LOI", "6–18 mos out", "Trust gifting, DAF funding, target proceeds", "M&A Banker & Estate Law"],
          ["Closing", "0–6 mos out", "Tax reserves, rollover terms, escrow yield", "Deal Team & Custodian"],
          ["Post-Exit", "Year 1–2", "Staged deployment, lifestyle governance", "Family Office Partners"],
        ],
        faqs: [
          { q: "When is the best time to involve Alder & Rowe?", a: "Ideally 12 to 24 months before signing a Letter of Intent. However, we regularly support founders already under active LOI." },
          { q: "Do you replace our investment banker?", a: "Never. Bankers maximize deal value; we protect and structure the proceeds for you and your family." },
          { q: "What about retained rollover equity?", a: "We stress-test rollover outcomes alongside your liquid proceeds so your total net worth stays thoughtfully balanced." },
        ],
      },
    ],
    about: [
      "We are an independent advisory firm built around one simple idea: sound advice starts with listening. Our partners bring deep experience across public markets, tax-aware planning, and the defining decisions that shape a family’s future.",
      "Founded in 1998, Alder & Rowe advises business owners, executives, and multigenerational families who prefer measured judgment, direct partner relationships, and clarity that endures well beyond a quarterly statement.",
    ],
    quote:
      "The best financial plan is one you can understand, trust, and use to make the next decision with quiet confidence.",
    quoteBy: "Mara Alder · Managing Partner, Alder & Rowe",
    insights: [
      {
        slug: "year-before-liquidity-event",
        category: "EXIT PLANNING",
        date: "November 2026",
        readTime: "7 min read",
        author: "Mara Alder",
        authorRole: "Managing Partner",
        authorInitials: "MA",
        title: "The year before a liquidity event: five decisions worth making early",
        excerpt: "Why the highest-leverage tax and legacy planning happens twelve months before a Letter of Intent reaches your desk.",
        image: photo("photo-1507679799987-c73779587ccf"),
        imageCaption: "Early preparation preserves optionality long before closing day.",
        takeaways: [
          "Model true after-tax proceeds across multiple exit valuations and rollover structures.",
          "Evaluate charitable trusts and Donor-Advised Funds before signing a binding LOI.",
          "Audit QSBS Section 1202 eligibility with specialized tax counsel.",
          "Plan a 12-month staged deployment policy to avoid rushing post-exit decisions.",
        ],
        pullQuote: "Once the buyer sends a binding Letter of Intent, the window for your highest-impact pre-sale planning begins to close.",
        sections: [
          {
            heading: "Start from net proceeds, not headline valuation",
            body: [
              "Founders understandably anchor on the headline enterprise value discussed with bankers. Yet transaction fees, debt payoffs, working-capital true-ups, rollover equity, and federal/state taxes regularly reduce liquid Day-1 proceeds by 30–45%.",
              "Building a clean after-tax cashflow model a year ahead anchors negotiations around what you actually need to fund the next thirty years.",
            ],
          },
          {
            heading: "Five high-leverage windows before LOI",
            body: ["Coordinating early across legal, tax, and advisory teams lets you act while valuations remain conservative and gifts remain unchallenged."],
            bullets: [
              "Confirm cap-table documentation and state residency strategy.",
              "Establish irrevocable gifting trusts or verify Section 1202 QSBS stacking.",
              "Pre-fund multi-year philanthropic goals using low-basis company shares.",
              "Right-size umbrella, life, and D&O tail insurance commitments.",
              "Draft a written post-exit Treasury ladder and investment policy before wired funds arrive.",
            ],
          },
        ],
      },
      {
        slug: "portfolio-around-life-you-want",
        category: "INVESTMENT STRATEGY",
        date: "October 2026",
        readTime: "6 min read",
        author: "David Rowe",
        authorRole: "Chief Investment Officer",
        authorInitials: "DR",
        title: "Building a portfolio around the life you want to fund",
        excerpt: "Moving past arbitrary benchmark envy toward liability-matched reserves and disciplined long-term compounding.",
        image: photo("photo-1460925895917-afdab827c52f"),
        imageCaption: "Matching time horizons protects compounding during market volatility.",
        takeaways: [
          "Separate 3–5 year spending commitments from long-term growth capital.",
          "After-tax returns matter significantly more than headline pre-tax performance.",
          "Rebalancing rules prevent emotion from dictating buy and sell timing.",
        ],
        pullQuote: "Volatility is only a permanent loss when your portfolio forces you to sell long-term assets to fund near-term promises.",
        sections: [
          {
            heading: "Time-horizon bucketing brings calm",
            body: [
              "A portfolio built strictly to chase a calendar-year index often fails households when they need stability most. Instead, we architect dedicated cash and Treasury reserves for known spending over the next 36 months.",
              "That reserve buys the behavioral patience required to keep compounding equities intact through normal market cycles.",
            ],
          },
          {
            heading: "Tax efficiency is compounding you keep",
            body: [
              "Holding tax-inefficient fixed income inside sheltered retirement accounts while placing tax-efficient core equities and municipal ladders in taxable accounts frequently adds meaningful basis points of net return annually — with zero added market risk.",
            ],
          },
        ],
      },
      {
        slug: "next-generation-wealth-conversation",
        category: "FAMILY GOVERNANCE",
        date: "September 2026",
        readTime: "5 min read",
        author: "Simone Chen",
        authorRole: "Director of Estate Strategy",
        authorInitials: "SC",
        title: "A practical guide to bringing the next generation into the conversation",
        excerpt: "How thoughtful families prepare heirs through staged transparency, shared values, and purposeful stewardship.",
        image: photo("photo-1497366811353-6870744d04b2"),
        imageCaption: "Prepared heirs turn financial inheritance into lasting family purpose.",
        takeaways: [
          "Lead with family values and stories before introducing balance-sheet figures.",
          "Use small shared philanthropic budgets to teach real capital judgment.",
          "Schedule one structured annual family meeting with clear agendas.",
        ],
        pullQuote: "Most generational plans fail not from poor legal drafting, but from silence until the moment a transfer occurs.",
        sections: [
          {
            heading: "Start with stewardship, not spreadsheets",
            body: [
              "Parents often worry that revealing wealth too early will dull ambition. In practice, thoughtful context — explaining how capital was built and what responsibilities come with it — fosters gratitude and accountability.",
            ],
          },
          {
            heading: "A phased roadmap by decade",
            body: [
              "In their twenties, adult children benefit from budgeting literacy, basic credit discipline, and small Roth IRA matches. By their thirties, inviting them to participate in a family donor-advised fund grant cycle introduces governance in a low-risk, values-driven way.",
            ],
          },
        ],
      },
    ],
    insightTitles: [
      "The year before a liquidity event: five decisions worth making early",
      "Building a portfolio around the life you want to fund",
      "A practical guide to bringing the next generation into the conversation",
    ],
  },

  dental: {
    id: "dental",
    name: "Dental / Hospital Demo",
    short: "Modern Family Dentistry",
    brand: "Willow Creek Dental",
    monogram: "W",
    styleLabel: "Calm Mint & Clinical Teal",
    layoutNote: "Plus Jakarta Sans + Lora · Soft rounded · Wellness calm",
    palette: {
      ink: "#0d3b46",
      muted: "#4d7079",
      paper: "#f3faf9",
      surface: "#ffffff",
      accent: "#0d9488",
      accentAlt: "#14b8a6",
      soft: "#dcf2ee",
      line: "#c7e4df",
      hero: "#e1f4f0",
      dark: "#0d3b46",
      darkInk: "#f0faf8",
      onAccent: "#ffffff",
    },
    eyebrow: "COMPREHENSIVE FAMILY DENTISTRY",
    headline: "Healthy smiles.",
    accentWord: "Happier visits.",
    summary:
      "Modern dentistry explained clearly and delivered with a gentle touch. Calm rooms, digital diagnostics, and thoughtful care for every age.",
    cta: "Book an appointment",
    secondaryCta: "Explore care options",
    image: "/demos/dental-hero.jpg",
    images: [
      "/demos/dental-hero.jpg",
      photo("photo-1606811971618-4486d14f3f99"),
      photo("photo-1609840114035-3c981b782dfe"),
    ],
    gallery: [
      {
        src: "/demos/dental-hero.jpg",
        caption: "Treatment Suite 03 · Low-radiation digital imaging",
        alt: "Sunlit spa-like modern dental clinic treatment suite with sage-teal cabinetry and oak accents",
      },
      {
        src: photo("photo-1606811971618-4486d14f3f99"),
        caption: "Modern Ergonomic Care · Gentle ultrasonic hygiene",
        alt: "Calm clean dental room designed for patient comfort",
      },
      {
        src: photo("photo-1609840114035-3c981b782dfe"),
        caption: "Patient Consultations · Unhurried explanations",
        alt: "Dentist discussing a clear treatment plan with a relaxed patient",
      },
    ],
    imageAlt: "Bright modern dental treatment suite at Willow Creek",
    location: "1280 Willow Avenue, Portland, OR",
    hours: "Mon–Fri 8:00 am – 5:30 pm · Sat 9:00 am – 2:00 pm",
    phone: "+1 (503) 555-0148",
    email: "care@willowcreek.example",
    established: "Est. 2008",
    stats: [
      ["4.9 / 5", "Patient rating", "Based on 1,400+ reviews"],
      ["18 yrs", "Community care", "Serving Portland families"],
      ["Same week", "New patient visits", "Flexible morning & Sat slots"],
    ],
    values: [
      ["01", "Comfort first", "Noise-canceling headphones, warm blankets, gentle numbing gels, and zero-rush appointments come standard."],
      ["02", "Clear honest plans", "We show you high-resolution intraoral photos and transparent cost estimates before starting any treatment."],
      ["03", "Whole-family welcome", "From a toddler’s very first count-the-teeth visit to adult implants and sleep-friendly guards."],
    ],
    team: [
      { initials: "EL", name: "Dr. Elena Lin, DDS", role: "Lead Dentist & Founder", specialty: "Preventive & minimally invasive care", bio: "UW School of Dentistry graduate known for calm chairside guidance and conservative tooth-preserving dentistry." },
      { initials: "MT", name: "Dr. Marcus Thomas, DMD", role: "Restorative Specialist", specialty: "Implants, crowns & complex care", bio: "Combines 3D CBCT planning with ceramic artistry to restore comfort and natural bite harmony." },
      { initials: "HP", name: "Hannah Park, RDH", role: "Senior Dental Hygienist", specialty: "Gum health & pediatric visits", bio: "Helps anxious patients and young kids feel genuinely comfortable building lifelong brushing habits." },
    ],
    services: [
      {
        slug: "preventive-care",
        code: "CARE-01",
        icon: "✳",
        title: "Preventive care",
        tagline: "Keep smiles healthy, bright, and worry-free year-round.",
        copy: "Gentle cleanings, digital low-dose imaging, oral cancer screenings, and practical home-care advice for all ages.",
        image: photo("photo-1588776814546-1ffcf47267a5"),
        imageAlt: "Modern preventive dental examination and smile care",
        metaLabel: "Visit length",
        metaValue: "60 minutes",
        overview: [
          "Prevention is the kindest and most affordable form of dentistry. Our hygiene visits never feel rushed: we pair warm ultrasonic scalers with thorough gum health checks and ultra-low-dose digital X-rays.",
          "Every new patient receives a full wellness walkthrough on chairside screens so you can see exactly what we see — with clear priorities and zero surprise recommendations.",
        ],
        highlights: [
          { label: "Recommended cadence", value: "Every 6 months", note: "Tailored for periodontal needs" },
          { label: "X-ray exposure", value: "Up to 80% less", note: "Modern digital sensors" },
          { label: "Comfort menu", value: "Included free", note: "Blankets, balm & headphones" },
          { label: "Insurance", value: "PPO & membership", note: "Transparent pre-checks" },
        ],
        steps: [
          { num: "01", title: "Warm welcome & check-in", copy: "Digital forms ahead of time mean you go straight into a quiet sunlit room." },
          { num: "02", title: "Gentle exam & photos", copy: "High-res imaging lets us catch hairline wear or tiny cavities long before pain starts." },
          { num: "03", title: "Comfort cleaning", copy: "Warm-water ultrasonic scaling removes buildup gently and polishes smoothly." },
          { num: "04", title: "Clear takeaways", copy: "Leave with simple home tips and your next checkup locked in at your pace." },
        ],
        deliverables: [
          "Comprehensive exam & oral cancer screening",
          "Digital low-dose X-rays (when clinically due)",
          "Ultrasonic gentle cleaning & satin polish",
          "Periodontal pocket & gum health charting",
          "Personalized fluoride or sensitivity protection",
        ],
        catalogTitle: "Preventive Care Options",
        catalogColumns: ["Service", "Recommended For", "Duration", "Insurance"],
        catalogRows: [
          ["New Patient Wellness Visit", "Adults & teens joining clinic", "75 min", "Covered by most PPOs"],
          ["Routine Hygiene Cleaning", "Ongoing 6-month maintenance", "60 min", "Typically 100% preventive"],
          ["Children’s Happy Visit", "Ages 2–12 gentle checkup", "40 min", "Covered under pediatric"],
          ["Custom Night Guard", "Teeth grinding & jaw relief", "30 min scan", "Partial / HSA eligible"],
        ],
        faqs: [
          { q: "What if I feel anxious at the dentist?", a: "Please tell us when booking! We reserve extra unhurried time, explain each sound before it happens, and offer comfort amenities plus gentle nitrous options." },
          { q: "Do you take dental insurance?", a: "We accept most major PPO plans and submit claims on your behalf. We also offer a simple annual Willow Care Membership for uninsured families." },
          { q: "When should my child have their first visit?", a: "Around age one or within six months of their first tooth — kept playful, short, and positive." },
        ],
      },
      {
        slug: "restorative-dentistry",
        code: "CARE-02",
        icon: "⌁",
        title: "Restorative dentistry",
        tagline: "Strong, natural-looking repairs designed for lasting comfort.",
        copy: "Metal-free ceramic crowns, tooth-colored fillings, bridges, and 3D-guided dental implants crafted to blend seamlessly.",
        image: photo("photo-1598256989800-fe5f95da9787"),
        imageAlt: "Precision ceramic restorative dental tools and model",
        metaLabel: "Material grade",
        metaValue: "Metal-free ceramic",
        overview: [
          "When a tooth chips, wears down, or needs replacement, our goal is to restore natural strength without bulky metal or obvious seams. Digital 3D scanning eliminates messy putty impressions completely.",
          "From discreet composite fillings to full-arch implant restorations, Dr. Thomas builds durable work matched precisely to your natural enamel shade and bite mechanics.",
        ],
        highlights: [
          { label: "Impressions", value: "100% digital scan", note: "No goopy trays required" },
          { label: "Crown material", value: "Zirconia & e.max", note: "Lifelike translucency" },
          { label: "Implant planning", value: "3D CBCT guided", note: "Predictable gentle recovery" },
          { label: "Warranty", value: "5-year craft care", note: "With regular checkups" },
        ],
        steps: [
          { num: "01", title: "3D scan & diagnosis", copy: "Pinpoint imaging identifies the exact structure worth preserving." },
          { num: "02", title: "Written options review", copy: "We compare conservative repair vs. full restoration with exact fees." },
          { num: "03", title: "Gentle precision visit", copy: "Modern local buffering keeps numbing comfortable and predictable." },
          { num: "04", title: "Bite check & follow-up", copy: "We verify your natural bite feels completely effortless days later." },
        ],
        deliverables: [
          "3D digital intraoral scan & shade match",
          "Transparent phased cost & insurance estimate",
          "Metal-free biocompatible porcelain or composite",
          "Same-day emergency repair slots when needed",
          "Post-visit healing & sensitivity check-in",
        ],
        catalogTitle: "Restorative Treatments",
        catalogColumns: ["Treatment", "Primary Goal", "Visits", "Longevity"],
        catalogRows: [
          ["Composite Fillings", "Invisible cavity & chip repair", "1 visit", "7–12+ years"],
          ["Porcelain Crowns", "Protect cracked or worn teeth", "1–2 visits", "12–20+ years"],
          ["Dental Implants", "Permanent single-tooth replacement", "Phased", "Decades / lifelong"],
          ["Porcelain Onlays", "Conservative partial-crown save", "2 visits", "12–18+ years"],
        ],
        faqs: [
          { q: "Are tooth-colored fillings as strong as silver?", a: "Modern bonded composites reinforce remaining tooth structure rather than wedging it apart, delivering strength with seamless aesthetics." },
          { q: "Do dental implants hurt?", a: "Most patients report implant placement feels easier than a tooth extraction, thanks to 3D surgical guides and gentle numbing protocols." },
          { q: "Do you handle broken-tooth emergencies?", a: "Yes — we reserve daily emergency blocks so urgent pain or cracked teeth are seen quickly." },
        ],
      },
      {
        slug: "cosmetic-treatments",
        code: "CARE-03",
        icon: "☼",
        title: "Cosmetic treatments",
        tagline: "Subtle, confidence-lifting enhancements that still look like you.",
        copy: "Custom whitening, ultra-thin porcelain veneers, bonding, and clear aligners previewed digitally before you begin.",
        image: photo("photo-1606811841689-23dfddce3e95"),
        imageAlt: "Bright confident natural smile after cosmetic dental care",
        metaLabel: "Smile preview",
        metaValue: "3D mock-up included",
        overview: [
          "Great cosmetic dentistry never looks artificial or overly opaque. Our philosophy favors subtle proportion, healthy gum contours, and natural shade brightness that complements your complexion.",
          "With digital smile mock-ups and clear aligner simulations, you can preview expected results on screen before committing to a single step.",
        ],
        highlights: [
          { label: "Whitening lift", value: "Up to 6 shades", note: "Low-sensitivity formula" },
          { label: "Aligners", value: "Clear invisible trays", note: "Avg 6–12 month plans" },
          { label: "Veneers", value: "Hand-layered ceramic", note: "Ultra-thin preservation" },
          { label: "Consult", value: "Digital simulation", note: "Photo & scan preview" },
        ],
        steps: [
          { num: "01", title: "Smile goal conversation", copy: "Share what you love and what you’d gently like to refine." },
          { num: "02", title: "Digital smile preview", copy: "See projected whitening, alignment, or veneer shape on your photo." },
          { num: "03", title: "Custom crafted phase", copy: "Work at a comfortable pace with sensitivity-free protocols." },
          { num: "04", title: "Protect your glow", copy: "Retainers and touch-up gel keep your natural look lasting." },
        ],
        deliverables: [
          "Cosmetic consultation & 3D intraoral scan",
          "Sensitivity-buffered whitening or custom trays",
          "Hand-matched enamel shade selection",
          "Trial smile mock-up for veneer cases",
          "Custom maintenance & retainer guidance",
        ],
        catalogTitle: "Cosmetic Menu",
        catalogColumns: ["Option", "Ideal For", "Timeline", "Maintenance"],
        catalogRows: [
          ["In-Office Whitening", "Fast coffee/age stain lift", "90 minutes", "Annual touch-up"],
          ["Edge Bonding", "Minor chips & tiny gaps", "1 visit", "Gentle polishing"],
          ["Clear Aligners", "Crowding & bite alignment", "6–14 mos", "Nightly retainer"],
          ["Porcelain Veneers", "Complete shape & shade harmony", "2–3 visits", "Routine hygiene"],
        ],
        faqs: [
          { q: "Will professional whitening make my teeth sensitive?", a: "We apply desensitizing mineral varnish before and after whitening so nearly all patients experience zero lingering zings." },
          { q: "Can I fix one chipped front tooth without veneers?", a: "Yes! Conservative composite bonding frequently repairs small edge chips seamlessly in a single painless visit." },
          { q: "Are payment plans available?", a: "Yes, we offer flexible 0% short-term monthly plans through HSA/FSA cards and trusted care financing." },
        ],
      },
    ],
    about: [
      "Your dental visit should feel personal, calm, and completely clear. Our team takes unhurried time to listen to your goals, explain options in plain language, and build a care plan together.",
      "From a child’s very first checkup to modern restorative and cosmetic care, Willow Creek combines gentle technology with neighborly warmth right here on Willow Avenue.",
    ],
    quote:
      "I finally feel like my dentist is a genuine partner in my health. Everyone remembers your name and makes every visit feel calm and easy.",
    quoteBy: "Jamie L. · Willow Creek patient since 2021",
    insights: [
      {
        slug: "childs-first-dental-visit",
        category: "PEDIATRIC CARE",
        date: "November 2026",
        readTime: "4 min read",
        author: "Hannah Park, RDH",
        authorRole: "Senior Dental Hygienist",
        authorInitials: "HP",
        title: "What to expect at your child’s first dental visit",
        excerpt: "Turning a toddler’s first checkup into a cheerful milestone filled with curiosity, not nerves.",
        image: photo("photo-1609840114035-3c981b782dfe"),
        imageCaption: "Playful first visits build positive lifelong dental habits.",
        takeaways: [
          "Book morning appointments when little ones are well-rested.",
          "Skip words like ‘hurt’ or ‘shot’ — describe a gentle ‘tooth tickle.’",
          "Knee-to-knee exams let toddlers stay safely in your lap.",
        ],
        pullQuote: "The goal of a first dental visit isn’t perfection — it’s leaving with a smile and excitement to come back.",
        sections: [
          {
            heading: "Keep it light and familiar",
            body: [
              "We start with a simple ride in the chair, counting teeth together with a tiny mirror, and letting kids hold the air-water puffer. Most toddlers finish their first visit in under twenty-five minutes.",
            ],
          },
          {
            heading: "Helpful parent tips before you arrive",
            body: ["Simple prep makes a big difference in how relaxed your child feels."],
            bullets: [
              "Read a favorite picture book about going to the dentist.",
              "Bring a comfort toy or favorite blanket.",
              "Write down questions about thumb-sucking, teething, or fluoride.",
            ],
          },
        ],
      },
      {
        slug: "healthy-gums-between-cleanings",
        category: "PREVENTIVE GUIDE",
        date: "October 2026",
        readTime: "5 min read",
        author: "Dr. Elena Lin, DDS",
        authorRole: "Lead Dentist & Founder",
        authorInitials: "EL",
        title: "A simple guide to keeping gums healthy between cleanings",
        excerpt: "Three quiet daily habits that reduce inflammation, freshen breath, and protect bone support.",
        image: photo("photo-1588776814546-1ffcf47267a5"),
        imageCaption: "Gentle technique outperforms hard scrubbing every single time.",
        takeaways: [
          "Angle soft bristles 45 degrees toward the gumline for 2 full minutes.",
          "Clean between teeth once nightly using floss or interdental brushes.",
          "Bleeding gums usually signal mild inflammation that resolves with consistent care.",
        ],
        pullQuote: "Healthy gums shouldn’t bleed when you floss — consistency for just fourteen days often transforms comfort completely.",
        sections: [
          {
            heading: "Why gentle pressure wins",
            body: [
              "Scrubbing harder wears down enamel and irritates gum margins without removing more plaque. An electric toothbrush with a pressure sensor does the heavy lifting effortlessly.",
            ],
          },
          {
            heading: "Make nightly cleaning automatic",
            body: [
              "Keep floss picks right beside your toothbrush or shower caddy. Pairing flossing with an existing nightly habit makes adherence effortless over months.",
            ],
          },
        ],
      },
      {
        slug: "is-professional-whitening-right",
        category: "COSMETIC CARE",
        date: "September 2026",
        readTime: "5 min read",
        author: "Dr. Marcus Thomas, DMD",
        authorRole: "Restorative Specialist",
        authorInitials: "MT",
        title: "Is professional whitening right for your smile?",
        excerpt: "Comparing custom take-home trays, in-office brightening, and what works best for sensitive enamel.",
        image: photo("photo-1606811841689-23dfddce3e95"),
        imageCaption: "Custom sensitivity protection keeps whitening calm and comfortable.",
        takeaways: [
          "Yellow/coffee staining responds fastest to clinical whitening.",
          "Existing fillings or crowns won’t change shade — plan whitening first.",
          "Custom trays reduce gum irritation compared with generic strips.",
        ],
        pullQuote: "Brightening works best when tailored to your enamel thickness and natural undertone — never bleached chalky white.",
        sections: [
          {
            heading: "In-office vs. custom take-home trays",
            body: [
              "In-office sessions deliver dramatic lift in one 90-minute visit before weddings or milestones. Custom take-home trays offer gentler gradual brightening and easy touch-ups for years afterward.",
            ],
          },
        ],
      },
    ],
    insightTitles: [
      "What to expect at your child’s first dental visit",
      "A simple guide to keeping gums healthy between cleanings",
      "Is professional whitening right for your smile?",
    ],
  },

  manufacturing: {
    id: "manufacturing",
    name: "Casting / Manufacturing Demo",
    short: "Precision Casting & CNC",
    brand: "Forgewell Industries",
    monogram: "F",
    styleLabel: "Dark Steel & Molten Orange",
    layoutNote: "Barlow Condensed + IBM Plex Mono · Brutalist industrial",
    palette: {
      ink: "#15181c",
      muted: "#596068",
      paper: "#f0f0ec",
      surface: "#ffffff",
      accent: "#e85d1a",
      accentAlt: "#ff7f3f",
      soft: "#e2e2db",
      line: "#cfd1ca",
      hero: "#15181c",
      dark: "#121519",
      darkInk: "#f1f2ef",
      onAccent: "#ffffff",
    },
    eyebrow: "PRECISION CASTING · EST. 1987",
    headline: "From first pour to",
    accentWord: "final part.",
    summary:
      "Integrated foundry, 5-axis CNC machining, and certified metallurgy delivering mission-critical cast components across North America.",
    cta: "Engineer a solution",
    secondaryCta: "See our capabilities",
    image: "/demos/manufacturing-hero.jpg",
    images: [
      "/demos/manufacturing-hero.jpg",
      "/demos/manufacturing-detail.jpg",
      photo("photo-1567789884554-0b844b597180"),
    ],
    gallery: [
      {
        src: "/demos/manufacturing-hero.jpg",
        caption: "Foundry Bay 01 · Induction molten alloy pouring",
        alt: "Molten orange steel being poured from a crucible in a dark industrial foundry",
      },
      {
        src: "/demos/manufacturing-detail.jpg",
        caption: "Machining Cell 04 · 5-axis CNC turbine finishing",
        alt: "Close-up of precision 5-axis CNC machining of a cast steel impeller",
      },
      {
        src: photo("photo-1567789884554-0b844b597180"),
        caption: "Automated Production Floor · Cleveland, Ohio",
        alt: "Industrial manufacturing production floor with precision machinery",
      },
    ],
    imageAlt: "Molten metal pour inside Forgewell precision foundry",
    location: "Cleveland, Ohio · 142,000 sq ft Facility",
    hours: "Mon–Sat · 24/5 Production Shifts",
    phone: "+1 (216) 555-0172",
    email: "projects@forgewell.example",
    established: "Est. 1987",
    stats: [
      ["38 yrs", "Foundry heritage", "Single-site vertical integration"],
      ["ISO 9001", "Quality certified", "AS9100 & PPAP capable"],
      ["±0.005\"", "Machining accuracy", "CMM verified lots"],
    ],
    values: [
      ["01", "DFM before steel", "Our foundry engineers review CAD models upfront to eliminate porosity risk, draft conflicts, and costly rework."],
      ["02", "Single-roof velocity", "Casting, heat-treat, CNC machining, and NDT testing under one roof cuts vendor handoffs and shrinks lead times."],
      ["03", "Full heat traceability", "Every shipment carries barcoded melt certs, chemical spectrometry, and serialized dimensional inspection packets."],
    ],
    team: [
      { initials: "RK", name: "Robert Kowalski", role: "VP of Foundry Operations", specialty: "Metallurgy & gating simulation", bio: "31 years leading ductile iron, stainless, and high-nickel alloy pouring lines for heavy energy and rail OEMs." },
      { initials: "AN", name: "Anita Nair", role: "Director of Quality Systems", specialty: "ISO 9001, NDT & PPAP", bio: "Oversees CMM labs, spectrometer testing, and ultrasonic inspection protocols with a 99.4% on-time defect-free rate." },
      { initials: "JM", name: "Jorge Morales", role: "Lead Manufacturing Engineer", specialty: "5-axis CNC & fixture design", bio: "Specializes in rapid transitions from prototype tooling to lights-out automated machining cells." },
    ],
    services: [
      {
        slug: "custom-casting",
        code: "PROC-01",
        icon: "⚙",
        title: "Custom casting",
        tagline: "Sand, investment, and permanent mold pours matched to load demands.",
        copy: "High-integrity ferrous and non-ferrous castings from 2 lb prototypes to 450 lb industrial housings with simulation-verified gating.",
        image: "/demos/manufacturing-hero.jpg",
        imageAlt: "Glowing molten metal poured into an industrial casting mold",
        metaLabel: "Capacity range",
        metaValue: "2 – 450 lb parts",
        overview: [
          "Selecting the right casting process balances surface finish, mechanical strength, tooling cost, and annual volume. Our metallurgists run MAGMA solidification simulations before cutting pattern steel.",
          "With induction melting furnaces supporting ductile iron, gray iron, 316 stainless, carbon steel, and aluminum alloys, Forgewell scales seamlessly from 5-piece engineering trials to 250,000-unit annual contracts.",
        ],
        highlights: [
          { label: "Processes", value: "Sand · Investment · Perm", note: "Matched to geometry & volume" },
          { label: "Part weight", value: "2 lb to 450 lb", note: "Complex internal cores" },
          { label: "Alloy library", value: "40+ certified grades", note: "Iron, steel, stainless & Al" },
          { label: "Prototype lead", value: "3–4 weeks", note: "3D printed sand molds" },
        ],
        steps: [
          { num: "01", title: "CAD & DFM review", copy: "Draft angles, wall thickness, and parting lines optimized within 48 hours." },
          { num: "02", title: "Flow simulation", copy: "Digital pour simulation prevents shrinkage porosity and trapped gas." },
          { num: "03", title: "Tooling & first pour", copy: "Patterns machined in-house for immediate sampling and metallurgical test." },
          { num: "04", title: "Production ramp", copy: "Repeatable melt chemistry and automated molding for reliable output." },
        ],
        deliverables: [
          "Engineering DFM markup & alloy recommendation",
          "Solidification simulation report",
          "Chemical spectrometry & tensile test certificates",
          "First Article Inspection (FAI) package",
          "Serialized pallet heat-lot traceability",
        ],
        catalogTitle: "Supported Alloy Specifications",
        catalogColumns: ["Alloy Family", "Common Grades", "Tensile Strength", "Typical Sectors"],
        catalogRows: [
          ["Ductile Iron", "65-45-12, 80-55-06", "65–100 ksi", "Pumps, valves, heavy axle"],
          ["Carbon Steel", "WCB, WCC, 1020", "70–95 ksi", "Energy, rail & mining"],
          ["Stainless Steel", "CF8M (316), 17-4PH", "75–150 ksi", "Food, marine & chemical"],
          ["Aluminum", "A356-T6, 319", "38–45 ksi", "Defense, EV & aerospace"],
        ],
        faqs: [
          { q: "What file formats do you accept for quoting?", a: "STEP (.stp), IGES, Parasolid, and PDF engineering drawings with GD&T callouts." },
          { q: "Can you supply low-volume prototypes before hard tooling?", a: "Yes. 3D-printed binder-jet sand molds let us pour functional cast prototypes in 3–4 weeks without committing to metal pattern tooling." },
          { q: "Are heat-treating and coatings available?", a: "Yes — annealing, normalizing, quench/temper, powder coating, and e-coat finishes are managed through audited regional lines." },
        ],
      },
      {
        slug: "cnc-machining",
        code: "PROC-02",
        icon: "⌖",
        title: "CNC machining",
        tagline: "Tight-tolerance 5-axis finishing directly from raw casting.",
        copy: "Single-setup horizontal and 5-axis milling, turning, boring, and custom hydraulic fixturing keeping datum stacks rock solid.",
        image: "/demos/manufacturing-detail.jpg",
        imageAlt: "Precision 5-axis CNC machining of a cast steel turbine component",
        metaLabel: "Standard tolerance",
        metaValue: "±0.0005 in",
        overview: [
          "Handing raw castings to a separate machine shop creates finger-pointing when porosity or datum shifts appear. Machining directly inside Forgewell keeps ownership singular from molten pour to finished thread.",
          "Our climate-controlled machining bay runs 18 multi-axis mills and turning centers with robotic pallet loaders, in-process touch probing, and zero-point fixture systems.",
        ],
        highlights: [
          { label: "Equipment fleet", value: "18 CNC centers", note: "3-, 4- and 5-axis capable" },
          { label: "Max envelope", value: "48\" × 32\" × 28\"", note: "Heavy cast housings" },
          { label: "Surface finish", value: "Down to 16 Ra", note: "Critical seal faces" },
          { label: "Probing", value: "In-process laser", note: "Real-time tool wear comp" },
        ],
        steps: [
          { num: "01", title: "Datum & fixture design", copy: "Custom zero-point fixtures align cleanly to raw cast surfaces." },
          { num: "02", title: "CAM simulation", copy: "Collision-checked toolpaths optimize cycle time and chip evacuation." },
          { num: "03", title: "Automated machining", copy: "Lights-out pallet pools execute repeatable finishing across shifts." },
          { num: "04", title: "Deburr, wash & pack", copy: "Thermal deburr and ultrasonic wash deliver assembly-ready parts." },
        ],
        deliverables: [
          "Dedicated cast-datum fixture engineering",
          "Programmed 5-axis CNC finishing & threading",
          "Sub-assembly press-fit bushing or helicoil install",
          "VCI rust-preventative custom returnable dunnage",
          "Barcode-labeled lot routing sheets",
        ],
        catalogTitle: "Machining Cell Capabilities",
        catalogColumns: ["Cell Type", "Envelope", "Tolerance", "Run Profile"],
        catalogRows: [
          ["5-Axis Trunnion Mill", "28\" dia × 20\" H", "±0.0005\"", "Impellers, manifolds"],
          ["Horizontal Machining Center", "48\" × 32\" × 28\"", "±0.0010\"", "Gearboxes, valve bodies"],
          ["Twin-Spindle CNC Lathe", "22\" swing × 40\"", "±0.0005\"", "Hubs, flanges, rings"],
          ["Automated Honing & Bore", "0.5\" – 14\" ID", "±0.0003\"", "Hydraulic cylinders"],
        ],
        faqs: [
          { q: "Do you machine castings produced elsewhere?", a: "Our machining cells prioritize Forgewell castings, though we selectively take overflow precision machining programs on long-term contracts." },
          { q: "Can you deliver fully kitted sub-assemblies?", a: "Yes — we press bearings, install studs/seals, pressure test housings, and ship line-ready kits." },
        ],
      },
      {
        slug: "quality-testing",
        code: "PROC-03",
        icon: "✓",
        title: "Quality & testing",
        tagline: "Documented inspection and full material certification on every lot.",
        copy: "CMM verification, optical spectrometry, ultrasonic NDT, and hydrostatic pressure testing engineered to satisfy strict audits.",
        image: photo("photo-1581092160562-40aa08e78837"),
        imageAlt: "Quality engineer inspecting precision manufactured component",
        metaLabel: "Defect-free rate",
        metaValue: "99.4% OTD/PPM",
        overview: [
          "Critical infrastructure leaves zero margin for hidden internal defects. Our dedicated metallurgy and metrology lab inspects every melt heat chemically and verifies critical GD&T features on calibrated Zeiss CMM equipment.",
          "Whether your program requires PPAP Level 3 automotive documentation, EN 10204 3.1 mill certs, or 100% ultrasonic flaw detection, digital records are stored for 15 years.",
        ],
        highlights: [
          { label: "Certification", value: "ISO 9001:2015", note: "Annual third-party audit" },
          { label: "CMM lab", value: "Climate controlled", note: "68°F ±1°F metrology room" },
          { label: "NDT suite", value: "UT · MPI · Dye Pen", note: "Level II/III technicians" },
          { label: "Retention", value: "15-year archive", note: "Instant lot retrieval" },
        ],
        steps: [
          { num: "01", title: "Melt chemistry check", copy: "Spectrometer verifies carbon equivalent and alloy ratios prior to pour." },
          { num: "02", title: "Mechanical bar test", copy: "Tensile, yield, elongation, and Brinell hardness recorded per heat." },
          { num: "03", title: "NDT flaw screening", copy: "Magnetic particle or ultrasonic checks validate internal soundness." },
          { num: "04", title: "Final CMM release", copy: "Digital cert packet emailed automatically ahead of truck arrival." },
        ],
        deliverables: [
          "EN 10204 3.1 Material Test Reports (MTRs)",
          "Full Zeiss CMM ballooned dimensional report",
          "PPAP Level 1–3 & Control Plan documentation",
          "Hydrostatic / pneumatic leak-test certificates",
          "Permanent digital traceability archive",
        ],
        catalogTitle: "Inspection & Lab Suite",
        catalogColumns: ["Method", "Standard", "Measures", "Frequency"],
        catalogRows: [
          ["Optical Spectrometry", "ASTM E415", "Elemental alloy mix", "Every melt heat"],
          ["Zeiss CMM Probe", "ASME Y14.5", "GD&T, true position", "First piece + SPC"],
          ["Ultrasonic NDT", "ASTM A609", "Internal porosity/voids", "100% or lot sample"],
          ["Hydrostatic Pressure", "API 598", "Zero-leak housing integrity", "Up to 5,000 PSI"],
        ],
        faqs: [
          { q: "Do shipments include physical and digital MTRs?", a: "Yes — PDF certificate packets transmit automatically upon dispatch and match barcoded pallet heat tags." },
          { q: "Can our quality auditors visit Cleveland?", a: "We welcome customer audits and virtual walkthroughs any Tuesday through Thursday." },
        ],
      },
    ],
    about: [
      "Forgewell is a North American manufacturing partner for engineering teams that require more than a part number. We collaborate from early CAD review through tooling, production ramp, and dependable scheduled delivery.",
      "Our integrated Cleveland foundry and CNC machining campus eliminates fragmented supplier handoffs, compresses lead times, and gives OEM buyers one accountable engineering team.",
    ],
    quote:
      "Their engineers caught a thin-wall shrinkage risk before cutting steel tooling. That rigor is why we have trusted Forgewell for twelve consecutive years.",
    quoteBy: "Operations Director · Heavy Industrial Equipment OEM",
    insights: [
      {
        slug: "designing-cast-component-dfm",
        category: "DFM ENGINEERING",
        date: "November 2026",
        readTime: "6 min read",
        author: "Robert Kowalski",
        authorRole: "VP of Foundry Operations",
        authorInitials: "RK",
        title: "Designing a cast component for manufacturability",
        excerpt: "Five geometry adjustments that reduce porosity scrap, simplify core boxes, and lower unit cost by up to 22%.",
        image: photo("photo-1504917595217-d4dc5ebe6122"),
        imageCaption: "Early DFM eliminates costly tool modifications post-sampling.",
        takeaways: [
          "Maintain uniform wall thickness transitions to prevent hot spots.",
          "Include 1.5°–3° draft on vertical faces wherever casting pulls from sand.",
          "Add generous internal corner radii instead of sharp 90° edges.",
        ],
        pullQuote: "Eighty percent of a casting’s eventual unit cost and quality consistency are locked in on the CAD screen.",
        sections: [
          {
            heading: "Feed solidification from thin to thick",
            body: [
              "Molten metal contracts roughly 4–6% as it cools. Isolated heavy bosses cut off from risers starve during solidification, forming micro-shrinkage. Designing gradual taper transitions allows risers to feed smoothly.",
            ],
          },
          {
            heading: "Quick pre-quote DFM checklist",
            body: ["Run through these items before releasing drawings for RFQ:"],
            bullets: [
              "Mark raw cast datums vs. machined datum surfaces clearly.",
              "Specify minimum machining stock allowance (typically 0.125\"–0.180\").",
              "Flag pressure-tight or cosmetic sealing faces explicitly.",
            ],
          },
        ],
      },
      {
        slug: "material-traceability-supply-chain",
        category: "QUALITY SYSTEMS",
        date: "October 2026",
        readTime: "5 min read",
        author: "Anita Nair",
        authorRole: "Director of Quality Systems",
        authorInitials: "AN",
        title: "What material traceability means for your supply chain",
        excerpt: "Why heat-lot barcoding and EN 10204 3.1 documentation protect OEM brands during critical field audits.",
        image: photo("photo-1581091226825-a6a2a5aee158"),
        imageCaption: "Full melt-to-dock documentation safeguards critical assemblies.",
        takeaways: [
          "Every cast part links back to an individual furnace heat number.",
          "Instant recall containment saves weeks during rare field anomalies.",
          "Automated PDF MTR delivery speeds receiving inspection.",
        ],
        pullQuote: "Traceability turns an emergency investigation from a six-week guessing game into a six-minute database query.",
        sections: [
          {
            heading: "Connecting chemistry to finished serial numbers",
            body: [
              "When parts move through external subcontractors, paperwork often detaches from physical steel. Keeping melt, heat-treat, and machining internal maintains an unbroken digital chain of custody.",
            ],
          },
        ],
      },
      {
        slug: "prototype-to-production-ramp",
        category: "PRODUCTION RAMP",
        date: "September 2026",
        readTime: "6 min read",
        author: "Jorge Morales",
        authorRole: "Lead Manufacturing Engineer",
        authorInitials: "JM",
        title: "From prototype to production: planning a reliable ramp",
        excerpt: "Bridging 3D-printed sand trials to automated hard-tooling production without missed customer launch dates.",
        image: photo("photo-1565043589221-1a6fd9ae45c7"),
        imageCaption: "Staging fixtures alongside tooling saves 6 weeks at launch.",
        takeaways: [
          "Validate functional alloys using printed sand molds while hard tooling builds.",
          "Release CNC fixtures in parallel with foundry pattern machining.",
          "Lock in safety-stock Kanban buffers before full rate production.",
        ],
        pullQuote: "The fastest path from drawing to dock is building casting patterns and CNC fixtures in parallel — never serially.",
        sections: [
          {
            heading: "Compress launch schedules safely",
            body: [
              "Running simultaneous tracks cuts 4–6 weeks off traditional casting launches while letting engineering teams validate fit and thermal cycles on real production alloys early.",
            ],
          },
        ],
      },
    ],
    insightTitles: [
      "Designing a cast component for manufacturability",
      "What material traceability means for your supply chain",
      "From prototype to production: planning a reliable ramp",
    ],
  },

  hardware: {
    id: "hardware",
    name: "Hardwares and spare parts demo",
    short: "Industrial Hardware & MRO",
    brand: "Northline Industrial Supply",
    monogram: "N",
    styleLabel: "Cobalt Navy & Safety Amber",
    layoutNote: "Space Grotesk + Mono · Utilitarian B2B catalog portal",
    palette: {
      ink: "#14213d",
      muted: "#52627a",
      paper: "#f3f6fb",
      surface: "#ffffff",
      accent: "#d97706",
      accentAlt: "#1d4ed8",
      soft: "#e2e9f5",
      line: "#cfd8e8",
      hero: "#e7edf7",
      dark: "#0f1b33",
      darkInk: "#f3f6fc",
      onAccent: "#ffffff",
    },
    eyebrow: "PARTS ON HAND. PEOPLE WHO KNOW THEM.",
    headline: "The right part.",
    accentWord: "Right on schedule.",
    summary:
      "Your dependable B2B source for bearings, fasteners, valves, and plant maintenance spares. Search live SKUs, get straight answers, and protect uptime.",
    cta: "Request a quote",
    secondaryCta: "Browse catalog",
    image: "/demos/hardware-hero.jpg",
    images: [
      "/demos/hardware-hero.jpg",
      photo("photo-1586864387967-d02ef85d93e8"),
      photo("photo-1530124566582-a618bc2615dc"),
    ],
    gallery: [
      {
        src: "/demos/hardware-hero.jpg",
        caption: "Midwest Distribution Hub · 250k+ active network SKUs",
        alt: "Clean symmetrical cobalt-navy industrial warehouse aisle stocked with precision bearings, fasteners, and amber bins",
      },
      {
        src: photo("photo-1586864387967-d02ef85d93e8"),
        caption: "Fastener & Hardware Wall · Ready for same-day dispatch",
        alt: "Clean industrial hardware supplies and maintenance tools",
      },
      {
        src: photo("photo-1530124566582-a618bc2615dc"),
        caption: "Technical Tooling Desk · Verified spec matching",
        alt: "Assorted precision industrial hand tools and hardware components",
      },
    ],
    imageAlt: "Northline organized industrial parts warehouse",
    location: "Chicago · Indianapolis · Columbus Hubs",
    hours: "Mon–Fri 6:30 am – 6:30 pm CST · 24/7 Line-Down Desk",
    phone: "+1 (800) 555-0166",
    email: "orders@northline.example",
    established: "Est. 1994",
    stats: [
      ["250k+", "Active SKUs", "Cross-referenced brands"],
      ["Same day", "Order dispatch", "Cut-off 4:00 pm CST"],
      ["98.7%", "Fill rate", "Stocked core MRO items"],
    ],
    values: [
      ["01", "Zero guesswork cross-refs", "Send a worn nameplate photo or partial OEM code — our specialists identify exact drop-in equivalents fast."],
      ["02", "Line-down urgency", "Critical breakdown orders trigger courier, hot-shot van, or counter pickup within the hour."],
      ["03", "Cleaner spend control", "Consolidated invoicing, standardized bin labels, and VMI replenishment shrink emergency PO volume."],
    ],
    team: [
      { initials: "TH", name: "Tom Hendricks", role: "Head of Technical Sourcing", specialty: "Bearings, gearboxes & legacy OEM", bio: "24 years decoding obsolete machine specs across packaging, food plants, and stamping lines." },
      { initials: "KP", name: "Kelly Patel", role: "Director of VMI Programs", specialty: "Storeroom kitting & spend audits", bio: "Designs lean barcode replenishment cages that eliminate stockouts on high-velocity consumables." },
      { initials: "DW", name: "Devon Wright", role: "24/7 Fulfillment Lead", specialty: "Same-day dispatch & freight", bio: "Manages our three Midwest staging hubs so emergency pallets clear the dock before shift change." },
    ],
    partsSample: [
      { sku: "BRG-6205-2RS", name: "Deep Groove Ball Bearing (Sealed)", category: "Bearings & Power Transmission", spec: "25×52×15 mm · C3 · Steel", stock: "In Stock (418)", price: "$8.40" },
      { sku: "BLT-B68-IND", name: "Industrial Wrapped V-Belt", category: "Bearings & Power Transmission", spec: "71\" OD · Oil Resistant", stock: "In Stock (192)", price: "$14.75" },
      { sku: "FST-M12-316H", name: "Hex Head Cap Screw (Box/50)", category: "Fasteners & Shop Supplies", spec: "M12×1.75 × 50 mm · 316 SS", stock: "In Stock (640)", price: "$32.90" },
      { sku: "FST-NYL-38", name: "Nylon Insert Lock Nut (Box/100)", category: "Fasteners & Shop Supplies", spec: "3/8\"-16 · Grade 8 Zinc", stock: "In Stock (880)", price: "$19.60" },
      { sku: "VLV-SS-100B", name: "2-Piece Stainless Ball Valve", category: "Pumps, Valves & Fittings", spec: "1\" NPT · 1000 WOG · PTFE", stock: "In Stock (86)", price: "$46.20" },
      { sku: "FIT-HYD-08J", name: "JIC Male Swivel Hydraulic Fitting", category: "Pumps, Valves & Fittings", spec: "1/2\" Hose × #8 JIC", stock: "Low Stock (18)", price: "$11.15" },
    ],
    services: [
      {
        slug: "bearings-power-transmission",
        code: "CAT-BRG",
        icon: "▦",
        title: "Bearings & power transmission",
        tagline: "Precision motion components ready to ship before shift change.",
        copy: "Deep-groove ball bearings, spherical rollers, V-belts, sprockets, couplings, and seals cross-referenced across leading OEMs.",
        image: photo("photo-1581092160607-ee22621dd758"),
        imageAlt: "Industrial bearings and precision mechanical assemblies",
        metaLabel: "Stocked SKUs",
        metaValue: "64,200+ items",
        overview: [
          "Rotating equipment stops production the moment a bearing seizes or a belt snaps. Northline stocks industrial-grade motion components across trusted global tiers with full dimensional cross-referencing.",
          "Need to upgrade a chronic failure point? Our specialists review shaft speed, load, moisture exposure, and temperature to recommend longer-life sealed or stainless upgrades.",
        ],
        highlights: [
          { label: "Bearing types", value: "Ball · Roller · Mounted", note: "Metric & inch series" },
          { label: "Belt inventory", value: "V-belts & timing", note: "Matched sets cut to order" },
          { label: "Same-day cutoff", value: "4:00 pm CST", note: "Air, ground & courier" },
          { label: "Counter lookup", value: "15-min callback", note: "Cross-ref by dimensions" },
        ],
        steps: [
          { num: "01", title: "Share part or sizing", copy: "Send an OEM number, stamped bearing code, or shaft/bore measurement." },
          { num: "02", title: "Instant cross-match", copy: "We verify stocked drop-in equivalents with spec sheets attached." },
          { num: "03", title: "Express pick & pack", copy: "Pulled from climate-protected racks inside our nearest Midwest hub." },
          { num: "04", title: "Track to dock", copy: "Live tracking and shift-change handoff confirmation included." },
        ],
        deliverables: [
          "Multi-brand equivalent cross-reference sheet",
          "Guaranteed authentic factory-sealed stock",
          "Optional laser etching or shaft-prep kitting",
          "Bulk blanket-PO volume pricing tiers",
          "24/7 line-down emergency dispatch",
        ],
        catalogTitle: "High-Velocity Stocked SKUs",
        catalogColumns: ["SKU", "Description", "Key Spec", "Availability"],
        catalogRows: [
          ["BRG-6205-2RS", "Deep Groove Ball Bearing", "25×52×15 mm Sealed", "In Stock · 418"],
          ["BRG-UCP208", "Pillow Block Bearing Unit", "40 mm Cast Housing", "In Stock · 124"],
          ["BLT-B68-IND", "Wrapped Industrial V-Belt", "71\" OD Oil-Resist", "In Stock · 192"],
          ["CPL-L100-N", "Jaw Coupling + Buna Spider", "1\" Bore · Torque 417", "In Stock · 95"],
        ],
        faqs: [
          { q: "Can you cross-reference obsolete bearing numbers?", a: "Yes — give us the housing stamp or inner/outer diameter and width and our team identifies current equivalents within minutes." },
          { q: "Do you offer blanket annual pricing?", a: "Absolutely. We lock annual pricing on your top 50–200 moving SKUs and hold dedicated local safety stock." },
        ],
      },
      {
        slug: "fasteners-shop-supplies",
        code: "CAT-FST",
        icon: "⇄",
        title: "Fasteners & shop supplies",
        tagline: "Every grade, coating, and metric size standardized cleanly.",
        copy: "Structural bolts, 316 stainless hardware, lock nuts, abrasives, PPE, adhesives, and labeled VMI bin replenishment.",
        image: photo("photo-1586864387967-d02ef85d93e8"),
        imageAlt: "Organized industrial fasteners, hardware, and workshop supplies",
        metaLabel: "Stocked SKUs",
        metaValue: "118,500+ items",
        overview: [
          "Hardware shouldn’t consume hours of purchasing time every week. We consolidate scattered hardware runs into clean, lot-certified bulk boxes and barcode-labeled maintenance bins.",
          "From food-grade 316 stainless to high-tensile Grade 8 and structural A325 fasteners, every box includes clear head-markings and traceable lot tags.",
        ],
        highlights: [
          { label: "Grades stocked", value: "Gr 5 · Gr 8 · 304/316 SS", note: "Metric 8.8, 10.9 & 12.9" },
          { label: "VMI replenishment", value: "Weekly / bi-weekly", note: "Barcode scan restock" },
          { label: "Custom kitting", value: "Bagged per job", note: "Labeled with BOM code" },
          { label: "Certs available", value: "RoHS & DFARS", note: "Upon order request" },
        ],
        steps: [
          { num: "01", title: "Storeroom audit", copy: "We map duplicate hardware SKUs and slow-moving dead stock." },
          { num: "02", title: "Bin standardization", copy: "Clean color-coded bins labeled with photo, size, and min/max level." },
          { num: "03", title: "Scheduled restock", copy: "Route reps or barcode scans automatically trigger replenishment." },
          { num: "04", title: "Consolidated invoice", copy: "One monthly summary broken down cleanly by department or cost center." },
        ],
        deliverables: [
          "SKU rationalization & cost-savings report",
          "Barcode bin labels & durable steel racks",
          "Lot-traceable fastener certification packs",
          "Job-site pre-kitted assembly hardware bags",
          "Dedicated account rep & portal ordering",
        ],
        catalogTitle: "Fastener & Consumable Highlights",
        catalogColumns: ["SKU", "Item", "Material / Spec", "Pack Size"],
        catalogRows: [
          ["FST-M12-316H", "Metric Hex Cap Screw", "M12×50 · 316 Stainless", "Box / 50"],
          ["FST-NYL-38", "Nylon Insert Lock Nut", "3/8\"-16 · Grade 8 Zinc", "Box / 100"],
          ["ABR-45-ZIR", "Flap Grinding Disc 4.5\"", "60 Grit · Zirconia", "Pack / 10"],
          ["ADH-243-50", "Medium Threadlocker", "Blue · Oil Tolerant", "50 ml Bottle"],
        ],
        faqs: [
          { q: "What is the minimum order for VMI bin service?", a: "Our Midwest route VMI program starts at $750/month in combined fastener and shop-supply usage." },
          { q: "Can we buy broken-case or single-box quantities?", a: "Yes — online and phone orders allow flexible single-box purchasing with zero surprise minimum surcharges." },
        ],
      },
      {
        slug: "pumps-valves-fittings",
        code: "CAT-FLUID",
        icon: "◷",
        title: "Pumps, valves & fittings",
        tagline: "Leak-free fluid handling and hydraulic hardware built for pressure.",
        copy: "Stainless ball valves, centrifugal pumps, pneumatic cylinders, hydraulic crimps, quick disconnects, and pressure gauges.",
        image: photo("photo-1504328345606-18bbc8c9d7d1"),
        imageAlt: "Industrial piping, valves, and precision fluid handling hardware",
        metaLabel: "Stocked SKUs",
        metaValue: "67,400+ items",
        overview: [
          "Fluid power leaks waste energy, create safety hazards, and shut down lines. Northline carries pressure-rated stainless, brass, and carbon-steel valves alongside custom-crimped hydraulic hose assemblies.",
          "Our specialists verify chemical compatibility, seal elastomers (Viton, PTFE, EPDM), and thread standards (NPT, BSPP, JIC, sanitary tri-clamp) before shipping.",
        ],
        highlights: [
          { label: "Thread standards", value: "NPT · JIC · BSPP · Tri-Clamp", note: "Adapters always stocked" },
          { label: "Seal options", value: "PTFE · Viton · EPDM", note: "Chemical-chart verified" },
          { label: "Hose assembly", value: "Crimped same day", note: "Up to 6,000 PSI rated" },
          { label: "Pressure gauges", value: "Glycerin-filled SS", note: "NIST cert option" },
        ],
        steps: [
          { num: "01", title: "Media & PSI check", copy: "Confirm fluid type, temperature, and peak operating pressure." },
          { num: "02", title: "Seal & thread verify", copy: "Prevent galvanic mismatch and adapter surprises during install." },
          { num: "03", title: "Assemble & test", copy: "Hydraulic hoses crimped, capped, and tagged to spec." },
          { num: "04", title: "Priority dispatch", copy: "Packaged safely with thread protectors and spec documentation." },
        ],
        deliverables: [
          "Chemical compatibility & seal verification",
          "Custom-length hydraulic hose tagging",
          "Sanitary & industrial valve rebuild kits",
          "Complete pressure/flow instrumentation quotes",
          "Fast warranty swap & manufacturer support",
        ],
        catalogTitle: "Fluid Handling Essentials",
        catalogColumns: ["SKU", "Component", "Rating / Spec", "Stock Status"],
        catalogRows: [
          ["VLV-SS-100B", "2-Pc SS Ball Valve", "1\" NPT · 1000 WOG", "In Stock · 86"],
          ["FIT-HYD-08J", "JIC Male Swivel Fitting", "1/2\" × #8 JIC", "Low Stock · 18"],
          ["GAG-25-1000", "Glycerin Pressure Gauge", "0–1000 PSI · 1/4\" LM", "In Stock · 140"],
          ["PMP-SEAL-21", "Mechanical Shaft Seal", "1.25\" · Silicon Carbide", "In Stock · 52"],
        ],
        faqs: [
          { q: "Do you build custom hydraulic hoses while we wait?", a: "Yes — all three Midwest hubs operate counter crimp presses for walk-in and same-day courier hydraulic assemblies." },
          { q: "Can you source sanitary food-grade valves?", a: "We stock 304 and 316L tri-clamp butterfly valves, gaskets, and diaphragm kits certified for food and beverage washdown lines." },
        ],
      },
    ],
    about: [
      "Downtime costs far more than the price of a fitting. Northline pairs a deep 250,000-SKU supplier network with specialists who actually understand maintenance floors, purchasing cycles, and the urgency of a line-down call.",
      "Since 1994, plants across the Midwest have leaned on us to simplify MRO spend, standardize storeroom racks, and get accurate replacements onto the truck before shift change.",
    ],
    quote:
      "When line 3 went down at 6 a.m., Northline cross-referenced an obsolete valve and had the replacement on our dock before first shift ended.",
    quoteBy: "Plant Manager · Midwest Packaging Facility",
    insights: [
      {
        slug: "reduce-mro-spend-protect-uptime",
        category: "MRO STRATEGY",
        date: "November 2026",
        readTime: "6 min read",
        author: "Kelly Patel",
        authorRole: "Director of VMI Programs",
        authorInitials: "KP",
        title: "How to reduce MRO spend without risking uptime",
        excerpt: "Cutting unit price by 4% helps — eliminating expedited freight and duplicate SKUs typically saves 18%.",
        image: photo("photo-1553413077-190dd305871c"),
        imageCaption: "Smart standardization beats chasing emergency spot discounts.",
        takeaways: [
          "Consolidate overlapping vendor brands onto one primary tier + approved backup.",
          "Separate critical ‘zero-stockout’ spares from easy commodity consumables.",
          "Automate barcode reorder points to eliminate costly overnight freight.",
        ],
        pullQuote: "The most expensive bearing in your plant isn’t the premium brand — it’s the $12 part that triggers $8,000 in line downtime.",
        sections: [
          {
            heading: "Target hidden transaction costs first",
            body: [
              "Processing a single emergency PO costs the average plant $95–$140 in administrative time before shipping even gets added. Grouping consumables into bi-weekly VMI replenishment slashes soft costs immediately.",
            ],
          },
        ],
      },
      {
        slug: "maintenance-storeroom-checklist",
        category: "OPS PLAYBOOK",
        date: "October 2026",
        readTime: "5 min read",
        author: "Tom Hendricks",
        authorRole: "Head of Technical Sourcing",
        authorInitials: "TH",
        title: "A maintenance storeroom checklist for busy plants",
        excerpt: "Seven quick wins to turn cluttered cabinets into a fast, accurate, self-service parts crib.",
        image: photo("photo-1572981779307-38b8cabb2407"),
        imageCaption: "Visual bin organization cuts tech wrench-search time in half.",
        takeaways: [
          "Label bins by physical dimension and OEM alias — not just internal code.",
          "Store rubber belts and seals away from UV light and ozone-emitting motors.",
          "Review dead stock annually to reclaim prime eye-level shelving.",
        ],
        pullQuote: "If a technician spends twelve minutes hunting for a $3 seal, your storeroom needs clearer taxonomy — not bigger racks.",
        sections: [
          {
            heading: "Store criticals at eye level",
            body: [
              "Organize shelves by failure criticality and velocity. Fast-moving PPE, filters, and fasteners belong near the counter door, while heavy specialty gearboxes belong on low-clearance floor pallets.",
            ],
          },
        ],
      },
      {
        slug: "replace-vs-repair-critical-component",
        category: "RELIABILITY",
        date: "September 2026",
        readTime: "5 min read",
        author: "Devon Wright",
        authorRole: "24/7 Fulfillment Lead",
        authorInitials: "DW",
        title: "When to replace versus repair a critical component",
        excerpt: "A simple downtime-cost formula for deciding between rebuilding a pump or swapping a factory drop-in.",
        image: photo("photo-1530124566582-a618bc2615dc"),
        imageCaption: "Factoring lost production hours clarifies swap vs. rebuild math.",
        takeaways: [
          "If repair cost exceeds 60% of new OEM unit, replace and reset warranty.",
          "Always price technician hours and lost line margin alongside part cost.",
          "Consider keeping one rebuilt ‘swing spare’ on the shelf for bottleneck motors.",
        ],
        pullQuote: "A rebuild looks cheaper on paper until you compare a four-hour swap against a three-day teardown.",
        sections: [
          {
            heading: "Run the true total-cost equation",
            body: [
              "Reliable teams pre-approve swing spares for top bottleneck assets so midnight shifts simply swap clean units and rebuild the worn assembly calmly during daylight.",
            ],
          },
        ],
      },
    ],
    insightTitles: [
      "How to reduce MRO spend without risking uptime",
      "A maintenance storeroom checklist for busy plants",
      "When to replace versus repair a critical component",
    ],
  },

  fmcg: {
    id: "fmcg",
    name: "FMCG Demo",
    short: "Organic Pantry & Foods",
    brand: "Field & Foundry Foods",
    monogram: "F",
    styleLabel: "Oat Cream, Olive & Terracotta",
    layoutNote: "Fraunces + DM Sans · Organic botanical consumer brand",
    palette: {
      ink: "#25331d",
      muted: "#5f6851",
      paper: "#fcf8ee",
      surface: "#fffdf8",
      accent: "#c84b28",
      accentAlt: "#4e7030",
      soft: "#efe5cf",
      line: "#dfd4ba",
      hero: "#f2e9d4",
      dark: "#25331d",
      darkInk: "#faf5e8",
      onAccent: "#ffffff",
    },
    eyebrow: "GOOD FOOD, GROWN WITH CARE",
    headline: "Closer to the",
    accentWord: "good stuff.",
    summary:
      "Small-batch pantry staples crafted with honest Pacific Northwest ingredients, named partner farms, and zero shortcuts in every jar.",
    cta: "Explore our range",
    secondaryCta: "Meet our growers",
    image: "/demos/fmcg-hero.jpg",
    images: [
      "/demos/fmcg-hero.jpg",
      photo("photo-1500937386664-56d1dfef3854"),
      photo("photo-1474979266404-7eaacbcd87c5"),
    ],
    gallery: [
      {
        src: "/demos/fmcg-hero.jpg",
        caption: "Harvest Pantry Table · Grains, cold-press oil & vine tomatoes",
        alt: "Sun-drenched editorial food photography with glass grain jars, olive oil, terracotta tomatoes, and rosemary",
      },
      {
        src: photo("photo-1500937386664-56d1dfef3854"),
        caption: "Willamette Valley Partner Fields · Regenerative soil",
        alt: "Golden hour view across lush organic farmland rows",
      },
      {
        src: photo("photo-1474979266404-7eaacbcd87c5"),
        caption: "Cold-Pressed Finishing Oils · Harvest lot stamped",
        alt: "Golden olive oil poured beside fresh herbs and rustic kitchenware",
      },
    ],
    imageAlt: "Fresh harvest produce and pantry ingredients from Field & Foundry",
    location: "Willamette Valley, OR · 18 States Retail",
    hours: "Wholesale Desk: Mon–Fri 7:30 am – 5:00 pm PST",
    phone: "+1 (503) 555-0159",
    email: "hello@fieldfoundry.example",
    established: "Est. 2016",
    stats: [
      ["120+", "Grower partners", "Named regional family farms"],
      ["18 states", "Retail shelves", "2,100+ independent grocers"],
      ["100%", "Traceable lots", "Harvest-date stamped labels"],
    ],
    values: [
      ["01", "Short real labels", "If you wouldn’t keep an ingredient in your own kitchen cupboard, we won’t bottle or pack it in ours."],
      ["02", "Soil-first contracts", "Multi-year forward commitments give family farms stability to invest in regenerative cover crops."],
      ["03", "Packed for freshness", "Small seasonal runs ensure brighter oils, sweeter tomatoes, and grains milled closer to dinner."],
    ],
    team: [
      { initials: "CL", name: "Claire Lindholm", role: "Co-Founder & Sourcing Lead", specialty: "Seed selection & farm relations", bio: "Grew up on a third-generation berry farm before building direct grain and legume supply contracts across Oregon." },
      { initials: "OR", name: "Omar Reyes", role: "Head of Culinary & Batch R&D", specialty: "Spice blends & cold-press oils", bio: "Former test-kitchen chef turning simple harvest produce into versatile weeknight pantry favorites." },
      { initials: "NB", name: "Nadia Brooks", role: "Retail Partnerships Director", specialty: "Grocery & café wholesale", bio: "Supports independent grocers, co-ops, and specialty cafes with clean merchandising and reliable fill rates." },
    ],
    services: [
      {
        slug: "pantry-staples",
        code: "PANTRY",
        icon: "✿",
        title: "Pantry staples",
        tagline: "Heirloom grains, beans, cold-pressed oils, and bright everyday blends.",
        copy: "Kitchen foundations harvested at peak flavor, batch-tested for purity, and packaged cleanly in recyclable glass and kraft.",
        image: photo("photo-1474979266404-7eaacbcd87c5"),
        imageAlt: "Artisan glass bottle of golden extra virgin olive oil and pantry ingredients",
        metaLabel: "Active line",
        metaValue: "28 everyday SKUs",
        overview: [
          "The best weeknight dinners rely on a handful of trustworthy staples. We source single-origin heirloom beans, stone-milled grains, bright crushed tomatoes, and cold-pressed finishing oils harvested within months — not years.",
          "Every jar prints its exact harvest region and lot code so home cooks and grocery buyers alike know exactly what’s on the shelf.",
        ],
        highlights: [
          { label: "Packaging", value: "Glass & FSC kraft", note: "BPA-free recyclable lids" },
          { label: "Shelf life", value: "12–24 months", note: "Peak-fresh lot rotation" },
          { label: "Certifications", value: "Non-GMO & Organic", note: "Select regenerative SKUs" },
          { label: "Case packs", value: "6 or 12 units", note: "Retail-ready trays" },
        ],
        steps: [
          { num: "01", title: "Direct harvest lock", copy: "Crop quantities reserved directly with partner growers each spring." },
          { num: "02", title: "Gentle cleaning & pack", copy: "Cold-pressed, slow-simmered, or stone-milled with zero fillers." },
          { num: "03", title: "Batch taste panel", copy: "Every production run is cupped and cooked in our Portland test kitchen." },
          { num: "04", title: "Cold-chain & dry freight", copy: "Shipped direct to regional grocers and specialty distributors." },
        ],
        deliverables: [
          "High-contrast clean-label shelf packaging",
          "Harvest-stamped batch traceability sheets",
          "Allergen-safe facility certification",
          "Recipe shelf-talker cards for grocers",
          "Reliable 48-hour warehouse dispatch",
        ],
        catalogTitle: "Signature Pantry Line",
        catalogColumns: ["Product", "Origin", "Pack Size", "Dietary"],
        catalogRows: [
          ["Estate Cold-Press Olive Oil", "Rogue Valley, OR", "500 ml glass · Case 6", "Organic · Vegan"],
          ["Heirloom Farro Grain", "Palouse Hills, WA", "16 oz pouch · Case 12", "Non-GMO · Whole"],
          ["Slow-Crushed Plum Tomatoes", "Yakima Valley, WA", "24 oz jar · Case 12", "No Added Sugar"],
          ["Toasted Herb Sea Salt", "Oregon Coast", "4.2 oz tin · Case 12", "Small Batch"],
        ],
        faqs: [
          { q: "Are all pantry products free of seed oils and gums?", a: "Yes — zero gums, artificial preservatives, refined sugar fillers, or hidden industrial seed oils." },
          { q: "Can consumers order sample discovery boxes?", a: "Yes! Our Seasonal Pantry Starter Box is popular with both home cooks and retail category buyers." },
        ],
      },
      {
        slug: "fresh-seasonal",
        code: "SEASON",
        icon: "♧",
        title: "Fresh & seasonal",
        tagline: "Limited small-batch drops celebrating peak regional harvests.",
        copy: "Fire-roasted salsas, bright citrus dressings, fermented krauts, and stone-fruit preserves crafted while crops shine.",
        image: photo("photo-1488459716781-31db52582fe9"),
        imageAlt: "Fresh colorful seasonal vegetables and fruits gathered from farms",
        metaLabel: "Release rhythm",
        metaValue: "4 seasonal drops / yr",
        overview: [
          "Nature doesn’t taste identical in January and August — and we embrace that. Four times a year, Field & Foundry partners with growers on surplus peak-season crops to create lively limited-run jars.",
          "Independent grocers love our seasonal end-cap drops because they bring fresh storytelling, bright natural color, and repeatable customer excitement every quarter.",
        ],
        highlights: [
          { label: "Batch size", value: "2,500–8,000 jars", note: "Numbered seasonal runs" },
          { label: "Harvest-to-jar", value: "Under 36 hours", note: "Locks bright flavor" },
          { label: "Display kits", value: "End-cap POS ready", note: "Story cards included" },
          { label: "Spoilage rate", value: "Zero food waste", note: "Uses ‘imperfect’ fruit" },
        ],
        steps: [
          { num: "01", title: "Crop peak alert", copy: "Growers flag peak sweetness window 2–3 weeks prior to pick." },
          { num: "02", title: "Kitchen recipe dial", copy: "Small batches tuned purely to that harvest’s natural acidity." },
          { num: "03", title: "Rapid kettle pack", copy: "Sealed gently without masking delicate aromatic notes." },
          { num: "04", title: "Retail pre-order ship", copy: "Allocated cleanly to subscribing grocers and cafés." },
        ],
        deliverables: [
          "Quarterly seasonal release calendar",
          "Tasting samples for grocery category buyers",
          "Story-rich neck tags & shelf talkers",
          "Guaranteed shelf-life dating on delivery",
          "Flexible split-case trial packs",
        ],
        catalogTitle: "Upcoming Seasonal Harvest Calendar",
        catalogColumns: ["Season", "Featured Drop", "Key Farm Region", "Availability"],
        catalogRows: [
          ["Spring", "Wild Ramp & Herb Oil", "Columbia Gorge", "Mar – May"],
          ["Summer", "Early Girl Tomato Jam", "Willamette Valley", "Jun – Aug"],
          ["Autumn", "Honeycrisp Apple Shrub", "Hood River, OR", "Sep – Nov"],
          ["Winter", "Meyer Citrus Marmalade", "Southern Coast", "Dec – Feb"],
        ],
        faqs: [
          { q: "How do retailers reserve seasonal limited runs?", a: "Stockists receive an allocation preview 60 days ahead of harvest so end-cap space can be locked cleanly." },
          { q: "Are fresh ferments shipped refrigerated?", a: "Yes — all live probiotic ferments travel via validated cold-chain carriers." },
        ],
      },
      {
        slug: "retail-partnerships",
        code: "STOCK",
        icon: "♻",
        title: "Retail partnerships",
        tagline: "Dependable supply, flexible minimums, and merch that moves.",
        copy: "Wholesale case programs, private café pantry sizes, and tasting demo support built for grocers, co-ops, and hospitality.",
        image: photo("photo-1547592180-85f173990554"),
        imageAlt: "Prepared wholesome dishes made with wholesale pantry ingredients",
        metaLabel: "Wholesale MOQ",
        metaValue: "$350 mixed case",
        overview: [
          "Growing a specialty aisle shouldn’t require warehouse pallets you can’t move. We make stocking Field & Foundry effortless for independent markets, farm stands, restaurants, and regional grocery chains.",
          "With 98% order fill rates, EDI/UNFI distribution compatibility, and clean story-driven signage, our products earn loyal repeat baskets week after week.",
        ],
        highlights: [
          { label: "Distributors", value: "UNFI · KeHE · Direct", note: "Flexible regional freight" },
          { label: "Fill rate", value: "98.2% on-time", note: "Year-round core line" },
          { label: "Food service", value: "1 gal & 25 lb bulk", note: "Chef & café packs" },
          { label: "Demo support", value: "Sampling kits", note: "In-store taste events" },
        ],
        steps: [
          { num: "01", title: "Buyer sample box", copy: "Taste our top 8 velocity SKUs shipped free to qualified buyers." },
          { num: "02", title: "Assortment plan", copy: "Tailor core pantry + seasonal picks to match your shopper profile." },
          { num: "03", title: "Launch merchandising", copy: "Shelf talkers, recipe cards, and opening-order pricing included." },
          { num: "04", title: "Sell-through support", copy: "Quarterly velocity check-ins keep high-demand flavors stocked." },
        ],
        deliverables: [
          "Wholesale price sheet & margin guide",
          "GS1 barcodes & nutrition spec sheets",
          "Complimentary in-store tasting kit",
          "Digital lifestyle imagery for weekly flyers",
          "Net-30 billing terms for approved accounts",
        ],
        catalogTitle: "Wholesale Tier Overview",
        catalogColumns: ["Program", "Minimum Order", "Discount Tier", "Best Fit"],
        catalogRows: [
          ["Independent Market", "$350 mixed cases", "Standard Wholesale", "Boutique grocers & cafés"],
          ["Regional Multi-Store", "1+ pallet / mo", "Volume Tier (-10%)", "Co-ops & 3–15 store groups"],
          ["Food Service Bulk", "4× 1-gal / 25 lb", "Chef Net Pricing", "Restaurants & bakeries"],
          ["Corporate Gifting", "25+ curated boxes", "Custom Sleeve", "Teams & client gifts"],
        ],
        faqs: [
          { q: "Do you offer a tasting box before we place an opening order?", a: "Yes! Qualified retail buyers and chefs receive a complimentary sample assortment box." },
          { q: "Do you supply bulk packs for restaurants?", a: "We pack olive oil, heirloom grains, beans, and sea salts in kitchen-friendly bulk tubs and 25 lb kraft bags." },
        ],
      },
    ],
    about: [
      "Field & Foundry began with three neighboring farms and one simple conviction: everyday pantry food should taste like it came from somewhere real. Today we partner with 120+ independent growers to bring vibrant, honest essentials to more tables.",
      "We publish our sourcing standards openly, pay fair harvest-forward prices, and bottle in small runs so every grain, oil, and jar earns a permanent spot beside your stove.",
    ],
    quote:
      "Field & Foundry became a top-three pantry seller in our market within ninety days — shoppers trust the flavor and genuinely love the grower story.",
    quoteBy: "Category Buyer · Independent Pacific Northwest Grocer",
    insights: [
      {
        slug: "growers-behind-spring-harvest",
        category: "HARVEST JOURNAL",
        date: "November 2026",
        readTime: "5 min read",
        author: "Claire Lindholm",
        authorRole: "Co-Founder & Sourcing Lead",
        authorInitials: "CL",
        title: "Meet the growers behind our spring harvest",
        excerpt: "Three family farms along the Willamette River tending heritage grains and living soil for the next generation.",
        image: photo("photo-1500937386664-56d1dfef3854"),
        imageCaption: "Healthy soil holds moisture and deepens natural crop sweetness.",
        takeaways: [
          "No-till cover cropping builds richer organic matter year over year.",
          "Forward contracts shield family farms from volatile spot pricing.",
          "Single-origin milling preserves nutty aromatic grain oils.",
        ],
        pullQuote: "You can taste soil health in the very first spoonful — brighter acidity, cleaner sweetness, zero dullness.",
        sections: [
          {
            heading: "Partnerships measured in harvests, not quarters",
            body: [
              "When farmers know we’ll buy their crop before seeds hit the ground, they can plant heirloom varieties chosen for flavor rather than shipping durability alone.",
            ],
          },
        ],
      },
      {
        slug: "clear-ingredient-standard",
        category: "TRANSPARENCY",
        date: "October 2026",
        readTime: "4 min read",
        author: "Omar Reyes",
        authorRole: "Head of Culinary & Batch R&D",
        authorInitials: "OR",
        title: "Why we publish a clear ingredient standard",
        excerpt: "Our public banned-ingredients list keeps recipes honest, labels readable, and kitchens confident.",
        image: photo("photo-1542838132-92c53300491e"),
        imageCaption: "Every ingredient on the label earns its place in the jar.",
        takeaways: [
          "Zero artificial flavors, caramel coloring, or industrial stabilizers.",
          "Full lot-number origin lookup right from our back label.",
          "Simple culinary seasoning replaces shortcut sugar balancing.",
        ],
        pullQuote: "If a home cook can’t pronounce an ingredient — or picture where it grew — we leave it out of the recipe.",
        sections: [
          {
            heading: "Honesty makes cooking easier",
            body: [
              "Great tomatoes don’t need citric thickeners, and true cold-pressed oil doesn’t need deodorizing. Simple ingredients let busy families cook brighter meals in less time.",
            ],
          },
        ],
      },
      {
        slug: "three-weeknight-pantry-meals",
        category: "FROM THE KITCHEN",
        date: "September 2026",
        readTime: "6 min read",
        author: "Nadia Brooks",
        authorRole: "Retail Partnerships Director",
        authorInitials: "NB",
        title: "Three weeknight meals built from pantry staples",
        excerpt: "Twenty-minute dinners leaning on farro, crushed tomatoes, toasted herb salt, and golden olive oil.",
        image: photo("photo-1490645935967-10de6ba17061"),
        imageCaption: "Simple layered textures turn Tuesday night pantry food into a treat.",
        takeaways: [
          "Cook a double batch of heirloom farro Sunday to anchor three quick bowls.",
          "Finish warm soups with raw cold-pressed oil right off the heat.",
          "Acid + crunch (lemon, toasted seeds, sea salt) elevates every simple dish.",
        ],
        pullQuote: "Dinner doesn’t require a twelve-item grocery run when your pantry holds five ingredients with real character.",
        sections: [
          {
            heading: "Warm tomato farro skillet",
            body: [
              "Simmer cooked farro directly in crushed plum tomatoes with garlic and rosemary for ten minutes, fold in torn greens, and shower with toasted herb sea salt and olive oil.",
            ],
          },
        ],
      },
    ],
    insightTitles: [
      "Meet the growers behind our spring harvest",
      "Why we publish a clear ingredient standard",
      "Three weeknight meals built from pantry staples",
    ],
  },

  hotel: {
    id: "hotel",
    name: "Hotel / Restaurant Demo",
    short: "Boutique Stay & Dining",
    brand: "The Juniper House",
    monogram: "J",
    styleLabel: "Candlelit Espresso & Cognac",
    layoutNote: "Cormorant Garamond + Jost · Luxury hospitality & booking",
    palette: {
      ink: "#261816",
      muted: "#6e5a52",
      paper: "#f8f3ec",
      surface: "#fffdf9",
      accent: "#9a5a3a",
      accentAlt: "#5c2f29",
      soft: "#ece1d2",
      line: "#dfd0be",
      hero: "#1f1412",
      dark: "#1f1412",
      darkInk: "#f6efe5",
      onAccent: "#ffffff",
    },
    eyebrow: "A BOUTIQUE STAY · A GATHERING PLACE",
    headline: "Stay a little.",
    accentWord: "Feel a lot.",
    summary:
      "A candlelit 24-room retreat and neighborhood coastal kitchen in historic Charleston — quiet linen suites, seasonal plates, and unhurried warmth.",
    cta: "Reserve your stay",
    secondaryCta: "Discover the house",
    image: photo("photo-1517248135467-4c7edcad34c4"),
    images: [
      photo("photo-1517248135467-4c7edcad34c4"),
      photo("photo-1611892440504-42a792e24d32"),
      photo("photo-1414235077428-338989a2e8c0"),
    ],
    gallery: [
      {
        src: photo("photo-1517248135467-4c7edcad34c4"),
        caption: "The Dining Room · Candlelit evening service",
        alt: "Intimate warm-lit boutique hotel restaurant dining room",
      },
      {
        src: photo("photo-1611892440504-42a792e24d32"),
        caption: "The Veranda Suite · Pressed linen & shuttered light",
        alt: "Serene luxury boutique hotel suite bedroom",
      },
      {
        src: photo("photo-1414235077428-338989a2e8c0"),
        caption: "Juniper Kitchen · Coastal Carolina tasting menu",
        alt: "Artfully plated seasonal fine dining dish",
      },
    ],
    imageAlt: "Candlelit dining room at The Juniper House in Charleston",
    location: "22 Juniper Lane, Charleston, SC",
    hours: "Check-in 3:00 pm · Dinner Nightly 5:30 – 10:00 pm",
    phone: "+1 (843) 555-0128",
    email: "stay@juniperhouse.example",
    established: "Est. 2018",
    stats: [
      ["24 rooms", "Quietly considered", "Restored 1892 townhouse"],
      ["Seasonal", "Coastal kitchen", "Daily Lowcountry catch"],
      ["4.9 / 5", "Guest acclaim", "Condé Nast Reader Favorite"],
    ],
    values: [
      ["01", "A sense of place", "Heart-pine floors, brass sconces, and Charleston shutters honor our 1892 townhouse bones without feeling stiff."],
      ["02", "The table at the heart", "Whether staying upstairs or strolling in from the block, dinner is where neighbors and travelers linger together."],
      ["03", "Personal pacing", "Hand-drawn walking maps, chilled porch spritzes, and morning espresso waiting right when you wake."],
    ],
    team: [
      { initials: "CB", name: "Camille Beauregard", role: "General Manager & Host", specialty: "Guest hospitality & itineraries", bio: "Brings fifteen years in intimate European and Southern houses, knowing every hidden garden gate in Charleston." },
      { initials: "JD", name: "Chef Julian Davis", role: "Executive Chef", specialty: "Lowcountry coastal cooking", bio: "Writes the nightly chalkboard menu alongside local day-boat fishermen, rice millers, and heritage growers." },
      { initials: "SR", name: "Soraia Ramos", role: "Beverage Director", specialty: "Old-world wine & botanicals", bio: "Curates a low-intervention cellar and house-infused garden aperitifs poured beneath the courtyard oaks." },
    ],
    services: [
      {
        slug: "the-rooms",
        code: "STAY",
        icon: "⌂",
        title: "The rooms",
        tagline: "Twenty-four serene suites layered in linen, walnut, and morning light.",
        copy: "Quiet residential character with deep soaking tubs, curated vinyl corners, artisan bath botanicals, and private piazza balconies.",
        image: photo("photo-1611892440504-42a792e24d32"),
        imageAlt: "Luxury boutique hotel bedroom with crisp linen and warm wood",
        metaLabel: "Nightly rates",
        metaValue: "From $385 / night",
        overview: [
          "Every room at The Juniper House is shaped individually around the proportions of our restored historic residence. High plaster ceilings, antique rugs, and tactile linen bedding invite unhurried rest.",
          "Step out onto our shared oak-shaded courtyard for afternoon tea, or open tall wooden shutters to catch the harbor breeze drifting down Juniper Lane.",
        ],
        highlights: [
          { label: "Total keys", value: "24 unique rooms", note: "4 distinct suite categories" },
          { label: "Check-in / out", value: "3:00 pm / 11:00 am", note: "Luggage drop anytime" },
          { label: "Breakfast", value: "Included daily", note: "Warm pastries & espresso" },
          { label: "Pet policy", value: "Select garden rooms", note: "Brass bowls & biscuits" },
        ],
        steps: [
          { num: "01", title: "Select your dates", copy: "Choose your preferred room style and optional dinner seating." },
          { num: "02", title: "Personal pre-arrival", copy: "Share pillow preferences, celebration notes, or dietary requests." },
          { num: "03", title: "Porch welcome", copy: "Arrive to a chilled citrus aperitif and hand-marked Charleston map." },
          { num: "04", title: "Unwind completely", copy: "Housekeeping respects your rhythm with evening turndown." },
        ],
        deliverables: [
          "Belgian flax linen bedding & feather pillows",
          "Complimentary daily espresso & bakery breakfast",
          "Nightly courtyard aperitif hour (5–6 pm)",
          "Custom botanical bath amenities & plush robes",
          "Priority dinner reservations at Juniper Kitchen",
        ],
        catalogTitle: "Room & Suite Collection",
        catalogColumns: ["Suite Type", "Size", "Signature Feature", "Nightly From"],
        catalogRows: [
          ["Courtyard King", "320 sq ft", "Garden shutters & rain shower", "$385"],
          ["Juniper Deluxe King", "410 sq ft", "Soaking tub & writing desk", "$465"],
          ["Piazza Corner Suite", "560 sq ft", "Private balcony & parlor", "$620"],
          ["The Carriage House", "840 sq ft", "Standalone 2-room retreat", "$890"],
        ],
        faqs: [
          { q: "Is parking available at the house?", a: "Yes — complimentary overnight valet is included directly with every suite reservation." },
          { q: "What is your cancellation policy?", a: "Flexible direct bookings may cancel or modify free of charge up to 7 days prior to arrival." },
        ],
      },
      {
        slug: "the-kitchen",
        code: "DINE",
        icon: "♨",
        title: "The kitchen",
        tagline: "Seasonal Lowcountry plates, wood-fired warmth, and a candlelit cellar.",
        copy: "A neighborhood dining room celebrating day-boat seafood, Carolina gold rice, hearth-roasted vegetables, and botanical cocktails.",
        image: photo("photo-1414235077428-338989a2e8c0"),
        imageAlt: "Finely plated seasonal coastal dinner at Juniper Kitchen",
        metaLabel: "Evening service",
        metaValue: "Nightly 5:30 – 10 pm",
        overview: [
          "Led by Chef Julian Davis, Juniper Kitchen prints its menu fresh every afternoon according to what local fishermen and inland farms brought through the back alley door that morning.",
          "Settle into cognac leather banquettes under flickering brass sconces for handmade pasta, wood-charred oysters, or a five-course chef’s table tasting paired with low-intervention wines.",
        ],
        highlights: [
          { label: "Menu style", value: "Daily seasonal", note: "Lowcountry & coastal French" },
          { label: "Bar seating", value: "Walk-ins welcome", note: "12 marble counter seats" },
          { label: "Wine cellar", value: "240+ bottles", note: "Grower champagne focus" },
          { label: "Tasting menu", value: "$115 / guest", note: "Optional pairing +$65" },
        ],
        steps: [
          { num: "01", title: "Courtyard aperitif", copy: "Begin beneath the lanterns with a chilled rosemary spritz." },
          { num: "02", title: "Raw bar & starters", copy: "Oysters, sourdough cultured butter, and bright citrus crudo." },
          { num: "03", title: "Hearth mains", copy: "Crisp-skin grouper, heirloom rice middlins, or roasted duck." },
          { num: "04", title: "Digestif & dessert", copy: "Warm fig tartlet beside espresso or aged amaro." },
        ],
        deliverables: [
          "Vegetarian & gluten-free tasting adaptations",
          "Nightly printed keepsake menu card",
          "Dedicated sommelier table pairings",
          "Late-night bar bites until 10:30 pm",
          "Priority seatings for overnight guests",
        ],
        catalogTitle: "Sample Autumn Evening Menu",
        catalogColumns: ["Course", "Dish", "Local Source", "Price"],
        catalogRows: [
          ["First", "Hearth-Charred Local Oysters", "Bull’s Bay, SC", "$22"],
          ["Mid", "Carolina Gold Rice Risotto", "Marsh Hen Mill", "$26"],
          ["Main", "Wood-Roasted Triggerfish", "Day-Boat Catch", "$44"],
          ["Sweet", "Brown-Butter Fig & Honey Tart", "Johns Island", "$16"],
        ],
        faqs: [
          { q: "Do I need a reservation to dine?", a: "Main dining room tables are recommended to book 1–2 weeks ahead; our 12-seat marble bar holds walk-in guests every evening." },
          { q: "Do you accommodate allergies and plant-based menus?", a: "Happily. Let us know when booking and Chef Davis will prepare thoughtful seasonal alternatives." },
        ],
      },
      {
        slug: "private-gatherings",
        code: "EVENTS",
        icon: "✦",
        title: "Private gatherings",
        tagline: "Intimate dinners, elopements, and executive retreats made effortless.",
        copy: "Reserve the candlelit Glass Conservatory, the oak courtyard, or buyout all 24 rooms for unforgettable multi-day celebrations.",
        image: photo("photo-1559339352-11d035aa65de"),
        imageAlt: "Warm candlelit bar and lounge ready for a private celebration",
        metaLabel: "Guest capacity",
        metaValue: "10 – 85 guests",
        overview: [
          "From milestone anniversary toasts around one long oak table to full-weekend wedding buyouts, our events team handles every detail quietly — linen typography, floral curation, custom cocktails, and acoustic playlists.",
          "With zero rigid banquet packages, every gathering feels like hosting your favorite people inside a remarkably warm private home.",
        ],
        highlights: [
          { label: "Conservatory", value: "Up to 28 seated", note: "Candlelit glass walls" },
          { label: "Garden courtyard", value: "Up to 65 guests", note: "String-lit live oaks" },
          { label: "Full house buyout", value: "24 rooms + kitchen", note: "Exclusive weekend access" },
          { label: "Planning support", value: "Dedicated host", note: "Custom printed menus" },
        ],
        steps: [
          { num: "01", title: "Space & date hold", copy: "Select conservatory, courtyard, or full-house buyout." },
          { num: "02", title: "Menu & wine tasting", copy: "Design family-style feasts or multi-course plated pairings." },
          { num: "03", title: "Personal touches", copy: "Calligraphed place cards, florals, and suite welcome notes." },
          { num: "04", title: "Seamless evening", copy: "Sit back with a glass while our floor team paces every toast." },
        ],
        deliverables: [
          "Dedicated event producer & floor captain",
          "Custom letterpress keepsake dinner menus",
          "Curated bar program & welcome aperitif",
          "Preferred room-block rates for travelling guests",
          "Flexible AV for discreet executive retreats",
        ],
        catalogTitle: "Private Event Spaces",
        catalogColumns: ["Space", "Seated", "Cocktail", "Character"],
        catalogRows: [
          ["The Glass Conservatory", "28", "40", "Natural light & brass pendants"],
          ["The Oak Courtyard", "48", "65", "Walled garden & fountain"],
          ["Wine Library Salon", "12", "16", "Intimate cellar tasting table"],
          ["Full House Buyout", "65", "85", "All 24 suites exclusively yours"],
        ],
        faqs: [
          { q: "Can we host both dinner and overnight guests together?", a: "Yes — weekend buyouts reserve all 24 suites plus exclusive use of the courtyard, bar, and dining room." },
          { q: "How far ahead should we inquire?", a: "Private dinners typically book 2–4 months ahead; full-house spring and autumn buyouts often reserve 9–12 months out." },
        ],
      },
    ],
    about: [
      "The Juniper House is a place to slow down and feel genuinely at home in Charleston. Our 24 rooms pair 1892 historic character with the quiet tactile comforts of a thoughtful modern stay.",
      "At the heart of the house, the kitchen gathers travelers and neighbors alike over seasonal coastal plates, low-intervention wine, and the kind of warmth that remembers how you take your morning espresso.",
    ],
    quote:
      "The suite felt like a sanctuary, dinner under the candles was the highlight of our entire year, and every local tip felt like a secret from a friend.",
    quoteBy: "Alex & Morgan · Weekend Guests, New York",
    insights: [
      {
        slug: "perfect-charleston-weekend-guide",
        category: "CHARLESTON GUIDE",
        date: "November 2026",
        readTime: "6 min read",
        author: "Camille Beauregard",
        authorRole: "General Manager & Host",
        authorInitials: "CB",
        title: "A local’s guide to a perfect Charleston weekend",
        excerpt: "Quiet morning alleys, shaded harbor walks, bookshops, and our favorite neighborhood stops beyond the tourist track.",
        image: photo("photo-1566073771259-6a8506099945"),
        imageCaption: "Golden-hour stillness along historic Charleston courtyards.",
        takeaways: [
          "Walk South of Broad before 8 a.m. to catch pastel facades in quiet light.",
          "Skip mid-day crowds with a shaded ferry ride toward Sullivan’s Island.",
          "Book candlelit dinner back at the house for your Saturday night centerpiece.",
        ],
        pullQuote: "The best way to love Charleston is to wander slowly without checking the clock once.",
        sections: [
          {
            heading: "Friday dusk to Sunday espresso",
            body: [
              "Start Friday with an aperitif on our courtyard piazza, wander cobblestone lanes to see hanging jasmine, and spend Saturday cycling past mossy oaks before returning for warm oysters at dusk.",
            ],
          },
        ],
      },
      {
        slug: "on-the-table-this-season",
        category: "KITCHEN NOTES",
        date: "October 2026",
        readTime: "4 min read",
        author: "Chef Julian Davis",
        authorRole: "Executive Chef",
        authorInitials: "JD",
        title: "What is on the table this season at Juniper Kitchen",
        excerpt: "Why cooler Lowcountry evenings bring back hearth-roasted shellfish, Carolina gold rice, and aged citrus.",
        image: photo("photo-1414235077428-338989a2e8c0"),
        imageCaption: "Bright coastal acidity meets wood-fired warmth on the autumn menu.",
        takeaways: [
          "Local Bull’s Bay oysters peak in salinity as harbor waters cool.",
          "Heritage Carolina gold rice pairs with browned butter and herbs.",
          "Ask Soraia about our small-grower Loire white pairing flight.",
        ],
        pullQuote: "When coastal waters cool down in October, the whole personality of our kitchen turns richer and smokier.",
        sections: [
          {
            heading: "Cooking straight from the morning dock",
            body: [
              "Nothing arrives on a master distribution list. Each day’s plate begins with a 7 a.m. text from our fishing boats and two small island farms.",
            ],
          },
        ],
      },
      {
        slug: "thoughtful-private-dinner-setting",
        category: "GATHERINGS",
        date: "September 2026",
        readTime: "5 min read",
        author: "Soraia Ramos",
        authorRole: "Beverage Director",
        authorInitials: "SR",
        title: "A thoughtful setting for your next private dinner",
        excerpt: "Small lighting, pacing, and menu details that turn a group reservation into an effortless celebration.",
        image: photo("photo-1590490360182-c33d57733427"),
        imageCaption: "Warm candlelight and generous pacing turn guests into old friends.",
        takeaways: [
          "Welcome guests standing with one signature seasonal drink before seating.",
          "Family-style starters break the ice immediately around long tables.",
          "Lower room lighting slowly after the main course for unhurried conversation.",
        ],
        pullQuote: "Hospitality isn’t formality — it’s removing every friction point so people feel free to linger.",
        sections: [
          {
            heading: "Design the night around conversation",
            body: [
              "In our Glass Conservatory, acoustics are softened with linen drapes and candles are trimmed low enough to keep clear eye contact across every seat.",
            ],
          },
        ],
      },
    ],
    insightTitles: [
      "A local’s guide to a perfect Charleston weekend",
      "What is on the table this season at Juniper Kitchen",
      "A thoughtful setting for your next private dinner",
    ],
  },
};

export const demoList: Demo[] = Object.values(demos);

export function getServiceBySlug(demo: Demo, slug: string): ServiceDetail | undefined {
  return demo.services.find((s) => s.slug === slug);
}

export function getInsightBySlug(demo: Demo, slug: string): InsightDetail | undefined {
  return demo.insights.find((i) => i.slug === slug);
}
