import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { MATERIAL_SWATCHES } from '../../data/presets';

export interface HeroBuiltForMovementProps {
  scrollYProgress: MotionValue<number>;
  isHeroActive?: boolean;
  isMovementActive?: boolean;
}

export function BuiltForMovementBackdrop({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const { activeShoe } = useConfigurator();
  const prefersReducedMotion = useReducedMotion();

  // Subtle monumental ghost mark in studio hero chapter
  const heroGhostOpacity = useTransform(scrollYProgress, [0, 0.08, 0.13], [0.055, 0.04, 0]);
  const heroGhostY = useTransform(scrollYProgress, [0, 0.13], [0, -34]);

  // Monumental cobalt-chapter display type behind the sneaker with kinetic horizontal glide
  const movementOpacity = useTransform(scrollYProgress, [0.12, 0.17, 0.35, 0.41], [0, 1, 1, 0]);
  const movementY = useTransform(scrollYProgress, [0.12, 0.41], [44, -36]);
  const movementX = useTransform(
    scrollYProgress,
    [0.12, 0.41],
    prefersReducedMotion ? [0, 0] : [-30, 30]
  );
  const movementScale = useTransform(scrollYProgress, [0.12, 0.25, 0.41], [0.96, 1, 1.03]);

  // Subtle architectural grid lines during cobalt chapter
  const gridOpacity = useTransform(scrollYProgress, [0.14, 0.19, 0.35, 0.4], [0, 1, 1, 0]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
    >
      {/* Hero ghost watermark */}
      <motion.div
        style={{ opacity: heroGhostOpacity, y: heroGhostY }}
        className="absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <span className="font-display-tight whitespace-nowrap text-[clamp(5.2rem,22vw,23rem)] leading-none tracking-[-0.05em] text-[#0A0A0A]">
          {activeShoe.shortName.toUpperCase()}
        </span>
      </motion.div>

      {/* Architectural blueprint crosshairs & hairlines for cobalt chapter */}
      <motion.div style={{ opacity: gridOpacity }} className="absolute inset-0">
        <div className="absolute inset-y-0 left-[12%] hidden w-px bg-white/[0.08] md:block" />
        <div className="absolute inset-y-0 right-[12%] hidden w-px bg-white/[0.08] md:block" />
        <div className="absolute inset-x-0 top-[26%] h-px bg-white/[0.07]" />
        <div className="absolute inset-x-0 bottom-[22%] h-px bg-white/[0.07]" />
        <div className="absolute left-1/2 top-[26%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/30" />
          <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/30" />
        </div>
      </motion.div>

      {/* Monumental white headline gliding gently behind the sneaker */}
      <motion.div
        style={{ opacity: movementOpacity, x: movementX, y: movementY, scale: movementScale }}
        className="flex w-full flex-col items-center justify-center px-3 text-center will-change-transform"
      >
        <h2 className="font-display-tight w-full text-[clamp(3.1rem,13.4vw,12.6rem)] leading-[0.86] tracking-[-0.035em] text-white">
          <span className="block">BUILT FOR</span>
          <span className="block">MOVEMENT</span>
        </h2>
      </motion.div>
    </div>
  );
}

export function HeroBuiltForMovement({
  scrollYProgress,
  isHeroActive = true,
  isMovementActive = true,
}: HeroBuiltForMovementProps) {
  const { config, activeShoe, setUpperMaterial } = useConfigurator();
  const prefersReducedMotion = useReducedMotion();

  // Chapter 1: Hero captions & scroll cue
  const heroOpacity = useTransform(scrollYProgress, [0, 0.07, 0.115], [1, 0.9, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.115], [0, -24]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.055, 0.11], [1, 0.65, 0]);
  const cueY = useTransform(scrollYProgress, [0, 0.11], [0, 18]);

  // Chapter 2: Movement callouts & material selectors
  const movementOpacity = useTransform(scrollYProgress, [0.14, 0.19, 0.35, 0.4], [0, 1, 1, 0]);
  const movementLeftX = useTransform(
    scrollYProgress,
    [0.14, 0.21, 0.35, 0.4],
    prefersReducedMotion ? [0, 0, 0, 0] : [-22, 0, 0, -16]
  );
  const movementRightX = useTransform(
    scrollYProgress,
    [0.14, 0.21, 0.35, 0.4],
    prefersReducedMotion ? [0, 0, 0, 0] : [22, 0, 0, 16]
  );

  const activeMaterial =
    MATERIAL_SWATCHES.find((m) => m.id === config.upperMaterial) ?? MATERIAL_SWATCHES[0];

  const swatchButtons = (
    <div
      className={`flex items-center gap-4 ${
        isMovementActive ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      role="radiogroup"
      aria-label="Upper material selection"
    >
      {MATERIAL_SWATCHES.map((swatch) => {
        const selected = config.upperMaterial === swatch.id;
        return (
          <button
            key={swatch.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`Select ${swatch.label} upper material`}
            tabIndex={isMovementActive ? 0 : -1}
            onClick={() => setUpperMaterial(swatch.id)}
            className="group flex min-h-[44px] min-w-[44px] flex-col items-start gap-1.5 text-left transition-transform duration-150 hover:scale-[1.06] active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0047D1]"
          >
            <span
              className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                selected
                  ? 'scale-105 border-white bg-white/15'
                  : 'border-white/35 bg-transparent hover:border-white/75'
              }`}
            >
              {selected && (
                <span
                  aria-hidden="true"
                  className="polar-swatch-pulse pointer-events-none absolute -inset-1 rounded-full border border-white/65"
                />
              )}
              <span
                className="h-7 w-7 rounded-full shadow-inner transition-transform duration-300 group-hover:scale-105"
                style={{
                  backgroundColor: swatch.swatchHex,
                  boxShadow:
                    swatch.id === 'cobalt-knit'
                      ? 'inset 0 0 0 1px rgba(255,255,255,0.45)'
                      : 'inset 0 0 0 1px rgba(10,10,10,0.12)',
                }}
              />
            </span>
            <span
              className={`whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                selected ? 'text-white' : 'text-white/60 group-hover:text-white/90'
              }`}
            >
              {swatch.label}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      {/* ─── CHAPTER 1: HERO (STUDIO OFF-WHITE) ─── */}
      <section
        aria-label="Hero — Anatomy of Motion"
        aria-hidden={!isHeroActive}
        className="pointer-events-none absolute inset-0 flex flex-col justify-between px-6 pb-9 pt-[132px] md:px-12 md:pb-12 md:pt-[140px]"
      >
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="flex flex-col items-center text-center will-change-transform"
        >
          <div className="mb-2 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6A00]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0A0A0A]">
              {activeShoe.name}
            </span>
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#0A0A0A]/55">
            {activeShoe.tagline} · ${activeShoe.price.toFixed(2)}
          </p>

          {/* Subtle side studio metadata */}
          <div className="hidden w-full items-center justify-between md:flex">
            <span className="absolute left-12 top-[138px] text-[10px] font-medium uppercase tracking-[0.18em] text-[#0A0A0A]/45 tabular-nums">
              {activeShoe.badge} / 2026
            </span>
            <span className="absolute right-12 top-[138px] text-[10px] font-medium uppercase tracking-[0.18em] text-[#0A0A0A]/45 tabular-nums">
              EXPLODED STUDY
            </span>
          </div>
        </motion.div>

        {/* Bottom-center animated scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity, y: cueY }}
          className="flex flex-col items-center gap-2.5 pb-12 text-center will-change-transform sm:pb-0"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#0A0A0A]/70">
            SCROLL TO ASSEMBLE
          </span>
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0A0A0A]/20 text-[#0A0A0A]/75"
          >
            <ArrowDown className="h-3.5 w-3.5 stroke-[1.75]" />
          </motion.div>
        </motion.div>
      </section>

      {/* ─── CHAPTER 2: BUILT FOR MOVEMENT (COBALT BLUE) ─── */}
      <section
        aria-label="Built For Movement — Material Specifications"
        aria-hidden={!isMovementActive}
        className="pointer-events-none absolute inset-0"
      >
        {/* Desktop left technical callout: Material Specs + Interactive Upper Swatches */}
        <motion.div
          style={{ opacity: movementOpacity, x: movementLeftX }}
          className="absolute left-5 top-[134px] max-w-[230px] will-change-transform sm:left-8 lg:left-12 lg:top-[24%] lg:max-w-[240px]"
        >
          <div className="flex items-center gap-2">
            <span className="h-px w-4 bg-[#FF6A00]" />
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Material Specs
            </h3>
          </div>
          <p className="mt-2 max-w-[215px] text-[12px] leading-[1.45] text-white/78">
            {activeMaterial.sublabel}
          </p>

          <div className="mt-4 hidden lg:block">{swatchButtons}</div>
        </motion.div>

        {/* Desktop right technical callout: Energy Foam */}
        <motion.div
          style={{ opacity: movementOpacity, x: movementRightX }}
          className="absolute right-5 top-[78px] hidden max-w-[220px] text-right will-change-transform sm:right-8 lg:bottom-[23%] lg:right-12 lg:top-auto lg:block lg:max-w-[230px]"
        >
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                Energy Foam
              </h3>
              <span className="h-px w-4 bg-[#FF6A00]" />
            </div>
            <p className="mt-2 max-w-[210px] text-[12px] leading-[1.45] text-white/78">
              Dual-density air cushioning tuned with pressurized heel pillars for explosive rebound.
            </p>
            <span className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 tabular-nums">
              {activeShoe.stats.cushion}
            </span>
          </div>
        </motion.div>

        {/* Mobile (<1024px) thumb-friendly bottom strip leaving sneaker clear */}
        <motion.div
          style={{ opacity: movementOpacity }}
          className={`absolute inset-x-3 bottom-[76px] flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#002D8F]/80 px-4 py-3 backdrop-blur-md lg:hidden ${
            isMovementActive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {swatchButtons}
          <div className="border-l border-white/15 pl-3 text-right">
            <span className="block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/90">
              Energy Foam
            </span>
            <span className="mt-0.5 block text-[10px] font-medium text-white/65 tabular-nums">
              {activeShoe.stats.weight} · {activeShoe.stats.drop}
            </span>
          </div>
        </motion.div>

        {/* Subtle bottom-left technical spec strip (desktop) */}
        <motion.div
          style={{ opacity: movementOpacity }}
          className="absolute bottom-7 left-5 hidden items-center gap-4 border-l-2 border-[#FF6A00] pl-3.5 lg:bottom-9 lg:left-12 lg:flex lg:gap-6"
        >
          {[
            { value: activeShoe.stats.weight, label: 'WEIGHT' },
            { value: activeShoe.stats.drop, label: 'DROP' },
            { value: activeShoe.stats.stack, label: 'STACK' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-[12px] font-semibold tracking-[0.06em] text-white tabular-nums md:text-[13px]">
                {stat.value}
              </span>
              <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/60">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </section>
    </>
  );
}
