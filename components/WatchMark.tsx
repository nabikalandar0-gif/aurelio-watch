"use client";

import { forwardRef } from "react";

/**
 * Aurelio's signature mark: a line-drawn watch built from independent
 * layers (case, bezel, dial, markers, hands, crown, movement ghost).
 * Each layer carries a data-part attribute so Hero.tsx can drive them
 * apart on scroll — the exploded-view moment the brief is built around.
 */
const WatchMark = forwardRef<SVGSVGElement, { className?: string }>(
  function WatchMark({ className = "" }, ref) {
    return (
      <svg
        ref={ref}
        viewBox="0 0 600 600"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
      {/* movement ghost — sits behind everything, revealed as the dial lifts */}
      <g data-part="movement" opacity="0.9">
        <circle cx="300" cy="300" r="150" stroke="var(--champagne)" strokeWidth="0.75" opacity="0.5" />
        <circle cx="300" cy="300" r="118" stroke="var(--champagne)" strokeWidth="0.5" opacity="0.35" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const x1 = 300 + Math.cos(angle) * 100;
          const y1 = 300 + Math.sin(angle) * 100;
          const x2 = 300 + Math.cos(angle) * 118;
          const y2 = 300 + Math.sin(angle) * 118;
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--champagne)" strokeWidth="0.5" opacity="0.3" />
          );
        })}
        <circle cx="300" cy="300" r="8" fill="var(--champagne)" opacity="0.4" />
        <circle cx="255" cy="265" r="22" stroke="var(--champagne)" strokeWidth="0.5" opacity="0.4" />
        <circle cx="350" cy="335" r="16" stroke="var(--champagne)" strokeWidth="0.5" opacity="0.4" />
      </g>

      {/* case ring — the brushed steel body */}
      <g data-part="case">
        <circle cx="300" cy="300" r="190" stroke="var(--bone)" strokeWidth="1.25" opacity="0.9" />
        <circle cx="300" cy="300" r="182" stroke="var(--champagne)" strokeWidth="0.5" opacity="0.5" />
        {/* crown */}
        <rect x="486" y="288" width="26" height="24" rx="3" stroke="var(--bone)" strokeWidth="1.25" data-part="crown" />
      </g>

      {/* bezel — thin ring with minute ticks */}
      <g data-part="bezel">
        <circle cx="300" cy="300" r="164" stroke="var(--champagne)" strokeWidth="1" opacity="0.7" />
        {Array.from({ length: 60 }).map((_, i) => {
          const major = i % 5 === 0;
          const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
          const rOuter = 164;
          const rInner = major ? 152 : 158;
          const x1 = 300 + Math.cos(angle) * rOuter;
          const y1 = 300 + Math.sin(angle) * rOuter;
          const x2 = 300 + Math.cos(angle) * rInner;
          const y2 = 300 + Math.sin(angle) * rInner;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--champagne)"
              strokeWidth={major ? 1.2 : 0.5}
              opacity={major ? 0.85 : 0.4}
            />
          );
        })}
      </g>

      {/* dial — sunburst suggestion + applied indices */}
      <g data-part="dial">
        <circle cx="300" cy="300" r="148" fill="var(--charcoal)" opacity="0.001" stroke="var(--bone)" strokeWidth="0.75" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
          const r = 128;
          const x = 300 + Math.cos(angle) * r;
          const y = 300 + Math.sin(angle) * r;
          return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.6 : 1.6} fill="var(--champagne-bright)" />;
        })}
        <text
          x="300"
          y="200"
          textAnchor="middle"
          fill="var(--bone)"
          fontFamily="var(--font-display)"
          fontSize="15"
          letterSpacing="4"
          opacity="0.85"
        >
          AURELIO
        </text>
        <text
          x="300"
          y="380"
          textAnchor="middle"
          fill="var(--smoke)"
          fontFamily="var(--font-body)"
          fontSize="8"
          letterSpacing="3"
        >
          AUTOMATIC · SWISS MADE
        </text>
      </g>

      {/* hands — dauphine style, drawn as tapered polygons */}
      <g data-part="hands">
        <polygon points="300,300 293,180 300,160 307,180" fill="var(--champagne-bright)" />
        <polygon points="300,300 288,230 300,215 312,230" fill="var(--champagne-bright)" opacity="0.95" transform="rotate(55 300 300)" />
        <line x1="300" y1="300" x2="300" y2="175" stroke="var(--champagne-bright)" strokeWidth="0.75" opacity="0" />
        <circle cx="300" cy="300" r="5" fill="var(--champagne-bright)" />
        {/* seconds hand */}
        <line x1="300" y1="300" x2="300" y2="150" stroke="var(--champagne)" strokeWidth="1" transform="rotate(160 300 300)" />
      </g>
      </svg>
    );
  }
);

export default WatchMark;
