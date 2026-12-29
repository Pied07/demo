"use client";

import { useEffect, useState } from "react";
import type { Demo } from "@/lib/demos";
import type { DemoCmsOverride } from "@/lib/cms-store";

export function DemoCmsPanel({
  demo,
  onNotice,
}: {
  demo: Demo;
  onNotice: (msg: string) => void;
}) {
  const buildDefaults = (d: Demo): DemoCmsOverride => ({
    brand: d.brand,
    short: d.short,
    styleLabel: d.styleLabel,
    eyebrow: d.eyebrow,
    headline: d.headline,
    accentWord: d.accentWord,
    summary: d.summary,
    cta: d.cta,
    secondaryCta: d.secondaryCta,
    location: d.location,
    hours: d.hours,
    phone: d.phone,
    email: d.email,
    established: d.established,
    quote: d.quote,
    quoteBy: d.quoteBy,
    about: [...d.about],
    stats: d.stats.map((t) => [...t] as [string, string, string]),
    palette: {
      accent: d.palette.accent,
      accentAlt: d.palette.accentAlt,
      ink: d.palette.ink,
      paper: d.palette.paper,
      hero: d.palette.hero,
    },
  });

  const [form, setForm] = useState<DemoCmsOverride>(() => buildDefaults(demo));
  const [saving, setSaving] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setForm(buildDefaults(demo));
    setUpdatedAt(null);
    fetch(`/api/cms?demo=${encodeURIComponent(demo.id)}`)
      .then((r) => r.json())
      .then((res: { data: DemoCmsOverride | null }) => {
        if (!active || !res.data) return;
        const base = buildDefaults(demo);
        setForm({
          ...base,
          ...res.data,
          about: res.data.about ?? base.about,
          stats: res.data.stats ?? base.stats,
          palette: { ...base.palette, ...res.data.palette },
        });
        if (res.data.updatedAt) setUpdatedAt(res.data.updatedAt);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [demo]);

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
        onNotice(`${demo.brand} CMS saved & live!`);
      } else {
        onNotice("Failed to save CMS changes.");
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
      setForm(buildDefaults(demo));
      setUpdatedAt(null);
      onNotice(`${demo.brand} reset to original defaults.`);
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
    <form
      onSubmit={handleSave}
      style={{ display: "flex", flexDirection: "column", gap: 16 }}
    >
      {/* Header summary bar */}
      <div
        className="panel"
        style={{
          padding: "16px 20px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          borderLeft: `4px solid ${form.palette?.accent ?? demo.palette.accent}`,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <strong style={{ fontSize: 15 }}>{demo.brand}</strong>
            <span className="live-pill">{demo.styleLabel}</span>
          </div>
          <p style={{ margin: "4px 0 0", fontSize: 11, color: "#788078" }}>
            {demo.name} · Editing live content for <code>/demo/{demo.id}</code>
            {updatedAt ? ` · Saved ${new Date(updatedAt).toLocaleString()}` : ""}
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <a
            href={`/demo/${demo.id}`}
            target="_blank"
            rel="noreferrer"
            className="button pale"
          >
            Preview Live Demo ↗
          </a>
          <button
            type="button"
            className="button pale"
            onClick={handleReset}
            disabled={saving}
          >
            Reset Defaults
          </button>
          <button type="submit" className="button dark" disabled={saving}>
            {saving ? "Saving..." : `Save ${demo.brand}`}
          </button>
        </div>
      </div>

      {/* Brand & Hero */}
      <div className="panel settings-panel">
        <div className="panel-head">
          <div>
            <h2>Brand & Hero Section</h2>
            <p>Controls header identity and hero headline on /demo/{demo.id}.</p>
          </div>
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
            <p>Customize brand colors applied directly to /demo/{demo.id}.</p>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {(["accent", "accentAlt", "ink", "paper", "hero"] as const).map((k) => (
              <span
                key={k}
                title={k}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  background: form.palette?.[k] ?? demo.palette[k],
                  border: "1px solid #d7d7d0",
                }}
              />
            ))}
          </div>
        </div>
        <div
          className="settings-form"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(165px, 1fr))" }}
        >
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
                  style={{ width: 40, height: 34, padding: 2, cursor: "pointer" }}
                />
                <input
                  value={form.palette?.[key] ?? demo.palette[key]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      palette: { ...form.palette, [key]: e.target.value },
                    })
                  }
                  style={{ flex: 1, minWidth: 0 }}
                />
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Contact & Story */}
      <div className="panel settings-panel">
        <div className="panel-head">
          <div>
            <h2>Contact, Hours & Story</h2>
            <p>Displayed across header, about, contact, and footer sections.</p>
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

      {/* KPI Stats */}
      <div className="panel settings-panel">
        <div className="panel-head">
          <div>
            <h2>Key Highlight Stats (3 Cards)</h2>
            <p>Edit the three headline metrics displayed on the demo homepage.</p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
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
  );
}
