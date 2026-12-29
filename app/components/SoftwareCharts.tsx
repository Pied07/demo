"use client";

import { useState } from "react";
import type { ChartSeriesPoint, DistributionPoint } from "@/lib/softwares";

export function SparkBars({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data, 1);
  return (
    <div className="sw-spark" aria-hidden="true">
      {data.map((val, i) => (
        <span
          key={i}
          style={{
            height: `${Math.max(16, Math.round((val / max) * 100))}%`,
            background: i === data.length - 1 ? color : undefined,
            opacity: i === data.length - 1 ? 1 : 0.4 + (i / data.length) * 0.4,
          }}
        />
      ))}
    </div>
  );
}

export function AreaLineChart({
  data,
  primaryLabel,
  secondaryLabel,
  color1,
  color2,
}: {
  data: ChartSeriesPoint[];
  primaryLabel: string;
  secondaryLabel: string;
  color1: string;
  color2: string;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const w = 640;
  const h = 210;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const maxVal = Math.max(
    ...data.map((d) => Math.max(d.primary, d.secondary)),
    10
  );
  const yMax = Math.ceil((maxVal * 1.15) / 10) * 10;

  const xPos = (i: number) =>
    data.length <= 1 ? padL : padL + (i / (data.length - 1)) * innerW;
  const yPos = (v: number) => padT + innerH - (v / yMax) * innerH;

  const linePath = (vals: number[]) =>
    vals
      .map((v, i) => `${i === 0 ? "M" : "L"}${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`)
      .join(" ");

  const pVals = data.map((d) => d.primary);
  const sVals = data.map((d) => d.secondary);
  const pLine = linePath(pVals);
  const sLine = linePath(sVals);
  const pArea = `${pLine} L${xPos(data.length - 1).toFixed(1)},${(padT + innerH).toFixed(1)} L${padL},${(padT + innerH).toFixed(1)} Z`;

  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const gradId = `sw-grad-${color1.replace(/[^a-z0-9]/gi, "")}`;

  return (
    <div className="sw-chart-wrap">
      <div className="sw-chart-legend">
        <span>
          <i style={{ background: color1 }} />
          {primaryLabel}
        </span>
        <span>
          <i style={{ background: color2 }} />
          {secondaryLabel}
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="sw-svg-chart" role="img" aria-label={`${primaryLabel} vs ${secondaryLabel}`}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color1} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color1} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {ticks.map((t) => {
          const y = padT + innerH * (1 - t);
          const val = Math.round(yMax * t);
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                className="sw-grid-line"
              />
              <text x={padL - 8} y={y + 4} textAnchor="end" className="sw-axis-label">
                {val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}
              </text>
            </g>
          );
        })}

        <path d={pArea} fill={`url(#${gradId})`} />
        <path d={pLine} fill="none" stroke={color1} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
        <path d={sLine} fill="none" stroke={color2} strokeWidth="2.2" strokeDasharray="5 4" strokeLinejoin="round" strokeLinecap="round" />

        {data.map((d, i) => {
          const x = xPos(i);
          const y1 = yPos(d.primary);
          const y2 = yPos(d.secondary);
          const active = hoverIdx === i;
          return (
            <g
              key={d.label}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              style={{ cursor: "pointer" }}
            >
              <rect
                x={x - innerW / data.length / 2}
                y={padT}
                width={innerW / data.length}
                height={innerH + padB}
                fill="transparent"
              />
              {active && (
                <line
                  x1={x}
                  y1={padT}
                  x2={x}
                  y2={padT + innerH}
                  stroke={color1}
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
              )}
              <circle
                cx={x}
                cy={y1}
                r={active ? 5.5 : 3.2}
                fill={color1}
                stroke="var(--sw-surface)"
                strokeWidth="2"
              />
              <circle
                cx={x}
                cy={y2}
                r={active ? 4.8 : 2.8}
                fill={color2}
                stroke="var(--sw-surface)"
                strokeWidth="1.8"
              />
              <text x={x} y={h - 8} textAnchor="middle" className="sw-axis-label">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>

      {hoverIdx !== null && data[hoverIdx] && (
        <div
          className="sw-chart-tooltip"
          style={{
            left: `${Math.min(78, Math.max(8, ((hoverIdx + 0.5) / data.length) * 100))}%`,
          }}
        >
          <strong>{data[hoverIdx].label}</strong>
          <span>
            <i style={{ background: color1 }} /> {primaryLabel}: <b>{data[hoverIdx].primary.toLocaleString()}</b>
          </span>
          <span>
            <i style={{ background: color2 }} /> {secondaryLabel}: <b>{data[hoverIdx].secondary.toLocaleString()}</b>
          </span>
        </div>
      )}
    </div>
  );
}

export function BarMetricChart({
  data,
  color,
  altColor,
}: {
  data: { label: string; value: number }[];
  color: string;
  altColor: string;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="sw-bar-chart" role="img" aria-label="Bar chart breakdown">
      {data.map((d, i) => {
        const pct = Math.max(10, Math.round((d.value / max) * 100));
        return (
          <div
            key={d.label}
            className="sw-bar-col"
            onMouseEnter={() => setHoverIdx(i)}
            onMouseLeave={() => setHoverIdx(null)}
          >
            <span className="sw-bar-val">
              {hoverIdx === i ? d.value.toLocaleString() : d.value >= 1000 ? `${(d.value / 1000).toFixed(1)}k` : d.value}
            </span>
            <div className="sw-bar-track">
              <div
                className="sw-bar-fill"
                style={{
                  height: `${pct}%`,
                  background: i % 2 === 0 ? color : altColor,
                  opacity: hoverIdx === null || hoverIdx === i ? 1 : 0.45,
                }}
              />
            </div>
            <span className="sw-bar-lbl">{d.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function DonutChart({
  data,
  centerLabel,
  colors,
}: {
  data: DistributionPoint[];
  centerLabel: string;
  colors: string[];
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const r = 56;
  const cx = 74;
  const cy = 74;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="sw-donut-wrap">
      <svg viewBox="0 0 148 148" className="sw-donut-svg" role="img" aria-label="Distribution donut chart">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--sw-line)" strokeWidth="18" />
        {data.map((d, i) => {
          const frac = d.value / total;
          const dash = frac * circ;
          const segOffset = offset;
          offset += dash;
          return (
            <circle
              key={d.label}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={colors[i % colors.length]}
              strokeWidth={hoverIdx === i ? 22 : 18}
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeDashoffset={-segOffset}
              transform={`rotate(-90 ${cx} ${cy})`}
              style={{ transition: "stroke-width 0.16s ease", cursor: "pointer" }}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
            />
          );
        })}
        <text x={cx} y={cy + 2} textAnchor="middle" className="sw-donut-center">
          {hoverIdx !== null ? `${Math.round((data[hoverIdx].value / total) * 100)}%` : centerLabel}
        </text>
        <text x={cx} y={cy + 18} textAnchor="middle" className="sw-donut-sub">
          {hoverIdx !== null ? data[hoverIdx].label : "TOTAL"}
        </text>
      </svg>

      <div className="sw-donut-legend">
        {data.map((d, i) => (
          <div
            key={d.label}
            className={`sw-donut-item ${hoverIdx === i ? "active" : ""}`}
            onMouseEnter={() => setHoverIdx(i)}
            onMouseLeave={() => setHoverIdx(null)}
          >
            <i style={{ background: colors[i % colors.length] }} />
            <span>{d.label}</span>
            <b>{Math.round((d.value / total) * 100)}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}
