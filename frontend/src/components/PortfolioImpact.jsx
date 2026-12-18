import React, { useState, useRef, useEffect } from 'react';
import { LuTrendingUp } from 'react-icons/lu';

// Chart geometry in CSS pixels. The width follows the container, so text never scales down.
const PAD = { top: 20, right: 16, bottom: 28, left: 48 };

const money = (v) => (v >= 1000 ? `$${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}K` : `$${v}`);

// A "nice" axis maximum and 4 evenly spaced ticks
const niceTicks = (max) => {
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw);
  return [0, 1, 2, 3, 4].map((i) => i * step);
};

/**
 * Projected business impact for a portfolio item.
 * Everything here is an illustrative estimate, and the UI says so in three places:
 * the "Estimate" badge, the dashed projection line and the footnote.
 */
export const PortfolioImpact = ({ impact, chartHeight = 200 }) => {
  const [hover, setHover] = useState(null);
  const [W, setW] = useState(600);
  const svgRef = useRef(null);
  const plotRef = useRef(null);

  useEffect(() => {
    const el = plotRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => setW(Math.max(260, Math.round(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const H = chartHeight;
  const PLOT_W = W - PAD.left - PAD.right;
  const PLOT_H = H - PAD.top - PAD.bottom;
  const { metricLabel, series, stats, explanation } = impact;

  const ticks = niceTicks(Math.max(...series));
  const yMax = ticks[ticks.length - 1];
  const x = (i) => PAD.left + (i / (series.length - 1)) * PLOT_W;
  const y = (v) => PAD.top + PLOT_H - (v / yMax) * PLOT_H;

  const linePath = series.map((v, i) => `${i ? 'L' : 'M'} ${x(i)} ${y(v)}`).join(' ');
  const areaPath = `${linePath} L ${x(series.length - 1)} ${y(0)} L ${x(0)} ${y(0)} Z`;
  const last = series.length - 1;

  const onMove = (e) => {
    const rect = svgRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round(((px - PAD.left) / PLOT_W) * last);
    setHover(Math.max(0, Math.min(last, i)));
  };

  return (
    <div className="impact">
      <div className="impact-header">
        <h3 className="impact-title">
          <LuTrendingUp aria-hidden="true" /> Projected business impact
        </h3>
        <span className="impact-badge">Estimate</span>
      </div>

      <div className="impact-stats">
        {stats.map((s) => (
          <div className="impact-stat" key={s.label}>
            <span className="impact-stat-value">{s.value}</span>
            <span className="impact-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="impact-chart">
        <div className="impact-chart-label">{metricLabel}, first 12 months</div>
        <div className="impact-chart-plot" ref={plotRef}>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`${metricLabel}: projected to grow from ${money(series[0])} in month 1 to ${money(series[last])} in month 12`}
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          >
            <defs>
              <linearGradient id="impactArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fd853a" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#fd853a" stopOpacity="0" />
              </linearGradient>
            </defs>

            {ticks.map((t) => (
              <g key={t}>
                <line className="impact-grid" x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} />
                <text className="impact-axis" x={PAD.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle">
                  {money(t)}
                </text>
              </g>
            ))}
            {(W < 420 ? [0, 5, 11] : [0, 2, 5, 8, 11]).map((i) => (
              <text key={i} className="impact-axis" x={x(i)} y={H - 8} textAnchor="middle">
                M{i + 1}
              </text>
            ))}

            <path d={areaPath} fill="url(#impactArea)" />
            {/* dashed = projected, not measured */}
            <path className="impact-line" d={linePath} />

            {/* direct label on the end point */}
            <circle className="impact-dot" cx={x(last)} cy={y(series[last])} r="5" />
            <text className="impact-end-label" x={x(last) - 10} y={y(series[last]) - 12} textAnchor="end">
              {money(series[last])}
            </text>

            {hover !== null && (
              <g>
                <line className="impact-crosshair" x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={y(0)} />
                <circle className="impact-dot" cx={x(hover)} cy={y(series[hover])} r="5" />
              </g>
            )}
          </svg>

          {hover !== null && (
            <div
              className="impact-tooltip"
              style={{
                left: `${(x(hover) / W) * 100}%`,
                top: `${(y(series[hover]) / H) * 100}%`,
                transform: `translate(${hover > last / 2 ? 'calc(-100% - 12px)' : '12px'}, -50%)`,
              }}
            >
              <span className="impact-tooltip-month">Month {hover + 1}</span>
              <span className="impact-tooltip-value">{money(series[hover])}</span>
            </div>
          )}
        </div>

        {/* table view of the same numbers for screen readers */}
        <table className="sr-only">
          <caption>{metricLabel}, projected by month</caption>
          <tbody>
            {series.map((v, i) => (
              <tr key={i}>
                <th scope="row">Month {i + 1}</th>
                <td>{money(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="impact-explanation">{explanation}</p>

      <p className="impact-footnote">
        Illustrative projection based on typical results for apps in this category. Not reported client data.
      </p>
    </div>
  );
};
