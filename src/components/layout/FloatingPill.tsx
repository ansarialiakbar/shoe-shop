import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpLeft,
  Bookmark,
  Check,
} from 'lucide-react';
import { useConfigurator } from '../../context/ConfiguratorContext';

export default function FloatingPill() {
  const {
    activeChapter,
    toastMessage,
    hasSavedLook,
    saveCurrentLook,
    scrollToChapter,
  } = useConfigurator();

  const [justSaved, setJustSaved] = useState(false);
  const isCheckout = activeChapter === 'checkout';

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

  const verticalOffsetClass = isCheckout
    ? 'bottom-[96px] md:bottom-[104px]'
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
            className={`pointer-events-none fixed left-4 z-40 flex max-w-[calc(100vw-180px)] items-center gap-2 rounded-full border border-white/12 bg-[#0A0A0A]/92 px-3.5 py-2 text-[11.5px] font-medium tracking-[0.01em] text-white shadow-[0_14px_34px_rgba(0,0,0,0.28)] backdrop-blur-md transition-[bottom] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-6 ${verticalOffsetClass}`}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6A00]"
              aria-hidden="true"
            />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Bottom-Right Utility Pill */}
      <div
        className={`fixed right-4 z-30 flex items-center rounded-full border border-white/12 bg-[#0A0A0A]/92 p-1 text-white shadow-[0_14px_38px_rgba(0,0,0,0.30)] backdrop-blur-md transition-[bottom] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-6 ${verticalOffsetClass}`}
      >
        <button
          type="button"
          onClick={handleSave}
          aria-label="Save current sneaker configuration"
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-white/90 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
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
          <span>{justSaved ? 'Saved' : 'Save'}</span>
        </button>

        <span className="h-4 w-px bg-white/15" aria-hidden="true" />

        <button
          type="button"
          onClick={handlePrimaryAction}
          aria-label={isCheckout ? 'Edit customization' : 'Go to checkout'}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-white/90 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
        >
          <span>{isCheckout ? 'Edit' : 'Checkout'}</span>
          {isCheckout ? (
            <ArrowUpLeft className="h-3.5 w-3.5" strokeWidth={2} />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={2} />
          )}
        </button>
      </div>
    </>
  );
}
