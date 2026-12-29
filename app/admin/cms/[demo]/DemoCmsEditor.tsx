"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Demo } from "@/lib/demos";
import type { DemoCmsOverride } from "@/lib/cms-store";
import { SoftwaresButton } from "@/app/components/SoftwareModal";

export function DemoCmsEditor({
  demo,
  allDemos,
}: {
  demo: Demo;
  allDemos: { id: string; brand: string; name: string; accent: string }[];
}) {
  const [form, setForm] = useState<DemoCmsOverride>({
    brand: demo.brand,
    short: demo.short,
    styleLabel: demo.styleLabel,
    eyebrow: demo.eyebrow,
    headline: demo.headline,
    accentWord: demo.accentWord,
    summary: demo.summary,
    cta: demo.cta,
    secondaryCta: demo.secondaryCta,
    location: demo.location,
    hours: demo.hours,
    phone: demo.phone,
    email: demo.email,
    established: demo.established,
    quote: demo.quote,
    quoteBy: demo.quoteBy,
    about: demo.about,
    stats: demo.stats,
    palette: {
      accent: demo.palette.accent,
      accentAlt: demo.palette.accentAlt,
      ink: demo.palette.ink,
      paper: demo.palette.paper,
      hero: demo.palette.hero,
    },
  });
  const [saving, setSaving] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    fetch(`/api/cms?demo=${encodeURIComponent(demo.id)}`)
      .then((r) => r.json())
      .then((res: { data: DemoCmsOverride | null }) => {
        if (res.data) {
          setForm((prev) => ({
            ...prev,
            ...res.data,
            about: res.data?.about ?? prev.about,
            stats: res.data?.stats ?? prev.stats,
            palette: { ...prev.palette, ...res.data?.palette },
          }));
          if (res.data.updatedAt) setUpdatedAt(res.data.updatedAt);
        }
      })
      .catch(() => {});
  }, [demo.id]);

  function notice(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2600);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demo: demo.id, data: form }),
      });
      if (res.ok) {
        const json = (await res.json()) as { data?: DemoCmsOverride };
        if (json.data?.updatedAt) setUpdatedAt(json.data.updatedAt);
        notice(`${demo.brand} CMS saved & live!`);
      } else {
        notice("Failed to save CMS changes.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    setSaving(true);
    try {
      await fetch(`/api/cms?demo=${encodeURIComponent(demo.id)}`, {
        method: "DELETE",
      });
      setForm({
        brand: demo.brand,
        short: demo.short,
        styleLabel: demo.styleLabel,
        eyebrow: demo.eyebrow,
        headline: demo.headline,
        accentWord: demo.accentWord,
        summary: demo.summary,
        cta: demo.cta,
        secondaryCta: demo.secondaryCta,
        location: demo.location,
        hours: demo.hours,
        phone: demo.phone,
        email: demo.email,
        established: demo.established,
        quote: demo.quote,
        quoteBy: demo.quoteBy,
        about: demo.about,
        stats: demo.stats,
        palette: {
          accent: demo.palette.accent,
          accentAlt: demo.palette.accentAlt,
          ink: demo.palette.ink,
          paper: demo.palette.paper,
          hero: demo.palette.hero,
        },
      });
      setUpdatedAt(null);
      notice("Reset to original demo defaults.");
    } finally {
      setSaving(false);
    }
  }

  const updateStat = (idx: number, col: 0 | 1 | 2, val: string) => {
    setForm((prev) => {
      const stats: [string, string, string][] = (prev.stats ?? demo.stats).map(
        (t) => [...t] as [string, string, string]
      );
      stats[idx][col] = val;
      return { ...prev, stats };
    });
  };

  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <Link className="brand" href="/admin">
          <span className="brand-mark" style={{ background: form.palette?.accent || demo.palette.accent }}>
            {demo.monogram}
          </span>
          <span>Marsment Admin</span>
        </Link>

        <span className="side-label">CORE ADMIN</span>
        <nav>
          <Link
            href="/admin"
            style={{
              display: "flex",
              alignItems: "center",
              height: 40,
              padding: "0 11px",
              borderRadius: 4,
              fontSize: 12,
              color: "#657068",
            }}
          >
            ← Back to Overview
          </Link>
        </nav>

        <span className="side-label" style={{ marginTop: 18 }}>
          DEMO CMS PAGES
        </span>
        <nav>
          {allDemos.map((d) => {
            const active = d.id === demo.id;
            return (
              <Link
                key={d.id}
                href={`/admin/cms/${d.id}`}
                className={active ? "active" : ""}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  height: 39,
                  padding: "0 11px",
                  borderRadius: 4,
                  fontSize: 12,
                  background: active ? "#edf3ed" : "transparent",
                  color: active ? "#1f4d3b" : "#657068",
                  fontWeight: active ? 600 : 400,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: d.accent,
                    flexShrink: 0,
                  }}
                />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {d.brand}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="side-bottom">
          <div className="avatar" style={{ background: form.palette?.accent, color: "#fff" }}>
            CMS
          </div>
          <div>
            <b>Demo CMS Editor</b>
            <small>Live JSON Sync</small>
          </div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-top">
          <div className="breadcrumbs">
            <Link href="/admin">Admin</Link> <span>/</span> Demo CMS <span>/</span>{" "}
            <strong>{demo.brand}</strong>
          </div>
          <div className="top-right" style={{ gap: 12 }}>
            <SoftwaresButton label="Softwares" />
            <a
              href={`/demo/${demo.id}`}
              target="_blank"
              rel="noreferrer"
              className="button pale"
              style={{ padding: "8px 12px" }}
            >
              Open Live Demo ↗
            </a>
          </div>
        </header>

        <div className="admin-content">
          <div className="page-title">
            <div>
              <span className="eyebrow">SEPARATE DEMO CMS · {demo.id.toUpperCase()}</span>
              <h1>{demo.brand} CMS</h1>
              <p>
                {demo.name} — Edit headlines, contact info, stats, quotes, and theme colors.
                {updatedAt ? ` Last saved: ${new Date(updatedAt).toLocaleString()}.` : ""}
              </p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                className="button pale"
                onClick={handleReset}
                disabled={saving}
              >
                Reset Defaults
              </button>
              <button
                type="submit"
                form="demo-cms-form"
                className="button dark"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save CMS Changes"}
              </button>
            </div>
          </div>

          <form id="demo-cms-form" onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Brand & Hero */}
            <div className="panel settings-panel">
              <div className="panel-head">
                <div>
                  <h2>Brand & Hero Section</h2>
                  <p>Controls the main header identity and landing hero copy.</p>
                </div>
                <span className="live-pill">LIVE OVERRIDE</span>
              </div>
              <div className="settings-form">
                <label>
                  Brand Name
                  <input
                    value={form.brand ?? ""}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    required
                  />
                </label>
                <label>
                  Short Tagline / Sector
                  <input
                    value={form.short ?? ""}
                    onChange={(e) => setForm({ ...form, short: e.target.value })}
                  />
                </label>
                <label>
                  Hero Eyebrow
                  <input
                    value={form.eyebrow ?? ""}
                    onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                  />
                </label>
                <label>
                  Established Label
                  <input
                    value={form.established ?? ""}
                    onChange={(e) => setForm({ ...form, established: e.target.value })}
                  />
                </label>
                <label>
                  Hero Headline
                  <input
                    value={form.headline ?? ""}
                    onChange={(e) => setForm({ ...form, headline: e.target.value })}
                  />
                </label>
                <label>
                  Highlighted Accent Word
                  <input
                    value={form.accentWord ?? ""}
                    onChange={(e) => setForm({ ...form, accentWord: e.target.value })}
                  />
                </label>
                <label className="wide">
                  Hero Summary Paragraph
                  <textarea
                    rows={3}
                    value={form.summary ?? ""}
                    onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  />
                </label>
                <label>
                  Primary CTA Label
                  <input
                    value={form.cta ?? ""}
                    onChange={(e) => setForm({ ...form, cta: e.target.value })}
                  />
                </label>
                <label>
                  Secondary CTA Label
                  <input
                    value={form.secondaryCta ?? ""}
                    onChange={(e) => setForm({ ...form, secondaryCta: e.target.value })}
                  />
                </label>
              </div>
            </div>

            {/* Theme Palette */}
            <div className="panel settings-panel">
              <div className="panel-head">
                <div>
                  <h2>Theme Color Palette</h2>
                  <p>Customize the brand colors applied live on /demo/{demo.id}.</p>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {(["accent", "accentAlt", "ink", "paper", "hero"] as const).map((k) => (
                    <span
                      key={k}
                      title={k}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        background: form.palette?.[k] ?? demo.palette[k],
                        border: "1px solid #d7d7d0",
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="settings-form" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
                {(
                  [
                    ["accent", "Primary Accent"],
                    ["accentAlt", "Secondary Accent"],
                    ["ink", "Primary Text (Ink)"],
                    ["paper", "Page Background"],
                    ["hero", "Hero Background"],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key}>
                    {label}
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <input
                        type="color"
                        value={form.palette?.[key] ?? demo.palette[key]}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            palette: { ...form.palette, [key]: e.target.value },
                          })
                        }
                        style={{ width: 42, height: 36, padding: 2, cursor: "pointer" }}
                      />
                      <input
                        value={form.palette?.[key] ?? demo.palette[key]}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            palette: { ...form.palette, [key]: e.target.value },
                          })
                        }
                        style={{ flex: 1 }}
                      />
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Contact & About */}
            <div className="panel settings-panel">
              <div className="panel-head">
                <div>
                  <h2>Contact, Hours & Story</h2>
                  <p>Shown in headers, contact page, about page, and footer.</p>
                </div>
              </div>
              <div className="settings-form">
                <label>
                  Contact Email
                  <input
                    value={form.email ?? ""}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label>
                  Phone Number
                  <input
                    value={form.phone ?? ""}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>
                <label>
                  Location / Address
                  <input
                    value={form.location ?? ""}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                  />
                </label>
                <label>
                  Business Hours
                  <input
                    value={form.hours ?? ""}
                    onChange={(e) => setForm({ ...form, hours: e.target.value })}
                  />
                </label>
                <label className="wide">
                  About Paragraph 1
                  <textarea
                    rows={3}
                    value={form.about?.[0] ?? ""}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        about: [e.target.value, form.about?.[1] ?? demo.about[1] ?? ""],
                      })
                    }
                  />
                </label>
                <label className="wide">
                  About Paragraph 2
                  <textarea
                    rows={3}
                    value={form.about?.[1] ?? ""}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        about: [form.about?.[0] ?? demo.about[0] ?? "", e.target.value],
                      })
                    }
                  />
                </label>
                <label className="wide">
                  Featured Quote
                  <textarea
                    rows={2}
                    value={form.quote ?? ""}
                    onChange={(e) => setForm({ ...form, quote: e.target.value })}
                  />
                </label>
                <label className="wide">
                  Quote Attribution
                  <input
                    value={form.quoteBy ?? ""}
                    onChange={(e) => setForm({ ...form, quoteBy: e.target.value })}
                  />
                </label>
              </div>
            </div>

            {/* Key KPI Stats */}
            <div className="panel settings-panel">
              <div className="panel-head">
                <div>
                  <h2>Key Highlight Stats (3 Cards)</h2>
                  <p>Edit the three headline metrics displayed on the demo homepage.</p>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[0, 1, 2].map((i) => {
                  const tuple = (form.stats ?? demo.stats)[i] ?? ["", "", ""];
                  return (
                    <div
                      key={i}
                      className="settings-form"
                      style={{
                        gridTemplateColumns: "1fr 1.2fr 1.5fr",
                        padding: "12px 14px",
                        background: "#f8faf8",
                        borderRadius: 6,
                        border: "1px solid #eceeea",
                      }}
                    >
                      <label>
                        Stat #{i + 1} Value
                        <input
                          value={tuple[0]}
                          onChange={(e) => updateStat(i, 0, e.target.value)}
                        />
                      </label>
                      <label>
                        Label
                        <input
                          value={tuple[1]}
                          onChange={(e) => updateStat(i, 1, e.target.value)}
                        />
                      </label>
                      <label>
                        Sub-note
                        <input
                          value={tuple[2]}
                          onChange={(e) => updateStat(i, 2, e.target.value)}
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
              <div className="wide save-row" style={{ marginTop: 18 }}>
                <button type="submit" className="button dark" disabled={saving}>
                  {saving ? "Saving..." : `Save ${demo.brand} CMS Changes`}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
