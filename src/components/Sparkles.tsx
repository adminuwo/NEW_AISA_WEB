import React from 'react';

// Deterministic pseudo-random so server and client render the same layout.
function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type ShapeKind = 'ring' | 'diamond' | 'hex' | 'triangle' | 'circle';
const SHAPE_KINDS: ShapeKind[] = ['ring', 'diamond', 'hex', 'triangle', 'circle'];

const rand = mulberry(20261212);
const COLS = 8;
const ROWS = 5;

const ITEMS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const kind = SHAPE_KINDS[Math.floor(rand() * SHAPE_KINDS.length)];
  return {
    id: i,
    kind,
    left: +(((col + 0.15 + rand() * 0.7) / COLS) * 100).toFixed(2),
    top: +(((row + 0.15 + rand() * 0.7) / ROWS) * 100).toFixed(2),
    size: Math.round(14 + rand() * 20),
    rotate: Math.round(rand() * 45),
    dur: +(5 + rand() * 5).toFixed(2),
    del: +(rand() * 4).toFixed(2),
  };
});

/** Decorative floating geometric shapes for the hero background. */
export function Sparkles({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {ITEMS.map((s) => {
        const baseStyle: React.CSSProperties = {
          left: `${s.left}%`,
          top: `${s.top}%`,
          width: s.size,
          height: s.size,
          color: 'rgba(255, 255, 255, 0.7)',
          transform: `rotate(${s.rotate}deg)`,
          ['--dur' as string]: `${s.dur}s`,
          ['--del' as string]: `${s.del}s`,
        };

        if (s.kind === 'ring') {
          return (
            <span
              key={s.id}
              className="aisa-spark rounded-full border-2 border-white/60 bg-white/10"
              style={baseStyle}
            />
          );
        }

        if (s.kind === 'diamond') {
          return (
            <span
              key={s.id}
              className="aisa-spark rounded-[4px] border border-white/60 bg-white/15"
              style={{ ...baseStyle, transform: `rotate(${45 + s.rotate}deg)` }}
            />
          );
        }

        if (s.kind === 'circle') {
          return (
            <span
              key={s.id}
              className="aisa-spark rounded-full bg-white/30"
              style={baseStyle}
            />
          );
        }

        if (s.kind === 'triangle') {
          return (
            <svg
              key={s.id}
              viewBox="0 0 24 24"
              className="aisa-spark"
              style={baseStyle}
              fill="rgba(255, 255, 255, 0.16)"
              stroke="rgba(255, 255, 255, 0.65)"
              strokeWidth="1.5"
            >
              <polygon points="12,3 22,20 2,20" />
            </svg>
          );
        }

        return (
          <svg
            key={s.id}
            viewBox="0 0 24 24"
            className="aisa-spark"
            style={baseStyle}
            fill="rgba(255, 255, 255, 0.14)"
            stroke="rgba(255, 255, 255, 0.65)"
            strokeWidth="1.5"
          >
            <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
          </svg>
        );
      })}
    </div>
  );
}
