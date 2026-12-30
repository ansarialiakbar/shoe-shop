import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { ENERGY_PRESETS } from '../../data/presets';
import { ColorWheel } from '../controls/ColorWheel';
import { RangeSlider } from '../controls/RangeSlider';

export interface ChooseYourEnergyProps {
  scrollYProgress: MotionValue<number>;
  isActive?: boolean;
}

export function ChooseYourEnergy({
  scrollYProgress,
  isActive = true,
}: ChooseYourEnergyProps) {
  const {
    config,
    selectedHue,
    setCustomHue,
    selectEnergyPreset,
    setSliderValue,
  } = useConfigurator();

  const opacity = useTransform(scrollYProgress, [0.39, 0.44, 0.60, 0.65], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.39, 0.45, 0.60, 0.65], [24, 0, 0, -18]);
  const wheelX = useTransform(scrollYProgress, [0.39, 0.45, 0.60, 0.65], [-20, 0, 0, -14]);
  const rightX = useTransform(scrollYProgress, [0.39, 0.45, 0.60, 0.65], [20, 0, 0, 14]);

  const interactiveClass = isActive ? 'pointer-events-auto' : 'pointer-events-none';

  return (
    <section
      aria-label="Choose Your Energy — Color Customizer"
      aria-hidden={!isActive}
      className="pointer-events-none absolute inset-0"
    >
      {/* Subtle top-left editorial gradient edge so headline stays razor-sharp */}
      <motion.div style={{ opacity }} className="absolute inset-0">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#121212]/70 to-transparent" />
      </motion.div>

      {/* Top-left: Monumental headline + live colorway readout */}
      <motion.div
        style={{ opacity, y: titleY }}
        className="absolute left-5 top-[80px] sm:left-8 md:left-12 md:top-24"
      >
        <h2 className="font-display-tight text-[clamp(1.95rem,6.2vw,5.75rem)] leading-[0.88] tracking-[-0.03em] text-white">
          <span className="block">CHOOSE YOUR</span>
          <span className="block">ENERGY</span>
        </h2>

        <div className="mt-3.5 flex items-center gap-2.5 md:mt-4">
          <span
            className="h-2.5 w-2.5 rounded-full border border-white/30 transition-colors duration-300"
            style={{ backgroundColor: config.primaryColor }}
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">
            {config.energyName}
          </span>
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-white/40 tabular-nums sm:inline">
            {config.primaryColor}
          </span>
          {config.energyPresetId === 'custom' && (
            <span className="rounded-full border border-white/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70">
              Custom
            </span>
          )}
        </div>
      </motion.div>

      {/* Top-right: 3 large circular energy preset dots */}
      <motion.div
        style={{ opacity, x: rightX }}
        className={`absolute right-5 top-[84px] flex flex-col items-end sm:right-8 md:right-12 md:top-24 ${interactiveClass}`}
      >
        <span className="mb-2.5 hidden text-[10px] font-medium uppercase tracking-[0.2em] text-white/45 md:block">
          Signature Presets
        </span>
        <div
          className="flex items-start gap-2 sm:gap-3 md:gap-5"
          role="radiogroup"
          aria-label="Colorway presets"
        >
          {ENERGY_PRESETS.map((preset) => {
            const active = config.energyPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={preset.name}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectEnergyPreset(preset.id)}
                className="group flex flex-col items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 sm:h-10 sm:w-10 md:h-12 md:w-12 ${
                    active
                      ? 'scale-105 border-white'
                      : 'border-white/20 hover:border-white/60'
                  }`}
                >
                  <span
                    className="h-6 w-6 rounded-full transition-transform duration-300 group-hover:scale-105 sm:h-7 sm:w-7 md:h-9 md:w-9"
                    style={{
                      backgroundColor: preset.swatchHex,
                      boxShadow:
                        preset.id === 'charcoal'
                          ? 'inset 0 0 0 1px rgba(255,255,255,0.28)'
                          : 'none',
                    }}
                  />
                </span>
                <span
                  className={`hidden text-[10px] font-medium uppercase tracking-[0.14em] transition-colors md:block ${
                    active ? 'text-white' : 'text-white/50 group-hover:text-white/85'
                  }`}
                >
                  {preset.shortLabel.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Left center: Interactive Color Wheel */}
      <motion.div
        style={{ opacity, x: wheelX }}
        className={`absolute bottom-[82px] left-4 origin-bottom-left scale-[0.78] sm:left-8 sm:scale-90 md:bottom-auto md:left-12 md:top-[56%] md:origin-center md:-translate-y-1/2 md:scale-100 ${interactiveClass}`}
      >
        <ColorWheel
          hue={selectedHue}
          onChange={setCustomHue}
          activeColor={config.primaryColor}
          label="Hue"
        />
      </motion.div>

      {/* Bottom-right: 2 sleek horizontal editorial range sliders */}
      <motion.div
        style={{ opacity, x: rightX }}
        className={`absolute bottom-[82px] right-5 flex w-[184px] flex-col gap-5 sm:right-8 sm:w-[228px] md:bottom-24 md:right-12 md:w-[264px] ${interactiveClass}`}
      >
        <RangeSlider
          label="Accent Intensity"
          value={config.accentIntensity}
          onChange={(val) => setSliderValue('accentIntensity', val)}
          theme="dark"
        />
        <RangeSlider
          label="Texture Sheen"
          value={config.textureSheen}
          onChange={(val) => setSliderValue('textureSheen', val)}
          theme="dark"
        />
      </motion.div>
    </section>
  );
}
