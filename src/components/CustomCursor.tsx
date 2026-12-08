import React, { useEffect, useRef } from 'react';

const LERP_FACTOR = 0.15;

export const CustomCursor: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const hasMoved = useRef(false);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const touchQuery = window.matchMedia('(hover: none) and (pointer: coarse)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    if (touchQuery.matches || !finePointerQuery.matches) {
      document.documentElement.classList.remove('cm-custom-cursor-active');
      return;
    }

    document.documentElement.classList.add('cm-custom-cursor-active');

    const root = rootRef.current;

    const isTextEditable = (el: Element): boolean => {
      if (el.closest('input, textarea, select')) return true;
      const editable = el.closest('[contenteditable]');
      if (!editable) return false;
      const attr = editable.getAttribute('contenteditable');
      return attr === '' || attr === 'true';
    };

    const updateHoverState = (target: EventTarget | null) => {
      if (!root) return;
      if (!(target instanceof Element) || isTextEditable(target)) {
        root.classList.remove('is-hovered');
        return;
      }

      const hoverTarget = target.closest('a, button, [data-cursor="hover"]');
      if (hoverTarget) {
        root.classList.add('is-hovered');
      } else {
        root.classList.remove('is-hovered');
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;

      if (!hasMoved.current) {
        hasMoved.current = true;
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
        if (root) {
          root.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
          root.classList.add('is-visible');
        }
      } else if (root && !root.classList.contains('is-visible')) {
        root.classList.add('is-visible');
      }

      updateHoverState(e.target);
    };

    const handleMouseOver = (e: MouseEvent) => {
      updateHoverState(e.target);
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (!root) return;
      if (e.target instanceof Element && isTextEditable(e.target)) return;
      root.classList.add('is-pressed');
    };

    const handleMouseUp = () => {
      root?.classList.remove('is-pressed');
    };

    const handleMouseLeave = () => {
      if (!root) return;
      root.classList.remove('is-visible', 'is-hovered', 'is-pressed');
    };

    const handleMouseEnter = () => {
      if (!root || !hasMoved.current) return;
      root.classList.add('is-visible');
    };

    const handlePointerChange = () => {
      if (touchQuery.matches || !finePointerQuery.matches) {
        document.documentElement.classList.remove('cm-custom-cursor-active');
        root?.classList.remove('is-visible');
      } else {
        document.documentElement.classList.add('cm-custom-cursor-active');
      }
    };

    const renderFrame = () => {
      if (hasMoved.current && root) {
        currentPos.current.x += (targetPos.current.x - currentPos.current.x) * LERP_FACTOR;
        currentPos.current.y += (targetPos.current.y - currentPos.current.y) * LERP_FACTOR;

        root.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }

      rafId.current = window.requestAnimationFrame(renderFrame);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('blur', handleMouseLeave);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    touchQuery.addEventListener('change', handlePointerChange);
    finePointerQuery.addEventListener('change', handlePointerChange);

    rafId.current = window.requestAnimationFrame(renderFrame);

    return () => {
      document.documentElement.classList.remove('cm-custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('blur', handleMouseLeave);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      touchQuery.removeEventListener('change', handlePointerChange);
      finePointerQuery.removeEventListener('change', handlePointerChange);
      if (rafId.current !== null) {
        window.cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return (
    <div ref={rootRef} className="cm-cursor-root" aria-hidden="true">
      <div className="cm-cursor-scale">
        <div className="cm-cursor-spin-base">
          <svg
            viewBox="0 0 40 40"
            className="cm-reticle-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="cm-cursor-spin-boost">
              {/* Top Chevron pointing inward toward empty center (20,20) */}
              <g transform="rotate(0 20 20)">
                <g className="cm-reticle-arm">
                  <path d="M 15.2 5.2 L 20 10.2 L 24.8 5.2" className="cm-reticle-stroke" />
                  <circle cx="20" cy="2.2" r="0.95" className="cm-reticle-dot" />
                </g>
              </g>

              {/* Bottom-Right Chevron (120deg equilateral formation) */}
              <g transform="rotate(120 20 20)">
                <g className="cm-reticle-arm">
                  <path d="M 15.2 5.2 L 20 10.2 L 24.8 5.2" className="cm-reticle-stroke" />
                  <circle cx="20" cy="2.2" r="0.95" className="cm-reticle-dot" />
                </g>
              </g>

              {/* Bottom-Left Chevron (240deg equilateral formation) */}
              <g transform="rotate(240 20 20)">
                <g className="cm-reticle-arm">
                  <path d="M 15.2 5.2 L 20 10.2 L 24.8 5.2" className="cm-reticle-stroke" />
                  <circle cx="20" cy="2.2" r="0.95" className="cm-reticle-dot" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};
