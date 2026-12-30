import React, { useCallback, useEffect, useRef } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
}

/**
 * Zero-re-render 3D perspective card tilt driven by requestAnimationFrame + direct DOM styles.
 * Keeps pointer movement silky smooth without triggering React renders or CSS transition fighting.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxTiltDeg = 5.5,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);
  const latestCoords = useRef<{ px: number; py: number } | null>(null);
  const canTiltRef = useRef(true);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      canTiltRef.current = pointerQuery.matches && !motionQuery.matches;
    };
    sync();
    pointerQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    return () => {
      pointerQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const applyTiltFrame = useCallback(() => {
    rafRef.current = 0;
    const coords = latestCoords.current;
    const node = cardRef.current;
    if (!coords || !node) return;

    const rotateY = (coords.px - 0.5) * 2 * maxTiltDeg;
    const rotateX = -(coords.py - 0.5) * 2 * maxTiltDeg;

    node.style.transition = 'border-color 0.25s ease';
    node.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;

    if (glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle at ${(coords.px * 100).toFixed(1)}% ${(coords.py * 100).toFixed(1)}%, rgba(247, 215, 116, 0.14), transparent 55%)`;
    }
  }, [maxTiltDeg]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canTiltRef.current || e.pointerType !== 'mouse') return;
      const node = cardRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      latestCoords.current = {
        px: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
        py: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      };

      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(applyTiltFrame);
      }
    },
    [applyTiltFrame],
  );

  const handlePointerLeave = useCallback(() => {
    latestCoords.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const node = cardRef.current;
    if (node) {
      node.style.transition =
        'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease';
      node.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  }, []);

  return (
    <div
      ref={cardRef}
      className={`tilt-card-3d ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={glareRef} className="tilt-card-glare" aria-hidden="true" />
      {children}
    </div>
  );
};
