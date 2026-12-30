import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useConfigurator } from '../../context/ConfiguratorContext';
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
  const { config } = useConfigurator();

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

  // Subtle interactive 3D tilt driven by pointer position (disabled on touch)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltRotateY = useSpring(useTransform(pointerX, [-1, 1], [-4, 4]), {
    stiffness: 120,
    damping: 20,
  });
  const tiltRotateX = useSpring(useTransform(pointerY, [-1, 1], [4, -4]), {
    stiffness: 120,
    damping: 20,
  });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerX.set(Math.max(-1, Math.min(1, nx)));
      pointerY.set(Math.max(-1, Math.min(1, ny)));
    };
    const onLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [pointerX, pointerY]);

  // Core mechanical choreography curves
  const explodeProgress = useTransform(
    smoothProgress,
    [0, 0.03, 0.21, 1],
    [1, 1, 0, 0]
  );

  const emblemProgress = useTransform(
    smoothProgress,
    [0, 0.57, 0.69, 1],
    [0, 0, 1, 1]
  );

  // Stage container elevation: shifts subtly down in Ch 5 so the open royal-blue
  // shoe box + sneaker sit squarely between the headline and CheckoutBar (~84px).
  const stageY = useTransform(
    smoothProgress,
    [0, 0.14, 0.40, 0.60, 0.78, 0.90, 1],
    [-16, -4, -12, -12, -4, 42, 54]
  );

  // Sneaker transform inside the shared 820x440 coordinate frame.
  // In Ch 5 (1.00), percentage offsets center the sneaker directly over the
  // open shoe-box cavity opening regardless of viewport width!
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

  // Subtle rim studio glow behind dark Chapter 3 charcoal scene so stealth colorway pops
  const rimGlowOpacity = useTransform(
    smoothProgress,
    [0.34, 0.44, 0.58, 0.66],
    [0, 0.85, 0.85, 0]
  );

  // Pixel-locked desktop blueprint leader lines inside the shared 820x440 stage frame
  const ch2CalloutOpacity = useTransform(
    smoothProgress,
    [0.16, 0.21, 0.35, 0.40],
    [0, 1, 1, 0]
  );
  const ch2Draw = useTransform(smoothProgress, [0.16, 0.24], [0, 1]);
  const ch2DotOpacity = useTransform(smoothProgress, [0.21, 0.25], [0, 1]);

  const ch4CalloutOpacity = useTransform(
    smoothProgress,
    [0.65, 0.70, 0.80, 0.85],
    [0, 1, 1, 0]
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
        className="relative w-[min(92vw,800px,102vh)] aspect-[820/440]"
        style={{
          y: stageY,
          rotateX: tiltRotateX,
          rotateY: tiltRotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle studio radial rim light behind sneaker on Chapter 3 Charcoal */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            opacity: rimGlowOpacity,
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.20) 0%, rgba(147,197,253,0.09) 42%, rgba(0,0,0,0) 74%)',
          }}
        />

        {/* Chapter 5: ShoeBoxBack renders BEHIND the sneaker */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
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
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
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
                instanceId="hero-stage"
                className="w-full h-auto"
              />
            </div>
          ) : (
            <SneakerModel
              config={config}
              explodeProgress={explodeProgress}
              emblemProgress={emblemProgress}
              instanceId="hero-stage"
              className="w-full h-auto"
            />
          )}
        </motion.div>

        {/* Chapter 5: ShoeBoxFront renders IN FRONT of the lowered sneaker's outsole/midsole */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20"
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
