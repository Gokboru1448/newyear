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

interface FloatingEmblem {
  mesh: THREE.Group;
  baseX: number;
  baseY: number;
  baseZ: number;
  driftSpeed: number;
  bobAmp: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  phase: number;
}

const FIREWORK_PALETTES: ReadonlyArray<ReadonlyArray<[number, number, number]>> = [
  [
    [1.0, 0.87, 0.45],
    [1.0, 0.68, 0.3],
    [1.0, 0.97, 0.82],
  ],
  [
    [0.99, 0.64, 0.78],
    [1.0, 0.85, 0.52],
    [0.98, 0.82, 0.94],
  ],
  [
    [0.48, 0.92, 1.0],
    [0.98, 0.85, 0.48],
    [0.97, 0.64, 0.76],
  ],
];

const MAX_FIREWORK_PARTICLES = 1200;

function createHeartGeometry(scale = 0.55): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.35 * scale);
  shape.bezierCurveTo(0, 0.35 * scale, -0.1 * scale, 0.9 * scale, -0.75 * scale, 0.9 * scale);
  shape.bezierCurveTo(
    -1.45 * scale,
    0.9 * scale,
    -1.45 * scale,
    0.05 * scale,
    -1.45 * scale,
    0.05 * scale,
  );
  shape.bezierCurveTo(
    -1.45 * scale,
    -0.55 * scale,
    -0.8 * scale,
    -1.15 * scale,
    0,
    -1.55 * scale,
  );
  shape.bezierCurveTo(
    0.8 * scale,
    -1.15 * scale,
    1.45 * scale,
    -0.55 * scale,
    1.45 * scale,
    0.05 * scale,
  );
  shape.bezierCurveTo(
    1.45 * scale,
    0.05 * scale,
    1.45 * scale,
    0.9 * scale,
    0.75 * scale,
    0.9 * scale,
  );
  shape.bezierCurveTo(0.2 * scale, 0.9 * scale, 0, 0.35 * scale, 0, 0.35 * scale);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.18 * scale,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.08 * scale,
    bevelThickness: 0.08 * scale,
  });
  geo.center();
  return geo;
}

function createPetalGeometry(scale = 0.65): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(0.36 * scale, 0.45 * scale, 0, 1.05 * scale);
  shape.quadraticCurveTo(-0.36 * scale, 0.45 * scale, 0, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.05 * scale,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.03 * scale,
    bevelThickness: 0.03 * scale,
  });
  return geo;
}

export const NewYearScene3D = forwardRef<NewYearSceneHandle, NewYearScene3DProps>(
  ({ unlocked, onCanvasClickBurst }, ref) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const unlockedRef = useRef(unlocked);
    const onCanvasClickRef = useRef(onCanvasClickBurst);
    const spawnBurstFnRef = useRef<
      ((nx?: number, ny?: number, count?: number, shape?: 'random' | 'heart' | 'flower') => void) | null
    >(null);

    useEffect(() => {
      unlockedRef.current = unlocked;
    }, [unlocked]);

    useEffect(() => {
      onCanvasClickRef.current = onCanvasClickBurst;
    }, [onCanvasClickBurst]);

    useImperativeHandle(ref, () => ({
      launchBurst: (screenXRatio = 0.5, screenYRatio = 0.4, burstCount = 95) => {
        spawnBurstFnRef.current?.(screenXRatio, screenYRatio, burstCount, 'random');
      },
      launchGrandCelebration: () => {
        const spots: Array<[number, number, number, 'heart' | 'flower' | 'random']> = [
          [0.24, 0.34, 110, 'heart'],
          [0.76, 0.32, 110, 'flower'],
          [0.5, 0.25, 130, 'heart'],
          [0.34, 0.52, 95, 'flower'],
          [0.67, 0.5, 95, 'random'],
        ];
        spots.forEach(([x, y, c, shape], idx) => {
          window.setTimeout(() => {
            spawnBurstFnRef.current?.(x, y, c, shape);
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
        scene.fog = new THREE.FogExp2(0x050711, 0.02);

        const camera = new THREE.PerspectiveCamera(
          52,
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
        // Cap pixel ratio at 1.5 so high-DPI laptops stay silky smooth at 60fps
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setClearColor(0x050711, 1);

        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Warm festive lighting for 3D hearts & flowers
        const ambientLight = new THREE.AmbientLight(0xfff1d6, 1.35);
        scene.add(ambientLight);

        const goldLight = new THREE.PointLight(0xf7d774, 38, 60);
        goldLight.position.set(8, 10, 14);
        scene.add(goldLight);

        const roseLight = new THREE.PointLight(0xf48fb1, 30, 55);
        roseLight.position.set(-10, -4, 12);
        scene.add(roseLight);

        // Soft glowing sprite texture for stars & fireworks
        const spriteCanvas = document.createElement('canvas');
        spriteCanvas.width = 48;
        spriteCanvas.height = 48;
        const sctx = spriteCanvas.getContext('2d');
        if (sctx) {
          const grad = sctx.createRadialGradient(24, 24, 0, 24, 24, 24);
          grad.addColorStop(0, 'rgba(255,255,255,1)');
          grad.addColorStop(0.28, 'rgba(255,244,212,0.88)');
          grad.addColorStop(0.65, 'rgba(247,215,116,0.22)');
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          sctx.fillStyle = grad;
          sctx.fillRect(0, 0, 48, 48);
        }
        const glowTexture = new THREE.CanvasTexture(spriteCanvas);

        // 1. Ambient Starlight & Golden Bokeh Field (lightweight 900 particles)
        const starCount = 900;
        const starPositions = new Float32Array(starCount * 3);
        const starColors = new Float32Array(starCount * 3);

        for (let i = 0; i < starCount; i += 1) {
          const i3 = i * 3;
          starPositions[i3] = (Math.random() - 0.5) * 85;
          starPositions[i3 + 1] = (Math.random() - 0.5) * 55;
          starPositions[i3 + 2] = -Math.random() * 55 - 2;

          const tone = Math.random();
          if (tone < 0.52) {
            starColors[i3] = 1.0;
            starColors[i3 + 1] = 0.87;
            starColors[i3 + 2] = 0.55;
          } else if (tone < 0.8) {
            starColors[i3] = 0.98;
            starColors[i3 + 1] = 0.72;
            starColors[i3 + 2] = 0.82;
          } else {
            starColors[i3] = 0.98;
            starColors[i3 + 1] = 0.98;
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
          opacity: 0.88,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        const starField = new THREE.Points(starGeo, starMat);
        scene.add(starField);

        // 2. Joyful 3D Floating Hearts & Blooming Flowers (replacing the atom rings!)
        const celebrationGroup = new THREE.Group();
        scene.add(celebrationGroup);

        const heartGeo = createHeartGeometry(0.65);
        const petalGeo = createPetalGeometry(0.7);
        const flowerCoreGeo = new THREE.SphereGeometry(0.24, 14, 14);

        const roseHeartMat = new THREE.MeshStandardMaterial({
          color: 0xff7597,
          emissive: 0x5c1028,
          emissiveIntensity: 0.55,
          roughness: 0.25,
          metalness: 0.4,
          transparent: true,
          opacity: 0.86,
        });

        const goldHeartMat = new THREE.MeshStandardMaterial({
          color: 0xf7d774,
          emissive: 0x543e07,
          emissiveIntensity: 0.5,
          roughness: 0.22,
          metalness: 0.65,
          transparent: true,
          opacity: 0.88,
        });

        const blossomPinkMat = new THREE.MeshStandardMaterial({
          color: 0xf9a8d4,
          emissive: 0x4c1d3d,
          emissiveIntensity: 0.42,
          roughness: 0.3,
          metalness: 0.25,
          transparent: true,
          opacity: 0.85,
        });

        const blossomGoldMat = new THREE.MeshStandardMaterial({
          color: 0xffe494,
          emissive: 0x6b4f0c,
          emissiveIntensity: 0.45,
          roughness: 0.25,
          metalness: 0.5,
          transparent: true,
          opacity: 0.88,
        });

        const coreMat = new THREE.MeshStandardMaterial({
          color: 0xfff3b0,
          emissive: 0xf7d774,
          emissiveIntensity: 0.75,
          roughness: 0.2,
          metalness: 0.3,
        });

        const createFlowerMesh = (petalMat: THREE.Material, scale: number): THREE.Group => {
          const flower = new THREE.Group();
          const petalCount = 6;
          for (let i = 0; i < petalCount; i += 1) {
            const angle = (i / petalCount) * Math.PI * 2;
            const petalPivot = new THREE.Group();
            petalPivot.rotation.z = angle;
            const petal = new THREE.Mesh(petalGeo, petalMat);
            petal.position.y = 0.14;
            petal.rotation.x = -0.38;
            petalPivot.add(petal);
            flower.add(petalPivot);
          }
          const core = new THREE.Mesh(flowerCoreGeo, coreMat);
          core.position.z = 0.08;
          flower.add(core);
          flower.scale.setScalar(scale);
          return flower;
        };

        const createHeartMesh = (mat: THREE.Material, scale: number): THREE.Group => {
          const wrap = new THREE.Group();
          const mesh = new THREE.Mesh(heartGeo, mat);
          wrap.add(mesh);
          wrap.scale.setScalar(scale);
          return wrap;
        };

        // Place hearts and flowers gracefully framing the hero (left, right, upper sky, lower corners)
        const emblemConfigs: Array<{
          type: 'heart' | 'flower';
          x: number;
          y: number;
          z: number;
          scale: number;
          gold: boolean;
        }> = [
          { type: 'heart', x: -10.5, y: 5.2, z: -6, scale: 0.92, gold: false },
          { type: 'flower', x: 10.6, y: 4.8, z: -7, scale: 1.05, gold: true },
          { type: 'flower', x: -11.4, y: -3.8, z: -8, scale: 1.15, gold: false },
          { type: 'heart', x: 11.2, y: -4.1, z: -6, scale: 0.88, gold: true },
          { type: 'heart', x: -5.2, y: 7.4, z: -10, scale: 0.72, gold: true },
          { type: 'flower', x: 5.4, y: 7.6, z: -11, scale: 0.86, gold: false },
          { type: 'flower', x: -6.2, y: -7.0, z: -10, scale: 0.82, gold: true },
          { type: 'heart', x: 6.4, y: -6.8, z: -9, scale: 0.74, gold: false },
          { type: 'heart', x: 0.2, y: 8.2, z: -13, scale: 0.68, gold: false },
          { type: 'flower', x: -14.8, y: 0.8, z: -11, scale: 0.95, gold: false },
          { type: 'heart', x: 14.5, y: 0.9, z: -10, scale: 0.82, gold: false },
          { type: 'flower', x: 0.0, y: -8.2, z: -12, scale: 0.9, gold: true },
        ];

        const emblems: FloatingEmblem[] = emblemConfigs.map((cfg, idx) => {
          const group =
            cfg.type === 'heart'
              ? createHeartMesh(cfg.gold ? goldHeartMat : roseHeartMat, cfg.scale)
              : createFlowerMesh(cfg.gold ? blossomGoldMat : blossomPinkMat, cfg.scale);
          group.position.set(cfg.x, cfg.y, cfg.z);
          celebrationGroup.add(group);
          return {
            mesh: group,
            baseX: cfg.x,
            baseY: cfg.y,
            baseZ: cfg.z,
            driftSpeed: 0.55 + (idx % 4) * 0.16,
            bobAmp: 0.45 + (idx % 3) * 0.2,
            rotSpeedY: (idx % 2 === 0 ? 1 : -1) * (0.28 + (idx % 3) * 0.1),
            rotSpeedZ: cfg.type === 'flower' ? (idx % 2 === 0 ? 0.18 : -0.18) : 0,
            phase: idx * 0.95,
          };
        });

        // 3. Real-time 3D Fireworks Pool (Spherical + Heart-shaped + Blossom-shaped bursts!)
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

        // Pre-allocated particle ring buffer (zero array allocations/splices)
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

        const spawnBurst = (
          nx = 0.5,
          ny = 0.4,
          count = 90,
          shape: 'random' | 'heart' | 'flower' = 'random',
        ) => {
          const ndcX = nx * 2 - 1;
          const ndcY = -(ny * 2 - 1);
          const originX = ndcX * 13.5;
          const originY = ndcY * 8.0;
          const originZ = -3 + (Math.random() - 0.5) * 4;
          const palette =
            FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];

          const chosenShape =
            shape === 'random'
              ? (['heart', 'flower', 'sphere'] as const)[Math.floor(Math.random() * 3)]
              : shape;

          for (let i = 0; i < count; i += 1) {
            const p = pool[poolWriteIdx];
            poolWriteIdx = (poolWriteIdx + 1) % MAX_FIREWORK_PARTICLES;
            const color = palette[i % palette.length];
            p.active = true;
            p.x = originX;
            p.y = originY;
            p.z = originZ;
            p.r = color[0];
            p.g = color[1];
            p.b = color[2];
            p.life = 1.0;
            p.decay = 0.011 + Math.random() * 0.01;

            if (chosenShape === 'heart') {
              const t = (i / count) * Math.PI * 2;
              const hx = 16 * Math.pow(Math.sin(t), 3);
              const hy =
                13 * Math.cos(t) -
                5 * Math.cos(2 * t) -
                2 * Math.cos(3 * t) -
                Math.cos(4 * t);
              const scale = 0.0115 + Math.random() * 0.0025;
              p.vx = hx * scale;
              p.vy = hy * scale + 0.02;
              p.vz = (Math.random() - 0.5) * 0.04;
            } else if (chosenShape === 'flower') {
              const t = (i / count) * Math.PI * 2;
              const petals = 6;
              const r = 0.12 + 0.13 * Math.abs(Math.cos((petals * t) / 2));
              p.vx = Math.cos(t) * r;
              p.vy = Math.sin(t) * r + 0.02;
              p.vz = (Math.random() - 0.5) * 0.05;
            } else {
              const theta = Math.random() * Math.PI * 2;
              const phi = Math.acos(2 * Math.random() - 1);
              const speed = 0.08 + Math.random() * 0.18;
              p.vx = Math.sin(phi) * Math.cos(theta) * speed;
              p.vy = Math.sin(phi) * Math.sin(theta) * speed + 0.025;
              p.vz = Math.cos(phi) * speed;
            }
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
          spawnBurst(nx, ny, 96, 'random');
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
            spawnBurst(0.16 + Math.random() * 0.68, 0.16 + Math.random() * 0.4, 88, 'random');
          } else if (Math.random() > 0.45) {
            spawnBurst(0.2 + Math.random() * 0.6, 0.2 + Math.random() * 0.35, 68, 'heart');
          }
        }, 2900);

        let rafId = 0;
        const clock = new THREE.Clock();

        const renderLoop = () => {
          const elapsed = clock.getElapsedTime();

          // Gentle smooth camera parallax
          camera.position.x += (pointerX * 1.4 - camera.position.x) * 0.045;
          camera.position.y += (-pointerY * 1.0 - camera.position.y) * 0.045;
          camera.lookAt(0, 0, -3);

          starField.rotation.y = elapsed * 0.016 + pointerX * 0.03;
          starField.rotation.x = Math.sin(elapsed * 0.1) * 0.03 - pointerY * 0.025;

          for (let i = 0; i < emblems.length; i += 1) {
            const item = emblems[i];
            item.mesh.position.y =
              item.baseY + Math.sin(elapsed * item.driftSpeed + item.phase) * item.bobAmp;
            item.mesh.position.x =
              item.baseX + Math.cos(elapsed * 0.35 + item.phase) * 0.28;
            item.mesh.rotation.y = Math.sin(elapsed * item.rotSpeedY + item.phase) * 0.45;
            if (item.rotSpeedZ !== 0) {
              item.mesh.rotation.z += item.rotSpeedZ * 0.012;
            }
          }

          // Update 3D firework pool with zero allocations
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
            p.vy = p.vy * 0.985 - 0.0024;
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
          heartGeo.dispose();
          petalGeo.dispose();
          flowerCoreGeo.dispose();
          roseHeartMat.dispose();
          goldHeartMat.dispose();
          blossomPinkMat.dispose();
          blossomGoldMat.dispose();
          coreMat.dispose();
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
