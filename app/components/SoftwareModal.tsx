"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  SOFTWARE_CATEGORIES,
  softwareMetaList,
  type SoftwareCategory,
} from "@/lib/softwares";
import { softwareProfiles } from "@/lib/software-profiles";
import "./SoftwareModal.css";

export function SoftwareModal({
  open,
  onClose,
  currentSlug,
}: {
  open: boolean;
  onClose: () => void;
  currentSlug?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SoftwareCategory | "All">("All");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return softwareMetaList.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!q) return true;
      const profile = softwareProfiles[item.slug];
      return (
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (profile?.idealFor.toLowerCase().includes(q) ?? false) ||
        item.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="msw-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Marsment Software Demo Portfolio"
      onClick={onClose}
    >
      <div className="msw-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="msw-head">
          <div>
            <span className="msw-eyebrow">Marsment · Software Demo Portfolio</span>
            <h2>Select a Software Demo</h2>
            <p>
              20 industry-specific dashboards — each with tailored workflows, real-world use cases, and interactive analytics.
            </p>
          </div>
          <button
            type="button"
            className="msw-close"
            onClick={onClose}
            aria-label="Close software selector"
          >
            &times;
          </button>
        </div>

        <div className="msw-toolbar">
          <div className="msw-search">
            <span className="msw-search-icon" aria-hidden="true">
              &#8981;
            </span>
            <input
              type="search"
              placeholder="Search ERP, CRM, Hospital, MLM, Hotel, use case..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
          <div className="msw-cats" role="tablist" aria-label="Filter by category">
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

        <div className="msw-body">
          {filtered.length === 0 ? (
            <div className="msw-empty">
              No software matched &ldquo;{query}&rdquo;. Try searching another industry or reset filters.
            </div>
          ) : (
            <div className="msw-grid">
              {filtered.map((s) => {
                const profile = softwareProfiles[s.slug];
                return (
                  <Link
                    key={s.slug}
                    href={`/software/${s.slug}`}
                    className={`msw-card ${currentSlug === s.slug ? "current" : ""}`}
                    onClick={onClose}
                    style={
                      {
                        "--c-accent": s.theme.accent,
                        "--c-alt": s.theme.accentAlt,
                        "--c-soft": s.theme.mode === "light" ? s.theme.accentSoft : "#f1f5f9",
                        "--c-on": s.theme.onAccent,
                      } as CSSProperties
                    }
                  >
                    <div className="msw-card-top">
                      <span className="msw-icon" aria-hidden="true">
                        {s.icon}
                      </span>
                      <span className="msw-num">
                        #{s.number}
                        <span className={`msw-mode-pill ${s.theme.mode}`}>
                          {s.theme.mode}
                        </span>
                      </span>
                    </div>
                    <div>
                      <h3>{s.name}</h3>
                      <div className="msw-card-brand">{s.brand}</div>
                    </div>
                    <p>{s.tagline}</p>
                    {profile && (
                      <div
                        style={{
                          fontSize: "10.5px",
                          color: "#334155",
                          background: "#f8fafc",
                          border: "1px solid #e2e8f0",
                          borderRadius: "7px",
                          padding: "5px 8px",
                          lineHeight: 1.35,
                        }}
                      >
                        <strong style={{ color: s.theme.accent }}>Best for:</strong>{" "}
                        {profile.idealFor}
                      </div>
                    )}
                    <div className="msw-card-tags">
                      {s.highlights.slice(0, 3).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="msw-card-foot">
                      <span>
                        {currentSlug === s.slug ? "Currently viewing" : "Launch demo →"}
                      </span>
                      <span className="msw-swatches" title={s.styleLabel}>
                        <i style={{ background: s.theme.sidebarBg }} />
                        <i style={{ background: s.theme.accent }} />
                        <i style={{ background: s.theme.accentAlt }} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="msw-foot">
          <span>
            Showing <strong>{filtered.length}</strong> of {softwareMetaList.length} Marsment softwares
          </span>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <Link href="/software" onClick={onClose}>
              Full directory page &rarr;
            </Link>
            <Link href="/admin" onClick={onClose}>
              Admin CMS
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function SoftwaresButton({
  label = "Softwares",
  variant = "dark",
  currentSlug,
  style,
}: {
  label?: string;
  variant?: "dark" | "light" | "accent";
  currentSlug?: string;
  style?: CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`msw-trigger ${
          variant === "light"
            ? "msw-trigger-light"
            : variant === "accent"
              ? "msw-trigger-accent"
              : ""
        }`}
        style={style}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="msw-trigger-grid" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>{label}</span>
        <span className="msw-trigger-count">20</span>
      </button>
      <SoftwareModal open={open} onClose={() => setOpen(false)} currentSlug={currentSlug} />
    </>
  );
}
