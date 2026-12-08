import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type InteractiveHoverVariant = 'card' | 'nav' | 'cta' | 'section';

interface InteractiveHoverProps {
  children: React.ReactNode;
  className?: string;
  cursorLabel?: string;
  variant?: InteractiveHoverVariant;
  radiusClassName?: string;
}

export const InteractiveHover: React.FC<InteractiveHoverProps> = ({
  children,
  className = '',
  cursorLabel,
  variant = 'card',
  radiusClassName,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const resolvedRadius =
    radiusClassName ??
    (variant === 'nav' || variant === 'cta' ? 'rounded-xl' : 'rounded-2xl');

  const bracketSize = variant === 'nav' || variant === 'cta' ? 'w-2 h-2' : 'w-3 h-3';
  const bracketOffset = variant === 'nav' || variant === 'cta' ? '-inset-1' : '-inset-1.5';
  const panelInset = variant === 'nav' || variant === 'cta' ? '-inset-0.5' : '-inset-1.5';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !spotlightRef.current || prefersReducedMotion) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.background = `radial-gradient(${
      variant === 'section' ? '360px' : variant === 'card' ? '260px' : '160px'
    } circle at ${x}px ${y}px, var(--cm-spot-color), transparent 70%)`;
  };

  const corners: Array<{
    key: string;
    pos: string;
    borders: string;
    initialOffset: { x: number; y: number };
    delay: number;
  }> = [
    {
      key: 'tl',
      pos: 'top-0 left-0',
      borders: 'border-t-[1.5px] border-l-[1.5px]',
      initialOffset: { x: -4, y: -4 },
      delay: 0,
    },
    {
      key: 'tr',
      pos: 'top-0 right-0',
      borders: 'border-t-[1.5px] border-r-[1.5px]',
      initialOffset: { x: 4, y: -4 },
      delay: 0.03,
    },
    {
      key: 'bl',
      pos: 'bottom-0 left-0',
      borders: 'border-b-[1.5px] border-l-[1.5px]',
      initialOffset: { x: -4, y: 4 },
      delay: 0.06,
    },
    {
      key: 'br',
      pos: 'bottom-0 right-0',
      borders: 'border-b-[1.5px] border-r-[1.5px]',
      initialOffset: { x: 4, y: 4 },
      delay: 0.09,
    },
  ];

  return (
    <div
      ref={containerRef}
      data-cursor="hover"
      data-cursor-label={cursorLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={`relative group ${className}`}
    >
      {/* Translucent HUD Glass Backdrop Behind Content */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          hovered
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: prefersReducedMotion ? 1 : 0.975 }
        }
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-none absolute ${panelInset} ${resolvedRadius} z-0 border border-[var(--cm-border-strong)] backdrop-blur-md overflow-hidden`}
        style={{
          backgroundColor: 'var(--cm-glass-bg)',
          boxShadow: hovered ? '0 16px 38px -18px var(--cm-glow)' : 'none',
        }}
      />

      {/* Minimal Precision HUD Corner Brackets (Staggered Lock-On) */}
      <div aria-hidden="true" className={`pointer-events-none absolute ${bracketOffset} z-20`}>
        {corners.map((corner) => (
          <motion.span
            key={corner.key}
            initial={false}
            animate={
              hovered
                ? { opacity: 1, x: 0, y: 0, scale: 1 }
                : {
                    opacity: 0,
                    x: prefersReducedMotion ? 0 : corner.initialOffset.x,
                    y: prefersReducedMotion ? 0 : corner.initialOffset.y,
                    scale: prefersReducedMotion ? 1 : 0.9,
                  }
            }
            transition={{
              duration: 0.18,
              delay: hovered && !prefersReducedMotion ? corner.delay : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`pointer-events-none absolute ${corner.pos} ${bracketSize} ${corner.borders} border-[var(--cm-primary)] drop-shadow-[0_0_6px_var(--cm-glow)]`}
          />
        ))}
      </div>

      {/* Hovered Content Above Translucent Backdrop */}
      <div className="relative z-10 h-full transition-colors duration-150">
        {children}
      </div>

      {/* Restrained Mouse-Tracking Micro-Illumination */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${resolvedRadius} z-10 transition-opacity duration-200`}
        style={{ opacity: hovered ? 0.55 : 0 }}
      />
    </div>
  );
};
