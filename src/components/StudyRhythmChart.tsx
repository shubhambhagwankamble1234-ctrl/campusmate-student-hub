import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { WEEKLY_STUDY_HOURS } from '../data/sampleData';

export const StudyRhythmChart: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(3);
  const prefersReducedMotion = useReducedMotion();

  const width = 560;
  const height = 176;
  const padX = 26;
  const padTop = 20;
  const padBottom = 30;
  const maxVal = 6;

  const points = WEEKLY_STUDY_HOURS.map((item, idx) => {
    const x = padX + (idx / (WEEKLY_STUDY_HOURS.length - 1)) * (width - padX * 2);
    const y = padTop + (1 - item.hours / maxVal) * (height - padTop - padBottom);
    return { x, y, ...item };
  });

  // Smooth Catmull-Rom / cubic Bezier path
  const buildSmoothPath = (pts: typeof points) => {
    if (pts.length === 0) return '';
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx1 = p0.x + (p1.x - p0.x) * 0.45;
      const cy1 = p0.y;
      const cx2 = p1.x - (p1.x - p0.x) * 0.45;
      const cy2 = p1.y;
      d += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padBottom} L ${points[0].x} ${height - padBottom} Z`;
  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : points[3];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--cm-text)]">Weekly Study Cadence</h3>
          <p className="text-xs text-[var(--cm-muted)] mt-0.5">
            Focused hours logged across subjects
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono-tabular text-sm font-semibold text-[var(--cm-primary)]">
            {activePoint.day} · {activePoint.hours.toFixed(1)}h
          </p>
          <p className="text-[11px] font-mono-tabular text-[var(--cm-muted)]">
            Target {activePoint.target.toFixed(1)}h
          </p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-44 overflow-visible"
          role="img"
          aria-label="Weekly study hours area chart"
        >
          <defs>
            <linearGradient id="cmStudyArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--cm-primary)" stopOpacity="0.34" />
              <stop offset="100%" stopColor="var(--cm-primary)" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal reference grid lines */}
          {[0, 2, 4, 6].map((tick) => {
            const y = padTop + (1 - tick / maxVal) * (height - padTop - padBottom);
            return (
              <g key={tick}>
                <line
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                  stroke="var(--cm-border)"
                  strokeDasharray="3 4"
                />
                <text
                  x={2}
                  y={y + 3}
                  fontSize="10"
                  fill="var(--cm-muted)"
                  className="font-mono-tabular"
                >
                  {tick}h
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          <path d={areaPath} fill="url(#cmStudyArea)" />

          {/* Smooth Line */}
          <motion.path
            d={linePath}
            fill="none"
            stroke="var(--cm-primary)"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Interactive Data Nodes */}
          {points.map((pt, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <g
                key={pt.day}
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                tabIndex={0}
                role="button"
                aria-label={`${pt.day}: ${pt.hours} hours studied`}
                className="cursor-pointer focus:outline-none"
              >
                {isActive && (
                  <line
                    x1={pt.x}
                    y1={padTop}
                    x2={pt.x}
                    y2={height - padBottom}
                    stroke="var(--cm-primary)"
                    strokeOpacity="0.35"
                    strokeDasharray="2 3"
                  />
                )}
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 5.5 : 3.5}
                  fill={isActive ? 'var(--cm-primary)' : 'var(--cm-surface)'}
                  stroke="var(--cm-primary)"
                  strokeWidth="2"
                  className="transition-all duration-150"
                />
                <text
                  x={pt.x}
                  y={height - 8}
                  textAnchor="middle"
                  fontSize="11"
                  fill={isActive ? 'var(--cm-text)' : 'var(--cm-muted)'}
                  fontWeight={isActive ? '600' : '400'}
                >
                  {pt.day}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
