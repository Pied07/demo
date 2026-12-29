"use client";

import { useMemo, useState } from "react";

type ToolProps = {
  slug: string;
  currency: string;
  onAddRecord?: (moduleId: string, record: Record<string, string | number>) => void;
  onNotify: (msg: string) => void;
};

export const SOFTWARE_TOOL_LABELS: Record<string, { label: string; icon: string; title: string; subtitle: string }> = {
  erp: { label: "PO Estimator", icon: "⚡", title: "Purchase Order & Reorder Estimator", subtitle: "Calculate landed cost with GST/shipping and push directly to Purchase Orders." },
  crm: { label: "Lead Scorer", icon: "⚡", title: "Lead Scoring & Deal Forecast Simulator", subtitle: "Score buyer intent and forecast weighted revenue before creating a deal." },
  hrms: { label: "Leave Planner", icon: "⚡", title: "Leave Balance & Days Calculator", subtitle: "Calculate working leave days, verify balance, and submit straight to approvals." },
  "project-task": { label: "Sprint Mover", icon: "⚡", title: "Interactive Sprint Board Mover", subtitle: "Move live tasks across workflow stages and watch sprint velocity update." },
  "document-workflow": { label: "Approval Desk", icon: "⚡", title: "Document Sign-Off & Review Desk", subtitle: "Inspect pending approvals, add compliance notes, and approve or return." },
  mlm: { label: "Bonus Calc", icon: "⚡", title: "Binary Commission & Payout Calculator", subtitle: "Simulate Left/Right BV matching, carry-forward, and rank bonuses." },
  "affiliate-referral": { label: "Link Builder", icon: "⚡", title: "UTM Tracking Link & Payout Estimator", subtitle: "Generate copyable affiliate links and forecast monthly partner earnings." },
  "accounting-billing": { label: "Invoice Builder", icon: "⚡", title: "Live Invoice & Tax Builder", subtitle: "Add line items, discounts, and tax to create & post client invoices instantly." },
  "payroll-commission": { label: "Payslip Calc", icon: "⚡", title: "Salary & Commission Payslip Calculator", subtitle: "Compute gross pay, variable commission, tax deductions, and net take-home." },
  "marketing-automation": { label: "ROI Simulator", icon: "⚡", title: "Campaign Funnel & ROAS Simulator", subtitle: "Model audience open rates, clicks, conversions, and projected campaign profit." },
  "school-college": { label: "GPA & Fee Calc", icon: "⚡", title: "Academic GPA & Tuition Fee Calculator", subtitle: "Compute student GPA, letter grade, scholarship discount, and net payable fee." },
  "hospital-clinic": { label: "Triage Desk", icon: "⚡", title: "Patient Triage & Bed Priority Tool", subtitle: "Assess vitals to determine urgency level and recommended care unit." },
  "real-estate": { label: "EMI & Yield", icon: "⚡", title: "Mortgage EMI & Rental Yield Calculator", subtitle: "Evaluate monthly loan payments, total interest, and gross investment yield." },
  restaurant: { label: "POS Cart", icon: "⚡", title: "Interactive POS Order & KOT Builder", subtitle: "Tap dishes to build a live ticket and fire orders straight to Live Orders." },
  hotel: { label: "Tariff Calc", icon: "⚡", title: "Room Tariff & Booking Estimator", subtitle: "Calculate nights, room class, guest add-ons, and taxes — confirm directly." },
  construction: { label: "BOQ Estimator", icon: "⚡", title: "Concrete, Steel & Labor BOQ Estimator", subtitle: "Estimate cement bags, sand, rebar tonnage, and total build cost by area." },
  pharmacy: { label: "Rx Billing", icon: "⚡", title: "Quick Prescription Billing & Co-Pay", subtitle: "Price prescriptions with insurance coverage and dispense straight to queue." },
  "ecommerce-marketplace": { label: "Margin Calc", icon: "⚡", title: "Seller Profit & Marketplace Fee Calculator", subtitle: "Break down take rate, gateway fees, COGS, net margin, and vendor payout." },
  "logistics-fleet": { label: "Freight Quote", icon: "⚡", title: "Freight Route & Fuel Cost Estimator", subtitle: "Estimate fuel usage, driver cost, transit ETA, and recommended client quote." },
  "membership-subscription": { label: "MRR Simulator", icon: "⚡", title: "SaaS MRR, ARR & Churn Projector", subtitle: "Forecast 12-month recurring revenue growth, LTV, and retention impact." },
};

function StatBox({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div
      style={{
        padding: "12px 14px",
        borderRadius: "var(--sw-r-sm)",
        border: accent ? "1px solid var(--sw-accent)" : "1px solid var(--sw-line)",
        background: accent ? "var(--sw-accent-soft)" : "var(--sw-surface-alt)",
      }}
    >
      <div style={{ fontSize: 10.5, color: "var(--sw-muted)", fontWeight: 600, marginBottom: 3 }}>
        {label}
      </div>
      <div
        style={{
          fontFamily: "var(--sw-display)",
          fontSize: 20,
          fontWeight: 700,
          color: accent ? "var(--sw-accent)" : "var(--sw-ink)",
        }}
      >
        {value}
      </div>
    </div>
  );
}

export function SoftwareTool({ slug, currency, onAddRecord, onNotify }: ToolProps) {
  const meta = SOFTWARE_TOOL_LABELS[slug];
  if (!meta) return null;

  return (
    <section className="sw-panel" style={{ marginBottom: 18 }}>
      <div className="sw-panel-head">
        <div>
          <h2>
            {meta.icon} {meta.title}
          </h2>
          <p>{meta.subtitle}</p>
        </div>
        <span className="sw-brief-tag">Interactive Tool</span>
      </div>
      <ToolBody slug={slug} currency={currency} onAddRecord={onAddRecord} onNotify={onNotify} />
    </section>
  );
}

function ToolBody({ slug, currency, onAddRecord, onNotify }: ToolProps) {
  switch (slug) {
    case "erp": return <ErpTool c={currency} onAdd={onAddRecord} notify={onNotify} />;
    case "crm": return <CrmTool c={currency} onAdd={onAddRecord} notify={onNotify} />;
    case "hrms": return <HrmsTool onAdd={onAddRecord} notify={onNotify} />;
    case "project-task": return <ProjectTool notify={onNotify} />;
    case "document-workflow": return <DocTool notify={onNotify} />;
    case "mlm": return <MlmTool c={currency} />;
    case "affiliate-referral": return <AffiliateTool c={currency} notify={onNotify} />;
    case "accounting-billing": return <AccountingTool c={currency} onAdd={onAddRecord} notify={onNotify} />;
    case "payroll-commission": return <PayrollTool c={currency} />;
    case "marketing-automation": return <MarketingTool c={currency} />;
    case "school-college": return <SchoolTool c={currency} />;
    case "hospital-clinic": return <HospitalTool notify={onNotify} />;
    case "real-estate": return <RealEstateTool c={currency} />;
    case "restaurant": return <RestaurantTool c={currency} onAdd={onAddRecord} notify={onNotify} />;
    case "hotel": return <HotelTool c={currency} onAdd={onAddRecord} notify={onNotify} />;
    case "construction": return <ConstructionTool c={currency} />;
    case "pharmacy": return <PharmacyTool c={currency} onAdd={onAddRecord} notify={onNotify} />;
    case "ecommerce-marketplace": return <EcommerceTool c={currency} />;
    case "logistics-fleet": return <LogisticsTool c={currency} />;
    case "membership-subscription": return <SubscriptionTool c={currency} />;
    default: return null;
  }
}

/* 01. ERP */
function ErpTool({ c, onAdd, notify }: { c: string; onAdd?: ToolProps["onAddRecord"]; notify: (m: string) => void }) {
  const [vendor, setVendor] = useState("Apex Steel Corp");
  const [category, setCategory] = useState("Raw Materials");
  const [qty, setQty] = useState(120);
  const [unit, setUnit] = useState(42);
  const [tax, setTax] = useState(18);
  const [shipping, setShipping] = useState(350);
  const subtotal = qty * unit;
  const taxAmt = (subtotal * tax) / 100;
  const total = subtotal + taxAmt + shipping;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
        <div className="sw-field"><label>Vendor</label><input value={vendor} onChange={(e) => setVendor(e.target.value)} /></div>
        <div className="sw-field"><label>Category</label><select value={category} onChange={(e) => setCategory(e.target.value)}><option>Raw Materials</option><option>Packaging</option><option>Machinery</option><option>Electronics</option></select></div>
        <div className="sw-field"><label>Quantity</label><input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Unit Cost ({c})</label><input type="number" value={unit} onChange={(e) => setUnit(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Tax / GST (%)</label><input type="number" value={tax} onChange={(e) => setTax(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Freight ({c})</label><input type="number" value={shipping} onChange={(e) => setShipping(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Subtotal" value={`${c}${subtotal.toLocaleString()}`} />
        <StatBox label={`Tax (${tax}%)`} value={`${c}${Math.round(taxAmt).toLocaleString()}`} />
        <StatBox label="Landed / Unit" value={`${c}${qty ? (total / qty).toFixed(2) : "0"}`} />
        <StatBox label="Total PO Value" value={`${c}${Math.round(total).toLocaleString()}`} accent />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="button" className="sw-btn sw-btn-primary" onClick={() => {
          onAdd?.("po", { code: `PO-${Math.floor(8900 + Math.random() * 999)}`, vendor, category, date: new Date().toISOString().slice(0, 10), amount: Math.round(total), status: "Approved" });
          notify("Purchase Order pushed to Purchase Orders module!");
        }}>+ Create Purchase Order</button>
      </div>
    </div>
  );
}

/* 02. CRM */
function CrmTool({ c, onAdd, notify }: { c: string; onAdd?: ToolProps["onAddRecord"]; notify: (m: string) => void }) {
  const [account, setAccount] = useState("CloudPeak SaaS");
  const [value, setValue] = useState(45000);
  const [prob, setProb] = useState(65);
  const [budgetOk, setBudgetOk] = useState(true);
  const [dmMet, setDmMet] = useState(true);
  const [timeline, setTimeline] = useState(true);
  const score = Math.min(100, (budgetOk ? 35 : 0) + (dmMet ? 35 : 0) + (timeline ? 20 : 0) + Math.round(prob * 0.1));
  const weighted = Math.round((value * prob) / 100);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
        <div className="sw-field"><label>Account Name</label><input value={account} onChange={(e) => setAccount(e.target.value)} /></div>
        <div className="sw-field"><label>Deal Value ({c})</label><input type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Win Probability ({prob}%)</label><input type="range" min={5} max={100} value={prob} onChange={(e) => setProb(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: 12.5 }}>
        <label style={{ display: "inline-flex", gap: 6, alignItems: "center", cursor: "pointer" }}><input type="checkbox" checked={budgetOk} onChange={(e) => setBudgetOk(e.target.checked)} /> Budget Confirmed (+35)</label>
        <label style={{ display: "inline-flex", gap: 6, alignItems: "center", cursor: "pointer" }}><input type="checkbox" checked={dmMet} onChange={(e) => setDmMet(e.target.checked)} /> Decision Maker Met (+35)</label>
        <label style={{ display: "inline-flex", gap: 6, alignItems: "center", cursor: "pointer" }}><input type="checkbox" checked={timeline} onChange={(e) => setTimeline(e.target.checked)} /> Timeline &lt; 30 Days (+20)</label>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10 }}>
        <StatBox label="Lead Intent Score" value={`${score} / 100`} accent />
        <StatBox label="Rating" value={score >= 75 ? "Hot Lead 🔥" : score >= 45 ? "Warm Lead" : "Cold"} />
        <StatBox label="Weighted Forecast" value={`${c}${weighted.toLocaleString()}`} />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="button" className="sw-btn sw-btn-primary" onClick={() => {
          onAdd?.("deals", { deal: `Forecasted Deal (${score} pts)`, account, value, closeDate: new Date().toISOString().slice(0, 10), status: prob >= 70 ? "Negotiation" : "Proposal" });
          notify("Qualified deal added to Deal Pipeline!");
        }}>Convert to Deal →</button>
      </div>
    </div>
  );
}

/* 03. HRMS */
function HrmsTool({ onAdd, notify }: { onAdd?: ToolProps["onAddRecord"]; notify: (m: string) => void }) {
  const [name, setName] = useState("Sophia Patel");
  const [type, setType] = useState("Annual PTO");
  const [from, setFrom] = useState("2027-01-05");
  const [days, setDays] = useState(4);
  const balance = type === "Annual PTO" ? 14 : type === "Sick Leave" ? 8 : 5;
  const remaining = balance - days;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
        <div className="sw-field"><label>Employee</label><input value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="sw-field"><label>Leave Type</label><select value={type} onChange={(e) => setType(e.target.value)}><option>Annual PTO</option><option>Sick Leave</option><option>Parental</option></select></div>
        <div className="sw-field"><label>Start Date</label><input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></div>
        <div className="sw-field"><label>Requested Days</label><input type="number" min={1} max={30} value={days} onChange={(e) => setDays(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Current Balance" value={`${balance} days`} />
        <StatBox label="Requested" value={`${days} days`} />
        <StatBox label="Remaining After" value={`${remaining} days`} accent />
        <StatBox label="Eligibility" value={remaining >= 0 ? "Eligible ✓" : "Over Quota"} />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="button" className="sw-btn sw-btn-primary" onClick={() => {
          onAdd?.("leaves", { name, type, from, days, status: remaining >= 0 ? "Pending" : "Rejected" });
          notify("Leave request submitted to Leave Requests module!");
        }}>Submit Leave Request</button>
      </div>
    </div>
  );
}

/* 04. Project & Task */
function ProjectTool({ notify }: { notify: (m: string) => void }) {
  const [tasks, setTasks] = useState([
    { id: "FLW-401", title: "OAuth2 Token Refresh", pts: 5, status: "In Review" },
    { id: "FLW-402", title: "Kanban Drag Speed", pts: 3, status: "In Progress" },
    { id: "FLW-403", title: "Dark Mode Tokens", pts: 2, status: "Done" },
    { id: "FLW-404", title: "Webhook Retry Queue", pts: 8, status: "Todo" },
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<string | null>(null);
  const stages = ["Todo", "In Progress", "In Review", "Done"];
  const donePts = tasks.filter((t) => t.status === "Done").reduce((s, t) => s + t.pts, 0);
  const totalPts = tasks.reduce((s, t) => s + t.pts, 0);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <input className="sw-table-search" style={{ flex: 1, minWidth: 200 }} placeholder="Quick add sprint task..." value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
        <button type="button" className="sw-btn sw-btn-primary" onClick={() => {
          if (!newTitle.trim()) return;
          setTasks((prev) => [{ id: `FLW-${410 + prev.length}`, title: newTitle.trim(), pts: 3, status: "Todo" }, ...prev]);
          setNewTitle("");
          notify("Task added to Sprint 28!");
        }}>+ Add Task</button>
        <span className="sw-brief-tag">Completed: {donePts} / {totalPts} pts</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
        {stages.map((st) => (
          <div
            className={`sw-kan-col ${dragOver === st ? "drag-over" : ""}`}
            key={st}
            onDragOver={(e) => {
              e.preventDefault();
              if (dragOver !== st) setDragOver(st);
            }}
            onDragLeave={() => {
              if (dragOver === st) setDragOver(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragId) {
                setTasks((prev) => prev.map((x) => (x.id === dragId ? { ...x, status: st } : x)));
                notify(`${dragId} moved to ${st}`);
              }
              setDragId(null);
              setDragOver(null);
            }}
          >
            <div className="sw-kan-head"><span>{st}</span><span>{tasks.filter((t) => t.status === st).length}</span></div>
            {tasks.filter((t) => t.status === st).map((t) => (
              <div
                className={`sw-kan-card ${dragId === t.id ? "dragging" : ""}`}
                key={t.id}
                draggable
                onDragStart={(e) => {
                  setDragId(t.id);
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", t.id);
                }}
                onDragEnd={() => {
                  setDragId(null);
                  setDragOver(null);
                }}
              >
                <strong>{t.id}</strong>
                <p>{t.title}</p>
                <div className="sw-kan-foot">
                  <b>{t.pts} pts</b>
                  {st !== "Done" && (
                    <button type="button" className="sw-icon-btn" onClick={() => {
                      const next = stages[stages.indexOf(st) + 1];
                      setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, status: next } : x)));
                      notify(`${t.id} moved to ${next}`);
                    }}>Move →</button>
                  )}
                </div>
              </div>
            ))}
            {tasks.filter((t) => t.status === st).length === 0 && (
              <div style={{ fontSize: 11, color: "var(--sw-muted)", textAlign: "center", padding: "14px 6px", border: "1px dashed var(--sw-line)", borderRadius: "var(--sw-r-sm)" }}>
                Drop task here
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 05. Document & Workflow */
function DocTool({ notify }: { notify: (m: string) => void }) {
  const [items, setItems] = useState([
    { ref: "APR-311", title: "Vendor MSA · Apex Logistics", by: "J. Martin", status: "Pending" },
    { ref: "APR-313", title: "Security Exception Request", by: "M. Diaz", status: "Pending" },
    { ref: "APR-314", title: "Q1 Marketing Budget Sheet", by: "S. Verma", status: "Pending" },
  ]);
  const [note, setNote] = useState("");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <input className="sw-table-search" style={{ width: "100%" }} placeholder="Optional reviewer note / compliance remark..." value={note} onChange={(e) => setNote(e.target.value)} />
      {items.map((it) => (
        <div key={it.ref} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "12px 14px", borderRadius: "var(--sw-r-sm)", background: "var(--sw-surface-alt)", border: "1px solid var(--sw-line)" }}>
          <div>
            <strong>{it.ref} · {it.title}</strong>
            <div style={{ fontSize: 11.5, color: "var(--sw-muted)" }}>Submitted by {it.by} · Status: <b>{it.status}</b></div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button type="button" className="sw-btn sw-btn-primary" style={{ height: 30, fontSize: 11.5 }} onClick={() => {
              setItems((prev) => prev.map((x) => (x.ref === it.ref ? { ...x, status: "Approved" } : x)));
              notify(`${it.ref} approved${note ? ` ("${note}")` : ""}`);
            }}>Approve</button>
            <button type="button" className="sw-btn sw-btn-danger" style={{ height: 30, fontSize: 11.5 }} onClick={() => {
              setItems((prev) => prev.map((x) => (x.ref === it.ref ? { ...x, status: "Returned" } : x)));
              notify(`${it.ref} returned for revision`);
            }}>Return</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* 06. MLM */
function MlmTool({ c }: { c: string }) {
  const [left, setLeft] = useState(48000);
  const [right, setRight] = useState(32000);
  const [directs, setDirects] = useState(8);
  const [pairPct, setPairPct] = useState(10);
  const matched = Math.min(left, right);
  const carry = Math.abs(left - right);
  const binaryBonus = Math.round((matched * pairPct) / 100);
  const directBonus = directs * 125;
  const total = binaryBonus + directBonus;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
        <div className="sw-field"><label>Left Leg BV ({c})</label><input type="number" value={left} onChange={(e) => setLeft(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Right Leg BV ({c})</label><input type="number" value={right} onChange={(e) => setRight(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Direct Joins</label><input type="number" value={directs} onChange={(e) => setDirects(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Binary Match %</label><input type="number" value={pairPct} onChange={(e) => setPairPct(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Matched Volume" value={`${c}${matched.toLocaleString()}`} />
        <StatBox label="Carry-Forward BV" value={`${c}${carry.toLocaleString()}`} />
        <StatBox label="Binary + Direct" value={`${c}${binaryBonus.toLocaleString()} + ${c}${directBonus}`} />
        <StatBox label="Projected Payout" value={`${c}${total.toLocaleString()}`} accent />
      </div>
    </div>
  );
}

/* 07. Affiliate */
function AffiliateTool({ c, notify }: { c: string; notify: (m: string) => void }) {
  const [slug, setSlug] = useState("techdaily");
  const [campaign, setCampaign] = useState("winter-sale");
  const [clicks, setClicks] = useState(5000);
  const [conv, setConv] = useState(4.5);
  const [aov, setAov] = useState(120);
  const [rate, setRate] = useState(20);
  const link = `https://marsment.store/?ref=${slug}&utm_campaign=${campaign}`;
  const orders = Math.round((clicks * conv) / 100);
  const commission = Math.round((orders * aov * rate) / 100);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
        <div className="sw-field"><label>Partner Ref</label><input value={slug} onChange={(e) => setSlug(e.target.value)} /></div>
        <div className="sw-field"><label>Campaign Tag</label><input value={campaign} onChange={(e) => setCampaign(e.target.value)} /></div>
        <div className="sw-field"><label>Est. Clicks</label><input type="number" value={clicks} onChange={(e) => setClicks(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Conv %</label><input type="number" step="0.1" value={conv} onChange={(e) => setConv(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Avg Order ({c})</label><input type="number" value={aov} onChange={(e) => setAov(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Commission %</label><input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", padding: "10px 12px", borderRadius: "var(--sw-r-sm)", background: "var(--sw-surface-alt)", border: "1px solid var(--sw-line)" }}>
        <code style={{ flex: 1, fontSize: 12, wordBreak: "break-all" }}>{link}</code>
        <button type="button" className="sw-btn sw-btn-primary" style={{ height: 30, fontSize: 11.5 }} onClick={() => { navigator.clipboard?.writeText(link); notify("Tracking link copied!"); }}>Copy Link</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Est. Orders" value={orders.toLocaleString()} />
        <StatBox label="Gross Revenue" value={`${c}${(orders * aov).toLocaleString()}`} />
        <StatBox label="Partner Payout" value={`${c}${commission.toLocaleString()}`} accent />
      </div>
    </div>
  );
}

/* 08. Accounting */
function AccountingTool({ c, onAdd, notify }: { c: string; onAdd?: ToolProps["onAddRecord"]; notify: (m: string) => void }) {
  const [client, setClient] = useState("Northbridge Corp");
  const [lines, setLines] = useState([{ desc: "Platform Retainer", qty: 1, rate: 4200 }, { desc: "Custom API Setup", qty: 12, rate: 140 }]);
  const [tax, setTax] = useState(18);
  const sub = lines.reduce((s, l) => s + l.qty * l.rate, 0);
  const total = Math.round(sub + (sub * tax) / 100);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "2fr 1fr" }}>
        <div className="sw-field"><label>Bill To Client</label><input value={client} onChange={(e) => setClient(e.target.value)} /></div>
        <div className="sw-field"><label>Tax / GST %</label><input type="number" value={tax} onChange={(e) => setTax(Number(e.target.value))} /></div>
      </div>
      {lines.map((ln, i) => (
        <div key={i} className="sw-form-grid" style={{ gridTemplateColumns: "2fr 1fr 1fr auto", alignItems: "end" }}>
          <div className="sw-field"><label>Item #{i + 1}</label><input value={ln.desc} onChange={(e) => setLines((p) => p.map((x, idx) => (idx === i ? { ...x, desc: e.target.value } : x)))} /></div>
          <div className="sw-field"><label>Qty</label><input type="number" value={ln.qty} onChange={(e) => setLines((p) => p.map((x, idx) => (idx === i ? { ...x, qty: Number(e.target.value) } : x)))} /></div>
          <div className="sw-field"><label>Rate ({c})</label><input type="number" value={ln.rate} onChange={(e) => setLines((p) => p.map((x, idx) => (idx === i ? { ...x, rate: Number(e.target.value) } : x)))} /></div>
          <button type="button" className="sw-icon-btn del" style={{ height: 36 }} onClick={() => setLines((p) => p.filter((_, idx) => idx !== i))}>✕</button>
        </div>
      ))}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "space-between", alignItems: "center" }}>
        <button type="button" className="sw-btn" onClick={() => setLines((p) => [...p, { desc: "Consulting Service", qty: 1, rate: 500 }])}>+ Add Line</button>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 13 }}>Total: <strong>{c}{total.toLocaleString()}</strong></span>
          <button type="button" className="sw-btn sw-btn-primary" onClick={() => {
            onAdd?.("invoices", { number: `INV-${Math.floor(2100 + Math.random() * 800)}`, client, issued: new Date().toISOString().slice(0, 10), amount: total, status: "Sent" });
            notify("Invoice created and posted to Invoices!");
          }}>Post Invoice</button>
        </div>
      </div>
    </div>
  );
}

/* 09. Payroll */
function PayrollTool({ c }: { c: string }) {
  const [base, setBase] = useState(6800);
  const [sales, setSales] = useState(42000);
  const [commRate, setCommRate] = useState(8);
  const [taxPct, setTaxPct] = useState(18);
  const [retire, setRetire] = useState(4);
  const commission = Math.round((sales * commRate) / 100);
  const gross = base + commission;
  const deductions = Math.round((gross * (taxPct + retire)) / 100);
  const net = gross - deductions;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
        <div className="sw-field"><label>Base Salary ({c})</label><input type="number" value={base} onChange={(e) => setBase(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Sales Volume ({c})</label><input type="number" value={sales} onChange={(e) => setSales(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Commission %</label><input type="number" value={commRate} onChange={(e) => setCommRate(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Tax %</label><input type="number" value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} /></div>
        <div className="sw-field"><label>401(k) / PF %</label><input type="number" value={retire} onChange={(e) => setRetire(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Commission Earned" value={`${c}${commission.toLocaleString()}`} />
        <StatBox label="Gross Pay" value={`${c}${gross.toLocaleString()}`} />
        <StatBox label="Total Deductions" value={`−${c}${deductions.toLocaleString()}`} />
        <StatBox label="Net Take-Home" value={`${c}${net.toLocaleString()}`} accent />
      </div>
    </div>
  );
}

/* 10. Marketing */
function MarketingTool({ c }: { c: string }) {
  const [aud, setAud] = useState(25000);
  const [openPct, setOpenPct] = useState(38);
  const [ctr, setCtr] = useState(6);
  const [conv, setConv] = useState(8);
  const [aov, setAov] = useState(95);
  const [spend, setSpend] = useState(1800);
  const opens = Math.round((aud * openPct) / 100);
  const clicks = Math.round((opens * ctr) / 100);
  const orders = Math.round((clicks * conv) / 100);
  const rev = orders * aov;
  const roas = spend > 0 ? (rev / spend).toFixed(1) : "0";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))" }}>
        <div className="sw-field"><label>Audience Size</label><input type="number" value={aud} onChange={(e) => setAud(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Open Rate %</label><input type="number" value={openPct} onChange={(e) => setOpenPct(Number(e.target.value))} /></div>
        <div className="sw-field"><label>CTR %</label><input type="number" value={ctr} onChange={(e) => setCtr(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Conv %</label><input type="number" value={conv} onChange={(e) => setConv(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Avg Order ({c})</label><input type="number" value={aov} onChange={(e) => setAov(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Campaign Spend ({c})</label><input type="number" value={spend} onChange={(e) => setSpend(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))", gap: 10 }}>
        <StatBox label="Opens" value={opens.toLocaleString()} />
        <StatBox label="Clicks" value={clicks.toLocaleString()} />
        <StatBox label="Projected Orders" value={orders.toLocaleString()} />
        <StatBox label="Revenue" value={`${c}${rev.toLocaleString()}`} />
        <StatBox label="ROAS" value={`${roas}x`} accent />
      </div>
    </div>
  );
}

/* 11. School & College */
function SchoolTool({ c }: { c: string }) {
  const [m1, setM1] = useState(88);
  const [m2, setM2] = useState(92);
  const [m3, setM3] = useState(84);
  const [tuition, setTuition] = useState(4200);
  const avg = Math.round((m1 + m2 + m3) / 3);
  const gpa = ((avg / 100) * 4).toFixed(2);
  const scholarship = avg >= 90 ? 25 : avg >= 80 ? 15 : 0;
  const netFee = Math.round(tuition * (1 - scholarship / 100));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
        <div className="sw-field"><label>Math / Core (%)</label><input type="number" value={m1} onChange={(e) => setM1(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Science / Lab (%)</label><input type="number" value={m2} onChange={(e) => setM2(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Economics / Lit (%)</label><input type="number" value={m3} onChange={(e) => setM3(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Term Tuition ({c})</label><input type="number" value={tuition} onChange={(e) => setTuition(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Average Score" value={`${avg}%`} />
        <StatBox label="GPA (4.0)" value={gpa} accent />
        <StatBox label="Scholarship" value={`${scholarship}% off`} />
        <StatBox label="Net Fee Payable" value={`${c}${netFee.toLocaleString()}`} />
      </div>
    </div>
  );
}

/* 12. Hospital */
function HospitalTool({ notify }: { notify: (m: string) => void }) {
  const [spo2, setSpo2] = useState(96);
  const [hr, setHr] = useState(88);
  const [temp, setTemp] = useState(99.4);
  const priority = spo2 < 92 || hr > 125 || temp > 103 ? "CRITICAL · ICU" : spo2 < 95 || hr > 105 || temp > 101 ? "URGENT · ER Bay" : "STANDARD · OPD";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
        <div className="sw-field"><label>SpO2 Oxygen (%)</label><input type="number" value={spo2} onChange={(e) => setSpo2(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Heart Rate (BPM)</label><input type="number" value={hr} onChange={(e) => setHr(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Temperature (°F)</label><input type="number" step="0.1" value={temp} onChange={(e) => setTemp(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10 }}>
        <StatBox label="Triage Assessment" value={priority} accent />
        <StatBox label="Recommended Action" value={priority.startsWith("CRITICAL") ? "Immediate Doctor Alert" : priority.startsWith("URGENT") ? "Priority Nurse Intake" : "Standard Queue"} />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="button" className="sw-btn sw-btn-primary" onClick={() => notify(`Triage routed to: ${priority}`)}>Dispatch Triage Alert</button>
      </div>
    </div>
  );
}

/* 13. Real Estate */
function RealEstateTool({ c }: { c: string }) {
  const [price, setPrice] = useState(650000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.8);
  const [years, setYears] = useState(20);
  const [rent, setRent] = useState(3800);
  const loan = price * (1 - downPct / 100);
  const r = rate / 100 / 12;
  const n = years * 12;
  const emi = r > 0 ? Math.round((loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)) : Math.round(loan / n);
  const yieldPct = ((rent * 12) / Math.max(1, price) * 100).toFixed(2);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))" }}>
        <div className="sw-field"><label>Price ({c})</label><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Down Payment %</label><input type="number" value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Interest %</label><input type="number" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Tenure (Yrs)</label><input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Est. Rent/Mo ({c})</label><input type="number" value={rent} onChange={(e) => setRent(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Loan Amount" value={`${c}${Math.round(loan).toLocaleString()}`} />
        <StatBox label="Monthly EMI" value={`${c}${emi.toLocaleString()}`} accent />
        <StatBox label="Gross Rental Yield" value={`${yieldPct}% / yr`} />
      </div>
    </div>
  );
}

/* 14. Restaurant POS */
function RestaurantTool({ c, onAdd, notify }: { c: string; onAdd?: ToolProps["onAddRecord"]; notify: (m: string) => void }) {
  const menu = [
    { name: "Truffle Pasta", price: 28 },
    { name: "Woodfire Pizza", price: 22 },
    { name: "Steak Frites", price: 36 },
    { name: "Burrata Salad", price: 18 },
    { name: "Tiramisu", price: 12 },
    { name: "House Mocktail", price: 9 },
  ];
  const [table, setTable] = useState("Table 04");
  const [cart, setCart] = useState<Record<string, number>>({ "Truffle Pasta": 1, "House Mocktail": 2 });
  const sub = useMemo(() => menu.reduce((s, m) => s + (cart[m.name] ?? 0) * m.price, 0), [cart]);
  const total = Math.round(sub * 1.1);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))", gap: 8 }}>
        {menu.map((m) => (
          <button key={m.name} type="button" className="sw-tile" style={{ padding: "10px 12px" }} onClick={() => setCart((p) => ({ ...p, [m.name]: (p[m.name] ?? 0) + 1 }))}>
            <strong>{m.name}</strong>
            <small>{c}{m.price} {cart[m.name] ? `· Qty ${cart[m.name]}` : ""}</small>
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between", paddingTop: 6, borderTop: "1px solid var(--sw-line)" }}>
        <select style={{ height: 34, borderRadius: "var(--sw-r-sm)", border: "1px solid var(--sw-line)", background: "var(--sw-surface-alt)", color: "var(--sw-ink)", padding: "0 10px" }} value={table} onChange={(e) => setTable(e.target.value)}>
          <option>Table 04</option><option>Table 11</option><option>Delivery</option><option>Takeaway</option>
        </select>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button type="button" className="sw-btn" onClick={() => setCart({})}>Clear</button>
          <span style={{ fontSize: 13 }}>Total (incl. tax): <strong>{c}{total}</strong></span>
          <button type="button" className="sw-btn sw-btn-primary" onClick={() => {
            const summary = Object.entries(cart).filter(([, q]) => q > 0).map(([n, q]) => `${q}x ${n}`).join(", ") || "Custom Order";
            onAdd?.("orders", { ticket: `KOT-${Math.floor(320 + Math.random() * 600)}`, channel: table, items: summary, total, status: "Preparing" });
            notify(`Ticket fired to kitchen for ${table}!`);
          }}>Fire KOT →</button>
        </div>
      </div>
    </div>
  );
}

/* 15. Hotel */
function HotelTool({ c, onAdd, notify }: { c: string; onAdd?: ToolProps["onAddRecord"]; notify: (m: string) => void }) {
  const [guest, setGuest] = useState("Elena Vance");
  const [room, setRoom] = useState("Junior Suite 502");
  const [nights, setNights] = useState(3);
  const [breakfast, setBreakfast] = useState(true);
  const [spa, setSpa] = useState(false);
  const rate = room.includes("Penthouse") ? 820 : room.includes("Suite") ? 390 : 215;
  const extras = (breakfast ? 35 * nights : 0) + (spa ? 120 : 0);
  const total = Math.round((rate * nights + extras) * 1.12);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
        <div className="sw-field"><label>Guest Name</label><input value={guest} onChange={(e) => setGuest(e.target.value)} /></div>
        <div className="sw-field"><label>Room Class</label><select value={room} onChange={(e) => setRoom(e.target.value)}><option>Deluxe King 304</option><option>Junior Suite 502</option><option>Penthouse 901</option></select></div>
        <div className="sw-field"><label>Nights</label><input type="number" min={1} max={30} value={nights} onChange={(e) => setNights(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "flex", gap: 16, fontSize: 12.5 }}>
        <label style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={breakfast} onChange={(e) => setBreakfast(e.target.checked)} /> Breakfast Buffet (+{c}35/night)</label>
        <label style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><input type="checkbox" checked={spa} onChange={(e) => setSpa(e.target.checked)} /> Spa Access (+{c}120)</label>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Room Subtotal" value={`${c}${(rate * nights).toLocaleString()}`} />
        <StatBox label="Add-ons" value={`${c}${extras}`} />
        <StatBox label="Grand Total (12% tax)" value={`${c}${total.toLocaleString()}`} accent />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="button" className="sw-btn sw-btn-primary" onClick={() => {
          onAdd?.("bookings", { ref: `BK-${Math.floor(5500 + Math.random() * 400)}`, guest, room, checkIn: new Date().toISOString().slice(0, 10), total, status: "Confirmed" });
          notify(`Booking confirmed for ${guest}!`);
        }}>Confirm Booking</button>
      </div>
    </div>
  );
}

/* 16. Construction */
function ConstructionTool({ c }: { c: string }) {
  const [area, setArea] = useState(1200);
  const [rate, setRate] = useState(145);
  const cementBags = Math.round(area * 0.4);
  const steelTons = (area * 0.004).toFixed(1);
  const sandCft = Math.round(area * 1.8);
  const totalCost = area * rate;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
        <div className="sw-field"><label>Built-up Area (sq ft)</label><input type="number" value={area} onChange={(e) => setArea(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Est. Cost / sq ft ({c})</label><input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Cement Needed" value={`${cementBags} bags`} />
        <StatBox label="Steel Rebar" value={`${steelTons} tons`} />
        <StatBox label="River Sand" value={`${sandCft} cft`} />
        <StatBox label="Est. Project Cost" value={`${c}${totalCost.toLocaleString()}`} accent />
      </div>
    </div>
  );
}

/* 17. Pharmacy */
function PharmacyTool({ c, onAdd, notify }: { c: string; onAdd?: ToolProps["onAddRecord"]; notify: (m: string) => void }) {
  const [patient, setPatient] = useState("Martin Keller");
  const [med, setMed] = useState("Atorvastatin 20mg (30)");
  const [price, setPrice] = useState(48);
  const [qty, setQty] = useState(2);
  const [insPct, setInsPct] = useState(60);
  const gross = price * qty;
  const covered = Math.round((gross * insPct) / 100);
  const payable = gross - covered;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
        <div className="sw-field"><label>Patient</label><input value={patient} onChange={(e) => setPatient(e.target.value)} /></div>
        <div className="sw-field"><label>Medication</label><input value={med} onChange={(e) => setMed(e.target.value)} /></div>
        <div className="sw-field"><label>Pack Price ({c})</label><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Qty</label><input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Insurance %</label><input type="number" value={insPct} onChange={(e) => setInsPct(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Gross Rx Total" value={`${c}${gross}`} />
        <StatBox label="Insurance Covered" value={`−${c}${covered}`} />
        <StatBox label="Patient Co-Pay" value={`${c}${payable}`} accent />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="button" className="sw-btn sw-btn-primary" onClick={() => {
          onAdd?.("prescriptions", { rx: `RX-${Math.floor(7800 + Math.random() * 199)}`, patient, medicine: med, amount: payable, status: "Dispensed" });
          notify("Prescription billed & marked Dispensed!");
        }}>Dispense Rx</button>
      </div>
    </div>
  );
}

/* 18. E-commerce */
function EcommerceTool({ c }: { c: string }) {
  const [price, setPrice] = useState(149);
  const [cogs, setCogs] = useState(62);
  const [takePct, setTakePct] = useState(12.5);
  const [ship, setShip] = useState(11);
  const fee = Number(((price * takePct) / 100).toFixed(2));
  const profit = Number((price - cogs - fee - ship).toFixed(2));
  const margin = price > 0 ? Math.round((profit / price) * 100) : 0;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
        <div className="sw-field"><label>Selling Price ({c})</label><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Product Cost ({c})</label><input type="number" value={cogs} onChange={(e) => setCogs(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Take Rate %</label><input type="number" step="0.5" value={takePct} onChange={(e) => setTakePct(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Shipping ({c})</label><input type="number" value={ship} onChange={(e) => setShip(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Marketplace Fee" value={`${c}${fee}`} />
        <StatBox label="Vendor Payout" value={`${c}${(price - fee).toFixed(2)}`} />
        <StatBox label="Net Profit" value={`${c}${profit}`} accent />
        <StatBox label="Profit Margin" value={`${margin}%`} />
      </div>
    </div>
  );
}

/* 19. Logistics */
function LogisticsTool({ c }: { c: string }) {
  const [miles, setMiles] = useState(640);
  const [mpg, setMpg] = useState(7.5);
  const [fuelPrice, setFuelPrice] = useState(3.85);
  const [ratePerMile, setRatePerMile] = useState(2.65);
  const gallons = Math.round(miles / Math.max(1, mpg));
  const fuelCost = Math.round(gallons * fuelPrice);
  const quote = Math.round(miles * ratePerMile);
  const hrs = (miles / 55).toFixed(1);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
        <div className="sw-field"><label>Distance (miles)</label><input type="number" value={miles} onChange={(e) => setMiles(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Truck MPG</label><input type="number" step="0.5" value={mpg} onChange={(e) => setMpg(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Diesel / Gal ({c})</label><input type="number" step="0.05" value={fuelPrice} onChange={(e) => setFuelPrice(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Rate / Mile ({c})</label><input type="number" step="0.05" value={ratePerMile} onChange={(e) => setRatePerMile(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Fuel Needed" value={`${gallons} gal`} />
        <StatBox label="Fuel Cost" value={`${c}${fuelCost.toLocaleString()}`} />
        <StatBox label="Est. Drive Time" value={`${hrs} hrs`} />
        <StatBox label="Client Quote" value={`${c}${quote.toLocaleString()}`} accent />
      </div>
    </div>
  );
}

/* 20. Subscription */
function SubscriptionTool({ c }: { c: string }) {
  const [subs, setSubs] = useState(1200);
  const [arpu, setArpu] = useState(79);
  const [growth, setGrowth] = useState(8);
  const [churn, setChurn] = useState(2);
  const mrr = subs * arpu;
  const projected12 = Math.round(mrr * Math.pow(1 + (growth - churn) / 100, 12));
  const ltv = churn > 0 ? Math.round(arpu / (churn / 100)) : arpu * 36;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="sw-form-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
        <div className="sw-field"><label>Active Subscribers</label><input type="number" value={subs} onChange={(e) => setSubs(Number(e.target.value))} /></div>
        <div className="sw-field"><label>ARPU ({c}/mo)</label><input type="number" value={arpu} onChange={(e) => setArpu(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Monthly Growth %</label><input type="number" step="0.5" value={growth} onChange={(e) => setGrowth(Number(e.target.value))} /></div>
        <div className="sw-field"><label>Monthly Churn %</label><input type="number" step="0.5" value={churn} onChange={(e) => setChurn(Number(e.target.value))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
        <StatBox label="Current MRR" value={`${c}${mrr.toLocaleString()}`} />
        <StatBox label="12-Mo Projected MRR" value={`${c}${projected12.toLocaleString()}`} accent />
        <StatBox label="Projected ARR" value={`${c}${(projected12 * 12).toLocaleString()}`} />
        <StatBox label="Est. Customer LTV" value={`${c}${ltv.toLocaleString()}`} />
      </div>
    </div>
  );
}
