"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  SOFTWARE_CATEGORIES,
  softwareMetaList,
  type SoftwareCategory,
} from "@/lib/softwares";
import { SoftwaresButton } from "./SoftwareModal";
import "./SoftwareModal.css";

export function SoftwareDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SoftwareCategory | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return softwareMetaList.filter((s) => {
      if (category !== "All" && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.brand.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f4f6fa",
        color: "#0f172a",
        fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
      }}
    >
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "rgba(15, 23, 42, 0.96)",
          backdropFilter: "blur(8px)",
          color: "#f8fafc",
          padding: "0 5%",
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "15px",
            textDecoration: "none",
          }}
        >
          <span
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              display: "grid",
              placeItems: "center",
              background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
              fontWeight: 800,
            }}
          >
            M
          </span>
          <span>Marsment Softwares</span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <Link
            href="/"
            style={{ color: "#cbd5e1", fontSize: "13px", textDecoration: "none" }}
          >
            Website Demos
          </Link>
          <Link
            href="/admin"
            style={{ color: "#cbd5e1", fontSize: "13px", textDecoration: "none" }}
          >
            Admin CMS
          </Link>
          <SoftwaresButton variant="light" />
        </div>
      </header>

      <section
        style={{
          padding: "56px 5% 36px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "#f8fafc",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#67e8f9",
            }}
          >
            MARSMENT · SOFTWARE DEMO PORTFOLIO
          </span>
          <h1
            style={{
              fontFamily: "var(--font-jakarta), Inter, sans-serif",
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              margin: "12px 0 14px",
              lineHeight: 1.08,
              maxWidth: "780px",
            }}
          >
            20 Ready-to-Use Software Dashboards. Every One Uniquely Crafted.
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: "#cbd5e1",
              maxWidth: "680px",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            Explore ERP, CRM, HRMS, MLM, Hospital, Hotel, Restaurant, E-commerce, Logistics,
            and more — each with its own theme, colors, typography, interactive analytics graphs,
            and full CRUD modules.
          </p>
        </div>
      </section>

      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "28px 5% 64px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "24px",
          }}
        >
          <div className="msw-search" style={{ maxWidth: "360px" }}>
            <span className="msw-search-icon" aria-hidden="true">
              &#8981;
            </span>
            <input
              type="search"
              placeholder="Search by software, module, or industry..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="msw-cats">
            {(["All", ...SOFTWARE_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                className={`msw-cat ${category === cat ? "active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="msw-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "18px" }}>
          {filtered.map((s) => (
            <Link
              key={s.slug}
              href={`/software/${s.slug}`}
              className="msw-card"
              style={
                {
                  "--c-accent": s.theme.accent,
                  "--c-alt": s.theme.accentAlt,
                  "--c-soft": s.theme.accentSoft,
                  "--c-on": s.theme.onAccent,
                  padding: "20px",
                } as CSSProperties
              }
            >
              <div className="msw-card-top">
                <span className="msw-icon" style={{ width: 42, height: 42, fontSize: 18 }}>
                  {s.icon}
                </span>
                <span className="msw-num">
                  #{s.number} / 20
                  <span className={`msw-mode-pill ${s.theme.mode}`}>{s.theme.mode}</span>
                </span>
              </div>
              <div>
                <h3 style={{ fontSize: "16px" }}>{s.name}</h3>
                <div className="msw-card-brand">
                  {s.brand} · {s.styleLabel}
                </div>
              </div>
              <p style={{ fontSize: "13px" }}>{s.tagline}</p>
              <div className="msw-card-tags">
                {s.highlights.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
              <div className="msw-card-foot" style={{ marginTop: "6px" }}>
                <span>Open live dashboard →</span>
                <span className="msw-swatches">
                  <i style={{ background: s.theme.sidebarBg }} />
                  <i style={{ background: s.theme.accent }} />
                  <i style={{ background: s.theme.accentAlt }} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
