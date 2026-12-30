import React, { useEffect, useRef, useState } from 'react';

interface TrailParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  isRose: boolean;
}

interface ClickRipple {
  active: boolean;
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

type CursorVariant = 'default' | 'interactive' | 'text';

const MAX_TRAIL = 28;
const MAX_RIPPLES = 6;

function detectInteractiveTarget(target: EventTarget | null): CursorVariant {
  if (!(target instanceof Element)) return 'default';
  if (target.closest('input, textarea, [contenteditable="true"]')) {
    return 'text';
  }
  if (
    target.closest(
      'button, a, [role="button"], [role="option"], label[for], [data-cursor="pointer"]',
    )
  ) {
    return 'interactive';
  }
  return 'default';
}

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    syncCapability();
    pointerQuery.addEventListener('change', syncCapability);
    motionQuery.addEventListener('change', syncCapability);

    return () => {
      pointerQuery.removeEventListener('change', syncCapability);
      motionQuery.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true }) ?? null;
    let viewportW = window.innerWidth;
    let viewportH = window.innerHeight;

    const resizeCanvas = () => {
      viewportW = window.innerWidth;
      viewportH = window.innerHeight;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(viewportW * dpr);
      canvas.height = Math.floor(viewportH * dpr);
      canvas.style.width = `${viewportW}px`;
      canvas.style.height = `${viewportH}px`;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    let targetX = viewportW * 0.5;
    let targetY = viewportH * 0.5;
    let ringX = targetX;
    let ringY = targetY;
    let lastSpawnX = targetX;
    let lastSpawnY = targetY;
    let isVisible = false;
    let currentVariant: CursorVariant = 'default';
    let needsCanvasClear = false;
    let rafId = 0;

    const particles: TrailParticle[] = Array.from({ length: MAX_TRAIL }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      decay: 0.045,
      size: 2,
      isRose: false,
    }));
    let particleWriteIdx = 0;

    const ripples: ClickRipple[] = Array.from({ length: MAX_RIPPLES }, () => ({
      active: false,
      x: 0,
      y: 0,
      radius: 0,
      alpha: 0,
    }));
    let rippleWriteIdx = 0;

    const spawnTrail = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i += 1) {
        const p = particles[particleWriteIdx];
        particleWriteIdx = (particleWriteIdx + 1) % MAX_TRAIL;
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.22 + Math.random() * 0.7;
        p.active = true;
        p.x = x + (Math.random() - 0.5) * 6;
        p.y = y + (Math.random() - 0.5) * 6;
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed + 0.12;
        p.life = 1;
        p.decay = 0.036 + Math.random() * 0.025;
        p.size = 1.6 + Math.random() * 1.8;
        p.isRose = Math.random() < 0.25;
      }
    };

    const spawnRipple = (x: number, y: number) => {
      const r = ripples[rippleWriteIdx];
      rippleWriteIdx = (rippleWriteIdx + 1) % MAX_RIPPLES;
      r.active = true;
      r.x = x;
      r.y = y;
      r.radius = 6;
      r.alpha = 0.75;
    };

    const setVisibility = (next: boolean) => {
      if (isVisible === next) return;
      isVisible = next;
      const val = next ? '1' : '0';
      if (dotRef.current) dotRef.current.dataset.visible = val;
      if (ringRef.current) ringRef.current.dataset.visible = val;
    };

    const setVariantAttr = (next: CursorVariant) => {
      if (currentVariant === next) return;
      currentVariant = next;
      if (dotRef.current) dotRef.current.dataset.variant = next;
      if (ringRef.current) ringRef.current.dataset.variant = next;
    };

    const animate = () => {
      rafId = 0;

      ringX += (targetX - ringX) * 0.24;
      ringY += (targetY - ringY) * 0.24;

      const settled = Math.abs(targetX - ringX) < 0.2 && Math.abs(targetY - ringY) < 0.2;
      if (settled) {
        ringX = targetX;
        ringY = targetY;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      let anyActive = false;
      if (ctx) {
        for (let i = 0; i < MAX_TRAIL; i += 1) {
          if (particles[i].active) {
            anyActive = true;
            break;
          }
        }
        if (!anyActive) {
          for (let i = 0; i < MAX_RIPPLES; i += 1) {
            if (ripples[i].active) {
              anyActive = true;
              break;
            }
          }
        }

        if (anyActive || needsCanvasClear) {
          ctx.clearRect(0, 0, viewportW, viewportH);
          needsCanvasClear = anyActive;

          for (let i = 0; i < MAX_TRAIL; i += 1) {
            const p = particles[i];
            if (!p.active) continue;
            p.x += p.vx;
            p.y += p.vy;
            p.life -= p.decay;
            if (p.life <= 0) {
              p.active = false;
              continue;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
            ctx.fillStyle = p.isRose
              ? `rgba(244, 162, 184, ${p.life * 0.6})`
              : `rgba(247, 215, 116, ${p.life * 0.74})`;
            ctx.fill();
          }

          for (let i = 0; i < MAX_RIPPLES; i += 1) {
            const r = ripples[i];
            if (!r.active) continue;
            r.radius += 2.8;
            r.alpha -= 0.048;
            if (r.alpha <= 0) {
              r.active = false;
              continue;
            }
            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(247, 215, 116, ${r.alpha})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        }
      }

      // Only schedule next frame while spring or trail is active (zero idle/scroll CPU usage)
      if (!settled || anyActive || needsCanvasClear) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        ringX = targetX;
        ringY = targetY;
        setVisibility(true);
      }

      const dist = Math.hypot(targetX - lastSpawnX, targetY - lastSpawnY);
      if (dist >= 16) {
        spawnTrail(targetX, targetY, 1);
        lastSpawnX = targetX;
        lastSpawnY = targetY;
      }

      setVariantAttr(detectInteractiveTarget(e.target));
      scheduleFrame();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (dotRef.current) dotRef.current.dataset.pressed = '1';
      if (ringRef.current) ringRef.current.dataset.pressed = '1';
      spawnRipple(e.clientX, e.clientY);
      spawnTrail(e.clientX, e.clientY, 5);
      scheduleFrame();
    };

    const handlePointerUp = () => {
      if (dotRef.current) dotRef.current.dataset.pressed = '0';
      if (ringRef.current) ringRef.current.dataset.pressed = '0';
    };

    const handleMouseLeave = () => setVisibility(false);
    const handleMouseEnter = () => setVisibility(true);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas ref={canvasRef} className="cursor-trail-canvas" aria-hidden="true" />
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        data-visible="0"
        data-variant="default"
        data-pressed="0"
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        data-visible="0"
        data-variant="default"
        data-pressed="0"
        aria-hidden="true"
      />
    </>
  );
};
