import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { MATERIAL_SWATCHES } from '../../data/presets';
import { CheckoutBar } from '../controls/CheckoutBar';

export interface YoursToWearProps {
  scrollYProgress: MotionValue<number>;
  isActive?: boolean;
}

export function YoursToWear({
  scrollYProgress,
  isActive = true,
}: YoursToWearProps) {
  const { config } = useConfigurator();

  const opacity = useTransform(scrollYProgress, [0.83, 0.89, 1], [0, 1, 1]);
  const headerY = useTransform(scrollYProgress, [0.83, 0.9, 1], [22, 0, 0]);
  const barY = useTransform(scrollYProgress, [0.84, 0.91, 1], [36, 0, 0]);

  const materialLabel =
    MATERIAL_SWATCHES.find((m) => m.id === config.upperMaterial)?.label ??
    'White Mesh';

  return (
    <section
      aria-label="Yours To Wear — Finalize & Add to Bag"
      aria-hidden={!isActive}
      className="pointer-events-none absolute inset-0 flex flex-col justify-between"
    >
      {/* Top-center: Monumental headline & single-line build summary */}
      <motion.header
        style={{ opacity, y: headerY }}
        className="flex flex-col items-center px-6 pt-[72px] text-center md:pt-[84px]"
      >
        <h2 className="font-display-tight text-[clamp(2.35rem,5.8vw,5.25rem)] leading-[0.9] tracking-[-0.03em] text-[#0A0A0A]">
          YOURS TO WEAR
        </h2>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0A0A0A]/65 md:mt-3 md:text-[12px]">
          <span className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full border border-[#0A0A0A]/20"
              style={{ backgroundColor: config.primaryColor }}
            />
            <span>Custom Build — {config.energyName}</span>
          </span>
          <span aria-hidden="true" className="text-[#0A0A0A]/30">
            ·
          </span>
          <span>{materialLabel}</span>
          <span aria-hidden="true" className="hidden text-[#0A0A0A]/30 sm:inline">
            ·
          </span>
          <span className="hidden sm:inline tabular-nums">{config.selectedSize}</span>
        </div>
      </motion.header>

      {/* Bottom: Full-width anchored CheckoutBar (leaves ~62vh open in center for sneaker + box) */}
      <motion.div
        style={{ opacity, y: barY }}
        className={isActive ? 'pointer-events-auto' : 'pointer-events-none'}
      >
        <CheckoutBar />
      </motion.div>
    </section>
  );
}
