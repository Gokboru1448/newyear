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

const MAX_FIREWORK_PARTICLES = 1400;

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
      launchBurst: (screenXRatio = 0.5, screenYRatio = 0.42, burstCount = 100) => {
        spawnBurstFnRef.current?.(screenXRatio, screenYRatio, burstCount);
      },
      launchGrandCelebration: () => {
        const spots: Array<[number, number, number]> = [
          [0.24, 0.34, 120],
          [0.76, 0.32, 120],
          [0.5, 0.24, 145],
          [0.34, 0.52, 100],
          [0.66, 0.5, 100],
        ];
        spots.forEach(([x, y, c], idx) => {
          window.setTimeout(() => {
            spawnBurstFnRef.current?.(x, y, c);
          }, idx * 165);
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
          180,
        );
        camera.position.set(0, 0, 22);

        const renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setClearColor(0x050711, 1);

        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const spriteCanvas = document.createElement('canvas');
        spriteCanvas.width = 48;
        spriteCanvas.height = 48;
        const sctx = spriteCanvas.getContext('2d');
        if (sctx) {
          const grad = sctx.createRadialGradient(24, 24, 0, 24, 24, 24);
          grad.addColorStop(0, 'rgba(255,255,255,1)');
          grad.addColorStop(0.26, 'rgba(255,244,212,0.9)');
          grad.addColorStop(0.62, 'rgba(247,215,116,0.25)');
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          sctx.fillStyle = grad;
          sctx.fillRect(0, 0, 48, 48);
        }
        const glowTexture = new THREE.CanvasTexture(spriteCanvas);

        // 1. 3D Starfield Nebula
        const starCount = 1100;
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
          size: 0.46,
          map: glowTexture,
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        const starField = new THREE.Points(starGeo, starMat);
        scene.add(starField);

        // 2. Classic Sleek 3D Golden Astrolabe & Orbiting Sparkles
        const astrolabeGroup = new THREE.Group();
        astrolabeGroup.position.set(0, 0.4, -3);
        scene.add(astrolabeGroup);

        const outerRingGeo = new THREE.TorusGeometry(6.2, 0.055, 14, 100);
        const outerRingMat = new THREE.MeshBasicMaterial({
          color: 0xf7d774,
          transparent: true,
          opacity: 0.44,
        });
        const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
        outerRing.rotation.x = Math.PI / 3;
        astrolabeGroup.add(outerRing);

        const midRingGeo = new THREE.TorusGeometry(4.8, 0.045, 14, 90);
        const midRingMat = new THREE.MeshBasicMaterial({
          color: 0xf4a2b8,
          transparent: true,
          opacity: 0.35,
        });
        const midRing = new THREE.Mesh(midRingGeo, midRingMat);
        midRing.rotation.y = Math.PI / 4;
        astrolabeGroup.add(midRing);

        const innerRingGeo = new THREE.TorusGeometry(3.4, 0.04, 14, 80);
        const innerRingMat = new THREE.MeshBasicMaterial({
          color: 0x67e8f9,
          transparent: true,
          opacity: 0.3,
        });
        const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
        innerRing.rotation.x = -Math.PI / 5;
        astrolabeGroup.add(innerRing);

        const crystalGeo = new THREE.IcosahedronGeometry(1.75, 1);
        const crystalMat = new THREE.MeshBasicMaterial({
          color: 0xf5d061,
          wireframe: true,
          transparent: true,
          opacity: 0.34,
        });
        const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
        astrolabeGroup.add(crystalMesh);

        const orbitCount = 140;
        const orbitPositions = new Float32Array(orbitCount * 3);
        for (let i = 0; i < orbitCount; i += 1) {
          const angle = (i / orbitCount) * Math.PI * 2;
          const radius = 5.4 + (Math.random() - 0.5) * 1.5;
          orbitPositions[i * 3] = Math.cos(angle) * radius;
          orbitPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.9;
          orbitPositions[i * 3 + 2] = Math.sin(angle) * radius;
        }
        const orbitGeo = new THREE.BufferGeometry();
        orbitGeo.setAttribute('position', new THREE.BufferAttribute(orbitPositions, 3));
        const orbitMat = new THREE.PointsMaterial({
          color: 0xffe49e,
          size: 0.32,
          map: glowTexture,
          transparent: true,
          opacity: 0.84,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const orbitPoints = new THREE.Points(orbitGeo, orbitMat);
        astrolabeGroup.add(orbitPoints);

        // 3. Pre-allocated 3D Fireworks Pool (zero allocations during render)
        const fwPositions = new Float32Array(MAX_FIREWORK_PARTICLES * 3);
        const fwColors = new Float32Array(MAX_FIREWORK_PARTICLES * 3);
        const fwGeo = new THREE.BufferGeometry();
        fwGeo.setAttribute('position', new THREE.BufferAttribute(fwPositions, 3));
        fwGeo.setAttribute('color', new THREE.BufferAttribute(fwColors, 3));

        const fwMat = new THREE.PointsMaterial({
          size: 0.62,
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

        const spawnBurst = (nx = 0.5, ny = 0.4, count = 100) => {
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
            const speed = 0.08 + Math.random() * 0.21;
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
            p.decay = 0.011 + Math.random() * 0.01;
          }
        };

        spawnBurstFnRef.current = spawnBurst;

        let pointerX = 0;
        let pointerY = 0;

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
          spawnBurst(nx, ny, 108);
          onCanvasClickRef.current?.();
        };

        const onResize = () => {
          camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('click', onWindowClick);
        window.addEventListener('resize', onResize, { passive: true });

        const autoInterval = window.setInterval(() => {
          if (document.hidden) return;
          if (unlockedRef.current) {
            spawnBurst(0.15 + Math.random() * 0.7, 0.16 + Math.random() * 0.42, 90);
          } else if (Math.random() > 0.45) {
            spawnBurst(0.18 + Math.random() * 0.64, 0.2 + Math.random() * 0.36, 70);
          }
        }, 2800);

        let rafId = 0;
        const clock = new THREE.Clock();

        const renderLoop = () => {
          const elapsed = clock.getElapsedTime();

          camera.position.x += (pointerX * 1.9 - camera.position.x) * 0.045;
          camera.position.y += (-pointerY * 1.2 - camera.position.y) * 0.045;
          camera.lookAt(0, 0, -2);

          starField.rotation.y = elapsed * 0.018 + pointerX * 0.035;
          starField.rotation.x = Math.sin(elapsed * 0.12) * 0.04 - pointerY * 0.03;

          astrolabeGroup.rotation.y = elapsed * 0.18 + pointerX * 0.3;
          astrolabeGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.14 + pointerY * 0.22;
          outerRing.rotation.z = elapsed * 0.22;
          midRing.rotation.x = elapsed * 0.28;
          innerRing.rotation.y = -elapsed * 0.34;
          crystalMesh.rotation.y = -elapsed * 0.45;
          crystalMesh.rotation.x = elapsed * 0.3;
          orbitPoints.rotation.y = -elapsed * 0.24;

          for (let i = 0; i < MAX_FIREWORK_PARTICLES; i += 1) {
            const p = pool[i];
            const i3 = i * 3;
            if (!p.active) {
              fwPositions[i3] = 0;
              fwPositions[i3 + 1] = 0;
              fwPositions[i3 + 2] = 9999;
              fwColors[i3] = 0;
              fwColors[i3 + 1] = 0;
              fwColors[i3 + 2] = 0;
              continue;
            }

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
              continue;
            }

            fwPositions[i3] = p.x;
            fwPositions[i3 + 1] = p.y;
            fwPositions[i3 + 2] = p.z;
            fwColors[i3] = p.r * p.life;
            fwColors[i3 + 1] = p.g * p.life;
            fwColors[i3 + 2] = p.b * p.life;
          }

          fwGeo.attributes.position.needsUpdate = true;
          fwGeo.attributes.color.needsUpdate = true;

          renderer.render(scene, camera);
          rafId = window.requestAnimationFrame(renderLoop);
        };

        rafId = window.requestAnimationFrame(renderLoop);

        cleanupFn = () => {
          spawnBurstFnRef.current = null;
          window.clearInterval(autoInterval);
          window.cancelAnimationFrame(rafId);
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
          const stars = Array.from({ length: 120 }, () => ({
            x: Math.random(),
            y: Math.random(),
            r: 0.8 + Math.random() * 1.8,
            a: 0.3 + Math.random() * 0.7,
          }));
          let rafId = 0;
          const draw = () => {
            ctx.fillStyle = '#050711';
            ctx.fillRect(0, 0, fallbackCanvas.width, fallbackCanvas.height);
            for (const s of stars) {
              ctx.beginPath();
              ctx.arc(s.x * fallbackCanvas.width, s.y * fallbackCanvas.height, s.r, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(247, 215, 116, ${s.a})`;
              ctx.fill();
            }
            rafId = window.requestAnimationFrame(draw);
          };
          rafId = window.requestAnimationFrame(draw);
          cleanupFn = () => {
            window.cancelAnimationFrame(rafId);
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
