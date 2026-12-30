import { useEffect, useMemo, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { mixHex } from '../../data/presets';
import { SneakerModel } from './SneakerModel';
import { ShoeBoxBack, ShoeBoxFront } from './ShoeBox';

export interface SneakerStageProps {
  scrollYProgress: MotionValue<number>;
  /**
   * Optional future Three.js / GLTF model URL drop-in slot.
   * Gracefully falls back to the high-craft vector SneakerModel when omitted.
   */
  glbUrl?: string;
}

export function SneakerStage({ scrollYProgress, glbUrl }: SneakerStageProps) {
  const { config, isInspectLayers, colorChangeCount } = useConfigurator();
  const prefersReducedMotion = useReducedMotion();

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Flagship silky inertia scroll spring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 24,
    mass: 0.45,
  });

  // Spring-damped 3D perspective tilt: ±8deg mouse desktop + subtle touch drag mobile
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltRotateY = useSpring(
    useTransform(pointerX, [-1, 1], prefersReducedMotion ? [0, 0] : [-8, 8]),
    { stiffness: 125, damping: 20, mass: 0.5 }
  );
  const tiltRotateX = useSpring(
    useTransform(pointerY, [-1, 1], prefersReducedMotion ? [0, 0] : [8, -8]),
    { stiffness: 125, damping: 20, mass: 0.5 }
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    let touchOriginX: number | null = null;
    let touchOriginY: number | null = null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        pointerX.set(Math.max(-1, Math.min(1, nx)));
        pointerY.set(Math.max(-1, Math.min(1, ny)));
      } else if (e.pointerType === 'touch') {
        if (touchOriginX === null || touchOriginY === null) {
          touchOriginX = e.clientX;
          touchOriginY = e.clientY;
        }
        const dx = (e.clientX - touchOriginX) / 140;
        const dy = (e.clientY - touchOriginY) / 180;
        pointerX.set(Math.max(-0.55, Math.min(0.55, dx)));
        pointerY.set(Math.max(-0.45, Math.min(0.45, dy)));
      }
    };

    const onUp = () => {
      touchOriginX = null;
      touchOriginY = null;
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    document.addEventListener('mouseleave', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('mouseleave', onUp);
    };
  }, [pointerX, pointerY, prefersReducedMotion]);

  // Core mechanical choreography curves blended with on-demand "Inspect Layers" toggle
  const scrollExplode = useTransform(
    smoothProgress,
    [0, 0.03, 0.21, 1],
    [1, 1, 0, 0]
  );

  const manualExplodeTarget = useMotionValue(isInspectLayers ? 1 : 0);
  useEffect(() => {
    manualExplodeTarget.set(isInspectLayers ? 1 : 0);
  }, [isInspectLayers, manualExplodeTarget]);

  const manualExplode = useSpring(manualExplodeTarget, {
    stiffness: prefersReducedMotion ? 500 : 120,
    damping: prefersReducedMotion ? 50 : 22,
    mass: 0.5,
  });

  const explodeProgress = useTransform(
    [scrollExplode, manualExplode],
    ([s, m]: number[]) => Math.max(s, m)
  );

  const emblemProgress = useTransform(
    smoothProgress,
    [0, 0.57, 0.69, 1],
    [0, 0, 1, 1]
  );

  // Stage container elevation: shifts subtly down in Ch 5 so the open royal-blue
  // shoe box + sneaker sit squarely between the headline and CheckoutBar.
  const stageY = useTransform(
    smoothProgress,
    [0, 0.14, 0.40, 0.60, 0.78, 0.90, 1],
    isDesktop
      ? [-16, -4, -12, -12, -4, 42, 54]
      : [-34, -36, -56, -56, -52, 8, 12]
  );

  // Sneaker transform inside the shared 820x440 coordinate frame.
  const sneakerScale = useTransform(
    smoothProgress,
    [0, 0.12, 0.22, 0.38, 0.46, 0.60, 0.66, 0.78, 0.86, 0.96, 1],
    [0.94, 0.98, 1.04, 1.04, 1.08, 1.08, 1.02, 1.02, 0.84, 0.67, 0.65]
  );

  const sneakerRotate = useTransform(
    smoothProgress,
    [0, 0.12, 0.22, 0.38, 0.46, 0.60, 0.66, 0.78, 0.88, 1],
    [-6, -4, -2, -2, 0, 0, -2, -2, -3.5, -4]
  );

  const sneakerXPercent = useTransform(
    smoothProgress,
    [0, 0.60, 0.66, 0.78, 0.88, 1],
    ['0%', '0%', isDesktop ? '-3.4%' : '0%', isDesktop ? '-3.4%' : '0%', '-6.2%', '-8.0%']
  );

  const sneakerYPercent = useTransform(
    smoothProgress,
    [0, 0.14, 0.40, 0.60, 0.78, 0.88, 1],
    ['-4%', '0%', '-2%', '-2%', '0%', '-7.5%', '-10.5%']
  );

  // Dynamic ambient radial glow color matching active colorway (extra vivid on Charcoal Ch 3)
  const ambientGlowColor = useMemo(() => {
    const primary = config.primaryColor.toLowerCase();
    // On neutral white/stealth charcoal primaries, lean into the vibrant heel accent for rich studio light
    if (
      primary === '#f2f3f5' ||
      primary === '#f3f4f6' ||
      primary === '#2a2c32' ||
      primary === '#1f2024'
    ) {
      return mixHex(config.heelAccentColor, '#FFFFFF', 0.12);
    }
    return mixHex(config.primaryColor, config.heelAccentColor, 0.18);
  }, [config.primaryColor, config.heelAccentColor]);

  const ambientGlowOpacity = useTransform(
    smoothProgress,
    [0.0, 0.14, 0.36, 0.46, 0.58, 0.68, 0.82, 1.0],
    [0.32, 0.36, 0.34, 0.45, 0.45, 0.34, 0.32, 0.28]
  );

  const ambientGlowScale = useTransform(
    explodeProgress,
    [0, 1],
    [1, 1.12]
  );

  // Reactive Floor Shadow: wider/softer/lighter during exploded hero, tighter/darker/crisper assembled & boxed
  const floorShadowOpacity = useTransform(
    [explodeProgress, smoothProgress],
    ([ex, pr]: number[]) => {
      const base = 0.34 + pr * 0.28;
      return Math.max(0.18, Math.min(0.68, base - ex * 0.28));
    }
  );
  const floorShadowScaleX = useTransform(
    [explodeProgress, smoothProgress],
    ([ex, pr]: number[]) => 1.0 + ex * 0.20 - pr * 0.16
  );
  const floorShadowScaleY = useTransform(explodeProgress, [0, 1], [1, 1.28]);

  // Pixel-locked desktop blueprint leader lines (hidden while manually inspecting layers in other chapters)
  const ch2CalloutOpacity = useTransform(
    [smoothProgress, manualExplode],
    ([p, m]: number[]) => {
      if (m > 0.3) return 0;
      if (p < 0.16 || p > 0.40) return 0;
      if (p < 0.21) return (p - 0.16) / 0.05;
      if (p > 0.35) return (0.40 - p) / 0.05;
      return 1;
    }
  );
  const ch2Draw = useTransform(smoothProgress, [0.16, 0.24], [0, 1]);
  const ch2DotOpacity = useTransform(smoothProgress, [0.21, 0.25], [0, 1]);

  const ch4CalloutOpacity = useTransform(
    [smoothProgress, manualExplode],
    ([p, m]: number[]) => {
      if (m > 0.3) return 0;
      if (p < 0.65 || p > 0.85) return 0;
      if (p < 0.70) return (p - 0.65) / 0.05;
      if (p > 0.80) return (0.85 - p) / 0.05;
      return 1;
    }
  );
  const ch4Draw = useTransform(smoothProgress, [0.65, 0.72], [0, 1]);
  const ch4DotOpacity = useTransform(smoothProgress, [0.69, 0.73], [0, 1]);

  // Open Royal-Blue Shoe Box choreography (Chapter 5)
  const boxOpacity = useTransform(smoothProgress, [0.80, 0.88, 1], [0, 0.98, 1]);
  const boxY = useTransform(smoothProgress, [0.80, 0.92, 1], [120, 12, 0]);
  const boxScale = useTransform(smoothProgress, [0.80, 0.94, 1], [0.92, 0.99, 1]);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
      style={{ perspective: '1200px' }}
    >
      {/* Shared responsive coordinate frame (820x440) guarantees exact pixel-locked
          alignment between ShoeBoxBack, SneakerModel, and ShoeBoxFront at all sizes */}
      <motion.div
        className="relative w-[min(92vw,800px,102dvh)] aspect-[820/440] will-change-transform"
        style={{
          y: stageY,
          rotateX: tiltRotateX,
          rotateY: tiltRotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Dynamic Ambient Glow behind the sneaker matching active colorway */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[98%] w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
          style={{
            opacity: ambientGlowOpacity,
            scale: ambientGlowScale,
            filter: 'blur(80px)',
            background: `radial-gradient(ellipse at center, ${ambientGlowColor} 0%, ${config.primaryColor}88 38%, rgba(0,0,0,0) 74%)`,
            transition: 'background 520ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Reactive Floor Shadow beneath the sneaker */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6%] left-1/2 h-[11%] w-[72%] -translate-x-1/2 rounded-full will-change-transform"
          style={{
            opacity: floorShadowOpacity,
            scaleX: floorShadowScaleX,
            scaleY: floorShadowScaleY,
            filter: 'blur(14px)',
            background:
              'radial-gradient(ellipse at center, rgba(5, 7, 14, 0.65) 0%, rgba(5, 7, 14, 0.22) 56%, rgba(5, 7, 14, 0) 100%)',
          }}
        />

        {/* Chapter 5: ShoeBoxBack renders BEHIND the sneaker */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 will-change-transform"
          style={{
            opacity: boxOpacity,
            y: boxY,
            scale: boxScale,
            transformOrigin: '50% 80%',
          }}
        >
          <ShoeBoxBack config={config} className="w-full h-auto" />
        </motion.div>

        {/* Centerpiece Sneaker (z-10, between ShoeBoxBack and ShoeBoxFront) */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center will-change-transform"
          data-sneaker-origin="stage"
          data-glb-slot={glbUrl ? 'active' : 'vector-fallback'}
          style={{
            x: sneakerXPercent,
            y: sneakerYPercent,
            scale: sneakerScale,
            rotate: sneakerRotate,
            transformOrigin: '50% 50%',
          }}
        >
          {glbUrl ? (
            <div
              className="flex h-full w-full items-center justify-center"
              data-glb-url={glbUrl}
            >
              {/* Drop-in slot for future WebGL/GLTF renderer */}
              <SneakerModel
                config={config}
                explodeProgress={explodeProgress}
                emblemProgress={emblemProgress}
                colorChangeCount={prefersReducedMotion ? 0 : colorChangeCount}
                instanceId="hero-stage"
                className="w-full h-auto"
              />
            </div>
          ) : (
            <SneakerModel
              config={config}
              explodeProgress={explodeProgress}
              emblemProgress={emblemProgress}
              colorChangeCount={prefersReducedMotion ? 0 : colorChangeCount}
              instanceId="hero-stage"
              className="w-full h-auto"
            />
          )}
        </motion.div>

        {/* Chapter 5: ShoeBoxFront renders IN FRONT of the lowered sneaker's outsole/midsole */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 will-change-transform"
          style={{
            opacity: boxOpacity,
            y: boxY,
            scale: boxScale,
            transformOrigin: '50% 80%',
          }}
        >
          <ShoeBoxFront config={config} className="w-full h-auto" />
        </motion.div>

        {/* Pixel-locked desktop callout lines (shared 820×440 coordinate space so
            leader dots stay anchored to the exact sneaker features at any width) */}
        <svg
          viewBox="0 0 820 440"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full overflow-visible lg:block"
          style={{ transform: 'translateZ(1px)' }}
        >
          {/* Ch 2: BUILT FOR MOVEMENT — white blueprint leader lines */}
          <motion.g style={{ opacity: ch2CalloutOpacity }}>
            {/* Upper Mesh (MATERIAL SPECS → quarter weave) */}
            <motion.path
              d="M -120 128 L 128 128 L 356 190"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: ch2Draw }}
            />
            <motion.g style={{ opacity: ch2DotOpacity }}>
              <circle cx="356" cy="190" r="2.5" fill="rgba(255,255,255,0.95)" />
              <circle
                cx="356"
                cy="190"
                r="6"
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="0.9"
              />
            </motion.g>

            {/* Heel Air Unit (air chamber → ENERGY FOAM) */}
            <motion.path
              d="M 232 318 L 292 408 L 872 408"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: ch2Draw }}
            />
            <motion.g style={{ opacity: ch2DotOpacity }}>
              <circle cx="232" cy="318" r="2.5" fill="rgba(255,255,255,0.95)" />
              <circle
                cx="232"
                cy="318"
                r="6"
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="0.9"
              />
            </motion.g>
          </motion.g>

          {/* Ch 4: THE FINAL DETAILS — jet-black blueprint leader lines */}
          <motion.g style={{ opacity: ch4CalloutOpacity }}>
            {/* Flat-woven laces / eyelets → left caption */}
            <motion.path
              d="M 416 166 L 272 114 L -120 114"
              stroke="#0A0A0A"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: ch4Draw }}
            />
            <motion.g style={{ opacity: ch4DotOpacity }}>
              <circle cx="416" cy="166" r="2.5" fill="#0A0A0A" />
              <circle
                cx="416"
                cy="166"
                r="6"
                stroke="rgba(10,10,10,0.48)"
                strokeWidth="0.9"
              />
            </motion.g>

            {/* Metallic POLAR side emblem → lower-right caption */}
            <motion.path
              d="M 348 240 L 408 324 L 640 324"
              stroke="#0A0A0A"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: ch4Draw }}
            />
            <motion.g style={{ opacity: ch4DotOpacity }}>
              <circle cx="348" cy="240" r="2.5" fill="#0A0A0A" />
              <circle
                cx="348"
                cy="240"
                r="6"
                stroke="rgba(10,10,10,0.48)"
                strokeWidth="0.9"
              />
            </motion.g>
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
