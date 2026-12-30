import { useRef } from 'react';
import { Plus } from 'lucide-react';
import { useConfigurator } from '../../context/ConfiguratorContext';
import { DEFAULT_CONFIG, type ChapterId } from '../../data/presets';
import { SHOE_CATALOG, type ShoeModelSpec } from '../../data/shoes';
import { SneakerModel } from '../sneaker/SneakerModel';

const BAR_SURFACE: Record<
  ChapterId,
  {
    bg: string;
    border: string;
    pillActive: string;
    pillIdle: string;
    text: string;
    muted: string;
    addBtn: string;
  }
> = {
  hero: {
    bg: 'rgba(236, 236, 238, 0.80)',
    border: 'rgba(10, 10, 10, 0.08)',
    pillActive: 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-sm',
    pillIdle: 'bg-white/60 text-[#0A0A0A] border-black/10 hover:bg-white hover:border-black/30',
    text: '#0A0A0A',
    muted: 'rgba(10, 10, 10, 0.56)',
    addBtn: 'bg-black/8 hover:bg-[#FF6A00] hover:text-white text-[#0A0A0A]',
  },
  movement: {
    bg: 'rgba(0, 71, 209, 0.72)',
    border: 'rgba(255, 255, 255, 0.14)',
    pillActive: 'bg-white text-[#0047D1] border-white shadow-sm',
    pillIdle: 'bg-white/10 text-white border-white/18 hover:bg-white/18 hover:border-white/40',
    text: '#FFFFFF',
    muted: 'rgba(255, 255, 255, 0.72)',
    addBtn: 'bg-white/15 hover:bg-[#FF6A00] hover:text-white text-white',
  },
  energy: {
    bg: 'rgba(18, 18, 18, 0.78)',
    border: 'rgba(255, 255, 255, 0.12)',
    pillActive: 'bg-white text-[#0A0A0A] border-white shadow-sm',
    pillIdle: 'bg-white/[0.06] text-white border-white/15 hover:bg-white/12 hover:border-white/35',
    text: '#FFFFFF',
    muted: 'rgba(255, 255, 255, 0.6)',
    addBtn: 'bg-white/12 hover:bg-[#FF6A00] hover:text-white text-white',
  },
  details: {
    bg: 'rgba(255, 106, 0, 0.78)',
    border: 'rgba(10, 10, 10, 0.12)',
    pillActive: 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-sm',
    pillIdle: 'bg-white/30 text-[#0A0A0A] border-black/15 hover:bg-white/55 hover:border-black/35',
    text: '#0A0A0A',
    muted: 'rgba(10, 10, 10, 0.68)',
    addBtn: 'bg-black/12 hover:bg-[#0A0A0A] hover:text-white text-[#0A0A0A]',
  },
  checkout: {
    bg: 'rgba(236, 236, 238, 0.86)',
    border: 'rgba(10, 10, 10, 0.09)',
    pillActive: 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-sm',
    pillIdle: 'bg-white/65 text-[#0A0A0A] border-black/10 hover:bg-white hover:border-black/30',
    text: '#0A0A0A',
    muted: 'rgba(10, 10, 10, 0.56)',
    addBtn: 'bg-black/8 hover:bg-[#FF6A00] hover:text-white text-[#0A0A0A]',
  },
};

export function ShoeCollectionBar() {
  const { config, activeChapter, selectShoeModel, addToBag } = useConfigurator();
  const surface = BAR_SURFACE[activeChapter];
  const thumbRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleQuickAdd = (shoe: ShoeModelSpec) => {
    const thumbRect = thumbRefs.current[shoe.id]?.getBoundingClientRect() ?? null;
    addToBag({
      modelId: shoe.id,
      useModelDefaults: shoe.id !== config.modelId,
      originRect: thumbRect,
      openDrawer: false,
    });
  };

  return (
    <div
      role="region"
      aria-label="POLAR Shoe Collection Lineup"
      className="fixed inset-x-0 top-16 z-30 border-b backdrop-blur-md transition-[background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        backgroundColor: surface.bg,
        borderColor: surface.border,
        color: surface.text,
      }}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-start px-3 py-1.5 sm:px-6 lg:justify-center lg:px-8">
        <div
          className="no-scrollbar flex w-full snap-x snap-mandatory items-center gap-2 overflow-x-auto py-0.5 lg:w-auto lg:justify-center lg:gap-2.5 lg:overflow-visible"
          role="tablist"
          aria-label="Choose sneaker silhouette"
        >
          {SHOE_CATALOG.map((shoe) => {
            const isSelected = config.modelId === shoe.id;
            const previewConfig = isSelected
              ? config
              : {
                  ...DEFAULT_CONFIG,
                  ...shoe.defaultStyle,
                  modelId: shoe.id,
                };

            return (
              <div
                key={shoe.id}
                className={`group flex min-h-[44px] shrink-0 snap-start items-center rounded-full border pl-1.5 pr-1 transition-all duration-200 ${
                  isSelected ? surface.pillActive : surface.pillIdle
                }`}
              >
                {/* Select model trigger */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Select ${shoe.name}, $${shoe.price.toFixed(2)}`}
                  onClick={() => selectShoeModel(shoe.id)}
                  className="flex min-h-[40px] items-center gap-2 rounded-full pr-2 text-left transition-transform duration-150 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
                >
                  <div
                    ref={(el) => {
                      thumbRefs.current[shoe.id] = el;
                    }}
                    className={`flex h-9 w-[54px] shrink-0 items-center justify-center overflow-hidden rounded-full px-0.5 ${
                      isSelected ? 'bg-white/90' : 'bg-white/75'
                    }`}
                  >
                    <SneakerModel
                      config={previewConfig}
                      compact
                      instanceId={`col-${shoe.id}`}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="whitespace-nowrap text-[10.5px] font-bold uppercase tracking-[0.06em]">
                      {shoe.shortName}
                    </span>
                    <span
                      className={`tabular-nums text-[9.5px] font-semibold ${
                        isSelected ? 'opacity-75' : 'opacity-65'
                      }`}
                    >
                      ${shoe.price.toFixed(2)}
                    </span>
                  </div>
                </button>

                {/* Quick-add button spawning top-to-bottom drop animation */}
                <button
                  type="button"
                  onClick={() => handleQuickAdd(shoe)}
                  aria-label={`Quick add ${shoe.name} to bag`}
                  title={`Add ${shoe.name} to bag`}
                  className={`flex h-10 w-10 min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full transition-all duration-150 hover:scale-[1.08] active:scale-[0.92] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] ${
                    isSelected
                      ? 'bg-[#FF6A00] text-white hover:bg-[#e55f00]'
                      : surface.addBtn
                  }`}
                >
                  <Plus className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
