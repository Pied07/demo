"use client";

import { useMemo, useState } from "react";

export type MlmMemberRow = Record<string, string | number>;

type LegType = "Root" | "Left" | "Right" | "Extra";

interface TreeNode {
  row: MlmMemberRow;
  id: string;
  code: string;
  name: string;
  sponsor: string;
  rank: string;
  volume: number;
  status: string;
  leg: LegType;
  children: TreeNode[];
}

interface PositionedNode {
  node: TreeNode;
  x: number;
  y: number;
  depth: number;
}

interface PositionedEdge {
  from: PositionedNode;
  to: PositionedNode;
  leg: LegType;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function normalizeLeg(raw: unknown): "Left" | "Right" | "Root" | null {
  const s = String(raw ?? "").trim().toLowerCase();
  if (s === "left" || s === "l") return "Left";
  if (s === "right" || s === "r") return "Right";
  if (s === "root") return "Root";
  return null;
}

function statusClass(status: string): string {
  const s = status.toLowerCase();
  if (s.includes("active") && !s.includes("inactive")) return "active";
  if (s.includes("suspend") || s.includes("lock")) return "suspended";
  return "inactive";
}

function buildForest(rows: MlmMemberRow[]): TreeNode[] {
  if (rows.length === 0) return [];

  const byCode = new Map<string, MlmMemberRow>();
  for (const r of rows) {
    const code = String(r.code ?? "").trim();
    if (code) byCode.set(code.toUpperCase(), r);
  }

  const childrenMap = new Map<string, MlmMemberRow[]>();
  const roots: MlmMemberRow[] = [];

  for (const r of rows) {
    const sponsor = String(r.sponsor ?? "").trim().toUpperCase();
    if (!sponsor || sponsor === "ROOT" || !byCode.has(sponsor)) {
      roots.push(r);
    } else {
      const list = childrenMap.get(sponsor) ?? [];
      list.push(r);
      childrenMap.set(sponsor, list);
    }
  }

  // Fallback if all nodes form a cycle
  const effectiveRoots = roots.length > 0 ? roots : [rows[0]];
  const visited = new Set<string>();

  function buildNode(row: MlmMemberRow, assignedLeg: LegType): TreeNode {
    const code = String(row.code ?? row.id ?? "").trim();
    const key = code.toUpperCase();
    visited.add(key);

    const rawChildren = (childrenMap.get(key) ?? []).filter(
      (ch) => !visited.has(String(ch.code ?? ch.id ?? "").trim().toUpperCase())
    );

    // Separate explicit Left/Right and unassigned children
    let leftChild: MlmMemberRow | null = null;
    let rightChild: MlmMemberRow | null = null;
    const extras: MlmMemberRow[] = [];

    for (const ch of rawChildren) {
      const explicit = normalizeLeg(ch.leg);
      if (explicit === "Left" && !leftChild) {
        leftChild = ch;
      } else if (explicit === "Right" && !rightChild) {
        rightChild = ch;
      } else if (!leftChild && explicit !== "Right") {
        leftChild = ch;
      } else if (!rightChild && explicit !== "Left") {
        rightChild = ch;
      } else {
        extras.push(ch);
      }
    }

    const orderedChildren: { row: MlmMemberRow; leg: LegType }[] = [];
    if (leftChild) orderedChildren.push({ row: leftChild, leg: "Left" });
    for (const ex of extras) {
      const explicit = normalizeLeg(ex.leg);
      orderedChildren.push({ row: ex, leg: explicit === "Left" || explicit === "Right" ? explicit : "Extra" });
    }
    if (rightChild) orderedChildren.push({ row: rightChild, leg: "Right" });

    return {
      row,
      id: String(row.id ?? code),
      code,
      name: String(row.name ?? "Unknown"),
      sponsor: String(row.sponsor ?? "ROOT"),
      rank: String(row.rank ?? "Starter"),
      volume: Number(row.volume ?? 0),
      status: String(row.status ?? "Active"),
      leg: assignedLeg,
      children: orderedChildren.map((c) => buildNode(c.row, c.leg)),
    };
  }

  return effectiveRoots.map((r) => buildNode(r, "Root"));
}

function sumSubtreeVolume(node: TreeNode): number {
  return node.volume + node.children.reduce((acc, ch) => acc + sumSubtreeVolume(ch), 0);
}

function countSubtreeNodes(node: TreeNode): number {
  return 1 + node.children.reduce((acc, ch) => acc + countSubtreeNodes(ch), 0);
}

export function MlmNetworkTree({
  rows,
  currency = "$",
  compact = false,
  onSelectMember,
}: {
  rows: MlmMemberRow[];
  currency?: string;
  compact?: boolean;
  onSelectMember?: (row: MlmMemberRow) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const nodeSize = compact ? 52 : 62;
  const slotWidth = compact ? 98 : 118;
  const levelGap = compact ? 112 : 132;
  const padX = 88;
  const padTop = compact ? 42 : 52;
  const padBottom = compact ? 64 : 78;

  const { nodes, edges, width, height, leftBv, rightBv, leftCount, rightCount } = useMemo(() => {
    const forest = buildForest(rows);
    const positioned: PositionedNode[] = [];
    const linkList: PositionedEdge[] = [];
    const minSep = slotWidth; // minimum center-to-center distance at any depth

    interface LayoutResult {
      root: PositionedNode;
      all: PositionedNode[];
      minXByDepth: Map<number, number>;
      maxXByDepth: Map<number, number>;
    }

    function shiftResult(res: LayoutResult, dx: number) {
      if (dx === 0) return;
      for (const p of res.all) {
        p.x += dx;
      }
      for (const [d, v] of res.minXByDepth.entries()) {
        res.minXByDepth.set(d, v + dx);
      }
      for (const [d, v] of res.maxXByDepth.entries()) {
        res.maxXByDepth.set(d, v + dx);
      }
    }

    function mergeContours(base: LayoutResult, other: LayoutResult) {
      for (const [d, v] of other.minXByDepth.entries()) {
        const cur = base.minXByDepth.get(d);
        base.minXByDepth.set(d, cur === undefined ? v : Math.min(cur, v));
      }
      for (const [d, v] of other.maxXByDepth.entries()) {
        const cur = base.maxXByDepth.get(d);
        base.maxXByDepth.set(d, cur === undefined ? v : Math.max(cur, v));
      }
    }

    function requiredShift(leftMax: Map<number, number>, rightMin: Map<number, number>, gap: number): number {
      let shift = 0;
      for (const [d, rMin] of rightMin.entries()) {
        const lMax = leftMax.get(d);
        if (lMax !== undefined) {
          const overlap = lMax + gap - rMin;
          if (overlap > shift) shift = overlap;
        }
      }
      return shift;
    }

    function layoutSubtree(node: TreeNode, depth: number): LayoutResult {
      const y = depth * levelGap + padTop;

      if (node.children.length === 0) {
        const current: PositionedNode = { node, x: 0, y, depth };
        return {
          root: current,
          all: [current],
          minXByDepth: new Map([[depth, 0]]),
          maxXByDepth: new Map([[depth, 0]]),
        };
      }

      const childResults = node.children.map((ch) => layoutSubtree(ch, depth + 1));

      // Place each sibling subtree cleanly to the right of all previous siblings
      const combined: LayoutResult = {
        root: childResults[0].root,
        all: [...childResults[0].all],
        minXByDepth: new Map(childResults[0].minXByDepth),
        maxXByDepth: new Map(childResults[0].maxXByDepth),
      };

      for (let i = 1; i < childResults.length; i++) {
        const next = childResults[i];
        const dx = requiredShift(combined.maxXByDepth, next.minXByDepth, minSep);
        shiftResult(next, dx);
        combined.all.push(...next.all);
        mergeContours(combined, next);
      }

      let x = 0;
      if (childResults.length === 1) {
        // Offset single child visibly to the Left or Right under parent
        const only = childResults[0].root;
        const offset = slotWidth * 0.45;
        if (only.node.leg === "Left") {
          x = only.x + offset;
        } else if (only.node.leg === "Right") {
          x = only.x - offset;
        } else {
          x = only.x;
        }
      } else {
        const first = childResults[0].root;
        const last = childResults[childResults.length - 1].root;
        x = (first.x + last.x) / 2;
      }

      const current: PositionedNode = { node, x, y, depth };
      combined.root = current;
      combined.all.push(current);
      combined.minXByDepth.set(depth, x);
      combined.maxXByDepth.set(depth, x);

      for (const ch of childResults) {
        linkList.push({ from: current, to: ch.root, leg: ch.root.node.leg });
      }
      return combined;
    }

    if (forest.length > 0) {
      const firstRoot = layoutSubtree(forest[0], 0);
      const mergedAll = [...firstRoot.all];
      const mergedMax = new Map(firstRoot.maxXByDepth);

      for (let i = 1; i < forest.length; i++) {
        const nextRoot = layoutSubtree(forest[i], 0);
        const dx = requiredShift(mergedMax, nextRoot.minXByDepth, minSep * 1.4);
        shiftResult(nextRoot, dx);
        mergedAll.push(...nextRoot.all);
        for (const [d, v] of nextRoot.maxXByDepth.entries()) {
          const cur = mergedMax.get(d);
          mergedMax.set(d, cur === undefined ? v : Math.max(cur, v));
        }
      }

      positioned.push(...mergedAll);
    }

    // Shift entire forest so leftmost node sits at padX
    const minX = positioned.length ? Math.min(...positioned.map((p) => p.x)) : 0;
    const normalizeDx = padX - minX;
    for (const p of positioned) p.x += normalizeDx;

    const maxX = positioned.length ? Math.max(...positioned.map((p) => p.x)) : 400;
    const maxY = positioned.length ? Math.max(...positioned.map((p) => p.y)) : 200;

    // Leg totals relative to primary root
    let lBv = 0;
    let rBv = 0;
    let lCount = 0;
    let rCount = 0;
    if (forest[0]) {
      for (const ch of forest[0].children) {
        if (ch.leg === "Left") {
          lBv += sumSubtreeVolume(ch);
          lCount += countSubtreeNodes(ch);
        } else if (ch.leg === "Right") {
          rBv += sumSubtreeVolume(ch);
          rCount += countSubtreeNodes(ch);
        }
      }
    }

    return {
      nodes: positioned,
      edges: linkList,
      width: Math.max(520, maxX + padX),
      height: maxY + nodeSize / 2 + padBottom,
      leftBv: lBv,
      rightBv: rBv,
      leftCount: lCount,
      rightCount: rCount,
    };
  }, [rows, slotWidth, levelGap, padX, padTop, padBottom, nodeSize]);

  if (rows.length === 0) {
    return (
      <div className="sw-mlm-empty">
        No network members found. Add a distributor to generate the binary tree.
      </div>
    );
  }

  return (
    <div className={`sw-mlm-tree-shell ${compact ? "compact" : ""}`}>
      {/* Toolbar: Leg stats + Legend + Zoom */}
      <div className="sw-mlm-toolbar">
        <div className="sw-mlm-leg-stats">
          <span className="sw-mlm-chip root">
            <span className="dot" />
            {rows.length} Members
          </span>
          <span className="sw-mlm-chip left">
            <span className="dot" />
            Left Leg: {leftCount} · {currency}
            {leftBv.toLocaleString()}
          </span>
          <span className="sw-mlm-chip right">
            <span className="dot" />
            Right Leg: {rightCount} · {currency}
            {rightBv.toLocaleString()}
          </span>
        </div>

        <div className="sw-mlm-controls">
          <div className="sw-mlm-legend" aria-label="Status legend">
            <span><i className="sw-mlm-sdot active" />Active</span>
            <span><i className="sw-mlm-sdot inactive" />Inactive</span>
            <span><i className="sw-mlm-sdot suspended" />Suspended</span>
          </div>
          <div className="sw-mlm-zoom">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(1))))}
              aria-label="Zoom out"
              title="Zoom out"
            >
              −
            </button>
            <span>{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(1))))}
              aria-label="Zoom in"
              title="Zoom in"
            >
              +
            </button>
            {zoom !== 1 && (
              <button
                type="button"
                className="reset"
                onClick={() => setZoom(1)}
                title="Reset zoom"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Scrollable Graph Canvas */}
      <div className="sw-mlm-canvas-scroll">
        <div
          className="sw-mlm-canvas-scaler"
          style={{
            width: Math.round(width * zoom),
            height: Math.round(height * zoom),
          }}
        >
          <div
            className="sw-mlm-canvas"
            style={{
              width,
              height,
              transform: `scale(${zoom})`,
              transformOrigin: "top left",
            }}
          >
            {/* SVG Edges Layer */}
            <svg
              className="sw-mlm-edges"
              width={width}
              height={height}
              viewBox={`0 0 ${width} ${height}`}
              aria-hidden="true"
            >
              {edges.map((edge) => {
                const startX = edge.from.x;
                const startY = edge.from.y + nodeSize / 2;
                const endX = edge.to.x;
                const endY = edge.to.y - nodeSize / 2;
                const midY = startY + (endY - startY) * 0.5;
                const path = `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`;

                // Approximate badge position along the Bezier at t = 0.55
                const t = 0.55;
                const mt = 1 - t;
                const bx =
                  mt * mt * mt * startX +
                  3 * mt * mt * t * startX +
                  3 * mt * t * t * endX +
                  t * t * t * endX;
                const by =
                  mt * mt * mt * startY +
                  3 * mt * mt * t * midY +
                  3 * mt * t * t * midY +
                  t * t * t * endY;

                const legCls =
                  edge.leg === "Left" ? "left" : edge.leg === "Right" ? "right" : "extra";
                const isHighlighted =
                  hoveredId === edge.to.node.id || hoveredId === edge.from.node.id;

                return (
                  <g key={`${edge.from.node.id}-${edge.to.node.id}`}>
                    <path
                      d={path}
                      className={`sw-mlm-edge ${legCls} ${isHighlighted ? "highlight" : ""}`}
                    />
                    {(edge.leg === "Left" || edge.leg === "Right") && (
                      <g transform={`translate(${bx}, ${by})`}>
                        <circle r={9.5} className={`sw-mlm-edge-badge-bg ${legCls}`} />
                        <text
                          y={0.5}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="sw-mlm-edge-badge-txt"
                        >
                          {edge.leg === "Left" ? "L" : "R"}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Round DSA Nodes Layer */}
            {nodes.map((p) => {
              const { node } = p;
              const isHovered = hoveredId === node.id;
              const legCls = node.leg.toLowerCase();
              const stCls = statusClass(node.status);
              const tooltipBelow = p.depth === 0;

              return (
                <div
                  key={node.id}
                  className={`sw-mlm-node-wrap ${isHovered ? "is-hovered" : ""}`}
                  style={{
                    left: p.x,
                    top: p.y,
                    width: nodeSize,
                    height: nodeSize,
                    marginLeft: -nodeSize / 2,
                    marginTop: -nodeSize / 2,
                  }}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                >
                  <button
                    type="button"
                    className={`sw-mlm-circle ${legCls} st-${stCls}`}
                    style={{ width: nodeSize, height: nodeSize }}
                    onClick={() => onSelectMember?.(node.row)}
                    aria-label={`${node.name} (${node.code}) - ${node.leg === "Root" ? "Root" : `${node.leg} Leg`}, ${node.rank}, ${currency}${node.volume.toLocaleString()}`}
                  >
                    <span className="sw-mlm-initials">{getInitials(node.name)}</span>
                    <span className={`sw-mlm-node-status ${stCls}`} aria-hidden="true" />
                  </button>

                  <span className="sw-mlm-code-pill">{node.code}</span>

                  {/* Hover Tooltip showing full name & leg details */}
                  <div
                    className={`sw-mlm-tooltip ${tooltipBelow ? "below" : "above"}`}
                    role="tooltip"
                  >
                    <div className="sw-mlm-tt-head">
                      <strong>{node.name}</strong>
                      <span className={`sw-mlm-tt-leg ${legCls}`}>
                        {node.leg === "Root"
                          ? "Root"
                          : node.leg === "Extra"
                            ? "Extra"
                            : `${node.leg} Leg`}
                      </span>
                    </div>
                    <div className="sw-mlm-tt-grid">
                      <span>ID: <b>{node.code}</b></span>
                      <span>Rank: <b>{node.rank}</b></span>
                      <span>Sponsor: <b>{node.sponsor}</b></span>
                      <span>Status: <b>{node.status}</b></span>
                    </div>
                    <div className="sw-mlm-tt-bv">
                      Group BV: <b>{currency}{node.volume.toLocaleString()}</b>
                    </div>
                    {onSelectMember && (
                      <div className="sw-mlm-tt-hint">Click node to view full details</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="sw-mlm-footnote">
        Hover over any circular node to see the full distributor name, leg position, rank, and Group BV.
        {onSelectMember ? " Click a node to open full details." : ""}
      </p>
    </div>
  );
}
