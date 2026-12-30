import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useConfigurator } from '../../context/ConfiguratorContext';
import {
  computeEditionName,
  getSizeConversion,
  MATERIAL_SWATCHES,
  type CartItem,
} from '../../data/presets';
import { SneakerModel } from '../sneaker/SneakerModel';

interface OrderReceipt {
  orderNumber: string;
  itemsCount: number;
  subtotal: number;
  items: CartItem[];
}

function generateOrderNumber(): string {
  const code = Math.floor(1000 + Math.random() * 9000);
  return `PLR-2026-${code}`;
}

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    scrollToChapter,
  } = useConfigurator();

  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isCartOpen) {
        event.preventDefault();
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setCartOpen]);

  useEffect(() => {
    if (!isCartOpen) {
      const timer = window.setTimeout(() => setReceipt(null), 280);
      return () => window.clearTimeout(timer);
    }
  }, [isCartOpen]);

  useEffect(() => {
    if (cart.length > 0 && receipt) {
      setReceipt(null);
    }
  }, [cart.length, receipt]);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setReceipt({
      orderNumber: generateOrderNumber(),
      itemsCount: cartCount,
      subtotal: cartSubtotal,
      items: cart,
    });
    clearCart();
  };

  const handleContinueDesigning = () => {
    clearCart();
    setReceipt(null);
    setCartOpen(false);
    scrollToChapter('energy');
  };

  const getMaterialLabel = (id: string) =>
    MATERIAL_SWATCHES.find((m) => m.id === id)?.label ?? id;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          key="cart-drawer-root"
          className="fixed inset-0 z-50 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          {/* Blurred backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-[4px]"
            onClick={() => setCartOpen(false)}
            aria-hidden="true"
          />

          {/* Right slide-over studio drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 38, mass: 0.85 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-black/10 bg-[#ECECEE] text-[#0A0A0A] shadow-[-24px_0_64px_rgba(0,0,0,0.18)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-display-tight text-[22px] leading-none">
                  {receipt ? 'Confirmed' : 'Your Bag'}
                </h2>
                {!receipt && (
                  <span className="tabular-nums text-[12px] font-semibold text-black/45">
                    ({cartCount})
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/12 text-[#0A0A0A] transition-all duration-150 hover:scale-[1.05] hover:border-black/40 hover:bg-black/5 active:scale-[0.96] focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Body */}
            <AnimatePresence mode="wait">
              {receipt ? (
                <motion.div
                  key="receipt-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col justify-between overflow-y-auto overscroll-contain px-6 py-8"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A0A0A] text-white">
                      <Check className="h-5 w-5" strokeWidth={2.2} />
                    </div>

                    <p className="mt-6 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-black/45">
                      Order Received
                    </p>
                    <h3 className="font-display-tight mt-1.5 text-[30px] leading-[0.94]">
                      Built To Order.
                    </h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-black/62">
                      Your custom POLAR AIR-01 studio specification has entered
                      production. Confirmation details are ready below.
                    </p>

                    <div className="mt-7 rounded-2xl border border-black/10 bg-white/75 p-4">
                      <div className="flex items-center justify-between border-b border-black/8 pb-3">
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-black/45">
                          Order Number
                        </span>
                        <span className="tabular-nums text-[13px] font-bold tracking-[0.04em]">
                          {receipt.orderNumber}
                        </span>
                      </div>
                      <div className="mt-3 space-y-2.5">
                        {receipt.items.map((item, idx) => {
                          const conv = getSizeConversion(item.config.selectedSize);
                          const itemEdition = computeEditionName(item.config);
                          const stamp = item.config.heelStamp?.trim().toUpperCase();
                          return (
                            <div
                              key={`${item.id}-${idx}`}
                              className="flex items-center justify-between text-[12px]"
                            >
                              <div className="flex min-w-0 items-center gap-2">
                                <span
                                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                                  style={{ backgroundColor: item.config.primaryColor }}
                                />
                                <span className="truncate font-semibold">
                                  {item.modelName} · {itemEdition}
                                </span>
                                {stamp && (
                                  <span className="shrink-0 rounded bg-[#0A0A0A] px-1.5 py-0.5 text-[9px] font-bold tracking-[0.12em] text-white">
                                    {stamp}
                                  </span>
                                )}
                                <span className="shrink-0 text-black/45">
                                  ×{item.quantity} · {item.config.selectedSize} (EU {conv.eu})
                                </span>
                              </div>
                              <span className="tabular-nums ml-2 shrink-0 font-semibold">
                                ${(item.unitPrice * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-black/8 pt-3 text-[12px]">
                        <span className="text-black/55">
                          {receipt.itemsCount} pair{receipt.itemsCount === 1 ? '' : 's'} · Express Shipping
                        </span>
                        <span className="tabular-nums text-[14px] font-bold">
                          ${receipt.subtotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8">
                    <button
                      type="button"
                      onClick={handleContinueDesigning}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-transform duration-150 hover:bg-black/88 active:scale-[0.99]"
                    >
                      Continue Designing
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ) : cart.length === 0 ? (
                <motion.div
                  key="empty-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col items-center justify-center px-8 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-black/10 bg-white/70">
                    <ShoppingBag className="h-6 w-6 text-black/40" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display-tight mt-5 text-[22px] leading-none">
                    Your Bag Is Empty
                  </h3>
                  <p className="mt-2.5 max-w-[260px] text-[13px] leading-relaxed text-black/55">
                    Dial in your upper material, energy hue, and finishing
                    accents to build a custom pair of POLAR AIR-01.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      scrollToChapter('energy');
                    }}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white transition-transform duration-150 hover:bg-black/88 active:scale-[0.98]"
                  >
                    Customize Now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="items-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-1 flex-col overflow-hidden"
                >
                  <div className="flex-1 divide-y divide-black/10 overflow-y-auto overscroll-contain px-6">
                    <AnimatePresence initial={false}>
                      {cart.map((item, idx) => {
                        const conv = getSizeConversion(item.config.selectedSize);
                        const materialLabel = getMaterialLabel(
                          item.config.upperMaterial
                        );
                        const itemEdition = computeEditionName(item.config);
                        const stamp = item.config.heelStamp?.trim().toUpperCase();
                        return (
                          <motion.article
                            key={item.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 24 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="flex gap-4 py-5"
                          >
                            {/* Live SneakerModel Thumbnail */}
                            <div className="flex h-[90px] w-[124px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-black/8 bg-white p-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
                              <SneakerModel
                                config={item.config}
                                compact
                                instanceId={`cart-${idx}`}
                                className="h-full w-full"
                              />
                            </div>

                            {/* Item Details */}
                            <div className="flex min-w-0 flex-1 flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <p className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-black/48">
                                      {item.modelName}
                                    </p>
                                    <h3 className="truncate text-[13.5px] font-bold tracking-[-0.01em]">
                                      {itemEdition}
                                    </h3>
                                    <p className="mt-0.5 text-[11.5px] font-medium text-black/58">
                                      {item.config.selectedSize} · EU {conv.eu}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removeFromCart(item.id)}
                                    aria-label={`Remove ${itemEdition} from bag`}
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black/40 transition-all duration-150 hover:scale-[1.06] hover:bg-black/6 hover:text-[#0A0A0A] active:scale-[0.95]"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                                  </button>
                                </div>

                                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-black/60">
                                  <span>{materialLabel}</span>
                                  <span className="text-black/25">·</span>
                                  <span className="inline-flex items-center gap-1">
                                    <span
                                      className="h-2.5 w-2.5 rounded-full border border-black/20"
                                      style={{
                                        backgroundColor: item.config.detailColor,
                                      }}
                                    />
                                    Detail
                                  </span>
                                  {stamp && (
                                    <>
                                      <span className="text-black/25">·</span>
                                      <span className="rounded bg-[#0A0A0A] px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-white">
                                        Stamp: {stamp}
                                      </span>
                                    </>
                                  )}
                                </div>

                                <p className="tabular-nums mt-1 text-[10px] font-medium uppercase tracking-[0.06em] text-black/42">
                                  Accent {item.config.accentIntensity}% · Sheen{' '}
                                  {item.config.textureSheen}% · Gloss{' '}
                                  {item.config.finishGloss}%
                                </p>
                              </div>

                              <div className="mt-3 flex items-center justify-between">
                                {/* Quantity Stepper */}
                                <div className="inline-flex items-center rounded-full border border-black/15 bg-white/60">
                                  <button
                                    type="button"
                                    onClick={() => updateCartQuantity(item.id, -1)}
                                    aria-label={`Decrease quantity of ${itemEdition}`}
                                    className="flex h-10 w-10 items-center justify-center rounded-full text-black/70 transition-colors hover:bg-black/6 hover:text-[#0A0A0A] active:scale-[0.94]"
                                  >
                                    <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                                  </button>
                                  <span className="tabular-nums min-w-[22px] text-center text-[12px] font-semibold">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateCartQuantity(item.id, 1)}
                                    aria-label={`Increase quantity of ${itemEdition}`}
                                    className="flex h-10 w-10 items-center justify-center rounded-full text-black/70 transition-colors hover:bg-black/6 hover:text-[#0A0A0A] active:scale-[0.94]"
                                  >
                                    <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                                  </button>
                                </div>

                                <span className="tabular-nums text-[13.5px] font-bold">
                                  ${(item.unitPrice * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </motion.article>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Sticky Footer */}
                  <div className="border-t border-black/10 bg-[#ECECEE]/95 px-6 py-5 backdrop-blur-md">
                    <div className="space-y-1.5 text-[12.5px]">
                      <div className="flex items-center justify-between">
                        <span className="text-black/58">Subtotal</span>
                        <span className="tabular-nums text-[15px] font-bold text-[#0A0A0A]">
                          ${cartSubtotal.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11.5px]">
                        <span className="text-black/50">Shipping</span>
                        <span className="font-medium text-black/78">
                          Complimentary Express Shipping
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCheckout}
                      className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-150 hover:scale-[1.02] hover:bg-black/88 active:scale-[0.96]"
                    >
                      Checkout Now
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <p className="mt-2.5 text-center text-[10px] font-medium uppercase tracking-[0.12em] text-black/40">
                      Built to order · 30-day studio wear trial
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
