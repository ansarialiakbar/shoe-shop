import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpLeft,
  Bookmark,
  Check,
  Layers,
  ShoppingBag,
} from 'lucide-react';
import { useConfigurator } from '../../context/ConfiguratorContext';

export default function FloatingPill() {
  const {
    activeChapter,
    toastMessage,
    hasSavedLook,
    isInspectLayers,
    visibleCartCount,
    bagPulseCount,
    setCartOpen,
    toggleInspectLayers,
    saveCurrentLook,
    scrollToChapter,
  } = useConfigurator();

  const [justSaved, setJustSaved] = useState(false);
  const isCheckout = activeChapter === 'checkout';
  const hasMobileDock =
    activeChapter === 'energy' ||
    activeChapter === 'details' ||
    activeChapter === 'checkout';

  useEffect(() => {
    if (!justSaved) return;
    const timer = window.setTimeout(() => setJustSaved(false), 1600);
    return () => window.clearTimeout(timer);
  }, [justSaved]);

  const handleSave = () => {
    saveCurrentLook();
    setJustSaved(true);
  };

  const handlePrimaryAction = () => {
    if (isCheckout) {
      scrollToChapter('energy');
    } else {
      scrollToChapter('checkout');
    }
  };

  // Lift cleanly above the CheckoutBar on desktop and above bottom snap docks on mobile
  const verticalOffsetClass = isCheckout
    ? 'bottom-[196px] sm:bottom-[158px] lg:bottom-[104px]'
    : hasMobileDock
      ? 'bottom-[184px] lg:bottom-6'
      : 'bottom-5 md:bottom-6';

  return (
    <>
      {/* Minimal Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className={`pointer-events-none fixed left-4 z-40 max-w-[calc(100vw-260px)] items-center gap-2 rounded-full border border-white/12 bg-[#0A0A0A]/92 px-3.5 py-2.5 text-[11.5px] font-medium tracking-[0.01em] text-white shadow-[0_14px_34px_rgba(0,0,0,0.28)] backdrop-blur-md transition-[bottom] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-6 sm:flex ${
              hasMobileDock ? 'hidden' : 'flex'
            } ${verticalOffsetClass}`}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6A00]"
              aria-hidden="true"
            />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Utility Controls + Bag Drop Target */}
      <div
        className={`fixed right-3 z-30 flex items-center gap-2 transition-[bottom] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-6 ${verticalOffsetClass}`}
      >
        {/* Inspect Layers Exploded-View Toggle Pill */}
        <button
          type="button"
          onClick={toggleInspectLayers}
          aria-pressed={isInspectLayers}
          aria-label={
            isInspectLayers
              ? 'Collapse exploded sneaker layers view'
              : 'Inspect exploded sneaker layers view'
          }
          className={`flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.11em] shadow-[0_14px_38px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-200 hover:scale-[1.04] active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75 ${
            isInspectLayers
              ? 'border-[#FF6A00] bg-[#141416]/95 text-white ring-1 ring-[#FF6A00]/45'
              : 'border-white/14 bg-[#0A0A0A]/92 text-white/90 hover:border-white/35 hover:text-white'
          }`}
        >
          <Layers
            className={`h-3.5 w-3.5 shrink-0 transition-colors ${
              isInspectLayers ? 'text-[#FF6A00]' : 'text-white/80'
            }`}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="hidden sm:inline">Inspect Layers</span>
          <span className="sm:hidden">Layers</span>
        </button>

        {/* Save / Checkout Utility Pill */}
        <div className="flex items-center rounded-full border border-white/12 bg-[#0A0A0A]/92 p-0.5 text-white shadow-[0_14px_38px_rgba(0,0,0,0.30)] backdrop-blur-md">
          <button
            type="button"
            onClick={handleSave}
            aria-label="Save current sneaker configuration"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-white/90 transition-all duration-150 hover:scale-[1.03] hover:bg-white/10 hover:text-white active:scale-[0.96] focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
          >
            {justSaved ? (
              <Check className="h-3.5 w-3.5 text-[#FF6A00]" strokeWidth={2.5} />
            ) : (
              <Bookmark
                className="h-3.5 w-3.5"
                strokeWidth={1.9}
                fill={hasSavedLook ? 'currentColor' : 'none'}
              />
            )}
            <span className="hidden sm:inline">{justSaved ? 'Saved' : 'Save'}</span>
          </button>

          <span className="h-4 w-px bg-white/15" aria-hidden="true" />

          <button
            type="button"
            onClick={handlePrimaryAction}
            aria-label={isCheckout ? 'Edit customization' : 'Go to checkout'}
            className="flex min-h-[40px] items-center gap-1.5 rounded-full px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-white/90 transition-all duration-150 hover:scale-[1.03] hover:bg-white/10 hover:text-white active:scale-[0.96] focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
          >
            <span>{isCheckout ? 'Edit' : 'Checkout'}</span>
            {isCheckout ? (
              <ArrowUpLeft className="h-3.5 w-3.5" strokeWidth={2} />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={2} />
            )}
          </button>
        </div>

        {/* Floating Shopping Bag Target Dock (primary landing spot for top-to-bottom drop) */}
        <motion.button
          type="button"
          data-bag-target="floating"
          key={`float-bag-${bagPulseCount}`}
          initial={bagPulseCount > 0 ? { scale: 1 } : false}
          animate={
            bagPulseCount > 0 ? { scale: [1, 1.35, 0.92, 1] } : undefined
          }
          transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setCartOpen(true)}
          aria-label={`Open shopping bag${visibleCartCount > 0 ? `, ${visibleCartCount} item${visibleCartCount === 1 ? '' : 's'}` : ''}`}
          className={`relative flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border shadow-[0_14px_38px_rgba(0,0,0,0.34)] backdrop-blur-md transition-colors hover:scale-[1.06] active:scale-[0.94] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] ${
            bagPulseCount > 0
              ? 'border-[#FF6A00]/80 bg-[#0A0A0A] text-white'
              : 'border-white/16 bg-[#0A0A0A]/95 text-white hover:border-white/40'
          }`}
        >
          <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.9} />
          <AnimatePresence mode="popLayout">
            {visibleCartCount > 0 && (
              <motion.span
                key={`badge-${visibleCartCount}`}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                className="tabular-nums absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#FF6A00] px-1 text-[10px] font-bold leading-none text-white shadow-sm"
              >
                {visibleCartCount > 99 ? '99+' : visibleCartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  );
}
