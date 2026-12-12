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
    setTilt({ x: -ny * 12, y: nx * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-square max-w-[380px] mx-auto flex items-center justify-center"
      style={{ perspective: '1000px' }}
      aria-label="Interactive architectural campus orbital visualization"
    >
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
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[86%] h-[86%] rounded-full border border-[var(--cm-border)]"
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--cm-primary)]" />
        </motion.div>

        {/* Tilted Orbital Plane 1 */}
        <motion.div
          animate={prefersReducedMotion ? {} : { rotateZ: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[76%] h-[76%] rounded-full border border-[var(--cm-primary)]/35"
          style={{ transform: 'rotateX(64deg) rotateY(18deg)' }}
        >
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--cm-text)]" />
        </motion.div>

        {/* Tilted Orbital Plane 2 */}
        <motion.div
          animate={prefersReducedMotion ? {} : { rotateZ: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[72%] h-[72%] rounded-full border border-[var(--cm-border)]"
          style={{ transform: 'rotateX(-58deg) rotateY(-24deg)' }}
        />

        {/* Central Architectural Polyhedral Campus Core */}
        <svg
          viewBox="0 0 260 260"
          className="relative z-10 w-[54%] h-[54%] overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient id="campusPrismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--cm-primary)" stopOpacity="0.85" />
              <stop offset="55%" stopColor="var(--cm-secondary)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--cm-text)" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="campusFacetFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--cm-primary)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="var(--cm-secondary)" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          <polygon
            points="130,22 224,130 130,238 36,130"
            fill="url(#campusFacetFill)"
            stroke="url(#campusPrismGrad)"
            strokeWidth="1.25"
          />
          <polygon
            points="130,22 186,130 130,238 74,130"
            fill="url(#campusFacetFill)"
            stroke="var(--cm-primary)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <line x1="36" y1="130" x2="224" y2="130" stroke="var(--cm-text)" strokeOpacity="0.18" strokeWidth="1" />
          <line x1="130" y1="22" x2="130" y2="238" stroke="var(--cm-text)" strokeOpacity="0.18" strokeWidth="1" />

          <circle
            cx="130"
            cy="130"
            r="34"
            stroke="var(--cm-primary)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <circle cx="130" cy="130" r="8" fill="var(--cm-primary)" />
          <circle cx="130" cy="130" r="16" stroke="var(--cm-text)" strokeOpacity="0.28" strokeWidth="1" />
        </svg>
      </motion.div>
    </div>
  );
};
