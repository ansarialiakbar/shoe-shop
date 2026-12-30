import { ShoppingBag } from 'lucide-react';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { MATERIAL_SWATCHES, SIZES } from '../../data/presets';

export interface CheckoutBarProps {
  className?: string;
}

export function CheckoutBar({ className = '' }: CheckoutBarProps) {
  const {
    config,
    activeShoe,
    editionName,
    setSelectedSize,
    setHeelStamp,
    addToBag,
  } = useConfigurator();
  const materialLabel =
    MATERIAL_SWATCHES.find((m) => m.id === config.upperMaterial)?.label ??
    'White Mesh';

  return (
    <div
      className={`w-full border-t border-black/[0.12] bg-[#ECECEE]/95 backdrop-blur-md ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2.5 px-3 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-6 lg:py-3 xl:gap-5 xl:px-10">
        {/* Size selector pills (snap-scroll horizontal dock on mobile) */}
        <div
          role="group"
          aria-label="Select shoe size"
          className="no-scrollbar flex snap-x snap-mandatory items-center gap-1.5 overflow-x-auto pb-0.5 lg:gap-1 lg:overflow-visible lg:pb-0 xl:gap-1.5"
        >
          <span className="mr-1 hidden shrink-0 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-black/45 xl:inline-block">
            Size
          </span>
          {SIZES.map((size) => {
            const isSelected = config.selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Select size ${size}`}
                onClick={() => setSelectedSize(size)}
                className={`min-h-[44px] min-w-[46px] shrink-0 snap-start whitespace-nowrap rounded-full border px-3 text-[11px] font-semibold tracking-[0.03em] tabular-nums transition-all duration-150 hover:scale-[1.06] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-1 focus-visible:ring-offset-[#ECECEE] lg:min-h-[40px] lg:px-2.5 xl:px-3.5 ${
                  isSelected
                    ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                    : 'border-black/20 bg-transparent text-[#0A0A0A] hover:border-black/60'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>

        {/* Heel Stamp, Summary, Price & Primary CTA */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 lg:shrink-0 lg:justify-end xl:gap-5">
          <div className="flex items-center justify-between gap-3 sm:justify-start lg:gap-3.5 xl:gap-5">
            {/* Inline 3-Char Monogram Input */}
            <label className="flex shrink-0 items-center gap-2 rounded-full border border-black/15 bg-white/75 px-3 py-0.5 transition-colors focus-within:border-[#0A0A0A] focus-within:bg-white">
              <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-black/50">
                Heel Stamp
              </span>
              <input
                type="text"
                maxLength={3}
                value={config.heelStamp}
                onChange={(e) => setHeelStamp(e.target.value)}
                placeholder="ABC"
                aria-label="Heel stamp monogram, maximum 3 uppercase characters"
                className="min-h-[38px] w-[42px] bg-transparent text-center text-[12px] font-black uppercase tracking-[0.14em] text-[#0A0A0A] placeholder:text-black/25 focus:outline-none"
              />
            </label>

            {/* Dynamic Configuration Summary */}
            <div className="flex min-w-0 items-center gap-2">
              <div className="hidden shrink-0 items-center -space-x-1 sm:flex" aria-hidden="true">
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/20"
                  style={{ backgroundColor: config.primaryColor }}
                />
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/20"
                  style={{ backgroundColor: config.outsoleColor }}
                />
              </div>
              <div className="min-w-0 max-w-[168px] xl:max-w-[220px]">
                <p className="truncate text-[11.5px] font-bold uppercase tracking-[0.05em] leading-tight text-[#0A0A0A]">
                  {activeShoe.shortName} · {editionName}
                </p>
                <p className="truncate text-[9.5px] font-medium uppercase tracking-[0.12em] text-black/50">
                  {materialLabel} · {config.selectedSize}
                  {config.heelStamp ? ` · ${config.heelStamp}` : ''}
                </p>
              </div>
            </div>

            {/* Dynamic Model Price */}
            <span className="shrink-0 tabular-nums text-[15px] font-bold tracking-[-0.02em] text-[#0A0A0A] sm:text-[16px]">
              ${activeShoe.price.toFixed(2)}
            </span>
          </div>

          {/* Primary CTA: triggers curved top-to-bottom flying drop into bag */}
          <button
            type="button"
            onClick={() => addToBag({ openDrawer: false })}
            aria-label={`Add ${activeShoe.name} ${editionName} size ${config.selectedSize} to bag`}
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0A0A0A] px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-transform duration-150 ease-out hover:scale-[1.06] hover:bg-[#1E1E22] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ECECEE] sm:w-auto lg:px-5 xl:px-7"
          >
            <ShoppingBag className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
            <span>Add To Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
}
