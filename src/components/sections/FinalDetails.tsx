import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { RangeSlider } from '../controls/RangeSlider';
import { SwatchGrid } from '../controls/SwatchGrid';

export interface FinalDetailsProps {
  scrollYProgress: MotionValue<number>;
  isActive?: boolean;
}

export function FinalDetails({
  scrollYProgress,
  isActive = true,
}: FinalDetailsProps) {
  const {
    config,
    applyDetailSwatch,
    setDetailTarget,
    setSliderValue,
  } = useConfigurator();

  const opacity = useTransform(scrollYProgress, [0.62, 0.67, 0.80, 0.85], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.62, 0.68, 0.80, 0.85], [22, 0, 0, -18]);
  const rightX = useTransform(scrollYProgress, [0.62, 0.68, 0.80, 0.85], [26, 0, 0, 18]);

  const interactiveClass = isActive ? 'pointer-events-auto' : 'pointer-events-none';

  return (
    <section
      aria-label="The Final Details — Hardware & Accent Customizer"
      aria-hidden={!isActive}
      className="pointer-events-none absolute inset-0"
    >
      {/* Top-left: Monumental jet-black headline */}
      <motion.div
        style={{ opacity, y: titleY }}
        className="absolute left-5 top-[72px] sm:left-8 md:left-12 md:top-24"
      >
        <h2 className="font-display-tight text-[clamp(2.35rem,6.3vw,5.85rem)] leading-[0.88] tracking-[-0.03em] text-[#0A0A0A]">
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

      {/* Left blueprint callout label aligned with SneakerStage leader line */}
      <motion.div
        style={{ opacity }}
        className="absolute left-5 top-[39%] hidden -translate-y-1/2 md:left-12 md:block"
      >
        <div className="max-w-[175px]">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full border border-[#0A0A0A]/40 transition-colors duration-300"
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

      {/* Right side: Floating frosted-white 2x4 SwatchGrid card */}
      <motion.div
        style={{ opacity, x: rightX }}
        className={`absolute right-4 top-[46%] origin-right -translate-y-1/2 scale-[0.86] sm:right-8 sm:scale-95 md:right-12 md:top-[44%] md:scale-100 ${interactiveClass}`}
      >
        <SwatchGrid
          activeHex={config.detailColor}
          activeTarget={config.detailTarget}
          onSelectColor={applyDetailSwatch}
          onSelectTarget={setDetailTarget}
        />
      </motion.div>

      {/* Bottom-left subtle specification note */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-12 hidden items-center gap-6 md:flex"
      >
        <div className="flex flex-col">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] tabular-nums">
            01 — Anodized Eyelets
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#0A0A0A]/60">
            Brushed Alloy Hardware
          </span>
        </div>
        <span className="h-6 w-px bg-[#0A0A0A]/25" />
        <div className="flex flex-col">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] tabular-nums">
            02 — Polar Seal
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#0A0A0A]/60">
            Micro-Etched Finish
          </span>
        </div>
      </motion.div>

      {/* Bottom-right: 2 thin percentage sliders (orange theme) */}
      <motion.div
        style={{ opacity, x: rightX }}
        className={`absolute bottom-[82px] right-5 flex w-[200px] flex-col gap-5 sm:right-8 sm:w-[236px] md:bottom-24 md:right-12 md:w-[264px] ${interactiveClass}`}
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
    </section>
  );
}
