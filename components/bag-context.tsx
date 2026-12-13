"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  MessageCircle,
  Trash2,
  Check,
} from "lucide-react";
import { formatCOP, lockBodyScroll, normalizeWhatsAppUrl } from "@/lib/utils";
import type { TenantMeta } from "@/components/tenant-layout";
import type { ExtendedCrochetProduct } from "@/lib/brand-data";
import { AtelierImage } from "@/components/crochet-motifs";

export type BagLineItem = {
  key: string;
  product: ExtendedCrochetProduct;
  yarnColor: string;
  note?: string;
  quantity: number;
};

type BagToastState = {
  title: string;
  yarnColor: string;
} | null;

type BagContextValue = {
  items: BagLineItem[];
  totalCount: number;
  subtotalCents: number;
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (
    product: ExtendedCrochetProduct,
    opts?: {
      yarnColor?: string;
      note?: string;
      quantity?: number;
      openDrawer?: boolean;
    }
  ) => void;
  updateQuantity: (key: string, nextQty: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
};

const BagContext = createContext<BagContextValue | null>(null);
const STORAGE_KEY = "zealebraacrochet_bag_v1";

export function BagProvider({
  meta,
  children,
}: {
  meta: TenantMeta;
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<BagLineItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<BagToastState>(null);
  const [hydrated, setHydrated] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const toastTimerRef = useRef<number | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, hydrated]);

  // Body scroll lock, Escape dismissal, and focus restoration
  useEffect(() => {
    if (!isOpen) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const unlockScroll = lockBodyScroll();
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
      lastFocusedRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const openBag = useCallback(() => {
    setToast(null);
    setIsOpen(true);
  }, []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (
      product: ExtendedCrochetProduct,
      opts?: {
        yarnColor?: string;
        note?: string;
        quantity?: number;
        openDrawer?: boolean;
      }
    ) => {
      const yarnColor = opts?.yarnColor || product.defaultYarnColor || "Algodón Crudo";
      const note = opts?.note?.trim() || "";
      const quantity = Math.max(1, opts?.quantity ?? 1);
      const key = `${product.id}__${yarnColor}__${note}`;

      setItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
              : item
          );
        }
        return [...prev, { key, product, yarnColor, note, quantity }];
      });

      if (opts?.openDrawer) {
        setToast(null);
        setIsOpen(true);
      } else {
        setToast({ title: product.title, yarnColor });
        if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = window.setTimeout(() => {
          setToast(null);
        }, 4200);
      }
    },
    []
  );

  const updateQuantity = useCallback((key: string, nextQty: number) => {
    setItems((prev) => {
      if (nextQty <= 0) return prev.filter((item) => item.key !== key);
      return prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(10, nextQty) } : item
      );
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearBag = useCallback(() => setItems([]), []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalCents = useMemo(
    () => items.reduce((sum, item) => sum + item.product.priceCents * item.quantity, 0),
    [items]
  );

  const whatsappOrderHref = useMemo(() => {
    if (items.length === 0) return null;
    const summaryLines = items
      .map((item) => {
        const linePrice = formatCOP(item.product.priceCents * item.quantity);
        const notePart = item.note ? ` · Nota: ${item.note}` : "";
        return `• ${item.quantity}x ${item.product.title} (${item.yarnColor}${notePart}) — ${linePrice} COP`;
      })
      .join("\n");
    const msg = `¡Hola ${meta.title}! Quiero encargar las siguientes piezas tejidas a crochet:\n\n${summaryLines}\n\nTotal estimado: ${formatCOP(subtotalCents)} COP\n\n¿Me confirmas disponibilidad para entrega en Cali o envío nacional?`;
    return normalizeWhatsAppUrl(meta.whatsappPhone, msg);
  }, [items, meta.title, meta.whatsappPhone, subtotalCents]);

  const value = useMemo<BagContextValue>(
    () => ({
      items,
      totalCount,
      subtotalCents,
      isOpen,
      openBag,
      closeBag,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    }),
    [
      items,
      totalCount,
      subtotalCents,
      isOpen,
      openBag,
      closeBag,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <BagContext.Provider value={value}>
        {children}

      {/* Non-intrusive Quick-Add Confirmation Toast (full-width safe-area on mobile) */}
      <AnimatePresence>
        {toast && !isOpen && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 rounded-2xl border border-[#DFD8CC] bg-[#191613] px-4 py-3 text-[#FCF9F4] shadow-xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-sm"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2B241D] text-[#F3D8AD]">
                <Check className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[#FCF9F4]">
                  Agregado a tu bolsa
                </p>
                <p className="truncate text-xs text-[#CEC6BA]">
                  {toast.title} · {toast.yarnColor}
                </p>
              </div>
              <button
                type="button"
                onClick={openBag}
                className="inline-flex min-h-[44px] sm:min-h-[38px] shrink-0 items-center rounded-full bg-[#FCF9F4] px-3.5 py-1.5 text-xs font-semibold text-[#191613] transition-colors hover:bg-[#F3D8AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D8AD] whitespace-nowrap"
              >
                Ver bolsa
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Slide-Over Bag Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Bolsa de encargos Zealebraacrochet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#14110E]/55"
            onClick={closeBag}
          >
            <motion.div
              initial={prefersReducedMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: 0 } : { x: "100%" }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#E2DDD4] bg-[#F7F5F0] text-[#191613] shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#E2DDD4] px-5 py-4 sm:px-6 sm:py-5">
                <div className="flex items-baseline gap-2.5">
                  <h2 className="font-display text-xl font-medium tracking-tight text-[#191613]">
                    Mi Bolsa
                  </h2>
                  <span className="font-mono text-xs tabular-nums text-[#5C564E]">
                    {totalCount} {totalCount === 1 ? "pieza" : "piezas"}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeBag}
                  aria-label="Cerrar bolsa"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#5C564E] transition-colors hover:bg-[#EFECE5] hover:text-[#191613] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 sm:py-6">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                    <ShoppingBag className="h-8 w-8 text-[#8A8277]" strokeWidth={1.5} />
                    <p className="mt-4 font-display text-lg text-[#191613]">
                      Tu bolsa está vacía
                    </p>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5C564E]">
                      Agrega bolsos, blusas caladas o accesorios tejidos a mano para enviar tu pedido al taller.
                    </p>
                    <Link
                      href="/catalogo"
                      onClick={closeBag}
                      className="mt-6 inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#191613] px-6 py-2.5 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8A561D] whitespace-nowrap"
                    >
                      Ver catálogo
                    </Link>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#E2DDD4]">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={item.key}
                          layout={!prefersReducedMotion}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
                          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                          className="flex gap-3.5 py-5 first:pt-0 sm:gap-4"
                        >
                          <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#EFECE5]">
                            <AtelierImage
                              src={item.product.photos[0]?.url}
                              alt={item.product.title}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-1">
                                <h3 className="text-sm font-semibold leading-snug text-[#191613]">
                                  {item.product.title}
                                </h3>
                                <motion.button
                                  type="button"
                                  whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
                                  onClick={() => removeItem(item.key)}
                                  aria-label={`Quitar ${item.product.title}`}
                                  className="-mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#6B645B] transition-colors hover:bg-[#EFECE5] hover:text-[#191613] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </motion.button>
                              </div>
                              <p className="mt-0.5 text-xs text-[#5C564E]">
                                Hilaza: {item.yarnColor}
                                {item.note ? ` · ${item.note}` : ""}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center rounded-full border border-[#D8D1C5] bg-white">
                                <motion.button
                                  type="button"
                                  whileTap={prefersReducedMotion ? undefined : { scale: 0.86 }}
                                  onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                  aria-label="Reducir cantidad"
                                  className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center text-[#5C564E] hover:text-[#191613]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </motion.button>
                                <motion.span
                                  key={item.quantity}
                                  initial={prefersReducedMotion ? false : { y: -3, opacity: 0.4 }}
                                  animate={{ y: 0, opacity: 1 }}
                                  transition={{ duration: 0.14 }}
                                  className="w-7 text-center font-mono text-xs font-medium tabular-nums text-[#191613]"
                                >
                                  {item.quantity}
                                </motion.span>
                                <motion.button
                                  type="button"
                                  whileTap={prefersReducedMotion ? undefined : { scale: 0.86 }}
                                  onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                  aria-label="Aumentar cantidad"
                                  className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center text-[#5C564E] hover:text-[#191613]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </motion.button>
                              </div>

                              <motion.span
                                key={item.product.priceCents * item.quantity}
                                initial={prefersReducedMotion ? false : { opacity: 0.5, y: -2 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.16 }}
                                className="font-mono text-sm font-medium tabular-nums text-[#191613]"
                              >
                                {formatCOP(item.product.priceCents * item.quantity)}
                              </motion.span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {/* Footer Checkout (safe-area aware on mobile) */}
              {items.length > 0 && (
                <div className="space-y-4 border-t border-[#E2DDD4] bg-white px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-[#5C564E]">Subtotal estimado</span>
                    <motion.span
                      key={subtotalCents}
                      initial={prefersReducedMotion ? false : { opacity: 0.5, y: -3 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16 }}
                      className="font-mono text-lg font-semibold tabular-nums text-[#191613]"
                    >
                      {formatCOP(subtotalCents)} COP
                    </motion.span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#5C564E]">
                    Pago directo al taller vía Nequi, Daviplata o Bancolombia. Entregas en Cali y envíos asegurados a toda Colombia.
                  </p>

                  {whatsappOrderHref && (
                    <a
                      href={whatsappOrderHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#191613] px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-all duration-150 hover:bg-[#8A561D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Enviar pedido por WhatsApp</span>
                    </a>
                  )}

                  <motion.button
                    type="button"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    onClick={clearBag}
                    className="min-h-[44px] w-full py-2 text-center text-xs font-medium text-[#5C564E] transition-colors hover:text-[#191613]"
                  >
                    Vaciar bolsa
                  </motion.button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </BagContext.Provider>
    </MotionConfig>
  );
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) {
    throw new Error("useBag must be used within a BagProvider");
  }
  return ctx;
}
