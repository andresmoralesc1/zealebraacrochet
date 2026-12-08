'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShoppingBag,
  Heart,
  MessageCircle,
  ArrowRight,
  Sun,
  ShieldCheck,
  CheckCircle2,
  Scissors,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import { type ProductItem } from './client-interactions';

interface ZealebraaCrochetBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const CROCHET_PILLARS = [
  {
    title: 'Granny Squares Tradicionales',
    detail: 'Cada bolso tote integra entre 12 y 18 cuadros florales tejidos por separado con hilaza de algodón y ensamblados a mano.',
  },
  {
    title: '100% Algodón Peinado Colombiano',
    detail: 'Fibra suave al contacto con la piel que no pica, transpira con facilidad y es perfecta para los días soleados de Cali.',
  },
  {
    title: 'Costura Invisible & Forro Interior',
    detail: 'Nuestros bolsos incluyen forro de tela resistente y costuras reforzadas para soportar el peso de tus libros o portátil.',
  },
];

export function ZealebraaCrochetBespokeHome({ meta, products = [] }: ZealebraaCrochetBespokeHomeProps) {
  const [selectedPillar, setSelectedPillar] = useState(0);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage: '¡Hola Zealebraa! Vi tus tejidos a crochet en El Gato Colectivo. Quisiera consultar sobre un bolso o prenda personalizada.',
  });

  return (
    <TenantShell meta={meta} currentPath={basePath || '/'}>
      {/* 1. BOHO LOOKBOOK HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EE] via-[#F6EFE5] to-[#FAF7F2] text-stone-900 pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-amber-200/80">
        <div className="container max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-800/10 border border-amber-800/20 text-amber-900 text-xs font-mono uppercase tracking-widest mb-6">
            <ShoppingBag className="h-3.5 w-3.5 text-amber-800" />
            <span>Santiago de Cali · Tejido Crochet & Hilazas de Algodón</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-950 max-w-3xl mx-auto leading-tight">
            Puntadas lentas, texturas boho &{' '}
            <span className="italic font-normal bg-gradient-to-r from-amber-800 via-orange-800 to-amber-950 bg-clip-text text-transparent">
              estilo contemporáneo.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Tejemos a mano bolsos tote con granny squares, blusas caladas y accesorios en algodón peinado. Diseños frescos, durables y llenos de personalidad para acompañar tus días con autenticidad artesanal.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              className="bg-amber-800 hover:bg-amber-700 text-white rounded-full min-h-[46px] px-7 text-xs font-bold gap-2 shadow-sm"
            >
              <a href={ctaWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span>Conversar con la creadora en WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-300 bg-white/80 text-stone-800 hover:bg-white rounded-full min-h-[46px] px-6 text-xs font-semibold"
            >
              <Link href="#oficio">Detalles del tejido</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. CROCHET OFICIO PILLARS */}
      <section id="oficio" className="py-16 sm:py-24 bg-white border-b border-stone-200/80">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono tracking-widest uppercase text-amber-800 font-semibold block mb-2">
              Oficio de la Aguja
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
              Hecho a Mano, Punto por Punto
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
              El crochet no puede ser replicado por máquinas: cada lazada y cada cambio de color requiere la destreza y atención humana de nuestras tejedoras.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CROCHET_PILLARS.map((pillar, idx) => {
              const isSelected = selectedPillar === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedPillar(idx)}
                  className={cn(
                    'cursor-pointer rounded-3xl p-6 sm:p-7 border transition-all flex flex-col justify-between',
                    isSelected
                      ? 'border-amber-700 bg-amber-50/60 shadow-md ring-2 ring-amber-700/20'
                      : 'border-stone-200 bg-[#FAF7F2] hover:border-amber-400'
                  )}
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-stone-950 mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SHOWCASE */}
      <section id="catalogo" className="py-16 sm:py-24 bg-[#FAF7F2] border-b border-stone-200/80">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-amber-800 font-semibold block mb-1">
                Colección en Hilaza
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-stone-950">
                Tote Bags, Blusas & Bolsos Boho
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Piezas listas para entrega o encargos en la paleta de colores de tu elección.
              </p>
            </div>
            <Link
              href={`${basePath}/catalogo`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-900 transition-colors"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map((prod) => {
              const photo = prod.photos?.[0]?.url || meta.avatarUrl || '/media/vendors/zealebraa/tote-bag-crochet.webp';
              const prodWaUrl = whatsappLinkFor(meta, {
                customMessage: `¡Hola Zealebraa! Me interesa comprar "${prod.title}".`,
              });

              return (
                <div
                  key={prod.id}
                  className="rounded-3xl border border-stone-200/90 bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square overflow-hidden bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt={prod.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-white text-[11px] font-mono px-2.5 py-1 rounded-full">
                      Tejido a Mano
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="font-display font-bold text-base text-stone-950">
                          {prod.title}
                        </h3>
                        <span className="font-mono font-bold text-sm text-amber-800 shrink-0">
                          {formatCOP(prod.priceCents)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {prod.description || 'Algodón peinado de primera calidad con costuras reforzadas.'}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-stone-100">
                      <Button
                        asChild
                        size="sm"
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold min-h-[40px] gap-1.5"
                      >
                        <a href={prodWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CUSTOM PALETTE STUDIO */}
      <section className="py-16 sm:py-20 bg-stone-900 text-stone-100">
        <div className="container max-w-4xl px-4 sm:px-6 text-center">
          <div className="h-12 w-12 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center mx-auto mb-4">
            <Scissors className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Encarga tu Bolso en tus Colores Favoritos
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed">
            ¿Te gusta el diseño de un tote bag pero lo quieres en verde oliva y crudo, o terracota y mostaza? Escríbenos por WhatsApp y te mostramos las opciones de hilazas disponibles para tejer tu encargo.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-amber-600 hover:bg-amber-500 text-white rounded-full min-h-[44px] px-6 text-xs font-bold gap-2"
            >
              <a
                href={
                  whatsappLinkFor(meta, {
                    customMessage: '¡Hola Zealebraa! Quisiera cotizar un bolso tote o blusa en colores personalizados.',
                  }) || '#'
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Cotizar pedido personalizado</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700 rounded-full min-h-[44px] px-6 text-xs"
            >
              <Link href={`${basePath}/contacto`}>Canales de contacto</Link>
            </Button>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
