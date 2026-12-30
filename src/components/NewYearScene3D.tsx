import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';

export interface NewYearSceneHandle {
  launchBurst: (screenXRatio?: number, screenYRatio?: number, burstCount?: number) => void;
  launchGrandCelebration: () => void;
}

interface NewYearScene3DProps {
  unlocked: boolean;
  onCanvasClickBurst?: () => void;
}

interface FireworkParticle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  r: number;
  g: number;
  b: number;
  life: number;
  decay: number;
}

const FIREWORK_PALETTES: ReadonlyArray<ReadonlyArray<[number, number, number]>> = [
  [
    [1.0, 0.87, 0.44],
    [1.0, 0.66, 0.28],
    [1.0, 0.96, 0.8],
  ],
  [
    [0.98, 0.62, 0.76],
    [1.0, 0.84, 0.5],
    [0.82, 0.56, 1.0],
  ],
  [
    [0.44, 0.92, 1.0],
    [0.97, 0.85, 0.46],
    [0.66, 0.74, 1.0],
  ],
];

const MAX_FIREWORK_PARTICLES = 750;

export const NewYearScene3D = forwardRef<NewYearSceneHandle, NewYearScene3DProps>(
  ({ unlocked, onCanvasClickBurst }, ref) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const unlockedRef = useRef(unlocked);
    const onCanvasClickRef = useRef(onCanvasClickBurst);
    const spawnBurstFnRef = useRef<((nx?: number, ny?: number, count?: number) => void) | null>(null);

    useEffect(() => {
      unlockedRef.current = unlocked;
    }, [unlocked]);

    useEffect(() => {
      onCanvasClickRef.current = onCanvasClickBurst;
    }, [onCanvasClickBurst]);

    useImperativeHandle(ref, () => ({
      launchBurst: (screenXRatio = 0.5, screenYRatio = 0.42, burstCount = 80) => {
        spawnBurstFnRef.current?.(screenXRatio, screenYRatio, burstCount);
      },
      launchGrandCelebration: () => {
        const spots: Array<[number, number, number]> = [
          [0.24, 0.34, 90],
          [0.76, 0.32, 90],
          [0.5, 0.24, 110],
          [0.34, 0.52, 80],
          [0.66, 0.5, 80],
        ];
        spots.forEach(([x, y, c], idx) => {
          window.setTimeout(() => {
            spawnBurstFnRef.current?.(x, y, c);
          }, idx * 170);
        });
      },
    }));

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      let cleanupFn: (() => void) | undefined;

      try {
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x050711, 0.022);

        const camera = new THREE.PerspectiveCamera(
          55,
          window.innerWidth / Math.max(window.innerHeight, 1),
          0.1,
          160,
        );
        camera.position.set(0, 0, 22);

        const renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
        });

        const computeDpr = () =>
          Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1 : 1.25);

        renderer.setPixelRatio(computeDpr());
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setClearColor(0x050711, 1);

        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const spriteCanvas = document.createElement('canvas');
        spriteCanvas.width = 32;
        spriteCanvas.height = 32;
        const sctx = spriteCanvas.getContext('2d');
        if (sctx) {
          const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
          grad.addColorStop(0, 'rgba(255,255,255,1)');
          grad.addColorStop(0.28, 'rgba(255,244,212,0.9)');
          grad.addColorStop(0.65, 'rgba(247,215,116,0.22)');
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          sctx.fillStyle = grad;
          sctx.fillRect(0, 0, 32, 32);
        }
        const glowTexture = new THREE.CanvasTexture(spriteCanvas);

        // 1. Lightweight 3D Starfield
        const starCount = 650;
        const starPositions = new Float32Array(starCount * 3);
        const starColors = new Float32Array(starCount * 3);

        for (let i = 0; i < starCount; i += 1) {
          const i3 = i * 3;
          starPositions[i3] = (Math.random() - 0.5) * 90;
          starPositions[i3 + 1] = (Math.random() - 0.5) * 60;
          starPositions[i3 + 2] = -Math.random() * 60 - 2;

          const tone = Math.random();
          if (tone < 0.58) {
            starColors[i3] = 1.0;
            starColors[i3 + 1] = 0.87;
            starColors[i3 + 2] = 0.55;
          } else if (tone < 0.85) {
            starColors[i3] = 0.96;
            starColors[i3 + 1] = 0.97;
            starColors[i3 + 2] = 1.0;
          } else {
            starColors[i3] = 0.52;
            starColors[i3 + 1] = 0.85;
            starColors[i3 + 2] = 1.0;
          }
        }

        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
        starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

        const starMat = new THREE.PointsMaterial({
          size: 0.48,
          map: glowTexture,
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        const starField = new THREE.Points(starGeo, starMat);
        scene.add(starField);

        // 2. Classic Sleek 3D Golden Astrolabe
        const astrolabeGroup = new THREE.Group();
        astrolabeGroup.position.set(0, 0.4, -3);
        scene.add(astrolabeGroup);

        const outerRingGeo = new THREE.TorusGeometry(6.2, 0.055, 10, 72);
        const outerRingMat = new THREE.MeshBasicMaterial({
          color: 0xf7d774,
          transparent: true,
          opacity: 0.42,
        });
        const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
        outerRing.rotation.x = Math.PI / 3;
        astrolabeGroup.add(outerRing);

        const midRingGeo = new THREE.TorusGeometry(4.8, 0.045, 10, 64);
        const midRingMat = new THREE.MeshBasicMaterial({
          color: 0xf4a2b8,
          transparent: true,
          opacity: 0.34,
        });
        const midRing = new THREE.Mesh(midRingGeo, midRingMat);
        midRing.rotation.y = Math.PI / 4;
        astrolabeGroup.add(midRing);

        const innerRingGeo = new THREE.TorusGeometry(3.4, 0.04, 10, 56);
        const innerRingMat = new THREE.MeshBasicMaterial({
          color: 0x67e8f9,
          transparent: true,
          opacity: 0.28,
        });
        const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
        innerRing.rotation.x = -Math.PI / 5;
        astrolabeGroup.add(innerRing);

        const crystalGeo = new THREE.IcosahedronGeometry(1.75, 1);
        const crystalMat = new THREE.MeshBasicMaterial({
          color: 0xf5d061,
          wireframe: true,
          transparent: true,
          opacity: 0.32,
        });
        const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
        astrolabeGroup.add(crystalMesh);

        const orbitCount = 90;
        const orbitPositions = new Float32Array(orbitCount * 3);
        for (let i = 0; i < orbitCount; i += 1) {
          const angle = (i / orbitCount) * Math.PI * 2;
          const radius = 5.4 + (Math.random() - 0.5) * 1.4;
          orbitPositions[i * 3] = Math.cos(angle) * radius;
          orbitPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.9;
          orbitPositions[i * 3 + 2] = Math.sin(angle) * radius;
        }
        const orbitGeo = new THREE.BufferGeometry();
        orbitGeo.setAttribute('position', new THREE.BufferAttribute(orbitPositions, 3));
        const orbitMat = new THREE.PointsMaterial({
          color: 0xffe49e,
          size: 0.34,
          map: glowTexture,
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const orbitPoints = new THREE.Points(orbitGeo, orbitMat);
        astrolabeGroup.add(orbitPoints);

        // 3. Pre-allocated Fireworks Pool (skips GPU upload when idle)
        const fwPositions = new Float32Array(MAX_FIREWORK_PARTICLES * 3);
        const fwColors = new Float32Array(MAX_FIREWORK_PARTICLES * 3);
        fwPositions.fill(9999);
        const fwGeo = new THREE.BufferGeometry();
        fwGeo.setAttribute('position', new THREE.BufferAttribute(fwPositions, 3));
        fwGeo.setAttribute('color', new THREE.BufferAttribute(fwColors, 3));

        const fwMat = new THREE.PointsMaterial({
          size: 0.64,
          map: glowTexture,
          vertexColors: true,
          transparent: true,
          opacity: 0.95,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        const fwPoints = new THREE.Points(fwGeo, fwMat);
        fwPoints.frustumCulled = false;
        scene.add(fwPoints);

        const pool: FireworkParticle[] = Array.from({ length: MAX_FIREWORK_PARTICLES }, () => ({
          active: false,
          x: 0,
          y: 0,
          z: 9999,
          vx: 0,
          vy: 0,
          vz: 0,
          r: 0,
          g: 0,
          b: 0,
          life: 0,
          decay: 0.015,
        }));
        let poolWriteIdx = 0;
        let hasActiveParticles = false;

        const spawnBurst = (nx = 0.5, ny = 0.4, count = 80) => {
          const ndcX = nx * 2 - 1;
          const ndcY = -(ny * 2 - 1);
          const originX = ndcX * 14;
          const originY = ndcY * 8.5;
          const originZ = -2 + (Math.random() - 0.5) * 6;
          const palette =
            FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];

          for (let i = 0; i < count; i += 1) {
            const p = pool[poolWriteIdx];
            poolWriteIdx = (poolWriteIdx + 1) % MAX_FIREWORK_PARTICLES;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const speed = 0.08 + Math.random() * 0.2;
            const color = palette[i % palette.length];

            p.active = true;
            p.x = originX;
            p.y = originY;
            p.z = originZ;
            p.vx = Math.sin(phi) * Math.cos(theta) * speed;
            p.vy = Math.sin(phi) * Math.sin(theta) * speed + 0.03;
            p.vz = Math.cos(phi) * speed;
            p.r = color[0];
            p.g = color[1];
            p.b = color[2];
            p.life = 1.0;
            p.decay = 0.012 + Math.random() * 0.011;
          }
          hasActiveParticles = true;
        };

        spawnBurstFnRef.current = spawnBurst;

        let pointerX = 0;
        let pointerY = 0;
        let isScrolling = false;
        let scrollIdleTimer = 0;
        let isMobile = window.innerWidth <= 768;

        const onScroll = () => {
          isScrolling = true;
          if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
          scrollIdleTimer = window.setTimeout(() => {
            isScrolling = false;
          }, 95);
        };

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType && e.pointerType !== 'mouse') return;
          pointerX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
          pointerY = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
        };

        const onWindowClick = (e: MouseEvent) => {
          const target = e.target;
          if (
            target instanceof Element &&
            target.closest('button, a, input, textarea, select, [role="dialog"], .glass-interactive')
          ) {
            return;
          }
          const nx = e.clientX / Math.max(window.innerWidth, 1);
          const ny = e.clientY / Math.max(window.innerHeight, 1);
          spawnBurst(nx, ny, 85);
          onCanvasClickRef.current?.();
        };

        const onResize = () => {
          isMobile = window.innerWidth <= 768;
          camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(computeDpr());
          renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('click', onWindowClick);
        window.addEventListener('resize', onResize, { passive: true });

        const autoInterval = window.setInterval(() => {
          if (document.hidden || isScrolling) return;
          if (unlockedRef.current) {
            spawnBurst(0.15 + Math.random() * 0.7, 0.16 + Math.random() * 0.42, 70);
          } else if (Math.random() > 0.45) {
            spawnBurst(0.18 + Math.random() * 0.64, 0.2 + Math.random() * 0.36, 50);
          }
        }, 3200);

        let rafId = 0;
        let lastRenderAt = 0;
        const clock = new THREE.Clock();

        const renderLoop = (nowMs: number) => {
          rafId = window.requestAnimationFrame(renderLoop);
          if (document.hidden || isScrolling) return;

          // Cap mobile WebGL at ~30fps so touch-scrolling & DOM rendering stay silky smooth
          const minInterval = isMobile ? 32 : 16;
          if (nowMs - lastRenderAt < minInterval) return;
          lastRenderAt = nowMs;

          const elapsed = clock.getElapsedTime();

          camera.position.x += (pointerX * 1.6 - camera.position.x) * 0.045;
          camera.position.y += (-pointerY * 1.0 - camera.position.y) * 0.045;
          camera.lookAt(0, 0, -2);

          starField.rotation.y = elapsed * 0.016 + pointerX * 0.03;
          starField.rotation.x = Math.sin(elapsed * 0.12) * 0.035 - pointerY * 0.025;

          astrolabeGroup.rotation.y = elapsed * 0.16 + pointerX * 0.26;
          astrolabeGroup.rotation.x = Math.sin(elapsed * 0.32) * 0.12 + pointerY * 0.2;
          outerRing.rotation.z = elapsed * 0.2;
          midRing.rotation.x = elapsed * 0.25;
          innerRing.rotation.y = -elapsed * 0.3;
          crystalMesh.rotation.y = -elapsed * 0.4;
          crystalMesh.rotation.x = elapsed * 0.26;
          orbitPoints.rotation.y = -elapsed * 0.22;

          if (hasActiveParticles) {
            let stillAlive = false;
            for (let i = 0; i < MAX_FIREWORK_PARTICLES; i += 1) {
              const p = pool[i];
              const i3 = i * 3;
              if (!p.active) continue;

              p.vx *= 0.985;
              p.vy = p.vy * 0.985 - 0.0026;
              p.vz *= 0.985;
              p.x += p.vx;
              p.y += p.vy;
              p.z += p.vz;
              p.life -= p.decay;

              if (p.life <= 0) {
                p.active = false;
                fwPositions[i3 + 2] = 9999;
                fwColors[i3] = 0;
                fwColors[i3 + 1] = 0;
                fwColors[i3 + 2] = 0;
              } else {
                stillAlive = true;
                fwPositions[i3] = p.x;
                fwPositions[i3 + 1] = p.y;
                fwPositions[i3 + 2] = p.z;
                fwColors[i3] = p.r * p.life;
                fwColors[i3 + 1] = p.g * p.life;
                fwColors[i3 + 2] = p.b * p.life;
              }
            }

            fwGeo.attributes.position.needsUpdate = true;
            fwGeo.attributes.color.needsUpdate = true;
            hasActiveParticles = stillAlive;
          }

          renderer.render(scene, camera);
        };

        rafId = window.requestAnimationFrame(renderLoop);

        cleanupFn = () => {
          spawnBurstFnRef.current = null;
          if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
          window.clearInterval(autoInterval);
          window.cancelAnimationFrame(rafId);
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('click', onWindowClick);
          window.removeEventListener('resize', onResize);

          starGeo.dispose();
          starMat.dispose();
          outerRingGeo.dispose();
          outerRingMat.dispose();
          midRingGeo.dispose();
          midRingMat.dispose();
          innerRingGeo.dispose();
          innerRingMat.dispose();
          crystalGeo.dispose();
          crystalMat.dispose();
          orbitGeo.dispose();
          orbitMat.dispose();
          fwGeo.dispose();
          fwMat.dispose();
          glowTexture.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };
      } catch {
        const fallbackCanvas = document.createElement('canvas');
        fallbackCanvas.style.width = '100%';
        fallbackCanvas.style.height = '100%';
        container.innerHTML = '';
        container.appendChild(fallbackCanvas);
        const ctx = fallbackCanvas.getContext('2d');
        if (ctx) {
          const resize = () => {
            fallbackCanvas.width = window.innerWidth;
            fallbackCanvas.height = window.innerHeight;
          };
          resize();
          window.addEventListener('resize', resize, { passive: true });
          const stars = Array.from({ length: 100 }, () => ({
            x: Math.random(),
            y: Math.random(),
            r: 0.8 + Math.random() * 1.6,
            a: 0.3 + Math.random() * 0.7,
          }));
          ctx.fillStyle = '#050711';
          ctx.fillRect(0, 0, fallbackCanvas.width, fallbackCanvas.height);
          for (const s of stars) {
            ctx.beginPath();
            ctx.arc(s.x * fallbackCanvas.width, s.y * fallbackCanvas.height, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(247, 215, 116, ${s.a})`;
            ctx.fill();
          }
          cleanupFn = () => {
            window.removeEventListener('resize', resize);
          };
        }
      }

      return () => {
        cleanupFn?.();
      };
    }, []);

    return <div ref={containerRef} className="scene-3d-canvas" aria-hidden="true" />;
  },
);

NewYearScene3D.displayName = 'NewYearScene3D';

export default NewYearScene3D;
