export type LayoutArchetype = "pipeline" | "operations" | "hierarchy" | "ledger";

export type StageColumn = {
  stage: string;
  color: string;
  cards: { title: string; subtitle: string; meta: string; value?: string }[];
};

export type StatusTile = {
  code: string;
  label: string;
  detail: string;
  state: "Active" | "Ready" | "Pending" | "Alert";
};

export type SoftwareProfile = {
  archetype: LayoutArchetype;
  idealFor: string;
  businessValue: string;
  useCases: { title: string; desc: string }[];
  widgetTitle: string;
  widgetSubtitle: string;
  stages?: StageColumn[];
  tiles?: StatusTile[];
  steps?: { label: string; detail: string; state: "done" | "active" | "pending" }[];
  treeNodes?: { id: string; name: string; role: string; metric: string; children?: { name: string; role: string; metric: string }[] }[];
};

export const softwareProfiles: Record<string, SoftwareProfile> = {
  erp: {
    archetype: "ledger",
    idealFor: "Manufacturers, Distributors & Multi-Branch Enterprises",
    businessValue: "Unifies procurement, warehouse stock, sales orders, and finance into one source of truth — eliminating spreadsheets and manual reconciliation.",
    useCases: [
      { title: "Automated Procurement", desc: "Convert low-stock alerts directly into vendor purchase orders with multi-level approvals." },
      { title: "Multi-Warehouse Stock", desc: "Track raw materials, finished goods, and batch transfers across plants in real time." },
      { title: "Order-to-Cash Sync", desc: "Link sales orders, dispatch slips, invoicing, and payment tracking seamlessly." },
      { title: "Executive Cost Control", desc: "Monitor live margin, OpEx vs revenue, and department budget utilization." },
    ],
    widgetTitle: "Live Procure-to-Pay Workflow",
    widgetSubtitle: "Current batch PO-8821 lifecycle status",
    steps: [
      { label: "Requisition", detail: "420 ALU sheets requested", state: "done" },
      { label: "PO Approved", detail: "Finance sign-off complete", state: "done" },
      { label: "In Transit", detail: "Apex Steel shipment en route", state: "active" },
      { label: "GRN & Quality", detail: "Pending dock inspection", state: "pending" },
      { label: "Ledger Post", detail: "Auto-sync AP invoice", state: "pending" },
    ],
  },
  crm: {
    archetype: "pipeline",
    idealFor: "Sales Teams, B2B Agencies, SaaS & Service Businesses",
    businessValue: "Stops leads from slipping through the cracks by organizing every prospect, deal stage, call reminder, and revenue forecast in one visual pipeline.",
    useCases: [
      { title: "Lead Capture & Scoring", desc: "Automatically capture website/ad leads and rank hot buyers by engagement score." },
      { title: "Visual Deal Pipeline", desc: "Track opportunities from discovery through negotiation and signed contracts." },
      { title: "Follow-Up Automation", desc: "Never miss a call, quote reminder, or renewal check-in with scheduled activities." },
      { title: "Sales Quota Visibility", desc: "Compare rep attainment, win rates, and sales cycle length live." },
    ],
    widgetTitle: "Interactive Deal Pipeline Board",
    widgetSubtitle: "Active B2B opportunities by sales stage",
    stages: [
      {
        stage: "Discovery",
        color: "#f59e0b",
        cards: [
          { title: "Atelier Mode", subtitle: "Custom API Integration", meta: "Priya Nair", value: "$29,000" },
          { title: "Beacon Health", subtitle: "Patient Portal Add-on", meta: "Ethan Ross", value: "$16,500" },
        ],
      },
      {
        stage: "Proposal Sent",
        color: "#ea580c",
        cards: [
          { title: "Solaris Grid", subtitle: "Multi-Region Rollout", meta: "Maya Lin", value: "$76,000" },
          { title: "Orbit Retail", subtitle: "POS CRM Sync", meta: "Lucas Gray", value: "$22,000" },
        ],
      },
      {
        stage: "Negotiation",
        color: "#6366f1",
        cards: [
          { title: "CloudPeak SaaS", subtitle: "Annual Enterprise License", meta: "Maya Lin", value: "$48,000" },
        ],
      },
      {
        stage: "Closed Won",
        color: "#10b981",
        cards: [
          { title: "FinEdge Labs", subtitle: "Starter Team Upgrade", meta: "Ethan Ross", value: "$18,500" },
        ],
      },
    ],
  },
  hrms: {
    archetype: "hierarchy",
    idealFor: "Growing Companies, Corporate HR Teams & Remote Organizations",
    businessValue: "Centralizes employee lifecycle management from hiring and onboarding to daily attendance, leave approvals, and performance reviews.",
    useCases: [
      { title: "Digital Employee Records", desc: "Store contracts, roles, departments, and join dates in a searchable directory." },
      { title: "Attendance & Shifts", desc: "Monitor check-ins, remote status, late marks, and overtime across teams." },
      { title: "Self-Service Leave Flow", desc: "Employees request PTO or sick leave with one-click manager approval." },
      { title: "Hiring & Onboarding", desc: "Track open job requisitions, applicant pipelines, and interview stages." },
    ],
    widgetTitle: "Organization Department Structure",
    widgetSubtitle: "Leadership reporting lines & live team headcount",
    treeNodes: [
      {
        id: "hr-root",
        name: "Keiko Tanaka",
        role: "VP People & Operations",
        metric: "248 staff",
        children: [
          { name: "Sophia Patel", role: "Engineering Lead", metric: "92 devs" },
          { name: "Daniel Carter", role: "Sales Director", metric: "54 reps" },
          { name: "Amira Hassan", role: "Design Head", metric: "28 designers" },
          { name: "Liam O'Connor", role: "Finance Lead", metric: "28 analysts" },
        ],
      },
    ],
  },
  "project-task": {
    archetype: "pipeline",
    idealFor: "Software Teams, Digital Agencies, Consultants & Product Squads",
    businessValue: "Delivers projects on schedule with clear sprint boards, task ownership, story-point velocity tracking, and milestone visibility.",
    useCases: [
      { title: "Agile Sprint Planning", desc: "Break roadmaps into manageable 2-week sprints with point commitments." },
      { title: "Task & Priority Board", desc: "Assign owners, set High/Medium/Low priority, and track review blockers." },
      { title: "Milestone Tracking", desc: "Keep clients and executives aligned on release gates and target dates." },
      { title: "Velocity Analytics", desc: "Spot team capacity trends before deadlines slip." },
    ],
    widgetTitle: "Sprint 28 · Kanban Task Board",
    widgetSubtitle: "Live ticket movement across delivery columns",
    stages: [
      {
        stage: "Backlog / Todo",
        color: "#64748b",
        cards: [
          { title: "FLW-404", subtitle: "Webhook Dead Letter Queue", meta: "Ben Walsh", value: "8 pts" },
        ],
      },
      {
        stage: "In Progress",
        color: "#8b5cf6",
        cards: [
          { title: "FLW-402", subtitle: "Kanban Drag Optimization", meta: "Nina Roy", value: "3 pts" },
          { title: "FLW-407", subtitle: "CSV Bulk Task Importer", meta: "Alex Chen", value: "5 pts" },
        ],
      },
      {
        stage: "In Review",
        color: "#06b6d4",
        cards: [
          { title: "FLW-401", subtitle: "OAuth2 Token Refresh Flow", meta: "Alex Chen", value: "5 pts" },
        ],
      },
      {
        stage: "Done",
        color: "#22c55e",
        cards: [
          { title: "FLW-403", subtitle: "Dark Mode Elevation Tokens", meta: "Samira Ali", value: "2 pts" },
        ],
      },
    ],
  },
  "document-workflow": {
    archetype: "ledger",
    idealFor: "Legal Firms, Compliance Teams, Enterprises & ISO Organizations",
    businessValue: "Eliminates lost files and slow email approvals by enforcing version control, structured sign-off routing, and audit-ready logs.",
    useCases: [
      { title: "Version-Controlled Vault", desc: "Keep every contract, SOP, and policy indexed with instant revision history." },
      { title: "Multi-Step Approvals", desc: "Route NDAs and budgets automatically to the right approvers with SLA tracking." },
      { title: "Compliance Audit Trail", desc: "Record every signature, download, and permission change for ISO/SOC2 audits." },
      { title: "Reusable Templates", desc: "Standardize recurring business agreements and internal checklists." },
    ],
    widgetTitle: "Active Approval Routing Chain",
    widgetSubtitle: "Document DOC-904 · Master Services Agreement 2027",
    steps: [
      { label: "Draft Created", detail: "Uploaded by Legal Ops", state: "done" },
      { label: "Dept Review", detail: "Finance terms verified", state: "done" },
      { label: "General Counsel", detail: "Awaiting e-signature", state: "active" },
      { label: "Client Sign-off", detail: "Queued after counsel", state: "pending" },
      { label: "Archive & Lock", detail: "Immutable vault storage", state: "pending" },
    ],
  },
  mlm: {
    archetype: "hierarchy",
    idealFor: "Direct Selling Brands, Wellness Networks & Affiliate Distributors",
    businessValue: "Automates complex multi-level genealogy trees, binary/unilevel commission calculations, rank qualifications, and instant e-wallet payouts.",
    useCases: [
      { title: "Visual Genealogy Tree", desc: "View sponsor lines, left/right binary legs, and active group BV/PV." },
      { title: "Automated Bonus Engine", desc: "Calculate direct, matching, binary pair, and rank rewards without errors." },
      { title: "E-Wallet & Withdrawals", desc: "Distributors track live earnings and request verified bank/USDT payouts." },
      { title: "Rank Advancement Rules", desc: "Motivate teams with clear volume milestones and transparent rewards." },
    ],
    widgetTitle: "Binary Network Genealogy Preview",
    widgetSubtitle: "Top sponsor tree with live Group BV volume",
    treeNodes: [
      {
        id: "mlm-root",
        name: "Vikram Malhotra (NX-1001)",
        role: "Diamond Rank",
        metric: "$284K BV",
        children: [
          { name: "Elena Novak", role: "Left Leg · Platinum", metric: "$112.5K BV" },
          { name: "Marcus Reed", role: "Right Leg · Gold", metric: "$48.2K BV" },
          { name: "Sara Kim", role: "Left Sub · Silver", metric: "$19.4K BV" },
          { name: "Priya Desai", role: "Right Sub · Silver", metric: "$14.8K BV" },
        ],
      },
    ],
  },
  "affiliate-referral": {
    archetype: "pipeline",
    idealFor: "E-commerce Brands, SaaS Companies, Course Creators & Influencers",
    businessValue: "Turns customers, bloggers, and creators into a performance-driven sales channel with unique tracking links, coupons, and automated payouts.",
    useCases: [
      { title: "Unique Links & Coupons", desc: "Generate trackable URLs and discount codes for every partner campaign." },
      { title: "Real-Time Attribution", desc: "Track clicks, signups, and verified orders with fraud screening." },
      { title: "Tiered Commission Rates", desc: "Reward VIP creators with higher percentages (15% / 20% / 25%)." },
      { title: "Batch Partner Payouts", desc: "Settle monthly commissions via Wise, PayPal, or bank transfer." },
    ],
    widgetTitle: "Partner Conversion Funnel",
    widgetSubtitle: "Live creator campaign pipeline",
    stages: [
      {
        stage: "Applications",
        color: "#8b5cf6",
        cards: [{ title: "Lina Creates", subtitle: "TikTok · 420K followers", meta: "15% tier" }],
      },
      {
        stage: "Active Campaigns",
        color: "#db2777",
        cards: [
          { title: "NY2027 Promo", subtitle: "18,420 link clicks", meta: "912 orders", value: "$64,200" },
          { title: "CREATOR20", subtitle: "8,940 link clicks", meta: "410 orders", value: "$38,900" },
        ],
      },
      {
        stage: "Verified Payout",
        color: "#10b981",
        cards: [{ title: "TechDaily Reviews", subtitle: "Wise settlement", meta: "Dec 28", value: "$12,800" }],
      },
    ],
  },
  "accounting-billing": {
    archetype: "ledger",
    idealFor: "SMEs, Finance Departments, Accountants & Service Agencies",
    businessValue: "Gives business owners instant clarity into cashflow, unpaid invoices, operating expenses, tax liabilities, and true net profit margins.",
    useCases: [
      { title: "GST / Tax-Ready Invoicing", desc: "Issue branded invoices, track aging balances, and chase overdue bills." },
      { title: "Expense Management", desc: "Categorize vendor bills, cloud SaaS renewals, and staff reimbursements." },
      { title: "Double-Entry Ledger", desc: "Maintain balanced assets, liabilities, income, and expense journals." },
      { title: "Profit & Loss Reporting", desc: "Compare monthly gross income against expenses for smarter decisions." },
    ],
    widgetTitle: "Monthly Close & Reconciliation Checklist",
    widgetSubtitle: "December 2026 accounting cycle status",
    steps: [
      { label: "Invoices Issued", detail: "14 client bills sent", state: "done" },
      { label: "Bank Feed Sync", detail: "All entries matched", state: "done" },
      { label: "AP Bills Review", detail: "1 travel bill pending", state: "active" },
      { label: "GST / Tax Calc", detail: "$14.2K reserve queued", state: "pending" },
      { label: "P&L Lock", detail: "Close period Dec 31", state: "pending" },
    ],
  },
  "payroll-commission": {
    archetype: "ledger",
    idealFor: "Businesses with Salaried Staff, Sales Teams & Field Agents",
    businessValue: "Eliminates payday stress by automating salary runs, variable sales commissions, tax withholdings, and digital payslip delivery.",
    useCases: [
      { title: "One-Click Pay Runs", desc: "Process monthly or bi-weekly payroll batches for 100s of employees." },
      { title: "Sales Commission Rules", desc: "Calculate quota attainment, tiered payouts, and Q4 accelerators automatically." },
      { title: "Tax & Benefits Deduction", desc: "Handle income tax, retirement matches, and insurance with precision." },
      { title: "Digital Payslips", desc: "Generate and deliver itemized payslips directly to employees." },
    ],
    widgetTitle: "December 2026 Payroll Execution Stepper",
    widgetSubtitle: "112 employees · $384,200 gross batch",
    steps: [
      { label: "Attendance Lock", detail: "110 / 112 approved", state: "done" },
      { label: "Commissions", detail: "$62.8K verified", state: "done" },
      { label: "Tax Withholding", detail: "$94.2K calculated", state: "active" },
      { label: "Bank File Export", detail: "Direct deposit ready", state: "pending" },
      { label: "Send Payslips", detail: "Auto-email on Dec 31", state: "pending" },
    ],
  },
  "marketing-automation": {
    archetype: "pipeline",
    idealFor: "D2C Brands, Growth Marketers, Agencies & SaaS Teams",
    businessValue: "Automates customer outreach across Email, SMS, and WhatsApp — recovering abandoned carts, nurturing leads, and proving campaign ROI.",
    useCases: [
      { title: "Omnichannel Campaigns", desc: "Launch targeted broadcasts via Email, SMS, WhatsApp, and Push." },
      { title: "Behavior-Based Drips", desc: "Trigger welcome series, cart recovery, and win-back flows automatically." },
      { title: "Dynamic Segmentation", desc: "Group contacts by LTV, purchase history, or 60-day inactivity." },
      { title: "ROI Attribution", desc: "Measure open rates, clicks, and actual revenue earned per campaign." },
    ],
    widgetTitle: "Customer Journey Automation Stages",
    widgetSubtitle: "Live engagement flows converting traffic into revenue",
    stages: [
      {
        stage: "Triggered",
        color: "#fb923c",
        cards: [{ title: "Cart Recovery Flow", subtitle: "Abandoned > 1 hour", meta: "890 users" }],
      },
      {
        stage: "In Sequence",
        color: "#e11d48",
        cards: [
          { title: "Welcome Series (5-step)", subtitle: "64% open rate", meta: "3,420 users" },
          { title: "VIP Early Access SMS", subtitle: "88% open rate", meta: "8,400 sent" },
        ],
      },
      {
        stage: "Converted",
        color: "#2dd4bf",
        cards: [{ title: "Winter Flash Sale", subtitle: "Email broadcast", meta: "41% open", value: "$96K rev" }],
      },
    ],
  },
  "school-college": {
    archetype: "hierarchy",
    idealFor: "Schools, Colleges, Coaching Institutes & Training Academies",
    businessValue: "Digitizes campus administration — connecting admissions, student attendance, exam timetables, faculty rosters, and online fee collection.",
    useCases: [
      { title: "Student Information System", desc: "Manage roll numbers, academic programs, guardians, and honor rolls." },
      { title: "Attendance & Timetables", desc: "Track daily classroom attendance and schedule exams effortlessly." },
      { title: "Online Fee Collection", desc: "Automate tuition receipts, scholarship waivers, and overdue reminders." },
      { title: "Faculty & Campus Ops", desc: "Oversee teaching loads, hostel occupancy, library, and bus routes." },
    ],
    widgetTitle: "Academic Faculty & Department Tree",
    widgetSubtitle: "2,840 enrolled students across 5 faculties",
    treeNodes: [
      {
        id: "edu-root",
        name: "EduSphere Main Campus",
        role: "Academic Year 2026–27",
        metric: "2,840 students",
        children: [
          { name: "Science & Physics", role: "Dr. R. Sen", metric: "780 students" },
          { name: "Computer Science", role: "Dr. Alan Brooks", metric: "640 students" },
          { name: "Commerce & Finance", role: "Prof. Meera Iyer", metric: "520 students" },
          { name: "Arts & Economics", role: "Prof. L. Nair", metric: "490 students" },
        ],
      },
    ],
  },
  "hospital-clinic": {
    archetype: "operations",
    idealFor: "Hospitals, Multi-Specialty Clinics, Diagnostic Centers & Dental Practices",
    businessValue: "Streamlines patient flow from appointment booking and doctor consultations to ward bed management, lab orders, and billing.",
    useCases: [
      { title: "Patient EMR & Queue", desc: "Keep medical record numbers (MRN), doctors, and visit history organized." },
      { title: "OPD & Telehealth Slots", desc: "Reduce waiting room delays with real-time slot scheduling." },
      { title: "Live Ward & ICU Status", desc: "Monitor occupied vs available beds across every floor instantly." },
      { title: "Lab & Diagnostic Sync", desc: "Track pathology panels and MRI turnaround times." },
    ],
    widgetTitle: "Live Ward & Suite Status Board",
    widgetSubtitle: "Click any room/bed tile to cycle operational status",
    tiles: [
      { code: "ICU-01", label: "Cardiac Care", detail: "R. Hayes · Dr. Lin", state: "Active" },
      { code: "ICU-02", label: "Critical Care", detail: "Sanitized & ready", state: "Ready" },
      { code: "OPD-01", label: "General OPD", detail: "N. Benali · 10:30 AM", state: "Pending" },
      { code: "OPD-02", label: "Pediatrics", detail: "Available walk-in", state: "Ready" },
      { code: "OR-02", label: "Ortho Surgery", detail: "Dr. Sarah Bell", state: "Alert" },
      { code: "LAB-01", label: "Pathology", detail: "12 panels running", state: "Active" },
    ],
  },
  "real-estate": {
    archetype: "pipeline",
    idealFor: "Real Estate Developers, Property Agencies, Brokers & Landlords",
    businessValue: "Helps agents close property deals faster while keeping buyer site visits, rental leases, tenant renewals, and commissions organized.",
    useCases: [
      { title: "Property Listing Catalog", desc: "Showcase apartments, villas, penthouses, and commercial offices." },
      { title: "Buyer Site Visit Tracker", desc: "Schedule broker tours and record client feedback immediately." },
      { title: "Lease & Rent Management", desc: "Monitor monthly rent collections and upcoming renewal deadlines." },
      { title: "Broker Performance", desc: "Compare closed sales volume and commission targets per agent." },
    ],
    widgetTitle: "Property Transaction Pipeline",
    widgetSubtitle: "Listings moving from inquiry to closing",
    stages: [
      {
        stage: "Available",
        color: "#0f766e",
        cards: [
          { title: "Oakwood Villa", subtitle: "4BHK Courtyard", meta: "David Chen", value: "$980K" },
          { title: "Midtown Office 3F", subtitle: "Commercial Glass", meta: "Karan Gill", value: "$2.1M" },
        ],
      },
      {
        stage: "Site Visits",
        color: "#a16207",
        cards: [{ title: "Garden Residences 4B", subtitle: "Tour scheduled Dec 30", meta: "Sophie Laurent", value: "$3.4K/mo" }],
      },
      {
        stage: "Under Offer",
        color: "#c2410c",
        cards: [{ title: "Skyline Penthouse", subtitle: "Arthur Pendelton", meta: "Elena Morales", value: "$1.45M" }],
      },
    ],
  },
  restaurant: {
    archetype: "operations",
    idealFor: "Restaurants, Cafes, Cloud Kitchens, Bistros & Fine Dining",
    businessValue: "Accelerates table turnover and kitchen output by uniting live floor seating, POS tickets, KOT kitchen queues, menu pricing, and reservations.",
    useCases: [
      { title: "Live Floor & Table Grid", desc: "See which tables are occupied, reserved, or ready to seat at a glance." },
      { title: "Kitchen Order Tickets", desc: "Sync dine-in, takeaway, and delivery tickets straight to the kitchen." },
      { title: "Menu & Stock Control", desc: "Update dish prices and mark sold-out items instantly." },
      { title: "Guest Reservations", desc: "Handle peak dinner party bookings and special seating zones." },
    ],
    widgetTitle: "Live Floor & Table Status Grid",
    widgetSubtitle: "Click any table tile to toggle Free / Occupied / Reserved",
    tiles: [
      { code: "T-01", label: "Main · 2 seats", detail: "Available", state: "Ready" },
      { code: "T-04", label: "Main · 4 seats", detail: "KOT-312 · $94", state: "Active" },
      { code: "T-06", label: "Patio · 4 seats", detail: "D. Brooks · 7:30 PM", state: "Pending" },
      { code: "T-08", label: "Patio · 2 seats", detail: "Clean & ready", state: "Ready" },
      { code: "T-11", label: "Main · 6 seats", detail: "KOT-314 · $168", state: "Active" },
      { code: "T-12", label: "Rooftop · 6 seats", detail: "VIP Reserved", state: "Alert" },
    ],
  },
  hotel: {
    archetype: "operations",
    idealFor: "Boutique Hotels, Resorts, Serviced Apartments & Hospitality Chains",
    businessValue: "Maximizes occupancy and guest satisfaction with unified room inventory, booking management, housekeeping coordination, and VIP guest profiles.",
    useCases: [
      { title: "Front-Desk Reservations", desc: "Track check-ins, check-outs, rates, and direct vs OTA bookings." },
      { title: "Room Readiness Board", desc: "Coordinate occupied, ready, cleaning, and maintenance suites live." },
      { title: "Housekeeping Dispatch", desc: "Assign attendants with VIP priorities and supervisor sign-off." },
      { title: "Loyalty Guest Profiles", desc: "Track repeat stays and lifetime spend to deliver personal hospitality." },
    ],
    widgetTitle: "Live Room & Suite Rack",
    widgetSubtitle: "Click any room tile to update housekeeping/occupancy status",
    tiles: [
      { code: "304", label: "Deluxe King", detail: "$215 · Inspected", state: "Ready" },
      { code: "408", label: "Garden Suite", detail: "Check-in 2:00 PM", state: "Pending" },
      { code: "502", label: "Junior Suite", detail: "Cleaning · Maria S.", state: "Alert" },
      { code: "612", label: "Executive King", detail: "M. Chen · Checkout", state: "Pending" },
      { code: "801", label: "Skyline Villa", detail: "Available tonight", state: "Ready" },
      { code: "901", label: "Penthouse", detail: "J. Vance · VIP", state: "Active" },
    ],
  },
  construction: {
    archetype: "ledger",
    idealFor: "General Contractors, Civil Engineers, Builders & Infrastructure Firms",
    businessValue: "Keeps active job sites on budget and incident-free by tracking materials, subcontractors, progress milestones, and safety inspections.",
    useCases: [
      { title: "Job Site Progress", desc: "Monitor completion percentage and earned value across all sites." },
      { title: "Material Deliveries", desc: "Track steel, concrete, and timber quantities from PO to site gate." },
      { title: "Subcontractor Control", desc: "Manage electrical, plumbing, and structural crews and milestones." },
      { title: "Safety Compliance Logs", desc: "Digitize daily toolbox talks, PPE audits, and inspection sign-offs." },
    ],
    widgetTitle: "Harborview Tower Phase II · Build Milestones",
    widgetSubtitle: "Superintendent: Mike Dawson · 92% overall completion",
    steps: [
      { label: "Foundation", detail: "Concrete M40 cured", state: "done" },
      { label: "Steel Frame", detail: "Inspection passed", state: "done" },
      { label: "MEP Rough-In", detail: "HVAC & wiring 82%", state: "active" },
      { label: "Interior Finish", detail: "Scheduled Jan 15", state: "pending" },
      { label: "Handover", detail: "Final city audit", state: "pending" },
    ],
  },
  pharmacy: {
    archetype: "operations",
    idealFor: "Retail Pharmacies, Hospital Dispensaries & Chemist Chains",
    businessValue: "Prevents medicine stockouts and expiry losses while speeding up prescription dispensing, batch tracking, and distributor reorders.",
    useCases: [
      { title: "Rx Dispensing Queue", desc: "Verify doctor prescriptions, track insurance e-claims, and mark ready." },
      { title: "Batch & Expiry Watch", desc: "Flag medicines expiring within 30 days before they become losses." },
      { title: "Low-Stock Auto Reorder", desc: "Alert pharmacists on critical meds and trigger wholesale orders." },
      { title: "Cold-Chain Monitoring", desc: "Log 2°C–8°C compliance for insulin and biologics." },
    ],
    widgetTitle: "Live Counter & Batch Alert Board",
    widgetSubtitle: "Click a counter or alert tile to update dispensing state",
    tiles: [
      { code: "RX-7721", label: "Atorvastatin 20mg", detail: "M. Keller · Paid", state: "Ready" },
      { code: "RX-7722", label: "Amoxicillin 500mg", detail: "L. Nassar · Pickup", state: "Pending" },
      { code: "RX-7723", label: "Insulin Pen", detail: "O. Price · Verifying", state: "Active" },
      { code: "BT-404", label: "Cefixime Syrup", detail: "Expires Jan 18", state: "Alert" },
      { code: "BT-911", label: "Azithromycin", detail: "18 left · Reorder", state: "Alert" },
      { code: "COLD-1", label: "Vaccine Fridge", detail: "4.1°C · Verified", state: "Ready" },
    ],
  },
  "ecommerce-marketplace": {
    archetype: "ledger",
    idealFor: "Online Retailers, D2C Aggregators & Multi-Vendor Marketplaces",
    businessValue: "Powers multi-seller storefronts with centralized order fulfillment, vendor onboarding, catalog moderation, and automated commission payouts.",
    useCases: [
      { title: "Multi-Vendor Orders", desc: "Coordinate customer shipments across dozens of independent sellers." },
      { title: "Seller Onboarding", desc: "Verify vendor storefronts, monitor SLAs, and manage take rates." },
      { title: "Catalog & Stock Control", desc: "Approve SKUs, catch low inventory, and moderate product listings." },
      { title: "Automated Payouts", desc: "Deduct platform commissions and settle net payouts weekly." },
    ],
    widgetTitle: "Marketplace Order Fulfillment Flow",
    widgetSubtitle: "Order MK-9012 · Nordic Audio Studio Headphones",
    steps: [
      { label: "Order Placed", detail: "Paid $249 via Stripe", state: "done" },
      { label: "Vendor Accepted", detail: "Nordic Audio packed", state: "done" },
      { label: "In Transit", detail: "FedEx tracking active", state: "active" },
      { label: "Delivered", detail: "ETA tomorrow 4 PM", state: "pending" },
      { label: "Vendor Payout", detail: "12.5% fee deducted", state: "pending" },
    ],
  },
  "logistics-fleet": {
    archetype: "ledger",
    idealFor: "Transport Companies, 3PL Providers, Couriers & Fleet Operators",
    businessValue: "Cuts fuel waste and missed deliveries by unifying live shipment tracking, vehicle maintenance logs, driver safety scores, and route SLAs.",
    useCases: [
      { title: "Shipment Dispatch", desc: "Assign loads, track active corridors, and monitor delivery ETAs." },
      { title: "Fleet Maintenance", desc: "Schedule oil, tire, and compliance checks before breakdowns happen." },
      { title: "Driver Roster & Safety", desc: "Track CDL status, monthly trip counts, and safety ratings." },
      { title: "Fuel Cost Control", desc: "Log gallons, MPG efficiency, and verify fuel card receipts." },
    ],
    widgetTitle: "Live Freight Corridor Tracker",
    widgetSubtitle: "Load SHP-8841 · Chicago → Denver (Ray Morales · TRK-14)",
    steps: [
      { label: "Dispatched", detail: "Chicago Yard · 06:15 AM", state: "done" },
      { label: "Hub Scan", detail: "Des Moines Checkpoint", state: "done" },
      { label: "En Route I-80", detail: "On time · 540 mi left", state: "active" },
      { label: "Denver Dock", detail: "ETA Dec 30 · 09:00 AM", state: "pending" },
      { label: "POD Signed", detail: "Auto-invoice shipper", state: "pending" },
    ],
  },
  "membership-subscription": {
    archetype: "ledger",
    idealFor: "SaaS Products, Gyms, Clubs, Media Platforms & Recurring Services",
    businessValue: "Protects recurring revenue by tracking MRR growth, active plan tiers, failed payment retries (dunning), coupons, and subscriber churn.",
    useCases: [
      { title: "Recurring Billing Plans", desc: "Configure Starter, Pro, Team, and Enterprise monthly/annual tiers." },
      { title: "MRR & Churn Tracking", desc: "Watch Net Revenue Retention, upgrades, and cancellation trends live." },
      { title: "Renewal & Dunning Flow", desc: "Retry failed credit cards automatically to recover lost revenue." },
      { title: "Promotional Coupons", desc: "Launch discount codes like ANNUAL25 and measure redemptions." },
    ],
    widgetTitle: "Subscriber Renewal & Dunning Flow",
    widgetSubtitle: "Automated lifecycle preventing involuntary churn",
    steps: [
      { label: "Renewal Due", detail: "Pulse Studio · $249", state: "done" },
      { label: "Smart Retry #1", detail: "Card declined notice", state: "done" },
      { label: "Customer Email", detail: "Update-card link sent", state: "active" },
      { label: "Payment Cleared", detail: "Auto-restore access", state: "pending" },
      { label: "Receipt Sent", detail: "Cycle extended 30d", state: "pending" },
    ],
  },
};
