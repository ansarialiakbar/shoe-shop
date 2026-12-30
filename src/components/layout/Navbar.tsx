import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useConfigurator } from '../../context/ConfiguratorContext';
import {
  CHAPTERS,
  ENERGY_PRESETS,
  MATERIAL_SWATCHES,
  type ChapterId,
} from '../../data/presets';
import { SHOE_CATALOG } from '../../data/shoes';

const NAV_SURFACE: Record<
  ChapterId,
  { background: string; color: string; border: string; hoverBg: string }
> = {
  hero: {
    background: 'rgba(236, 236, 238, 0.78)',
    color: '#0A0A0A',
    border: 'rgba(10, 10, 10, 0.08)',
    hoverBg: 'rgba(10, 10, 10, 0.06)',
  },
  movement: {
    background: 'rgba(0, 71, 209, 0.76)',
    color: '#FFFFFF',
    border: 'rgba(255, 255, 255, 0.14)',
    hoverBg: 'rgba(255, 255, 255, 0.12)',
  },
  energy: {
    background: 'rgba(18, 18, 18, 0.78)',
    color: '#FFFFFF',
    border: 'rgba(255, 255, 255, 0.12)',
    hoverBg: 'rgba(255, 255, 255, 0.10)',
  },
  details: {
    background: 'rgba(255, 106, 0, 0.80)',
    color: '#0A0A0A',
    border: 'rgba(10, 10, 10, 0.12)',
    hoverBg: 'rgba(10, 10, 10, 0.08)',
  },
  checkout: {
    background: 'rgba(236, 236, 238, 0.84)',
    color: '#0A0A0A',
    border: 'rgba(10, 10, 10, 0.10)',
    hoverBg: 'rgba(10, 10, 10, 0.06)',
  },
};

type SearchResultItem = {
  key: string;
  group: 'Models' | 'Chapters' | 'Materials' | 'Energy Presets';
  label: string;
  meta: string;
  swatchHex: string;
  badge?: string;
  active: boolean;
  actionLabel: string;
  onSelect: () => void;
};

export default function Navbar() {
  const {
    config,
    activeChapter,
    activeChapterMeta,
    visibleCartCount,
    bagPulseCount,
    isSearchOpen,
    setCartOpen,
    setSearchOpen,
    selectShoeModel,
    setUpperMaterial,
    selectEnergyPreset,
    showToast,
    scrollToChapter,
  } = useConfigurator();

  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const surface = NAV_SURFACE[activeChapter];
  const isDarkNav = activeChapterMeta.isDark;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(!isSearchOpen);
        return;
      }
      if (event.key === 'Escape' && isSearchOpen) {
        event.preventDefault();
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setHighlightedIndex(0);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [isSearchOpen]);

  const allItems = useMemo<SearchResultItem[]>(() => {
    const chapters: SearchResultItem[] = CHAPTERS.map((chapter) => ({
      key: `chapter-${chapter.id}`,
      group: 'Chapters',
      label: chapter.label,
      meta: `#${chapter.anchor}`,
      swatchHex: chapter.background,
      badge: `0${chapter.index + 1}`,
      active: activeChapter === chapter.id,
      actionLabel: 'Jump',
      onSelect: () => {
        scrollToChapter(chapter.id);
        setSearchOpen(false);
      },
    }));

    const materials: SearchResultItem[] = MATERIAL_SWATCHES.map((mat) => ({
      key: `material-${mat.id}`,
      group: 'Materials',
      label: mat.label,
      meta: mat.sublabel,
      swatchHex: mat.swatchHex,
      active: config.upperMaterial === mat.id,
      actionLabel: 'Apply',
      onSelect: () => {
        setUpperMaterial(mat.id);
        setSearchOpen(false);
      },
    }));

    const presets: SearchResultItem[] = ENERGY_PRESETS.map((preset) => ({
      key: `preset-${preset.id}`,
      group: 'Energy Presets',
      label: preset.name,
      meta: preset.shortLabel,
      swatchHex: preset.swatchHex,
      active: config.energyPresetId === preset.id,
      actionLabel: 'Apply',
      onSelect: () => {
        selectEnergyPreset(preset.id);
        showToast(`${preset.name} applied`);
        setSearchOpen(false);
      },
    }));

    const models: SearchResultItem[] = SHOE_CATALOG.map((shoe) => ({
      key: `model-${shoe.id}`,
      group: 'Models',
      label: shoe.name,
      meta: `${shoe.tagline} · $${shoe.price.toFixed(2)}`,
      swatchHex: shoe.defaultStyle.primaryColor,
      badge: shoe.badge,
      active: config.modelId === shoe.id,
      actionLabel: 'Switch',
      onSelect: () => {
        selectShoeModel(shoe.id);
        setSearchOpen(false);
      },
    }));

    return [...models, ...chapters, ...materials, ...presets];
  }, [
    activeChapter,
    config.energyPresetId,
    config.modelId,
    config.upperMaterial,
    scrollToChapter,
    selectEnergyPreset,
    selectShoeModel,
    setSearchOpen,
    setUpperMaterial,
    showToast,
  ]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.meta.toLowerCase().includes(trimmed) ||
        item.group.toLowerCase().includes(trimmed)
    );
  }, [allItems, query]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query]);

  const groupedItems = useMemo(() => {
    const order: SearchResultItem['group'][] = [
      'Chapters',
      'Materials',
      'Energy Presets',
    ];
    return order
      .map((group) => ({
        group,
        items: filteredItems.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0);
  }, [filteredItems]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredItems.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex(
        (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      filteredItems[highlightedIndex]?.onSelect();
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 h-16 border-b backdrop-blur-md"
        style={{
          backgroundColor: surface.background,
          color: surface.color,
          borderBottomColor: surface.border,
          transition:
            'background-color 480ms cubic-bezier(0.22, 1, 0.36, 1), color 360ms cubic-bezier(0.22, 1, 0.36, 1), border-color 480ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div className="mx-auto flex h-full w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Brand Wordmark */}
          <button
            type="button"
            onClick={() => scrollToChapter('hero')}
            className="group flex items-baseline gap-2.5 text-left focus:outline-none focus-visible:underline"
            aria-label="POLAR — Made By You, scroll to intro"
          >
            <span className="font-display-tight text-[20px] sm:text-[22px] leading-none tracking-[-0.03em]">
              POLAR
            </span>
            <span className="hidden sm:inline text-[12px] font-medium tracking-[0.03em] opacity-70 transition-opacity duration-200 group-hover:opacity-100">
              — Made By You
            </span>
          </button>

          {/* Right: Actions */}
          <nav
            className="flex items-center gap-1 sm:gap-2"
            aria-label="Primary navigation"
          >
            <button
              type="button"
              onClick={() => scrollToChapter('energy')}
              className="min-h-[40px] rounded-full px-3 py-1.5 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] transition-opacity duration-200 hover:opacity-70 focus:outline-none focus-visible:ring-1 focus-visible:ring-current"
            >
              Customize
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search chapters, materials, and presets"
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-current"
              style={{
                backgroundColor: isSearchOpen ? surface.hoverBg : 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = surface.hoverBg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = isSearchOpen
                  ? surface.hoverBg
                  : 'transparent';
              }}
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.75} />
            </button>

            <motion.button
              type="button"
              data-bag-target="header"
              key={`header-bag-${bagPulseCount}`}
              initial={bagPulseCount > 0 ? { scale: 1 } : false}
              animate={
                bagPulseCount > 0 ? { scale: [1, 1.35, 0.92, 1] } : undefined
              }
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag${visibleCartCount > 0 ? `, ${visibleCartCount} item${visibleCartCount === 1 ? '' : 's'}` : ''}`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-current"
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = surface.hoverBg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.75} />
              <AnimatePresence mode="popLayout">
                {visibleCartCount > 0 && (
                  <motion.span
                    key={visibleCartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                    className={`tabular-nums absolute right-0.5 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none ${
                      isDarkNav
                        ? 'bg-white text-[#0A0A0A]'
                        : 'bg-[#0A0A0A] text-white'
                    }`}
                  >
                    {visibleCartCount > 99 ? '99+' : visibleCartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </nav>
        </div>
      </header>

      {/* Minimal Search & Quick Jump Command Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            key="search-modal-root"
            className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[10vh] sm:pt-[13vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Search and quick jump"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/45 backdrop-blur-sm"
              onClick={() => setSearchOpen(false)}
              aria-hidden="true"
            />

            {/* Dialog panel */}
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[560px] overflow-hidden rounded-[20px] border border-black/10 bg-[#ECECEE]/95 text-[#0A0A0A] shadow-[0_32px_90px_rgba(0,0,0,0.28)] backdrop-blur-xl"
            >
              {/* Input Row */}
              <div className="flex items-center gap-3 border-b border-black/10 px-5 py-4">
                <Search
                  className="h-[18px] w-[18px] shrink-0 text-black/45"
                  strokeWidth={1.75}
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to chapter, apply material or energy preset..."
                  className="w-full bg-transparent text-[14px] font-medium text-[#0A0A0A] placeholder:text-black/40 focus:outline-none"
                  aria-label="Search chapters, materials, and presets"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/10 text-black/60 transition-colors hover:border-black/30 hover:text-[#0A0A0A]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </div>

              {/* Results List */}
              <div className="max-h-[58vh] overflow-y-auto overscroll-contain py-2">
                {groupedItems.length === 0 ? (
                  <div className="px-5 py-10 text-center">
                    <p className="text-[13px] font-medium text-black/60">
                      No matches for &ldquo;{query}&rdquo;
                    </p>
                    <p className="mt-1 text-[11px] text-black/40">
                      Try searching for Cobalt, Mesh, Energy, or Checkout.
                    </p>
                  </div>
                ) : (
                  groupedItems.map((section) => (
                    <div key={section.group} className="px-2 pb-2 pt-1.5">
                      <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/45">
                        {section.group}
                      </p>
                      <div className="flex flex-col gap-0.5">
                        {section.items.map((item) => {
                          const flatIndex = filteredItems.indexOf(item);
                          const isHighlighted = flatIndex === highlightedIndex;
                          return (
                            <button
                              key={item.key}
                              type="button"
                              onMouseEnter={() => setHighlightedIndex(flatIndex)}
                              onClick={item.onSelect}
                              className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                                isHighlighted
                                  ? 'bg-[#0A0A0A] text-white'
                                  : 'text-[#0A0A0A] hover:bg-black/5'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span
                                  className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                                    isHighlighted
                                      ? 'border-white/30'
                                      : 'border-black/15'
                                  }`}
                                  style={{ backgroundColor: item.swatchHex }}
                                />
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    {item.badge && (
                                      <span
                                        className={`tabular-nums text-[10px] font-semibold tracking-[0.06em] ${
                                          isHighlighted
                                            ? 'text-white/55'
                                            : 'text-black/40'
                                        }`}
                                      >
                                        {item.badge}
                                      </span>
                                    )}
                                    <span className="truncate text-[13px] font-semibold">
                                      {item.label}
                                    </span>
                                  </div>
                                  <p
                                    className={`truncate text-[11px] ${
                                      isHighlighted
                                        ? 'text-white/60'
                                        : 'text-black/48'
                                    }`}
                                  >
                                    {item.meta}
                                  </p>
                                </div>
                              </div>

                              <div className="ml-3 flex shrink-0 items-center gap-1.5">
                                {item.active && (
                                  <span
                                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                                      isHighlighted
                                        ? 'bg-white/15 text-white'
                                        : 'bg-black/8 text-black/75'
                                    }`}
                                  >
                                    <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                                    Active
                                  </span>
                                )}
                                <span
                                  className={`inline-flex items-center gap-0.5 text-[10.5px] font-medium uppercase tracking-[0.1em] ${
                                    isHighlighted
                                      ? 'text-white/80'
                                      : 'text-black/40 group-hover:text-black/70'
                                  }`}
                                >
                                  {item.actionLabel}
                                  <ArrowUpRight className="h-3 w-3" />
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Hints */}
              <div className="flex items-center justify-between border-t border-black/10 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] text-black/45">
                <div className="flex items-center gap-3">
                  <span>↑↓ Navigate</span>
                  <span>Enter Select</span>
                </div>
                <span>Esc Close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
