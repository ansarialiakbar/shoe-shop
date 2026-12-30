import { useEffect, useRef } from 'react';
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ConfiguratorProvider, useConfigurator } from './context/ConfiguratorContext';
import { CHAPTERS, type ChapterId } from './data/presets';
import Navbar from './components/layout/Navbar';
import CartDrawer from './components/layout/CartDrawer';
import FloatingPill from './components/layout/FloatingPill';
import { ShoeCollectionBar } from './components/controls/ShoeCollectionBar';
import { FlyingShoeAnimation } from './components/sneaker/FlyingShoeAnimation';
import { SneakerStage } from './components/sneaker/SneakerStage';
import {
  BuiltForMovementBackdrop,
  HeroBuiltForMovement,
} from './components/sections/HeroBuiltForMovement';
import { ChooseYourEnergy } from './components/sections/ChooseYourEnergy';
import { FinalDetails } from './components/sections/FinalDetails';
import { YoursToWear } from './components/sections/YoursToWear';

function resolveChapter(progress: number): ChapterId {
  if (progress < 0.13) return 'hero';
  if (progress < 0.40) return 'movement';
  if (progress < 0.63) return 'energy';
  if (progress < 0.83) return 'details';
  return 'checkout';
}

function PolarExperience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const lastChapterRef = useRef<ChapterId>('hero');
  const lastProgressRef = useRef<number>(-1);

  const {
    activeChapter,
    activeChapterMeta,
    setActiveChapter,
    setScrollProgress,
    scrollToChapter,
  } = useConfigurator();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 24,
    mass: 0.45,
  });

  // Full-bleed color-blocking backdrop transitions
  const backgroundColor = useTransform(
    smoothProgress,
    [0.0, 0.09, 0.16, 0.36, 0.43, 0.60, 0.67, 0.80, 0.87, 1.0],
    [
      '#ECECEE',
      '#ECECEE',
      '#0047D1',
      '#0047D1',
      '#121212',
      '#121212',
      '#FF6A00',
      '#FF6A00',
      '#ECECEE',
      '#ECECEE',
    ]
  );

  // Subtle film grain overlay opacity across full-bleed color chapters
  const grainOpacity = useTransform(
    smoothProgress,
    [0.0, 0.09, 0.16, 0.80, 0.87, 1.0],
    [0, 0, 0.035, 0.035, 0, 0]
  );

  // Whisper-thin studio vignette subtle depth boost across dark chapters
  const vignetteOpacity = useTransform(
    smoothProgress,
    [0.0, 0.14, 0.40, 0.58, 0.67, 0.84, 1.0],
    [0.24, 0.34, 0.58, 0.58, 0.22, 0.18, 0.22]
  );

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const nextChapter = resolveChapter(clamped);

    if (nextChapter !== lastChapterRef.current) {
      lastChapterRef.current = nextChapter;
      setActiveChapter(nextChapter);
    }

    if (
      Math.abs(clamped - lastProgressRef.current) >= 0.015 ||
      clamped === 0 ||
      clamped === 1
    ) {
      lastProgressRef.current = clamped;
      setScrollProgress(clamped);
    }
  });

  // Sync initial scroll state on mount / reload mid-page
  useEffect(() => {
    const initial = Math.max(0, Math.min(1, scrollYProgress.get()));
    const nextChapter = resolveChapter(initial);
    lastChapterRef.current = nextChapter;
    lastProgressRef.current = initial;
    setActiveChapter(nextChapter);
    setScrollProgress(initial);
  }, [scrollYProgress, setActiveChapter, setScrollProgress]);

  const isDark = activeChapterMeta.isDark;

  return (
    <div className="relative min-h-screen w-full bg-[#ECECEE] text-[#0A0A0A]">
      {/* Fixed Global Chrome */}
      <Navbar />

      {/* Minimal Multi-Shoe Collection Lineup Rail */}
      <ShoeCollectionBar />

      {/* Seamless 620dvh Scroll Storytelling Track */}
      <main ref={trackRef} className="polar-track-h relative w-full">
        {/* Exact Invisible Chapter Anchors (scrollable range = 520dvh) */}
        <div
          id="hero"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 h-px"
          style={{ top: '0dvh' }}
        />
        <div
          id="movement"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 h-px"
          style={{ top: '138dvh' }}
        />
        <div
          id="customize"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 h-px"
          style={{ top: '270dvh' }}
        />
        <div
          id="details"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 h-px"
          style={{ top: '380dvh' }}
        />
        <div
          id="checkout"
          aria-hidden="true"
          className="polar-stage-h pointer-events-none absolute left-0 right-0"
          style={{ top: '520dvh' }}
        />

        {/* Sticky Full-Viewport Interactive Stage (100dvh) */}
        <div className="polar-stage-h sticky top-0 w-full overflow-hidden">
          {/* Full-bleed color-blocking animated background */}
          <motion.div
            aria-hidden="true"
            style={{ backgroundColor }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Tactile film grain overlay over Cobalt, Charcoal, and Orange chapters */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: grainOpacity }}
            className="polar-film-grain pointer-events-none absolute inset-0 mix-blend-overlay"
          />

          {/* Subtle radial studio lighting gradient */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: vignetteOpacity }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,0,0.22)_100%)]"
          />

          {/* z-0: Monumental background typography (BUILT FOR MOVEMENT sits behind sneaker) */}
          <BuiltForMovementBackdrop scrollYProgress={smoothProgress} />

          {/* z-10: Centerpiece interactive sneaker & shoe box stage */}
          <div className="pointer-events-none absolute inset-0 z-10">
            <SneakerStage scrollYProgress={scrollYProgress} />
          </div>

          {/* z-20: Chapter foreground HUD overlays */}
          <div className="pointer-events-none absolute inset-0 z-20">
            <HeroBuiltForMovement
              scrollYProgress={smoothProgress}
              isHeroActive={activeChapter === 'hero'}
              isMovementActive={activeChapter === 'movement'}
            />
            <ChooseYourEnergy
              scrollYProgress={smoothProgress}
              isActive={activeChapter === 'energy'}
            />
            <FinalDetails
              scrollYProgress={smoothProgress}
              isActive={activeChapter === 'details'}
            />
            <YoursToWear
              scrollYProgress={smoothProgress}
              isActive={activeChapter === 'checkout'}
            />
          </div>

          {/* z-30: Whisper-thin right-edge vertical chapter progress rail */}
          <nav
            aria-label="Chapter progress"
            className="pointer-events-auto absolute right-2.5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2.5 sm:flex md:right-4"
          >
            {CHAPTERS.map((chapter) => {
              const isCurrent = chapter.id === activeChapter;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => scrollToChapter(chapter.id)}
                  title={chapter.label}
                  aria-label={`Jump to ${chapter.label}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className="group flex h-5 w-5 items-center justify-center rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-current"
                >
                  <span
                    className={`block w-[2px] rounded-full transition-all duration-300 ${
                      isCurrent ? 'h-4' : 'h-1.5 opacity-40 group-hover:h-2.5 group-hover:opacity-80'
                    }`}
                    style={{
                      backgroundColor: isDark ? '#FFFFFF' : '#0A0A0A',
                    }}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </main>

      {/* Persistent Bottom-Right Utility Pill + Floating Bag Target + Toasts */}
      <FloatingPill />

      {/* Top-to-Bottom Flying Shoe Drop-Into-Bag Queue */}
      <FlyingShoeAnimation />

      {/* Slide-Over Shopping Bag Drawer */}
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ConfiguratorProvider>
        <PolarExperience />
      </ConfiguratorProvider>
    </MotionConfig>
  );
}
