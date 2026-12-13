"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, MessageCircle, Check } from "lucide-react";
import { cn, formatCOP, lockBodyScroll, normalizeWhatsAppUrl } from "@/lib/utils";
import type { TenantMeta } from "@/components/tenant-layout";
import { YARN_PALETTE, type ExtendedCrochetProduct } from "@/lib/brand-data";
import { useBag } from "@/components/bag-context";
import { AtelierImage } from "@/components/crochet-motifs";
import { ATELIER_EASE } from "@/components/atelier-motion";

export function CrochetProductCard({
  product,
  onSelect,
}: {
  product: ExtendedCrochetProduct;
  onSelect: (product: ExtendedCrochetProduct) => void;
}) {
  const { addItem } = useBag();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const photo = product.photos[0]?.url;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, {
      yarnColor: product.defaultYarnColor,
      quantity: 1,
      openDrawer: false,
    });
    setJustAdded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setJustAdded(false), 1350);
  };

  return (
    <article
      onClick={() => onSelect(product)}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E4DFD5] bg-white transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#CFC6B8] hover:shadow-[0_18px_38px_-18px_rgba(25,22,19,0.24)]"
    >
      {/* 4:3 Uniform Studio Photography */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE5]">
        <AtelierImage
          src={photo}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
        />
        {/* Delicate ochre stitch accent line that weaves across on card hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#8A561D] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        />
      </div>

      {/* Contiguous Editorial Metadata & Action */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#6B645B]">
            <span>{product.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{product.stitchType}</span>
          </div>

          <div className="mt-2 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-lg font-medium leading-snug text-[#191613] transition-colors duration-200 group-hover:text-[#8A561D]">
              {product.title}
            </h3>
            <span className="shrink-0 font-mono text-[15px] font-medium tabular-nums text-[#191613]">
              {formatCOP(product.priceCents)}
            </span>
          </div>

          {product.description && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5C564E]">
              {product.description}
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-col items-stretch gap-3 border-t border-[#EFECE5] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-[#6B645B]">{product.availability}</span>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:items-center">
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(product);
              }}
              className="inline-flex min-h-[44px] sm:min-h-[40px] shrink-0 items-center justify-center rounded-full border border-[#DDD6CA] px-3.5 py-1.5 text-xs font-medium text-[#191613] transition-colors hover:border-[#191613] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D] whitespace-nowrap"
            >
              Detalles
            </motion.button>
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
              onClick={handleQuickAdd}
              className={cn(
                "inline-flex min-h-[44px] sm:min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-[#F7F5F0] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D] whitespace-nowrap",
                justAdded
                  ? "bg-[#4C614D] hover:bg-[#4C614D]"
                  : "bg-[#191613] hover:bg-[#8A561D]"
              )}
            >
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.16, ease: ATELIER_EASE }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Agregado</span>
                </motion.span>
              ) : (
                <span className="inline-flex items-center gap-1.5">
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Agregar</span>
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CrochetProductModal({
  meta,
  product,
  onClose,
}: {
  meta: TenantMeta;
  product: ExtendedCrochetProduct;
  onClose: () => void;
}) {
  const { addItem } = useBag();
  const [selectedYarn, setSelectedYarn] = useState(
    product.defaultYarnColor || YARN_PALETTE[0].name
  );
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const handoffToBagRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const unlockScroll = lockBodyScroll();
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
      if (!handoffToBagRef.current) {
        previouslyFocused?.focus();
      }
    };
  }, [onClose]);

  const subtotal = useMemo(
    () => formatCOP(product.priceCents * quantity),
    [product.priceCents, quantity]
  );

  const directWaUrl = useMemo(() => {
    const notePart = note.trim() ? `\nNota o medida: ${note.trim()}` : "";
    const msg = `¡Hola ${meta.title}! Quiero encargar "${product.title}" (${quantity} unidad(es) · ${subtotal} COP) en tono de hilaza: ${selectedYarn}.${notePart}\n\n¿Me confirmas disponibilidad o tiempo de tejido?`;
    return normalizeWhatsAppUrl(meta.whatsappPhone, msg);
  }, [meta.title, meta.whatsappPhone, product.title, quantity, subtotal, selectedYarn, note]);

  const handleAddToBag = () => {
    handoffToBagRef.current = true;
    setAddedFeedback(true);
    addItem(product, {
      yarnColor: selectedYarn,
      note,
      quantity,
      openDrawer: true,
    });
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      onClose();
    }, 140);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Personalizar ${product.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#14110E]/60 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: ATELIER_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-[#E2DDD4] bg-[#F7F5F0] text-[#191613] shadow-2xl sm:rounded-2xl md:grid-cols-12"
      >
        {/* Subtle Bottom-Sheet Drag Handle Affordance on Mobile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-2.5 z-10 flex justify-center sm:hidden"
        >
          <span className="h-1 w-10 rounded-full bg-white/80 shadow-xs" />
        </div>

        <motion.button
          ref={closeButtonRef}
          type="button"
          whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute right-3.5 top-3.5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F5F0]/95 text-[#191613] shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
        >
          <X className="h-4 w-4" />
        </motion.button>

        {/* Left Image Column (compact 16:10 on mobile so details sit higher in the sheet) */}
        <div className="bg-[#EFECE5] md:col-span-6">
          <div className="aspect-[16/10] w-full sm:aspect-[4/3] md:aspect-auto md:h-full">
            <AtelierImage
              src={product.photos[0]?.url}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between px-5 pt-5 sm:p-7 md:col-span-6">
          <div className="space-y-5 pb-5 md:pb-0">
            <div className="pr-8 md:pr-6">
              <p className="text-xs text-[#6B645B]">
                {product.collection} · {product.craftHours}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-medium leading-tight text-[#191613]">
                {product.title}
              </h2>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-mono text-xl font-semibold tabular-nums text-[#191613]">
                  {formatCOP(product.priceCents)}
                </span>
                <span className="text-xs text-[#6B645B]">COP · {product.material}</span>
              </div>
            </div>

            {product.description && (
              <p className="text-sm leading-relaxed text-[#5C564E]">
                {product.description}
              </p>
            )}

            {/* Yarn Colorway Selector */}
            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold text-[#191613]">
                  Tono de hilaza
                </span>
                <motion.span
                  key={selectedYarn}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16 }}
                  className="text-xs font-medium text-[#8A561D]"
                >
                  {selectedYarn}
                </motion.span>
              </div>
              <div
                role="radiogroup"
                aria-label="Seleccionar tono de hilaza"
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {YARN_PALETTE.map((swatch) => {
                  const active = selectedYarn === swatch.name;
                  return (
                    <motion.button
                      key={swatch.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                      onClick={() => setSelectedYarn(swatch.name)}
                      className={cn(
                        "inline-flex min-h-[44px] sm:min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D] whitespace-nowrap",
                        active
                          ? "border-[#191613] bg-[#191613] text-[#F7F5F0]"
                          : "border-[#D8D1C5] bg-white text-[#3F3A34] hover:border-[#191613]"
                      )}
                    >
                      <motion.span
                        aria-hidden="true"
                        animate={prefersReducedMotion ? undefined : { scale: active ? 1.18 : 1 }}
                        transition={{ type: "spring", stiffness: 460, damping: 26 }}
                        className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Optional Note / Sizing (16px on mobile to prevent iOS Safari auto-zoom) */}
            <div>
              <label
                htmlFor="crochet-modal-note"
                className="block text-xs font-semibold text-[#191613]"
              >
                Talla, largo de correa o nota (opcional)
              </label>
              <input
                id="crochet-modal-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ej. Talla M, correa cruzada o para regalo"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8D1C5] bg-white px-3.5 py-2 text-base text-[#191613] placeholder:text-[#787066] transition-shadow focus:border-[#8A561D] focus:outline-none focus:ring-2 focus:ring-[#8A561D]/20 sm:text-sm"
              />
            </div>

            {/* Quantity & Subtotal */}
            <div className="flex items-center justify-between border-t border-[#E4DFD5] pt-4">
              <div className="inline-flex items-center rounded-full border border-[#D8D1C5] bg-white">
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                  className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center text-[#5C564E] hover:text-[#191613] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </motion.button>
                <motion.span
                  key={quantity}
                  initial={prefersReducedMotion ? false : { y: -4, opacity: 0.4 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.14 }}
                  className="w-8 text-center font-mono text-sm font-medium tabular-nums"
                >
                  {quantity}
                </motion.span>
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Aumentar cantidad"
                  className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center text-[#5C564E] hover:text-[#191613] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </motion.button>
              </div>

              <div className="text-right">
                <span className="block text-[11px] text-[#6B645B]">Subtotal</span>
                <motion.span
                  key={subtotal}
                  initial={prefersReducedMotion ? false : { opacity: 0.5, y: -2 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16 }}
                  className="inline-block font-mono text-base font-semibold tabular-nums text-[#191613]"
                >
                  {subtotal} COP
                </motion.span>
              </div>
            </div>
          </div>

          {/* Primary + Secondary CTA (sticky thumb-zone bar on mobile) */}
          <div className="sticky bottom-0 -mx-5 flex flex-col gap-2.5 border-t border-[#E4DFD5] bg-[#F7F5F0]/98 px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:-mx-7 sm:px-7 md:static md:mx-0 md:mt-6 md:border-t-0 md:bg-transparent md:p-0">
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              onClick={handleAddToBag}
              className={cn(
                "flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]",
                addedFeedback ? "bg-[#4C614D]" : "bg-[#191613] hover:bg-[#8A561D]"
              )}
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Agregado a tu bolsa</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>Agregar a mi bolsa</span>
                </>
              )}
            </motion.button>

            {directWaUrl && (
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#D8D1C5] bg-white px-6 py-2.5 text-xs font-semibold text-[#191613] transition-colors hover:border-[#191613] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Consultar directamente en WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
