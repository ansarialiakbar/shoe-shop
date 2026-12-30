import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion';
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
    editionName,
    selectedHue,
    setCustomHue,
    selectEnergyPreset,
    setSliderValue,
  } = useConfigurator();
  const prefersReducedMotion = useReducedMotion();

  const opacity = useTransform(scrollYProgress, [0.39, 0.44, 0.60, 0.65], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.39, 0.45, 0.60, 0.65], [24, 0, 0, -18]);
  // Kinetic horizontal parallax glide on display headline
  const titleX = useTransform(
    scrollYProgress,
    [0.39, 0.65],
    prefersReducedMotion ? [0, 0] : [24, -24]
  );
  const wheelX = useTransform(
    scrollYProgress,
    [0.39, 0.45, 0.60, 0.65],
    prefersReducedMotion ? [0, 0, 0, 0] : [-20, 0, 0, -14]
  );
  const rightX = useTransform(
    scrollYProgress,
    [0.39, 0.45, 0.60, 0.65],
    prefersReducedMotion ? [0, 0, 0, 0] : [20, 0, 0, 14]
  );

  const interactiveClass = isActive ? 'pointer-events-auto' : 'pointer-events-none';

  const presetDots = (compact = false) => (
    <div
      className={`flex items-start ${compact ? 'gap-3.5' : 'gap-3 md:gap-5'}`}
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
            aria-label={`Select ${preset.name} colorway preset`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => selectEnergyPreset(preset.id)}
            className="group flex min-h-[44px] min-w-[44px] flex-col items-center gap-1.5 transition-transform duration-150 hover:scale-[1.06] active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
          >
            <span
              className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 md:h-12 md:w-12 ${
                active ? 'scale-105 border-white' : 'border-white/20 hover:border-white/60'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="polar-swatch-pulse pointer-events-none absolute -inset-1 rounded-full border border-white/60"
                />
              )}
              <span
                className="h-8 w-8 rounded-full transition-transform duration-300 group-hover:scale-105 md:h-9 md:w-9"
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
              className={`text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors ${
                active ? 'text-white' : 'text-white/55 group-hover:text-white/90'
              }`}
            >
              {preset.shortLabel.split(' ')[0]}
            </span>
          </button>
        );
      })}
    </div>
  );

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

      {/* Top-left: Monumental headline + live dynamic edition name readout */}
      <motion.div
        style={{ opacity, x: titleX, y: titleY }}
        className="absolute left-5 top-[134px] will-change-transform sm:left-8 lg:left-12 lg:top-[136px]"
      >
        <h2 className="font-display-tight text-[clamp(2.05rem,6.2vw,5.75rem)] leading-[0.88] tracking-[-0.03em] text-white">
          <span className="block">CHOOSE YOUR</span>
          <span className="block">ENERGY</span>
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-2 md:mt-4">
          <span
            className="h-2.5 w-2.5 rounded-full border border-white/30 transition-colors duration-300"
            style={{ backgroundColor: config.primaryColor }}
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">
            {editionName}
          </span>
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-white/40 tabular-nums sm:inline">
            {config.primaryColor}
          </span>
        </div>
      </motion.div>

      {/* Desktop Top-Right: 3 large circular energy preset dots */}
      <motion.div
        style={{ opacity, x: rightX }}
        className={`absolute right-12 top-[136px] hidden flex-col items-end will-change-transform lg:flex ${interactiveClass}`}
      >
        <span className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
          Signature Presets
        </span>
        {presetDots(false)}
      </motion.div>

      {/* Desktop Left Center: Interactive Color Wheel */}
      <motion.div
        style={{ opacity, x: wheelX }}
        className={`absolute left-12 top-[56%] hidden -translate-y-1/2 will-change-transform lg:block ${interactiveClass}`}
      >
        <ColorWheel
          hue={selectedHue}
          onChange={setCustomHue}
          activeColor={config.primaryColor}
          label="Hue"
        />
      </motion.div>

      {/* Desktop Bottom-Right: 2 sleek horizontal editorial range sliders */}
      <motion.div
        style={{ opacity, x: rightX }}
        className={`absolute bottom-24 right-12 hidden w-[264px] flex-col gap-5 will-change-transform lg:flex ${interactiveClass}`}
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

      {/* Mobile / Tablet (<1024px) thumb-friendly horizontal snap bottom dock */}
      <motion.div
        style={{ opacity }}
        className={`absolute inset-x-3 bottom-4 lg:hidden ${interactiveClass}`}
      >
        <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-[22px] border border-white/14 bg-[#17171A]/90 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.48)] backdrop-blur-xl">
          {/* Card 1: Presets */}
          <div className="flex min-w-[244px] shrink-0 snap-start flex-col justify-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5">
            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/50">
              Presets · Swipe →
            </span>
            {presetDots(true)}
          </div>

          {/* Card 2: Hue Spectrum Slider */}
          <div className="flex min-w-[244px] shrink-0 snap-start flex-col justify-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/75">
                Energy Hue
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white tabular-nums">
                <span
                  className="h-3 w-3 rounded-full border border-white/40"
                  style={{ backgroundColor: config.primaryColor }}
                />
                {Math.round(selectedHue)}°
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={359}
              value={Math.round(selectedHue)}
              aria-label="Energy hue angle slider"
              onChange={(e) => setCustomHue(Number(e.target.value))}
              className="h-9 w-full cursor-pointer appearance-none rounded-full border border-white/20 px-1"
              style={{
                background:
                  'linear-gradient(90deg, hsl(0 92% 54%), hsl(45 96% 52%), hsl(120 76% 46%), hsl(190 88% 48%), hsl(225 92% 54%), hsl(280 86% 56%), hsl(359 92% 54%))',
              }}
            />
          </div>

          {/* Card 3: Finish Sliders */}
          <div className="flex min-w-[258px] shrink-0 snap-start flex-col justify-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5">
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
          </div>
        </div>
      </motion.div>
    </section>
  );
}
