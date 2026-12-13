"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { TenantShell, type TenantMeta } from "@/components/tenant-layout";
import { ATELIER_EDITORIAL_IMAGE, YARN_PALETTE } from "@/lib/brand-data";
import {
  AtelierImage,
  CrochetStitchDivider,
} from "@/components/crochet-motifs";
import { AtelierReveal, ATELIER_EASE } from "@/components/atelier-motion";

const CRAFT_CHAPTERS = [
  {
    number: "01",
    title: "Selección de hilaza nacional",
    body: "Elegimos algodón 100% colombiano en calibres de 4 y 6 cabos. Buscamos fibras mate, frescas y sin brillo sintético que mantengan su suavidad tras cada lavado.",
  },
  {
    number: "02",
    title: "Tejido libre de máquinas",
    body: "Cada granny square, calado floral o trenza de cordón se teje a mano con agujas de madera y aluminio en nuestro taller de Santa Rita, Santiago de Cali.",
  },
  {
    number: "03",
    title: "Bloqueo, forro y estructura",
    body: "Una vez tejida la pieza, la bloqueamos en vapor suave para definir el calado. Los bolsos llevan lona interna y costuras invisibles para soportar el uso diario.",
  },
  {
    number: "04",
    title: "Producción consciente bajo encargo",
    body: "Evitamos sobreproducción: mantenemos una selección lista para entrega inmediata y tejemos el resto bajo pedido en la paleta de colores de cada persona.",
  },
];

const CARE_GUIDE = [
  {
    title: "Lavado suave en agua fría",
    detail:
      "Lava tu prenda o bolso a mano con jabón neutro en agua fría. Evita la lavadora y la secadora para conservar la tensión original de los puntos.",
  },
  {
    title: "Secado en plano a la sombra",
    detail:
      "Presiona suavemente con una toalla para retirar el exceso de agua sin retorcer y deja secar extendido sobre una superficie plana lejos del sol directo.",
  },
  {
    title: "Cuidado de flecos y herrajes",
    detail:
      "Peina los flecos de algodón con los dedos o un peine de dientes anchos después de guardar el bolso para que recuperen su caída natural.",
  },
];

export function AtelierStoryView({ meta }: { meta: TenantMeta }) {
  const [openCareIdx, setOpenCareIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <TenantShell meta={meta} currentPath="/historia">
      {/* Editorial Story Header */}
      <section className="bg-[#F7F5F0] pb-14 pt-14 sm:pt-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
              El Taller · Santa Rita, Santiago de Cali
            </p>
            <h1 className="mt-3 font-display text-4xl font-normal leading-[1.1] tracking-[-0.02em] text-[#191613] sm:text-5xl [text-wrap:balance]">
              Moda lenta tejida a mano para acompañar tu ritmo diario
            </h1>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#5C564E] sm:text-base">
              Zealebraacrochet nace del respeto por el tiempo del hilo. Combinamos puntadas heredadas del crochet tradicional —como los granny squares y los calados florales— con siluetas limpias y funcionales pensadas para el trópico urbano.
            </p>
          </div>

          <AtelierReveal className="group mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#EFECE5]">
            <AtelierImage
              src={ATELIER_EDITORIAL_IMAGE}
              alt="Proceso artesanal de tejido crochet en algodón colombiano en el taller Zealebraacrochet"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
              loading="eager"
            />
          </AtelierReveal>
        </div>
      </section>

      <CrochetStitchDivider tone="light" />

      {/* 4-Step Editorial Craft Chronicle */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <AtelierReveal className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
              Del Hilo a la Pieza
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-[#191613] sm:text-4xl">
              Cómo toma forma cada creación
            </h2>
          </AtelierReveal>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFT_CHAPTERS.map((step, idx) => (
              <AtelierReveal
                key={step.number}
                delay={idx * 0.05}
                className="group border-t border-[#DFD9CE] pt-5 transition-colors duration-200 hover:border-[#8A561D]"
              >
                <span className="font-mono text-xs font-medium tabular-nums text-[#8A561D]">
                  {step.number}.
                </span>
                <h3 className="mt-2 font-display text-xl font-normal text-[#191613]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C564E]">
                  {step.body}
                </p>
              </AtelierReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Yarn Library & Care Guide Split */}
      <section className="bg-[#EFECE5] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left: Cotton Swatch Library */}
            <AtelierReveal className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
                Carta de Hilazas
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-[#191613]">
                Nuestra paleta de algodón peinado
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C564E]">
                Trabajamos con cinco tonos base permanentes que combinan entre sí con armonía natural.
              </p>

              <ul className="mt-8 divide-y divide-[#DDD6CA] border-y border-[#DDD6CA]">
                {YARN_PALETTE.map((yarn) => (
                  <li key={yarn.id}>
                    <Link
                      href={`/contacto?tono=${yarn.id}`}
                      className="group flex min-h-[60px] items-center justify-between gap-4 py-4 transition-colors hover:text-[#8A561D]"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          aria-hidden="true"
                          className="h-9 w-9 shrink-0 rounded-full border border-black/15 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                          style={{ backgroundColor: yarn.hex }}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#191613] transition-colors group-hover:text-[#8A561D]">
                            {yarn.name}
                          </p>
                          <p className="text-xs text-[#5C564E]">{yarn.note}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#8A561D] opacity-0 -translate-x-1 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </AtelierReveal>

            {/* Right: Care Accordion + CTA */}
            <AtelierReveal delay={0.07} className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
                  Cuidados del Tejido
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-[#191613]">
                  Para que te acompañe por años
                </h2>

                <div className="mt-8 divide-y divide-[#DDD6CA] border-y border-[#DDD6CA]">
                  {CARE_GUIDE.map((item, idx) => {
                    const isOpen = openCareIdx === idx;
                    return (
                      <div key={item.title} className="py-2">
                        <button
                          type="button"
                          onClick={() => setOpenCareIdx(idx)}
                          aria-expanded={isOpen}
                          className="group flex min-h-[44px] w-full items-center justify-between gap-4 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                        >
                          <span className="font-display text-lg text-[#191613] transition-colors group-hover:text-[#8A561D]">
                            {item.title}
                          </span>
                          <motion.span
                            aria-hidden="true"
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: ATELIER_EASE }}
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[#6B645B] group-hover:text-[#191613]"
                          >
                            <Plus className="h-4 w-4" />
                          </motion.span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              key="care-detail"
                              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: ATELIER_EASE }}
                            >
                              <p className="pb-2 text-sm leading-relaxed text-[#5C564E]">
                                {item.detail}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/catalogo"
                  className="group inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#191613] px-6 py-3 text-xs font-semibold text-[#F7F5F0] transition-all duration-150 hover:bg-[#8A561D] active:scale-[0.98] whitespace-nowrap"
                >
                  <span>Explorar piezas</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contacto"
                  className="atelier-link inline-flex min-h-[44px] items-center text-sm font-semibold text-[#191613]"
                >
                  Solicitar encargo a la medida
                </Link>
              </div>
            </AtelierReveal>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
