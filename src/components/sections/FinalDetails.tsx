import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { DETAIL_SWATCHES, type DetailTargetId } from '../../data/presets';
import { RangeSlider } from '../controls/RangeSlider';
import { SwatchGrid } from '../controls/SwatchGrid';

export interface FinalDetailsProps {
  scrollYProgress: MotionValue<number>;
  isActive?: boolean;
}

const MOBILE_TARGETS: { id: DetailTargetId; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'laces', label: 'LACES' },
  { id: 'accents', label: 'TRIM' },
  { id: 'outsole', label: 'SOLE' },
];

export function FinalDetails({
  scrollYProgress,
  isActive = true,
}: FinalDetailsProps) {
  const {
    config,
    applyDetailSwatch,
    setDetailTarget,
    setSliderValue,
    setHeelStamp,
  } = useConfigurator();
  const prefersReducedMotion = useReducedMotion();

  const opacity = useTransform(scrollYProgress, [0.62, 0.67, 0.80, 0.85], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.62, 0.68, 0.80, 0.85], [22, 0, 0, -18]);
  // Kinetic horizontal parallax glide on display headline
  const titleX = useTransform(
    scrollYProgress,
    [0.62, 0.85],
    prefersReducedMotion ? [0, 0] : [-22, 22]
  );
  const rightX = useTransform(
    scrollYProgress,
    [0.62, 0.68, 0.80, 0.85],
    prefersReducedMotion ? [0, 0, 0, 0] : [26, 0, 0, 18]
  );

  const interactiveClass = isActive ? 'pointer-events-auto' : 'pointer-events-none';

  return (
    <section
      aria-label="The Final Details — Hardware & Accent Customizer"
      aria-hidden={!isActive}
      className="pointer-events-none absolute inset-0"
    >
      {/* Top-left: Monumental jet-black headline */}
      <motion.div
        style={{ opacity, x: titleX, y: titleY }}
        className="absolute left-5 top-[134px] will-change-transform sm:left-8 lg:left-12 lg:top-[136px]"
      >
        <h2 className="font-display-tight text-[clamp(2.25rem,6.3vw,5.85rem)] leading-[0.88] tracking-[-0.03em] text-[#0A0A0A]">
          <span className="block">THE FINAL</span>
          <span className="block">DETAILS</span>
        </h2>
        <div className="mt-3 flex items-center gap-2">
          <span className="h-px w-5 bg-[#0A0A0A]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0A0A0A]/75">
            Precision Hardware · Custom Trim
          </span>
        </div>
      </motion.div>

      {/* Left blueprint callout label aligned with SneakerStage laces leader line */}
      <motion.div
        style={{ opacity }}
        className="absolute left-12 top-[39%] hidden -translate-y-1/2 lg:block"
      >
        <div className="max-w-[165px]">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full border border-[#0A0A0A]/40 transition-colors duration-300"
              style={{ backgroundColor: config.laceColor }}
            />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A]">
              Flat-Woven Laces
            </span>
          </div>
          <p className="mt-1 pl-4 text-[10px] font-medium uppercase tracking-[0.14em] text-[#0A0A0A]/65">
            Lockdown Eyelets
          </p>
        </div>
      </motion.div>

      {/* Lower-center blueprint callout label aligned with SneakerStage emblem leader line */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-[37.5%] left-[66.5%] hidden text-left lg:block"
      >
        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A]">
          Alloy Emblem
        </span>
        <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.14em] text-[#0A0A0A]/65">
          Laser-Engraved
        </span>
      </motion.div>

      {/* Desktop Right Side: Floating frosted-white 2x4 SwatchGrid card */}
      <motion.div
        style={{ opacity, x: rightX }}
        className={`absolute right-12 top-[44%] hidden -translate-y-1/2 will-change-transform lg:block ${interactiveClass}`}
      >
        <SwatchGrid
          activeHex={config.detailColor}
          activeTarget={config.detailTarget}
          onSelectColor={applyDetailSwatch}
          onSelectTarget={setDetailTarget}
        />
      </motion.div>

      {/* Desktop Bottom-Left: Hardware specs + optional Heel Stamp monogram input */}
      <motion.div
        style={{ opacity }}
        className={`absolute bottom-8 left-12 hidden items-center gap-6 lg:flex ${interactiveClass}`}
      >
        <div className="flex flex-col">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] tabular-nums">
            01 — Anodized Eyelets
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#0A0A0A]/60">
            Brushed Alloy Hardware
          </span>
        </div>
        <span className="h-7 w-px bg-[#0A0A0A]/25" />
        <label className="flex items-center gap-2.5 rounded-full border border-[#0A0A0A]/25 bg-white/80 px-3.5 py-1 backdrop-blur-md transition-colors focus-within:border-[#0A0A0A] focus-within:bg-white">
          <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A]/65">
            Heel Stamp
          </span>
          <input
            type="text"
            maxLength={3}
            value={config.heelStamp}
            onChange={(e) => setHeelStamp(e.target.value)}
            placeholder="MAX 3"
            aria-label="Heel stamp monogram, maximum 3 uppercase characters"
            className="min-h-[34px] w-[52px] bg-transparent text-center text-[12px] font-black uppercase tracking-[0.16em] text-[#0A0A0A] placeholder:text-[9px] placeholder:font-semibold placeholder:text-[#0A0A0A]/30 focus:outline-none"
          />
        </label>
      </motion.div>

      {/* Desktop Bottom-Right: 2 thin percentage sliders (orange theme) */}
      <motion.div
        style={{ opacity, x: rightX }}
        className={`absolute bottom-[88px] right-12 hidden w-[264px] flex-col gap-4 will-change-transform lg:flex ${interactiveClass}`}
      >
        <RangeSlider
          label="Detail Contrast"
          value={config.detailContrast}
          onChange={(val) => setSliderValue('detailContrast', val)}
          theme="orange"
        />
        <RangeSlider
          label="Finish Gloss"
          value={config.finishGloss}
          onChange={(val) => setSliderValue('finishGloss', val)}
          theme="orange"
        />
      </motion.div>

      {/* Mobile / Tablet (<1024px) frosted-white snap-x bottom dock */}
      <motion.div
        style={{ opacity }}
        className={`absolute inset-x-3 bottom-4 lg:hidden ${interactiveClass}`}
      >
        <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-[22px] border border-black/10 bg-[rgba(255,255,255,0.92)] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.22)] backdrop-blur-xl">
          {/* Card 1: Target pills + horizontal swatch dots */}
          <div className="flex shrink-0 snap-start flex-col gap-2.5 px-1 py-0.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1" role="group" aria-label="Detail target">
                {MOBILE_TARGETS.map((target) => {
                  const active = config.detailTarget === target.id;
                  return (
                    <button
                      key={target.id}
                      type="button"
                      onClick={() => setDetailTarget(target.id)}
                      aria-label={`Target ${target.label.toLowerCase()} details`}
                      aria-pressed={active}
                      className={`min-h-[34px] rounded-full px-2.5 text-[9.5px] font-bold uppercase tracking-[0.12em] transition-all active:scale-[0.96] ${
                        active
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-black/[0.06] text-[#0A0A0A]/65'
                      }`}
                    >
                      {target.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-black/40">
                Swipe →
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {DETAIL_SWATCHES.map((swatch) => {
                const isActive =
                  swatch.hex.toLowerCase() === config.detailColor.toLowerCase();
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    aria-label={`Set detail color to ${swatch.label}`}
                    aria-pressed={isActive}
                    onClick={() => applyDetailSwatch(swatch.hex, swatch.label)}
                    className={`relative h-10 w-10 min-h-[40px] min-w-[40px] shrink-0 rounded-full border border-black/15 transition-transform duration-150 hover:scale-[1.06] active:scale-[0.96] ${
                      isActive ? 'ring-2 ring-[#0A0A0A] ring-offset-2' : ''
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="polar-swatch-pulse pointer-events-none absolute -inset-1 rounded-full border border-[#0A0A0A]/55"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card 2: Contrast & Gloss Sliders */}
          <div className="flex min-w-[248px] shrink-0 snap-start flex-col justify-center gap-3 border-l border-black/10 pl-3.5 pr-1">
            <RangeSlider
              label="Detail Contrast"
              value={config.detailContrast}
              onChange={(val) => setSliderValue('detailContrast', val)}
              theme="orange"
            />
            <RangeSlider
              label="Finish Gloss"
              value={config.finishGloss}
              onChange={(val) => setSliderValue('finishGloss', val)}
              theme="orange"
            />
          </div>

          {/* Card 3: Heel Stamp Monogram */}
          <div className="flex min-w-[186px] shrink-0 snap-start flex-col justify-center gap-1.5 border-l border-black/10 pl-3.5 pr-1">
            <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A]/70">
              Heel Stamp (Max 3)
            </span>
            <input
              type="text"
              maxLength={3}
              value={config.heelStamp}
              onChange={(e) => setHeelStamp(e.target.value)}
              placeholder="ABC"
              aria-label="Heel stamp monogram, maximum 3 uppercase characters"
              className="min-h-[40px] w-full rounded-xl border border-black/20 bg-white px-3 text-center text-[15px] font-black uppercase tracking-[0.26em] text-[#0A0A0A] placeholder:text-black/25 focus:border-[#0A0A0A] focus:outline-none"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
