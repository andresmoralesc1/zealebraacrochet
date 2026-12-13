"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { TenantShell, type TenantMeta } from "@/components/tenant-layout";
import type { ExtendedCrochetProduct } from "@/lib/brand-data";
import {
  CrochetProductCard,
  CrochetProductModal,
} from "@/components/crochet-product-card";
import { CrochetStitchDivider } from "@/components/crochet-motifs";
import { ATELIER_EASE } from "@/components/atelier-motion";

const COLLECTIONS = [
  "Todas",
  "Bolsos & Totes",
  "Prendas Caladas",
  "Accesorios",
] as const;

type SortMode = "featured" | "price-asc" | "price-desc";

export function CatalogView({
  meta,
  products,
}: {
  meta: TenantMeta;
  products: ExtendedCrochetProduct[];
}) {
  const [activeCollection, setActiveCollection] =
    useState<(typeof COLLECTIONS)[number]>("Todas");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [selectedProduct, setSelectedProduct] =
    useState<ExtendedCrochetProduct | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchCollection =
        activeCollection === "Todas" || item.collection === activeCollection;
      const matchQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.stitchType.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query));
      return matchCollection && matchQuery;
    });

    if (sortMode === "price-asc") {
      return [...list].sort((a, b) => a.priceCents - b.priceCents);
    }
    if (sortMode === "price-desc") {
      return [...list].sort((a, b) => b.priceCents - a.priceCents);
    }
    return list;
  }, [products, activeCollection, searchQuery, sortMode]);

  return (
    <TenantShell meta={meta} currentPath="/catalogo">
      {/* Editorial Page Intro */}
      <section className="bg-[#F7F5F0] pb-10 pt-14 sm:pt-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
            Catálogo del Taller
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h1 className="max-w-2xl font-display text-4xl font-normal tracking-[-0.02em] text-[#191613] sm:text-5xl [text-wrap:balance]">
              Piezas tejidas a mano en algodón colombiano
            </h1>
            <motion.p
              key={filteredProducts.length}
              initial={prefersReducedMotion ? false : { opacity: 0.4, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className="font-mono text-xs tabular-nums text-[#6B645B]"
            >
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "creación" : "creaciones"}
            </motion.p>
          </div>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5C564E]">
            Haz clic en cualquier pieza para elegir tu tono de hilaza, ajustar medidas o agregarla directamente a tu bolsa de encargo.
          </p>
        </div>
      </section>

      <CrochetStitchDivider tone="light" />

      {/* Filter & Sort Bar + Grid */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-[#E6E0D6] pb-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Collection Segmented Tabs (horizontal rail on mobile + sliding pill indicator) */}
            <div
              role="tablist"
              aria-label="Filtrar por colección"
              className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto rounded-xl bg-[#EFECE5] p-1 sm:flex-wrap"
            >
              {COLLECTIONS.map((col) => {
                const active = activeCollection === col;
                return (
                  <motion.button
                    key={col}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    onClick={() => setActiveCollection(col)}
                    className={cn(
                      "relative min-h-[44px] sm:min-h-[38px] shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D] whitespace-nowrap",
                      active
                        ? "font-semibold text-[#191613]"
                        : "text-[#5C564E] hover:text-[#191613]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-collection-tab-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 460, damping: 34 }
                        }
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-white shadow-2xs"
                      />
                    )}
                    <span className="relative z-10">{col}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Search & Sort Controls (16px on mobile to prevent iOS auto-zoom) */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B645B]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar puntada o prenda..."
                  aria-label="Buscar en el catálogo"
                  className="min-h-[44px] w-full rounded-full border border-[#DDD6CA] bg-[#F7F5F0] pl-10 pr-11 text-base text-[#191613] placeholder:text-[#787066] transition-all focus:border-[#8A561D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8A561D]/20 sm:text-sm"
                />
                {searchQuery && (
                  <motion.button
                    type="button"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
                    onClick={() => setSearchQuery("")}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-0.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[#6B645B] hover:text-[#191613]"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                )}
              </div>

              <div className="relative inline-flex items-center">
                <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#6B645B]" />
                <select
                  aria-label="Ordenar piezas"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="min-h-[44px] w-full appearance-none rounded-full border border-[#DDD6CA] bg-[#F7F5F0] pl-9 pr-8 text-base font-medium text-[#191613] transition-colors focus:border-[#8A561D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8A561D]/20 sm:w-auto sm:text-xs"
                >
                  <option value="featured">Orden destacado</option>
                  <option value="price-asc">Precio: menor a mayor</option>
                  <option value="price-desc">Precio: mayor a menor</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid / Empty State */}
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: ATELIER_EASE }}
              className="mx-auto my-16 max-w-md rounded-2xl border border-[#E4DFD5] bg-[#F7F5F0] p-8 text-center"
            >
              <p className="font-display text-xl text-[#191613]">
                No encontramos esa pieza
              </p>
              <p className="mt-2 text-sm text-[#5C564E]">
                Prueba con otra búsqueda o reinicia los filtros para ver todo el catálogo artesanal.
              </p>
              <motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                onClick={() => {
                  setActiveCollection("Todas");
                  setSearchQuery("");
                  setSortMode("featured");
                }}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#191613] px-5 py-2 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8A561D]"
              >
                Ver todo el catálogo
              </motion.button>
            </motion.div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={`${activeCollection}-${sortMode}-${product.id}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.24,
                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.035, 0.18),
                    ease: ATELIER_EASE,
                  }}
                  className="h-full"
                >
                  <CrochetProductCard
                    product={product}
                    onSelect={setSelectedProduct}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedProduct && (
          <CrochetProductModal
            key={selectedProduct.id}
            meta={meta}
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </TenantShell>
  );
}
