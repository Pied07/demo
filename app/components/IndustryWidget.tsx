"use client";

import { useState } from "react";
import type { SoftwareProfile, StageColumn, StatusTile } from "@/lib/software-profiles";

const cycleState = (s: StatusTile["state"]): StatusTile["state"] =>
  s === "Ready" ? "Active" : s === "Active" ? "Pending" : s === "Pending" ? "Alert" : "Ready";

export function IndustryBrief({ profile }: { profile: SoftwareProfile }) {
  return (
    <section className="sw-brief" aria-label="Software purpose and real-world uses">
      <div className="sw-brief-top">
        <div>
          <span className="sw-brief-tag">Best For · {profile.idealFor}</span>
          <p className="sw-brief-value">{profile.businessValue}</p>
        </div>
      </div>
      <div className="sw-use-grid">
        {profile.useCases.map((uc) => (
          <div className="sw-use-card" key={uc.title}>
            <strong>{uc.title}</strong>
            <p>{uc.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function IndustryWidget({ profile }: { profile: SoftwareProfile }) {
  const [tiles, setTiles] = useState<StatusTile[]>(profile.tiles ?? []);
  const [stages, setStages] = useState<StageColumn[]>(() =>
    (profile.stages ?? []).map((col) => ({ ...col, cards: [...col.cards] }))
  );
  const [dragging, setDragging] = useState<{ fromCol: number; cardIdx: number } | null>(null);
  const [dragOverCol, setDragOverCol] = useState<number | null>(null);

  function moveCard(fromCol: number, cardIdx: number, toCol: number) {
    if (fromCol === toCol) return;
    setStages((prev) => {
      const next = prev.map((col) => ({ ...col, cards: [...col.cards] }));
      const [card] = next[fromCol].cards.splice(cardIdx, 1);
      if (!card) return prev;
      next[toCol].cards.push(card);
      return next;
    });
  }

  return (
    <section className="sw-panel" style={{ marginBottom: 18 }}>
      <div className="sw-panel-head">
        <div>
          <h2>{profile.widgetTitle}</h2>
          <p>
            {profile.archetype === "pipeline"
              ? `${profile.widgetSubtitle} · Drag & drop cards between columns`
              : profile.widgetSubtitle}
          </p>
        </div>
        <span className="sw-brief-tag" style={{ textTransform: "uppercase", fontSize: "9.5px" }}>
          {profile.archetype === "operations"
            ? "Live Floor / Status"
            : profile.archetype === "pipeline"
              ? "Drag & Drop Pipeline"
              : profile.archetype === "hierarchy"
                ? "Structure / Tree"
                : "Process Tracker"}
        </span>
      </div>

      {profile.archetype === "ledger" && profile.steps && (
        <div className="sw-stepper">
          {profile.steps.map((st, idx) => (
            <div className={`sw-step ${st.state}`} key={st.label}>
              <span className="sw-step-num">
                {st.state === "done" ? "✓" : idx + 1}
              </span>
              <strong>{st.label}</strong>
              <small>{st.detail}</small>
            </div>
          ))}
        </div>
      )}

      {profile.archetype === "pipeline" && stages.length > 0 && (
        <div className="sw-kanban">
          {stages.map((col, colIdx) => (
            <div
              className={`sw-kan-col ${dragOverCol === colIdx ? "drag-over" : ""}`}
              key={col.stage}
              style={{ ["--col-color" as string]: col.color }}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverCol !== colIdx) setDragOverCol(colIdx);
              }}
              onDragLeave={() => {
                if (dragOverCol === colIdx) setDragOverCol(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragging) {
                  moveCard(dragging.fromCol, dragging.cardIdx, colIdx);
                }
                setDragging(null);
                setDragOverCol(null);
              }}
            >
              <div className="sw-kan-head">
                <span>{col.stage}</span>
                <span>{col.cards.length}</span>
              </div>
              {col.cards.map((card, cardIdx) => {
                const isDragging =
                  dragging?.fromCol === colIdx && dragging?.cardIdx === cardIdx;
                return (
                  <div
                    className={`sw-kan-card ${isDragging ? "dragging" : ""}`}
                    key={`${col.stage}-${card.title}-${cardIdx}`}
                    draggable
                    onDragStart={(e) => {
                      setDragging({ fromCol: colIdx, cardIdx });
                      e.dataTransfer.effectAllowed = "move";
                      e.dataTransfer.setData("text/plain", card.title);
                    }}
                    onDragEnd={() => {
                      setDragging(null);
                      setDragOverCol(null);
                    }}
                  >
                    <strong>{card.title}</strong>
                    <p>{card.subtitle}</p>
                    <div className="sw-kan-foot">
                      <span>{card.meta}</span>
                      {card.value && <b>{card.value}</b>}
                    </div>
                  </div>
                );
              })}
              {col.cards.length === 0 && (
                <div
                  style={{
                    fontSize: 11,
                    color: "var(--sw-muted)",
                    textAlign: "center",
                    padding: "16px 8px",
                    border: "1px dashed var(--sw-line)",
                    borderRadius: "var(--sw-r-sm)",
                  }}
                >
                  Drop card here
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {profile.archetype === "operations" && tiles.length > 0 && (
        <div className="sw-tile-grid">
          {tiles.map((t, idx) => (
            <button
              type="button"
              key={t.code}
              className={`sw-tile st-${t.state.toLowerCase()}`}
              onClick={() =>
                setTiles((prev) =>
                  prev.map((item, i) =>
                    i === idx ? { ...item, state: cycleState(item.state) } : item
                  )
                )
              }
              title="Click to cycle status"
            >
              <div className="sw-tile-top">
                <span className="sw-tile-code">{t.code}</span>
                <span className="sw-tile-state">{t.state}</span>
              </div>
              <strong>{t.label}</strong>
              <small>{t.detail}</small>
            </button>
          ))}
        </div>
      )}

      {profile.archetype === "hierarchy" && profile.treeNodes && (
        <div className="sw-tree">
          {profile.treeNodes.map((root) => (
            <div key={root.id} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <div className="sw-tree-root">
                <strong>{root.name}</strong>
                <span>{root.role}</span>
                <b>{root.metric}</b>
              </div>
              {root.children && (
                <div className="sw-tree-children">
                  {root.children.map((ch) => (
                    <div className="sw-tree-node" key={ch.name}>
                      <strong>{ch.name}</strong>
                      <span>{ch.role}</span>
                      <b>{ch.metric}</b>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
