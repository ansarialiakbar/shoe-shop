import { ShoppingBag } from 'lucide-react';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { BASE_PRICE, MATERIAL_SWATCHES, SIZES } from '../../data/presets';

export interface CheckoutBarProps {
  className?: string;
}

export function CheckoutBar({ className = '' }: CheckoutBarProps) {
  const { config, setSelectedSize, addToBag } = useConfigurator();
  const materialLabel =
    MATERIAL_SWATCHES.find((m) => m.id === config.upperMaterial)?.label ??
    'White Mesh';

  return (
    <div
      className={`w-full border-t border-black/[0.12] bg-[#ECECEE]/95 backdrop-blur-md ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-6 xl:gap-6 xl:px-10 lg:py-3.5">
        {/* Size selector pills */}
        <div
          role="group"
          aria-label="Select shoe size"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:gap-1 lg:overflow-visible lg:pb-0 xl:gap-1.5"
        >
          <span className="mr-1.5 hidden shrink-0 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-black/45 xl:inline-block">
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
                className={`h-8 shrink-0 whitespace-nowrap rounded-full border px-3 text-[11px] font-semibold tracking-[0.03em] tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-1 focus-visible:ring-offset-[#ECECEE] sm:h-9 lg:px-2.5 xl:px-3.5 ${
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

        {/* Summary, price, and primary CTA */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 lg:shrink-0 lg:justify-end xl:gap-5">
          <div className="flex items-center justify-between gap-4 sm:justify-start lg:gap-4 xl:gap-6">
            {/* Configuration summary */}
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex shrink-0 items-center -space-x-1" aria-hidden="true">
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/20"
                  style={{ backgroundColor: config.primaryColor }}
                />
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/20"
                  style={{ backgroundColor: config.outsoleColor }}
                />
              </div>
              <div className="min-w-0 max-w-[168px] xl:max-w-[200px]">
                <p className="truncate text-[11.5px] font-bold uppercase tracking-[0.06em] leading-tight text-[#0A0A0A]">
                  {config.energyName}
                </p>
                <p className="truncate text-[9.5px] font-medium uppercase tracking-[0.12em] text-black/50">
                  {materialLabel} · {config.selectedSize}
                </p>
              </div>
            </div>

            {/* Price */}
            <span className="shrink-0 tabular-nums text-[15px] font-bold tracking-[-0.02em] text-[#0A0A0A] sm:text-[16px]">
              ${BASE_PRICE.toFixed(2)}
            </span>
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={addToBag}
            className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0A0A0A] px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-150 hover:bg-[#202024] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ECECEE] sm:h-11 sm:w-auto lg:px-5 xl:px-7"
          >
            <ShoppingBag className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
            <span>Add To Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
}
