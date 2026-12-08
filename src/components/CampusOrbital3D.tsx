import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const CampusOrbital3D: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 14, y: nx * 16 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-square max-w-[440px] mx-auto flex items-center justify-center"
      style={{ perspective: '1000px' }}
      aria-label="Interactive architectural campus orbital visualization"
    >
      {/* Ambient Violet Glow Behind Artifact */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full blur-3xl opacity-55 dark:opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(124, 58, 237, 0.34) 0%, rgba(167, 139, 250, 0.1) 50%, transparent 75%)',
        }}
      />

      {/* Tilting 3D-Perspective Container */}
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Outer Meridian Ring */}
        <motion.div
          animate={prefersReducedMotion ? {} : { rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[88%] h-[88%] rounded-full border border-[var(--cm-border)]"
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[var(--cm-primary)] shadow-[0_0_16px_var(--cm-primary)]" />
        </motion.div>

        {/* Tilted Orbital Plane 1 */}
        <motion.div
          animate={prefersReducedMotion ? {} : { rotateZ: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[78%] h-[78%] rounded-full border border-[var(--cm-primary)]/40"
          style={{ transform: 'rotateX(64deg) rotateY(18deg)' }}
        >
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[var(--cm-text)] shadow-[0_0_12px_var(--cm-primary)]" />
        </motion.div>

        {/* Tilted Orbital Plane 2 */}
        <motion.div
          animate={prefersReducedMotion ? {} : { rotateZ: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[74%] h-[74%] rounded-full border border-[var(--cm-text)]/20"
          style={{ transform: 'rotateX(-58deg) rotateY(-24deg)' }}
        />

        {/* Central Architectural Polyhedral Campus Core */}
        <svg
          viewBox="0 0 260 260"
          className="relative z-10 w-[56%] h-[56%] overflow-visible drop-shadow-[0_0_32px_rgba(124,58,237,0.3)]"
          fill="none"
        >
          <defs>
            <linearGradient id="campusPrismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--cm-primary)" stopOpacity="0.9" />
              <stop offset="55%" stopColor="var(--cm-secondary)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--cm-text)" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="campusFacetFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--cm-primary)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--cm-secondary)" stopOpacity="0.04" />
            </linearGradient>
          </defs>

          {/* Outer Octahedron Facets */}
          <polygon
            points="130,22 224,130 130,238 36,130"
            fill="url(#campusFacetFill)"
            stroke="url(#campusPrismGrad)"
            strokeWidth="1.5"
          />
          <polygon
            points="130,22 186,130 130,238 74,130"
            fill="url(#campusFacetFill)"
            stroke="var(--cm-primary)"
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />
          <line x1="36" y1="130" x2="224" y2="130" stroke="var(--cm-text)" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="130" y1="22" x2="130" y2="238" stroke="var(--cm-text)" strokeOpacity="0.22" strokeWidth="1" />

          {/* Inner Architectural Ring */}
          <circle
            cx="130"
            cy="130"
            r="36"
            stroke="var(--cm-primary)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="130" cy="130" r="10" fill="var(--cm-primary)" />
          <circle cx="130" cy="130" r="18" stroke="var(--cm-text)" strokeOpacity="0.35" strokeWidth="1" />
        </svg>

        {/* Minimal Floating Axis Labels */}
        <div className="pointer-events-none absolute top-6 left-4 sm:left-8 text-[11px] font-mono-tabular text-[var(--cm-muted)] tracking-wider">
          TIMETABLE · 09:00
        </div>
        <div className="pointer-events-none absolute bottom-7 right-4 sm:right-8 text-[11px] font-mono-tabular text-[var(--cm-muted)] tracking-wider">
          FOCUS · 4.5H GOAL
        </div>
      </motion.div>
    </div>
  );
};
