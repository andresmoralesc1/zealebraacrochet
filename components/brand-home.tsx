"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from "@/components/tenant-layout";
import { GravitationalMeshHero } from "@/components/ui/retrying";
import {
  ATELIER_EDITORIAL_IMAGE,
  WOOL_TEXTURE_ESPRESSO,
  WOOL_TEXTURE_IVORY,
  YARN_PALETTE,
  type ExtendedCrochetProduct,
} from "@/lib/brand-data";
import {
  CrochetProductCard,
  CrochetProductModal,
} from "@/components/crochet-product-card";
import {
  AtelierImage,
  CrochetStitchDivider,
} from "@/components/crochet-motifs";
import { AtelierReveal, ATELIER_EASE } from "@/components/atelier-motion";

interface ZealebraaCrochetBespokeHomeProps {
  meta: TenantMeta;
  products?: ExtendedCrochetProduct[];
}

const CROCHET_CRAFT_PILLARS = [
  {
    index: "01.",
    title: "Granny Squares Tradicionales",
    detail:
      "Cada bolso tote integra entre 9 y 18 cuadros florales tejidos por separado con hilaza de algodón peinado y ensamblados a mano con tensión uniforme.",
  },
  {
    index: "02.",
    title: "Algodón Peinado Colombiano",
    detail:
      "Seleccionamos fibras 100% algodón suaves al tacto, frescas y transpirables, ideales para acompañar el clima cálido de Santiago de Cali.",
  },
  {
    index: "03.",
    title: "Forro Interior y Costura Invisible",
    detail:
      "Reforzamos los bolsos con lona cruda y costuras ocultas hechas a mano para que conserven su estructura incluso con libros o portátil.",
  },
];

export function ZealebraaCrochetBespokeHome({
  meta,
  products = [],
}: ZealebraaCrochetBespokeHomeProps) {
  const [selectedProduct, setSelectedProduct] =
    useState<ExtendedCrochetProduct | null>(null);
  const [activePillar, setActivePillar] = useState(0);
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(1);
  const prefersReducedMotion = useReducedMotion();

  const activeSwatch = YARN_PALETTE[selectedSwatchIdx] ?? YARN_PALETTE[0];

  const customPaletteWaUrl = whatsappLinkFor(meta, {
    customMessage: `¡Hola ${meta.title}! Me encantaría encargar una pieza tejida a crochet en la paleta "${activeSwatch.name}". ¿Podemos revisar modelos y tiempos de tejido?`,
  });

  return (
    <TenantShell meta={meta} currentPath="/">
      {/* 1. INTERACTIVE 3D HANDWOVEN CROCHET MESH HERO */}
      <GravitationalMeshHero
        eyebrow="Santa Rita, Cali · Tejido a mano en algodón 100% colombiano"
        headline="Puntadas lentas,"
        accentLine="tejido contemporáneo."
        subtitle="Prendas caladas, tote bags con granny squares y bolsos tejidos uno a uno con aguja de crochet e hilaza de algodón peinado."
        primaryCtaLabel="Explorar catálogo"
        primaryCtaHref="/catalogo"
        secondaryCtaLabel="Conocer el taller"
        secondaryCtaHref="/historia"
      />

      {/* 2. FEATURED COLLECTION (3-COLUMN EDITORIAL BOUTIQUE GRID OVER SUBTLE IVORY WOOL) */}
      <section id="catalogo" className="relative overflow-hidden bg-[#F7F5F0] py-20 sm:py-24">
        {/* Soft unbleached knit wool backdrop keeping cards and typography crisp */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={WOOL_TEXTURE_IVORY}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.28]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7F5F0]/86 via-[#F7F5F0]/58 to-[#F7F5F0]/90"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <AtelierReveal className="flex flex-col justify-between gap-4 border-b border-[#E2DDD4] pb-8 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
                Colección en Hilaza
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-[#191613] sm:text-4xl [text-wrap:balance]">
                Bolsos, blusas caladas y accesorios
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C564E] sm:text-[15px]">
                Piezas listas para entrega en Cali o tejidas bajo encargo en la gama de hilazas que elijas.
              </p>
            </div>

            <Link
              href="/catalogo"
              className="atelier-link group inline-flex min-h-[44px] sm:min-h-[40px] shrink-0 items-center gap-2 text-sm font-semibold text-[#191613] whitespace-nowrap"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </AtelierReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {products.slice(0, 6).map((prod, idx) => (
              <AtelierReveal key={prod.id} delay={idx * 0.04} className="h-full">
                <CrochetProductCard
                  product={prod}
                  onSelect={setSelectedProduct}
                />
              </AtelierReveal>
            ))}
          </div>
        </div>
      </section>

      <CrochetStitchDivider tone="light" />

      {/* 3. CRAFTSMANSHIP & ATELIER PROOF (2-COLUMN BALANCED SPLIT) */}
      <section id="oficio" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Documentary Photography */}
            <AtelierReveal className="lg:col-span-6">
              <div className="group h-full min-h-[320px] overflow-hidden rounded-2xl bg-[#EFECE5]">
                <AtelierImage
                  src={ATELIER_EDITORIAL_IMAGE}
                  alt="Manos artesanas tejiendo hilaza de algodón colombiano con aguja de madera en el taller de Zealebraacrochet"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
            </AtelierReveal>

            {/* Craftsmanship Narrative & Interactive Pillars */}
            <AtelierReveal delay={0.06} className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
                  El Oficio de la Aguja
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-[#191613] sm:text-4xl [text-wrap:balance]">
                  El crochet auténtico no puede replicarse en máquina
                </h2>
                <p className="mt-4 text-[15px] leading-[1.68] text-[#5C564E]">
                  Cada lazada, cambio de tono y remate nace de la tensión de nuestras manos. Trabajamos en lotes pequeños desde Santa Rita para priorizar durabilidad sobre volumen.
                </p>

                <div className="mt-8 divide-y divide-[#E6E0D6] border-y border-[#E6E0D6]">
                  {CROCHET_CRAFT_PILLARS.map((pillar, idx) => {
                    const active = activePillar === idx;
                    return (
                      <div key={pillar.title}>
                        <button
                          type="button"
                          onClick={() => setActivePillar(idx)}
                          aria-expanded={active}
                          className="group min-h-[48px] w-full py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <span
                              className={cn(
                                "font-display text-lg transition-colors duration-200",
                                active ? "text-[#191613]" : "text-[#6B645B] group-hover:text-[#191613]"
                              )}
                            >
                              <span className="mr-2 font-mono text-xs tabular-nums text-[#8A561D]">
                                {pillar.index}
                              </span>
                              {pillar.title}
                            </span>
                            <motion.span
                              aria-hidden="true"
                              animate={{ rotate: active ? 45 : 0 }}
                              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: ATELIER_EASE }}
                              className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[#6B645B] group-hover:text-[#191613]"
                            >
                              <Plus className="h-4 w-4" />
                            </motion.span>
                          </div>
                        </button>
                        <AnimatePresence initial={false}>
                          {active && (
                            <motion.div
                              key="content"
                              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: ATELIER_EASE }}
                            >
                              <p className="pb-4 pl-7 text-sm leading-relaxed text-[#5C564E]">
                                {pillar.detail}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 pt-2">
                <Link
                  href="/historia"
                  className="atelier-link group inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-2 text-sm font-semibold text-[#191613]"
                >
                  <span>Leer la historia del taller</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
              </div>
            </AtelierReveal>
          </div>

          {/* Adjacent Quantitative Craft Proof Row — Tactile Espresso Cable-Knit Wool Band */}
          <div className="relative mt-14 overflow-hidden rounded-2xl bg-[#18130F] px-6 py-9 text-[#FCF9F4] sm:px-10 sm:py-11">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={WOOL_TEXTURE_ESPRESSO}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full scale-[1.08] object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#14100D]/84 via-[#14100D]/68 to-[#14100D]/84"
            />

            <div className="relative z-10 grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15">
              {[
                {
                  stat: "12–18 h",
                  desc: "De tejido manual dedicado a cada bolso tote o blusa calada.",
                },
                {
                  stat: "100%",
                  desc: "Algodón peinado colombiano, fresco, suave y lavable en frío.",
                },
                {
                  stat: "5–8 días",
                  desc: "Tiempo estimado para encargos tejidos en tu paleta de colores.",
                },
              ].map((item, idx) => (
                <AtelierReveal
                  key={item.stat}
                  delay={idx * 0.05}
                  className={cn(
                    "sm:px-8",
                    idx === 0 && "sm:pl-0",
                    idx === 2 && "sm:pr-0"
                  )}
                >
                  <p className="font-mono text-2xl font-medium tabular-nums text-[#F3D8AD] sm:text-3xl">
                    {item.stat}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E7DFD4]">
                    {item.desc}
                  </p>
                </AtelierReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CUSTOM YARN PALETTE ATELIER BAND — TACTILE RAW WOOL SURFACE */}
      <section className="relative overflow-hidden bg-[#EFECE5] py-20 sm:py-24">
        {/* Full-bleed natural ivory wool knit backdrop with soft scrim for WCAG AA+ legibility */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={WOOL_TEXTURE_IVORY}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.52]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#EFECE5]/68 via-[#EFECE5]/54 to-[#EFECE5]/74"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <AtelierReveal className="md:col-span-7">
              <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
                Encargos Personalizados
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-[#191613] sm:text-4xl [text-wrap:balance]">
                Elige tu paleta de hilazas y lo tejemos para ti
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4A443D]">
                Selecciona un tono base de nuestra carta de algodón peinado para iniciar una cotización directa con el taller o arma tu solicitud detallada en nuestra página de encargos.
              </p>

              {/* Interactive Yarn Swatch Buttons */}
              <div
                role="radiogroup"
                aria-label="Carta de hilazas disponibles"
                className="mt-6 flex flex-wrap gap-2.5"
              >
                {YARN_PALETTE.map((swatch, idx) => {
                  const selected = idx === selectedSwatchIdx;
                  return (
                    <motion.button
                      key={swatch.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                      onClick={() => setSelectedSwatchIdx(idx)}
                      className={cn(
                        "inline-flex min-h-[44px] sm:min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D] whitespace-nowrap",
                        selected
                          ? "border-[#191613] bg-[#191613] text-[#F7F5F0]"
                          : "border-[#D6CFC2] bg-white/95 text-[#3F3A34] hover:border-[#191613]"
                      )}
                    >
                      <motion.span
                        aria-hidden="true"
                        animate={prefersReducedMotion ? undefined : { scale: selected ? 1.18 : 1 }}
                        transition={{ type: "spring", stiffness: 460, damping: 26 }}
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </AtelierReveal>

            {/* Selected Swatch Preview & CTA — Live Dyed Macro Wool Sample */}
            <AtelierReveal
              delay={0.08}
              className="overflow-hidden rounded-2xl border border-[#DFD8CC] bg-white shadow-[0_18px_40px_-24px_rgba(25,22,19,0.22)] md:col-span-5"
            >
              {/* Tactile Macro Wool Strip Dynamically Dyed to Active Colorway */}
              <div
                aria-hidden="true"
                className="relative h-24 w-full overflow-hidden border-b border-[#EAE3D7]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={WOOL_TEXTURE_IVORY}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full scale-110 object-cover contrast-[1.06]"
                />
                <div
                  className="absolute inset-0 mix-blend-multiply transition-colors duration-300"
                  style={{ backgroundColor: activeSwatch.hex }}
                />
                <div
                  className="absolute inset-0 opacity-20 mix-blend-overlay transition-colors duration-300"
                  style={{ backgroundColor: activeSwatch.secondaryHex }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <motion.div
                    key={activeSwatch.id}
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scale: 0.86, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 24 }}
                    className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-black/15 shadow-inner"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={WOOL_TEXTURE_IVORY}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full scale-125 object-cover"
                    />
                    <span
                      className="absolute inset-0 mix-blend-multiply transition-colors duration-300"
                      style={{ backgroundColor: activeSwatch.hex }}
                    />
                  </motion.div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#6B645B]">Muestra de hilaza</p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={activeSwatch.name}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: ATELIER_EASE }}
                        className="font-display text-xl text-[#191613]"
                      >
                        {activeSwatch.name}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeSwatch.note}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="mt-4 text-sm leading-relaxed text-[#5C564E]"
                  >
                    {activeSwatch.note}
                  </motion.p>
                </AnimatePresence>

                <div className="mt-6 flex flex-col gap-2.5">
                  {customPaletteWaUrl && (
                    <a
                      href={customPaletteWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#191613] px-6 py-3 text-xs font-semibold text-[#F7F5F0] transition-all duration-150 hover:bg-[#8A561D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Cotizar en {activeSwatch.name}</span>
                    </a>
                  )}
                  <Link
                    href={`/contacto?tono=${activeSwatch.id}`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D8D1C5] px-5 py-2 text-xs font-semibold text-[#191613] transition-all duration-150 hover:border-[#191613] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                  >
                    Configurar encargo completo
                  </Link>
                </div>
              </div>
            </AtelierReveal>
          </div>
        </div>
      </section>

      {/* Quick View & Yarn Customizer Modal */}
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
