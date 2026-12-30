"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import type { ModuleDef, SoftwareConfig } from "@/lib/softwares";
import { AreaLineChart, BarMetricChart, DonutChart, SparkBars } from "./SoftwareCharts";
import { SoftwareModal, SoftwaresButton } from "./SoftwareModal";
import { IndustryBrief, IndustryWidget } from "./IndustryWidget";
import { softwareProfiles } from "@/lib/software-profiles";
import { SoftwareTool, SOFTWARE_TOOL_LABELS } from "./SoftwareTools";
import { MlmNetworkTree } from "./MlmNetworkTree";
import "./SoftwareApp.css";

type TabId = "overview" | "analytics" | "settings" | string;
type RowItem = Record<string, string | number>;

function statusTone(val: string): "good" | "warn" | "bad" | "neutral" {
  const s = val.toLowerCase();
  if (
    /paid|active|approved|completed|done|delivered|verified|ready|in stock|on track|on schedule|preferred|passed|fulfilled|honor|dispensed|published|synced|checked in|confirmed|closed won|inspected|live|vip|top producer|platinum|gold|healthy|safe|achieved|filed|posted|enrolled/.test(
      s
    )
  ) {
    return "good";
  }
  if (
    /pending|review|processing|in progress|in transit|scheduled|draft|partial|probation|low stock|expiring|retrying|planned|open|contacted|discovery|proposal|negotiation|cleaning|verifying|queued|building|ordered|loading|rising|soon|upcoming|renewing|trialing|under offer|occupied|reserved|on leave/.test(
      s
    )
  ) {
    return "warn";
  }
  if (
    /overdue|rejected|cancelled|lost|blocked|delayed|out of stock|inactive|suspended|expired|flagged|failed|returned|sold out|at risk|action needed|locked|past due|absent|emergency|maintenance|error/.test(
      s
    )
  ) {
    return "bad";
  }
  return "neutral";
}

function downloadCsv(module: ModuleDef, rows: RowItem[], brand: string) {
  const headers = module.columns.map((c) => c.label);
  const lines = [
    headers.join(","),
    ...rows.map((r) =>
      module.columns
        .map((c) => `"${String(r[c.key] ?? "").replace(/"/g, '""')}"`)
        .join(",")
    ),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${module.id}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function SoftwareApp({ config }: { config: SoftwareConfig }) {
  const storageKey = `marsment_sw_${config.slug}_v1`;

  const [tab, setTab] = useState<TabId>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [period, setPeriod] = useState<"all" | "last5">("all");
  const [globalSearch, setGlobalSearch] = useState("");
  const [toast, setToast] = useState("");

  // Per-software persisted workspace state
  const [moduleData, setModuleData] = useState<Record<string, RowItem[]>>(() =>
    Object.fromEntries(config.modules.map((m) => [m.id, m.rows]))
  );
  const [workspaceName, setWorkspaceName] = useState(config.brand);
  const [currency, setCurrency] = useState(config.currency);
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSlack, setNotifSlack] = useState(true);
  const [notifAudit, setNotifAudit] = useState(true);

  // Table interaction states
  const [tableSearch, setTableSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [mlmViewMode, setMlmViewMode] = useState<"tree" | "table">("tree");

  // Modals for CRUD
  const [editing, setEditing] = useState<{ moduleId: string; row: RowItem | null } | null>(null);
  const [viewing, setViewing] = useState<{ module: ModuleDef; row: RowItem } | null>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  // Load saved state from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          moduleData?: Record<string, RowItem[]>;
          workspaceName?: string;
          currency?: string;
        };
        if (parsed.moduleData) setModuleData(parsed.moduleData);
        if (parsed.workspaceName) setWorkspaceName(parsed.workspaceName);
        if (parsed.currency) setCurrency(parsed.currency);
      }
    } catch {
      // ignore storage errors
    }
  }, [storageKey]);

  // Persist changes
  function persist(nextData: Record<string, RowItem[]>, nextName = workspaceName, nextCur = currency) {
    setModuleData(nextData);
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({ moduleData: nextData, workspaceName: nextName, currency: nextCur })
      );
    } catch {
      // ignore storage errors
    }
  }

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2400);
  }

  function switchTab(next: TabId) {
    setTab(next);
    setTableSearch("");
    setStatusFilter("All");
    setSortKey(null);
    setSidebarOpen(false);
  }

  const activeModule = config.modules.find((m) => m.id === tab);

  function openAdd(mod: ModuleDef) {
    const initial: Record<string, string> = {};
    for (const f of mod.fields) {
      initial[f.key] = f.type === "select" ? f.options?.[0] ?? "" : f.type === "date" ? new Date().toISOString().slice(0, 10) : "";
    }
    setFormValues(initial);
    setEditing({ moduleId: mod.id, row: null });
  }

  function openEdit(mod: ModuleDef, row: RowItem) {
    const initial: Record<string, string> = {};
    for (const f of mod.fields) {
      initial[f.key] = String(row[f.key] ?? "");
    }
    setFormValues(initial);
    setEditing({ moduleId: mod.id, row });
  }

  function handleSaveRecord(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const mod = config.modules.find((m) => m.id === editing.moduleId);
    if (!mod) return;

    const record: RowItem = {
      id: editing.row ? String(editing.row.id) : `${mod.id}-${Date.now().toString().slice(-6)}`,
    };
    for (const f of mod.fields) {
      const raw = formValues[f.key] ?? "";
      record[f.key] = f.type === "number" ? Number(raw || 0) : raw;
    }

    const currentRows = moduleData[mod.id] ?? [];
    const updatedRows = editing.row
      ? currentRows.map((r) => (r.id === editing.row?.id ? record : r))
      : [record, ...currentRows];

    persist({ ...moduleData, [mod.id]: updatedRows });
    setEditing(null);
    showToast(editing.row ? "Record updated successfully" : "New record added");
  }

  function handleDelete(modId: string, rowId: string | number) {
    const updatedRows = (moduleData[modId] ?? []).filter((r) => r.id !== rowId);
    persist({ ...moduleData, [modId]: updatedRows });
    showToast("Record deleted");
  }

  function handleReleaseMlmPayout(row: RowItem) {
    const amt = Number(row.amount ?? 0);
    const updatedPayouts = (moduleData.payouts ?? []).map((p) =>
      p.id === row.id ? { ...p, status: "Paid" } : p
    );
    const targetMember = String(row.member ?? "").trim().toLowerCase();
    const targetId = String(row.memberId ?? "").trim().toUpperCase();
    const updatedWallets = (moduleData.wallets ?? []).map((w) => {
      const matches =
        (targetId && String(w.memberId ?? "").trim().toUpperCase() === targetId) ||
        String(w.member ?? "").trim().toLowerCase() === targetMember;
      if (!matches) return w;
      const nextPending = Math.max(0, Number(w.pending ?? 0) - amt);
      const nextWithdrawn = Number(w.withdrawn ?? 0) + amt;
      return { ...w, pending: nextPending, withdrawn: nextWithdrawn };
    });
    persist({ ...moduleData, payouts: updatedPayouts, wallets: updatedWallets });
    showToast(`Payout ${String(row.batch ?? "")} marked as Paid`);
  }

  function handleToggleMlmWallet(row: RowItem) {
    const nextStatus = String(row.status) === "Verified" ? "Locked" : "Verified";
    const updatedWallets = (moduleData.wallets ?? []).map((w) =>
      w.id === row.id ? { ...w, status: nextStatus } : w
    );
    persist({ ...moduleData, wallets: updatedWallets });
    showToast(`Wallet for ${String(row.member ?? "member")} set to ${nextStatus}`);
  }

  function addExternalRecord(modId: string, raw: Record<string, string | number>) {
    const record: RowItem = { id: `${modId}-${Date.now().toString().slice(-6)}`, ...raw };
    const updatedRows = [record, ...(moduleData[modId] ?? [])];
    persist({ ...moduleData, [modId]: updatedRows });
  }

  function handleResetDemo() {
    const fresh = Object.fromEntries(config.modules.map((m) => [m.id, m.rows]));
    setWorkspaceName(config.brand);
    setCurrency(config.currency);
    persist(fresh, config.brand, config.currency);
    showToast("Demo data reset to defaults");
  }

  const fmtCell = (val: string | number | undefined, format?: string) => {
    if (val === undefined || val === null || val === "") return "—";
    if (format === "currency") {
      const n = Number(val);
      return Number.isFinite(n) ? `${currency}${n.toLocaleString()}` : String(val);
    }
    if (format === "percent") {
      return `${val}%`;
    }
    if (format === "status" || format === "badge") {
      const tone = format === "badge" ? "neutral" : statusTone(String(val));
      return <span className={`sw-status-pill ${tone}`}>{String(val)}</span>;
    }
    return String(val);
  };

  const trendSeries = period === "last5" ? config.trendData.slice(-5) : config.trendData;

  const filteredRows = useMemo(() => {
    if (!activeModule) return [];
    const base = moduleData[activeModule.id] ?? [];
    const q = (tableSearch || globalSearch).trim().toLowerCase();
    const list = base.filter((row) => {
      if (statusFilter !== "All" && String(row.status ?? "") !== statusFilter) return false;
      if (!q) return true;
      return activeModule.columns.some((c) =>
        String(row[c.key] ?? "").toLowerCase().includes(q)
      );
    });
    if (!sortKey) return list;
    return [...list].sort((a, b) => {
      const va = a[sortKey] ?? "";
      const vb = b[sortKey] ?? "";
      const cmp =
        typeof va === "number" && typeof vb === "number"
          ? va - vb
          : String(va).localeCompare(String(vb));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [activeModule, moduleData, tableSearch, globalSearch, statusFilter, sortKey, sortDir]);

  const theme = config.theme;
  const themeVars = {
    "--sw-bg": theme.bg,
    "--sw-surface": theme.surface,
    "--sw-surface-alt": theme.surfaceAlt,
    "--sw-sidebar-bg": theme.sidebarBg,
    "--sw-sidebar-text": theme.sidebarText,
    "--sw-sidebar-muted": theme.sidebarMuted,
    "--sw-sidebar-active-bg": theme.sidebarActiveBg,
    "--sw-sidebar-active-text": theme.sidebarActiveText,
    "--sw-sidebar-border": theme.mode === "dark" || theme.sidebarStyle === "dark" || theme.sidebarStyle === "colored" ? "rgba(255,255,255,0.1)" : theme.line,
    "--sw-ink": theme.ink,
    "--sw-muted": theme.muted,
    "--sw-line": theme.line,
    "--sw-accent": theme.accent,
    "--sw-accent-alt": theme.accentAlt,
    "--sw-accent-soft": theme.accentSoft,
    "--sw-on-accent": theme.onAccent,
  } as CSSProperties;

  const firstModule = config.modules[0];
  const firstModuleRows = moduleData[firstModule.id] ?? [];

  return (
    <div
      className={`sw-shell sw-mode-${theme.mode} sw-sidebar-${theme.sidebarStyle} sw-radius-${theme.radius} sw-font-${theme.font}`}
      style={themeVars}
    >
      {/* Mobile overlay */}
      <div
        className={`sw-backdrop-mobile ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sw-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sw-brand">
          <span className="sw-brand-mark" aria-hidden="true">
            {config.icon}
          </span>
          <div className="sw-brand-text">
            <strong>{workspaceName}</strong>
            <small>
              #{config.number} · {config.shortName} Suite
            </small>
          </div>
        </div>

        <div className="sw-nav-section-label">Workspace</div>
        <nav className="sw-nav" aria-label="Software navigation">
          <button
            type="button"
            className={`sw-nav-btn ${tab === "overview" ? "active" : ""}`}
            onClick={() => switchTab("overview")}
          >
            <span className="sw-nav-ico">⊞</span>
            <span>Dashboard</span>
          </button>
          {SOFTWARE_TOOL_LABELS[config.slug] && (
            <button
              type="button"
              className={`sw-nav-btn ${tab === "tool" ? "active" : ""}`}
              onClick={() => switchTab("tool")}
            >
              <span className="sw-nav-ico">{SOFTWARE_TOOL_LABELS[config.slug].icon}</span>
              <span>{SOFTWARE_TOOL_LABELS[config.slug].label}</span>
              <span className="sw-nav-count">Live</span>
            </button>
          )}

          <div className="sw-nav-section-label" style={{ marginTop: 8 }}>
            Modules
          </div>
          {config.modules.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`sw-nav-btn ${tab === m.id ? "active" : ""}`}
              onClick={() => switchTab(m.id)}
            >
              <span className="sw-nav-ico">{m.icon}</span>
              <span>{m.label}</span>
              <span className="sw-nav-count">{(moduleData[m.id] ?? []).length}</span>
            </button>
          ))}

          <div className="sw-nav-section-label" style={{ marginTop: 8 }}>
            System
          </div>
          <button
            type="button"
            className={`sw-nav-btn ${tab === "analytics" ? "active" : ""}`}
            onClick={() => switchTab("analytics")}
          >
            <span className="sw-nav-ico">↗</span>
            <span>Analytics</span>
          </button>
          <button
            type="button"
            className={`sw-nav-btn ${tab === "settings" ? "active" : ""}`}
            onClick={() => switchTab("settings")}
          >
            <span className="sw-nav-ico">⚙</span>
            <span>Settings</span>
          </button>
        </nav>

        <div className="sw-side-foot">
          <button
            type="button"
            className="sw-side-switch"
            onClick={() => setModalOpen(true)}
          >
            <span>⊞</span>
            <span>Explore Other Softwares (20)</span>
          </button>
          <div className="sw-side-links">
            <Link href="/">← Main Site</Link>
            <Link href="/admin">Admin CMS</Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="sw-main">
        <header className="sw-topbar">
          <div className="sw-topbar-left">
            <button
              type="button"
              className="sw-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              ☰
            </button>
            <div className="sw-crumb">
              <span>Marsment</span>
              <span>/</span>
              <strong>{config.name}</strong>
              <span>/</span>
              <span>
                {tab === "overview"
                  ? "Dashboard"
                  : tab === "tool"
                    ? SOFTWARE_TOOL_LABELS[config.slug]?.label ?? "Live Tool"
                    : tab === "analytics"
                      ? "Analytics"
                      : tab === "settings"
                        ? "Settings"
                        : activeModule?.label}
              </span>
            </div>
            <span className="sw-style-badge">{config.styleLabel}</span>
          </div>

          <div className="sw-topbar-right">
            <div className="sw-top-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Quick search..."
                value={globalSearch}
                onChange={(e) => {
                  setGlobalSearch(e.target.value);
                  if (tab === "overview" && e.target.value.trim()) {
                    setTab(firstModule.id);
                  }
                }}
              />
            </div>

            <SoftwaresButton
              label="Other Softwares"
              variant="accent"
              currentSlug={config.slug}
              style={
                {
                  "--msw-btn-bg": theme.accent,
                  "--msw-btn-fg": theme.onAccent,
                } as CSSProperties
              }
            />

            <span className="sw-avatar" title="Workspace Admin">
              AD
            </span>
          </div>
        </header>

        <main className="sw-content">
          {/* OVERVIEW DASHBOARD */}
          {tab === "overview" && (
            <>
              <div className="sw-page-head">
                <div>
                  <span className="sw-eyebrow">
                    Marsment #{config.number} · {config.category}
                  </span>
                  <h1>{config.name} Dashboard</h1>
                  <p>{config.tagline}</p>
                </div>
                <div className="sw-head-actions">
                  <button
                    type="button"
                    className="sw-btn"
                    onClick={() => setModalOpen(true)}
                  >
                    Switch Software
                  </button>
                  <button
                    type="button"
                    className="sw-btn sw-btn-primary"
                    onClick={() => openAdd(firstModule)}
                  >
                    + New {firstModule.label.replace(/s$/, "")}
                  </button>
                </div>
              </div>

              <div className="sw-quick-bar">
                {config.quickActions.map((qa) => (
                  <button
                    key={qa.label}
                    type="button"
                    className="sw-btn"
                    onClick={() => {
                      const target = config.modules.find((m) => m.id === qa.moduleId);
                      if (target) {
                        switchTab(target.id);
                      }
                    }}
                  >
                    <span>{qa.icon}</span>
                    <span>{qa.label}</span>
                  </button>
                ))}
              </div>

              {softwareProfiles[config.slug] && (
                <IndustryBrief profile={softwareProfiles[config.slug]} />
              )}

              {/* KPI Cards */}
              <section className="sw-kpi-grid" aria-label="Key performance metrics">
                {config.kpis.map((kpi) => (
                  <div className="sw-kpi" key={kpi.label}>
                    <span className="sw-kpi-label">{kpi.label}</span>
                    <div className="sw-kpi-val">{kpi.value}</div>
                    <div className="sw-kpi-meta">
                      <span className={`sw-delta ${kpi.positive ? "up" : "down"}`}>
                        {kpi.delta}
                      </span>
                      <span>{kpi.sub}</span>
                    </div>
                    <SparkBars data={kpi.spark} color={theme.accent} />
                  </div>
                ))}
              </section>

              {config.slug === "mlm" ? (
                <section className="sw-panel" style={{ marginBottom: 18 }}>
                  <div className="sw-panel-head">
                    <div>
                      <h2>Binary Network Genealogy Tree</h2>
                      <p>All distributors mapped across Left &amp; Right legs with live Group BV</p>
                    </div>
                    <button
                      type="button"
                      className="sw-btn"
                      onClick={() => {
                        setMlmViewMode("tree");
                        switchTab("members");
                      }}
                    >
                      Open Full Tree →
                    </button>
                  </div>
                  <MlmNetworkTree
                    rows={moduleData.members ?? []}
                    currency={currency}
                    compact
                    onSelectMember={(row) => {
                      const mod = config.modules.find((m) => m.id === "members");
                      if (mod) setViewing({ module: mod, row });
                    }}
                  />
                </section>
              ) : (
                softwareProfiles[config.slug] && (
                  <IndustryWidget profile={softwareProfiles[config.slug]} />
                )
              )}

              <SoftwareTool
                slug={config.slug}
                currency={currency}
                onAddRecord={addExternalRecord}
                onNotify={showToast}
              />

              {/* Main Charts */}
              <section className="sw-grid-2">
                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>{config.trendTitle}</h2>
                      <p>{config.trendSubtitle}</p>
                    </div>
                    <div className="sw-pill-toggle">
                      <button
                        type="button"
                        className={period === "last5" ? "active" : ""}
                        onClick={() => setPeriod("last5")}
                      >
                        5P
                      </button>
                      <button
                        type="button"
                        className={period === "all" ? "active" : ""}
                        onClick={() => setPeriod("all")}
                      >
                        All
                      </button>
                    </div>
                  </div>
                  <AreaLineChart
                    data={trendSeries}
                    primaryLabel={config.trendPrimaryLabel}
                    secondaryLabel={config.trendSecondaryLabel}
                    color1={theme.chart1}
                    color2={theme.chart2}
                  />
                </div>

                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>{config.donutTitle}</h2>
                      <p>Interactive distribution breakdown</p>
                    </div>
                  </div>
                  <DonutChart
                    data={config.donutData}
                    centerLabel={config.donutCenterLabel}
                    colors={[theme.chart1, theme.chart2, theme.chart3, theme.chart4]}
                  />
                </div>
              </section>

              {/* Secondary Charts */}
              <section className="sw-grid-equal">
                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>{config.barTitle}</h2>
                      <p>{config.barSubtitle}</p>
                    </div>
                  </div>
                  <BarMetricChart
                    data={config.barData}
                    color={theme.chart1}
                    altColor={theme.chart2}
                  />
                </div>

                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>{config.breakdownTitle}</h2>
                      <p>Live operational targets & SLA progress</p>
                    </div>
                  </div>
                  <div className="sw-breakdown">
                    {config.breakdownData.map((b, i) => {
                      const pct = Math.min(100, Math.round((b.value / b.max) * 100));
                      const barColor = [theme.chart1, theme.chart2, theme.chart3, theme.chart4][i % 4];
                      return (
                        <div className="sw-br-row" key={b.label}>
                          <div className="sw-br-top">
                            <span>{b.label}</span>
                            <small>
                              {b.note} ({pct}%)
                            </small>
                          </div>
                          <div className="sw-br-track">
                            <div
                              className="sw-br-fill"
                              style={{ width: `${pct}%`, background: barColor }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Recent Records Table */}
              <section className="sw-panel">
                <div className="sw-panel-head">
                  <div>
                    <h2>Recent {firstModule.label}</h2>
                    <p>{firstModule.description}</p>
                  </div>
                  <button
                    type="button"
                    className="sw-btn"
                    onClick={() => switchTab(firstModule.id)}
                  >
                    Manage all ({firstModuleRows.length}) →
                  </button>
                </div>
                <div className="sw-table-wrap">
                  <table className="sw-table">
                    <thead>
                      <tr>
                        {firstModule.columns.map((c) => (
                          <th key={c.key}>{c.label}</th>
                        ))}
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {firstModuleRows.slice(0, 5).map((row) => (
                        <tr key={String(row.id)}>
                          {firstModule.columns.map((c) => (
                            <td key={c.key}>{fmtCell(row[c.key], c.format)}</td>
                          ))}
                          <td>
                            <button
                              type="button"
                              className="sw-icon-btn"
                              onClick={() => setViewing({ module: firstModule, row })}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {/* DEDICATED INTERACTIVE TOOL VIEW */}
          {tab === "tool" && SOFTWARE_TOOL_LABELS[config.slug] && (
            <>
              <div className="sw-page-head">
                <div>
                  <span className="sw-eyebrow">{config.name} · Interactive Tool</span>
                  <h1>{SOFTWARE_TOOL_LABELS[config.slug].title}</h1>
                  <p>{SOFTWARE_TOOL_LABELS[config.slug].subtitle}</p>
                </div>
                <div className="sw-head-actions">
                  <button
                    type="button"
                    className="sw-btn"
                    onClick={() => switchTab("overview")}
                  >
                    ← Back to Dashboard
                  </button>
                </div>
              </div>
              <SoftwareTool
                slug={config.slug}
                currency={currency}
                onAddRecord={addExternalRecord}
                onNotify={showToast}
              />
              {config.slug === "mlm" ? (
                <section className="sw-panel" style={{ marginBottom: 18 }}>
                  <div className="sw-panel-head">
                    <div>
                      <h2>Binary Network Genealogy Tree</h2>
                      <p>All distributors mapped across Left &amp; Right legs with live Group BV</p>
                    </div>
                  </div>
                  <MlmNetworkTree
                    rows={moduleData.members ?? []}
                    currency={currency}
                    compact
                    onSelectMember={(row) => {
                      const mod = config.modules.find((m) => m.id === "members");
                      if (mod) setViewing({ module: mod, row });
                    }}
                  />
                </section>
              ) : (
                softwareProfiles[config.slug] && (
                  <IndustryWidget profile={softwareProfiles[config.slug]} />
                )
              )}
            </>
          )}

          {/* DEDICATED MODULE CRUD VIEW */}
          {activeModule && (
            <>
              <div className="sw-page-head">
                <div>
                  <span className="sw-eyebrow">{config.name} · Module</span>
                  <h1>{activeModule.label}</h1>
                  <p>{activeModule.description}</p>
                </div>
                <div className="sw-head-actions">
                  {config.slug === "mlm" && activeModule.id === "members" && (
                    <div className="sw-pill-toggle" role="tablist" aria-label="Network tree display mode">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mlmViewMode === "tree"}
                        className={mlmViewMode === "tree" ? "active" : ""}
                        onClick={() => setMlmViewMode("tree")}
                      >
                        Tree Graph
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mlmViewMode === "table"}
                        className={mlmViewMode === "table" ? "active" : ""}
                        onClick={() => setMlmViewMode("table")}
                      >
                        Table View
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    className="sw-btn"
                    onClick={() => downloadCsv(activeModule, filteredRows, workspaceName)}
                  >
                    ↓ Export CSV
                  </button>
                  <button
                    type="button"
                    className="sw-btn sw-btn-primary"
                    onClick={() => openAdd(activeModule)}
                  >
                    + Add Record
                  </button>
                </div>
              </div>

              {config.slug === "mlm" && activeModule.id === "payouts" && (() => {
                const rows = moduleData.payouts ?? [];
                const paidRows = rows.filter((r) => r.status === "Paid");
                const procRows = rows.filter((r) => r.status === "Processing");
                const pendRows = rows.filter((r) => r.status === "Pending");
                const sumAmt = (list: RowItem[]) => list.reduce((a, r) => a + Number(r.amount ?? 0), 0);
                return (
                  <section className="sw-kpi-grid" aria-label="Payouts summary" style={{ marginBottom: 16 }}>
                    <div className="sw-kpi">
                      <span className="sw-kpi-label">Paid Out</span>
                      <div className="sw-kpi-val">{currency}{sumAmt(paidRows).toLocaleString()}</div>
                      <div className="sw-kpi-meta">
                        <span className="sw-delta up">{paidRows.length} batches</span>
                        <span>Settled</span>
                      </div>
                    </div>
                    <div className="sw-kpi">
                      <span className="sw-kpi-label">Processing</span>
                      <div className="sw-kpi-val">{currency}{sumAmt(procRows).toLocaleString()}</div>
                      <div className="sw-kpi-meta">
                        <span className="sw-delta">{procRows.length} batches</span>
                        <span>In bank queue</span>
                      </div>
                    </div>
                    <div className="sw-kpi">
                      <span className="sw-kpi-label">Pending Release</span>
                      <div className="sw-kpi-val">{currency}{sumAmt(pendRows).toLocaleString()}</div>
                      <div className="sw-kpi-meta">
                        <span className="sw-delta down">{pendRows.length} batches</span>
                        <span>Awaiting approval</span>
                      </div>
                    </div>
                    <div className="sw-kpi">
                      <span className="sw-kpi-label">Total Payouts</span>
                      <div className="sw-kpi-val">{currency}{sumAmt(rows).toLocaleString()}</div>
                      <div className="sw-kpi-meta">
                        <span className="sw-delta up">{rows.length} total</span>
                        <span>Cycle #48</span>
                      </div>
                    </div>
                  </section>
                );
              })()}

              {config.slug === "mlm" && activeModule.id === "wallets" && (() => {
                const rows = moduleData.wallets ?? [];
                const verifiedCount = rows.filter((r) => r.status === "Verified").length;
                const lockedCount = rows.filter((r) => r.status === "Locked").length;
                const totalBal = rows.reduce((a, r) => a + Number(r.balance ?? 0), 0);
                const totalPending = rows.reduce((a, r) => a + Number(r.pending ?? 0), 0);
                const totalWithdrawn = rows.reduce((a, r) => a + Number(r.withdrawn ?? 0), 0);
                return (
                  <section className="sw-kpi-grid" aria-label="E-Wallets summary" style={{ marginBottom: 16 }}>
                    <div className="sw-kpi">
                      <span className="sw-kpi-label">Available Balance</span>
                      <div className="sw-kpi-val">{currency}{totalBal.toLocaleString()}</div>
                      <div className="sw-kpi-meta">
                        <span className="sw-delta up">{rows.length} wallets</span>
                        <span>Ready to withdraw</span>
                      </div>
                    </div>
                    <div className="sw-kpi">
                      <span className="sw-kpi-label">Pending Withdrawals</span>
                      <div className="sw-kpi-val">{currency}{totalPending.toLocaleString()}</div>
                      <div className="sw-kpi-meta">
                        <span className="sw-delta">{rows.filter((r) => Number(r.pending ?? 0) > 0).length} requests</span>
                        <span>In progress</span>
                      </div>
                    </div>
                    <div className="sw-kpi">
                      <span className="sw-kpi-label">Lifetime Paid</span>
                      <div className="sw-kpi-val">{currency}{totalWithdrawn.toLocaleString()}</div>
                      <div className="sw-kpi-meta">
                        <span className="sw-delta up">Disbursed</span>
                        <span>All-time total</span>
                      </div>
                    </div>
                    <div className="sw-kpi">
                      <span className="sw-kpi-label">Wallet Health</span>
                      <div className="sw-kpi-val">{verifiedCount} / {rows.length}</div>
                      <div className="sw-kpi-meta">
                        <span className={`sw-delta ${lockedCount > 0 ? "down" : "up"}`}>
                          {lockedCount} locked
                        </span>
                        <span>Verified</span>
                      </div>
                    </div>
                  </section>
                );
              })()}

              <div className="sw-panel">
                {config.slug === "mlm" && activeModule.id === "members" && mlmViewMode === "tree" ? (
                  <MlmNetworkTree
                    rows={moduleData[activeModule.id] ?? []}
                    currency={currency}
                    onSelectMember={(row) => setViewing({ module: activeModule, row })}
                  />
                ) : (
                  <>
                    <div className="sw-table-toolbar">
                      <div className="sw-filter-pills">
                        <button
                          type="button"
                          className={`sw-filter-pill ${statusFilter === "All" ? "active" : ""}`}
                          onClick={() => setStatusFilter("All")}
                        >
                          All ({(moduleData[activeModule.id] ?? []).length})
                        </button>
                        {(activeModule.statusOptions ?? []).map((st) => (
                          <button
                            key={st}
                            type="button"
                            className={`sw-filter-pill ${statusFilter === st ? "active" : ""}`}
                            onClick={() => setStatusFilter(st)}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                      <input
                        className="sw-table-search"
                        type="search"
                        placeholder={`Search ${activeModule.label.toLowerCase()}...`}
                        value={tableSearch}
                        onChange={(e) => setTableSearch(e.target.value)}
                      />
                    </div>

                    <div className="sw-table-wrap">
                  <table className="sw-table">
                    <thead>
                      <tr>
                        {activeModule.columns.map((c) => (
                          <th
                            key={c.key}
                            onClick={() => {
                              if (sortKey === c.key) {
                                setSortDir((d) => (d === "asc" ? "desc" : "asc"));
                              } else {
                                setSortKey(c.key);
                                setSortDir("asc");
                              }
                            }}
                          >
                            {c.label}{" "}
                            {sortKey === c.key ? (sortDir === "asc" ? "↑" : "↓") : ""}
                          </th>
                        ))}
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRows.length === 0 ? (
                        <tr>
                          <td
                            colSpan={activeModule.columns.length + 1}
                            style={{ textAlign: "center", padding: "32px", color: "var(--sw-muted)" }}
                          >
                            No matching records found.
                          </td>
                        </tr>
                      ) : (
                        filteredRows.map((row) => (
                          <tr key={String(row.id)}>
                            {activeModule.columns.map((c) => (
                              <td key={c.key}>{fmtCell(row[c.key], c.format)}</td>
                            ))}
                            <td>
                              <div className="sw-row-actions">
                                {config.slug === "mlm" &&
                                  activeModule.id === "payouts" &&
                                  String(row.status) !== "Paid" && (
                                    <button
                                      type="button"
                                      className="sw-icon-btn"
                                      style={{ color: "var(--sw-accent)", borderColor: "var(--sw-accent)" }}
                                      onClick={() => handleReleaseMlmPayout(row)}
                                    >
                                      Release
                                    </button>
                                  )}
                                {config.slug === "mlm" && activeModule.id === "wallets" && (
                                  <button
                                    type="button"
                                    className="sw-icon-btn"
                                    onClick={() => handleToggleMlmWallet(row)}
                                  >
                                    {String(row.status) === "Verified" ? "Lock" : "Verify"}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  className="sw-icon-btn"
                                  onClick={() => setViewing({ module: activeModule, row })}
                                >
                                  View
                                </button>
                                <button
                                  type="button"
                                  className="sw-icon-btn"
                                  onClick={() => openEdit(activeModule, row)}
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  className="sw-icon-btn del"
                                  onClick={() => handleDelete(activeModule.id, row.id)}
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                  </>
                )}
              </div>
            </>
          )}

          {/* ANALYTICS VIEW */}
          {tab === "analytics" && (
            <>
              <div className="sw-page-head">
                <div>
                  <span className="sw-eyebrow">{config.name} · Intelligence</span>
                  <h1>Analytics & Performance</h1>
                  <p>Deep-dive visualizations powered by interactive SVG charts.</p>
                </div>
                <div className="sw-head-actions">
                  <button type="button" className="sw-btn" onClick={() => window.print()}>
                    Print Report
                  </button>
                </div>
              </div>

              <section className="sw-grid-equal">
                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>{config.trendTitle}</h2>
                      <p>{config.trendSubtitle}</p>
                    </div>
                  </div>
                  <AreaLineChart
                    data={config.trendData}
                    primaryLabel={config.trendPrimaryLabel}
                    secondaryLabel={config.trendSecondaryLabel}
                    color1={theme.chart1}
                    color2={theme.chart2}
                  />
                </div>
                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>{config.barTitle}</h2>
                      <p>{config.barSubtitle}</p>
                    </div>
                  </div>
                  <BarMetricChart
                    data={config.barData}
                    color={theme.chart2}
                    altColor={theme.chart1}
                  />
                </div>
              </section>

              <section className="sw-grid-equal">
                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>{config.donutTitle}</h2>
                      <p>Segment proportion view</p>
                    </div>
                  </div>
                  <DonutChart
                    data={config.donutData}
                    centerLabel={config.donutCenterLabel}
                    colors={[theme.chart1, theme.chart2, theme.chart3, theme.chart4]}
                  />
                </div>
                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>{config.breakdownTitle}</h2>
                      <p>Goal completion index</p>
                    </div>
                  </div>
                  <div className="sw-breakdown">
                    {config.breakdownData.map((b, i) => {
                      const pct = Math.min(100, Math.round((b.value / b.max) * 100));
                      return (
                        <div className="sw-br-row" key={b.label}>
                          <div className="sw-br-top">
                            <span>{b.label}</span>
                            <small>
                              {b.note} · {pct}%
                            </small>
                          </div>
                          <div className="sw-br-track">
                            <div
                              className="sw-br-fill"
                              style={{
                                width: `${pct}%`,
                                background: [theme.chart1, theme.chart2, theme.chart3, theme.chart4][i % 4],
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* SETTINGS VIEW */}
          {tab === "settings" && (
            <>
              <div className="sw-page-head">
                <div>
                  <span className="sw-eyebrow">{config.name} · Configuration</span>
                  <h1>Workspace Settings</h1>
                  <p>Customize branding, currency symbol, notifications, and demo storage.</p>
                </div>
              </div>

              <div className="sw-settings-grid">
                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>General Settings</h2>
                      <p>Changes save locally in your browser.</p>
                    </div>
                  </div>
                  <div className="sw-field" style={{ marginBottom: 14 }}>
                    <label>Workspace Brand Name</label>
                    <input
                      value={workspaceName}
                      onChange={(e) => setWorkspaceName(e.target.value)}
                    />
                  </div>
                  <div className="sw-field" style={{ marginBottom: 18 }}>
                    <label>Currency Symbol</label>
                    <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                      <option value="$">$ (USD)</option>
                      <option value="₹">₹ (INR)</option>
                      <option value="€">€ (EUR)</option>
                      <option value="£">£ (GBP)</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    className="sw-btn sw-btn-primary"
                    onClick={() => {
                      persist(moduleData, workspaceName, currency);
                      showToast("Workspace settings saved");
                    }}
                  >
                    Save Changes
                  </button>
                </div>

                <div className="sw-panel">
                  <div className="sw-panel-head">
                    <div>
                      <h2>Alerts & Automation</h2>
                      <p>Notification delivery preferences</p>
                    </div>
                  </div>
                  <div className="sw-toggle-row">
                    <div>
                      <strong>Email Digest Reports</strong>
                      <div style={{ fontSize: 11.5, color: "var(--sw-muted)" }}>
                        Daily KPI summary sent at 8:00 AM
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`sw-switch ${notifEmail ? "on" : ""}`}
                      onClick={() => setNotifEmail((v) => !v)}
                      aria-label="Toggle email reports"
                    />
                  </div>
                  <div className="sw-toggle-row">
                    <div>
                      <strong>Real-Time Team Alerts</strong>
                      <div style={{ fontSize: 11.5, color: "var(--sw-muted)" }}>
                        Instant push notifications for status changes
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`sw-switch ${notifSlack ? "on" : ""}`}
                      onClick={() => setNotifSlack((v) => !v)}
                      aria-label="Toggle team alerts"
                    />
                  </div>
                  <div className="sw-toggle-row">
                    <div>
                      <strong>Audit Trail Logging</strong>
                      <div style={{ fontSize: 11.5, color: "var(--sw-muted)" }}>
                        Record every create, edit, and delete action
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`sw-switch ${notifAudit ? "on" : ""}`}
                      onClick={() => setNotifAudit((v) => !v)}
                      aria-label="Toggle audit trail"
                    />
                  </div>
                  <div style={{ marginTop: 18 }}>
                    <button
                      type="button"
                      className="sw-btn sw-btn-danger"
                      onClick={handleResetDemo}
                    >
                      Reset Demo Data to Default
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Add / Edit Record Modal */}
      {editing && (() => {
        const mod = config.modules.find((m) => m.id === editing.moduleId);
        if (!mod) return null;
        return (
          <div className="sw-modal-bg" onClick={() => setEditing(null)}>
            <form
              className="sw-modal"
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSaveRecord}
            >
              <div className="sw-modal-head">
                <h3>
                  {editing.row ? `Edit ${mod.label}` : `Add ${mod.label}`}
                </h3>
                <button
                  type="button"
                  className="sw-icon-btn"
                  onClick={() => setEditing(null)}
                >
                  ✕
                </button>
              </div>
              <div className="sw-form-grid">
                {mod.fields.map((f) => (
                  <div className="sw-field" key={f.key}>
                    <label>{f.label}</label>
                    {f.type === "select" ? (
                      <select
                        required={f.required}
                        value={formValues[f.key] ?? ""}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [f.key]: e.target.value }))
                        }
                      >
                        {(f.options ?? []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={f.type}
                        required={f.required}
                        value={formValues[f.key] ?? ""}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [f.key]: e.target.value }))
                        }
                        placeholder={`Enter ${f.label.toLowerCase()}`}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="sw-modal-foot">
                <button type="button" className="sw-btn" onClick={() => setEditing(null)}>
                  Cancel
                </button>
                <button type="submit" className="sw-btn sw-btn-primary">
                  {editing.row ? "Save Changes" : "Create Record"}
                </button>
              </div>
            </form>
          </div>
        );
      })()}

      {/* View Detail Modal */}
      {viewing && (
        <div className="sw-modal-bg" onClick={() => setViewing(null)}>
          <div className="sw-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sw-modal-head">
              <h3>{viewing.module.label} Details</h3>
              <button
                type="button"
                className="sw-icon-btn"
                onClick={() => setViewing(null)}
              >
                ✕
              </button>
            </div>
            <div className="sw-detail-grid">
              {viewing.module.columns.map((c) => (
                <div className="sw-detail-item" key={c.key}>
                  <small>{c.label}</small>
                  <strong>{fmtCell(viewing.row[c.key], c.format)}</strong>
                </div>
              ))}
            </div>
            <div className="sw-modal-foot">
              <button type="button" className="sw-btn" onClick={() => window.print()}>
                Print
              </button>
              <button
                type="button"
                className="sw-btn sw-btn-primary"
                onClick={() => {
                  const target = viewing;
                  setViewing(null);
                  openEdit(target.module, target.row);
                }}
              >
                Edit Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Switcher Modal */}
      <SoftwareModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        currentSlug={config.slug}
      />

      {toast && <div className="sw-toast">{toast}</div>}
    </div>
  );
}
