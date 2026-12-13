"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Instagram, Mail, MessageCircle } from "lucide-react";
import { cn, normalizeWhatsAppUrl } from "@/lib/utils";
import {
  TenantShell,
  extractInstagramHandle,
  type TenantMeta,
} from "@/components/tenant-layout";
import { YARN_PALETTE } from "@/lib/brand-data";
import { CrochetStitchDivider } from "@/components/crochet-motifs";
import { ATELIER_EASE } from "@/components/atelier-motion";

const SILHOUETTES = [
  "Tote Bag con Granny Squares",
  "Blusa Artesanal Calada",
  "Bolso Boho con Flecos",
  "Cartera Crossbody Granny",
  "Sombrero Bucket Calado",
  "Chaleco Calado en Algodón",
  "Diseño especial a medida",
] as const;

const DELIVERY_MODES = [
  "Domicilio en Santiago de Cali",
  "Envío nacional en Colombia",
  "Recoger en bazar o punto acordado",
] as const;

export function ContactStudioView({ meta }: { meta: TenantMeta }) {
  const searchParams = useSearchParams();
  const tonoParam = searchParams.get("tono");
  const prefersReducedMotion = useReducedMotion();

  const initialPrimary = useMemo(() => {
    if (tonoParam) {
      const matched = YARN_PALETTE.find(
        (swatch) =>
          swatch.id.toLowerCase() === tonoParam.toLowerCase() ||
          swatch.name.toLowerCase() === tonoParam.toLowerCase()
      );
      if (matched) return matched.name;
    }
    return YARN_PALETTE[0].name;
  }, [tonoParam]);

  const [silhouette, setSilhouette] = useState<string>(SILHOUETTES[0]);
  const [primaryYarn, setPrimaryYarn] = useState<string>(initialPrimary);
  const [accentYarn, setAccentYarn] = useState<string>(() =>
    initialPrimary === YARN_PALETTE[1].name
      ? YARN_PALETTE[0].name
      : YARN_PALETTE[1].name
  );
  const [deliveryMode, setDeliveryMode] = useState<string>(DELIVERY_MODES[0]);
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!tonoParam) return;
    const matched = YARN_PALETTE.find(
      (swatch) =>
        swatch.id.toLowerCase() === tonoParam.toLowerCase() ||
        swatch.name.toLowerCase() === tonoParam.toLowerCase()
    );
    if (matched) {
      setPrimaryYarn(matched.name);
      setAccentYarn((prev) =>
        prev === matched.name
          ? (YARN_PALETTE.find((s) => s.name !== matched.name)?.name ?? prev)
          : prev
      );
    }
  }, [tonoParam]);

  const primarySwatch = useMemo(
    () => YARN_PALETTE.find((s) => s.name === primaryYarn) ?? YARN_PALETTE[0],
    [primaryYarn]
  );
  const accentSwatch = useMemo(
    () => YARN_PALETTE.find((s) => s.name === accentYarn) ?? YARN_PALETTE[1],
    [accentYarn]
  );

  const igRaw = meta.briefAnswers?.redes?.instagram ?? meta.briefAnswers?.instagram;
  const igHandle = extractInstagramHandle(igRaw);
  const igUrl = igHandle ? `https://instagram.com/${igHandle}` : null;

  const quoteMessage = useMemo(() => {
    const extra = details.trim()
      ? `\nMedidas o detalles: ${details.trim()}`
      : "";
    return `¡Hola ${meta.title}! Quiero cotizar un encargo tejido a crochet:\n\n• Pieza: ${silhouette}\n• Tono principal: ${primaryYarn}\n• Tono secundario: ${accentYarn}\n• Entrega: ${deliveryMode}${extra}\n\n¿Me confirmas valor estimado y tiempo de tejido?`;
  }, [meta.title, silhouette, primaryYarn, accentYarn, deliveryMode, details]);

  const waHref = useMemo(
    () => normalizeWhatsAppUrl(meta.whatsappPhone, quoteMessage),
    [meta.whatsappPhone, quoteMessage]
  );

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(quoteMessage).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <TenantShell meta={meta} currentPath="/contacto">
      {/* Intro */}
      <section className="bg-[#F7F5F0] pb-12 pt-14 sm:pt-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
            Contacto y Encargos
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-4xl font-normal tracking-[-0.02em] text-[#191613] sm:text-5xl [text-wrap:balance]">
            Tejemos tu pieza en los tonos que imagines
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5C564E]">
            Configura tu solicitud de tejido personalizado y envíala directamente al WhatsApp del taller en Santa Rita, Cali. Respondemos con disponibilidad de hilazas y fecha estimada de entrega.
          </p>
        </div>
      </section>

      <CrochetStitchDivider tone="light" />

      {/* Main Split: Interactive Configurator + Direct Channels */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left: Interactive Bespoke Crochet Configurator */}
            <div className="space-y-8 lg:col-span-7">
              {/* Step 1: Silhouette */}
              <div>
                <h2 className="font-display text-xl text-[#191613]">
                  <span className="mr-2 font-mono text-xs text-[#8A561D]">01.</span>
                  ¿Qué pieza quieres tejer?
                </h2>
                <div
                  role="radiogroup"
                  aria-label="Seleccionar silueta de pieza"
                  className="mt-3.5 flex flex-wrap gap-2"
                >
                  {SILHOUETTES.map((item) => {
                    const active = silhouette === item;
                    return (
                      <motion.button
                        key={item}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                        onClick={() => setSilhouette(item)}
                        className={cn(
                          "min-h-[44px] sm:min-h-[40px] max-w-full rounded-full border px-4 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D] whitespace-normal sm:shrink-0 sm:whitespace-nowrap",
                          active
                            ? "border-[#191613] bg-[#191613] text-[#F7F5F0]"
                            : "border-[#DDD6CA] bg-[#F7F5F0] text-[#3F3A34] hover:border-[#191613]"
                        )}
                      >
                        {item}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Primary & Accent Yarn */}
              <div className="grid gap-6 border-t border-[#EAE4DA] pt-7 sm:grid-cols-2">
                <div>
                  <h2 className="font-display text-lg text-[#191613]">
                    <span className="mr-2 font-mono text-xs text-[#8A561D]">02.</span>
                    Tono base
                  </h2>
                  <div
                    role="radiogroup"
                    aria-label="Seleccionar tono base"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {YARN_PALETTE.map((swatch) => {
                      const active = primaryYarn === swatch.name;
                      return (
                        <motion.button
                          key={`primary-${swatch.id}`}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                          onClick={() => setPrimaryYarn(swatch.name)}
                          className={cn(
                            "inline-flex min-h-[44px] sm:min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D] whitespace-nowrap",
                            active
                              ? "border-[#191613] bg-[#191613] text-[#F7F5F0]"
                              : "border-[#DDD6CA] bg-white text-[#3F3A34] hover:border-[#191613]"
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

                <div>
                  <h2 className="font-display text-lg text-[#191613]">
                    <span className="mr-2 font-mono text-xs text-[#8A561D]">03.</span>
                    Tono de detalle
                  </h2>
                  <div
                    role="radiogroup"
                    aria-label="Seleccionar tono de detalle"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {YARN_PALETTE.map((swatch) => {
                      const active = accentYarn === swatch.name;
                      return (
                        <motion.button
                          key={`accent-${swatch.id}`}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                          onClick={() => setAccentYarn(swatch.name)}
                          className={cn(
                            "inline-flex min-h-[44px] sm:min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D] whitespace-nowrap",
                            active
                              ? "border-[#191613] bg-[#191613] text-[#F7F5F0]"
                              : "border-[#DDD6CA] bg-white text-[#3F3A34] hover:border-[#191613]"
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
              </div>

              {/* Step 3: Delivery & Custom Notes */}
              <div className="space-y-5 border-t border-[#EAE4DA] pt-7">
                <div>
                  <h2 className="font-display text-lg text-[#191613]">
                    <span className="mr-2 font-mono text-xs text-[#8A561D]">04.</span>
                    Modalidad de entrega
                  </h2>
                  <div
                    role="radiogroup"
                    aria-label="Seleccionar modalidad de entrega"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {DELIVERY_MODES.map((mode) => {
                      const active = deliveryMode === mode;
                      return (
                        <motion.button
                          key={mode}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                          onClick={() => setDeliveryMode(mode)}
                          className={cn(
                            "min-h-[44px] sm:min-h-[40px] max-w-full rounded-full border px-4 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D] whitespace-normal sm:shrink-0 sm:whitespace-nowrap",
                            active
                              ? "border-[#191613] bg-[#191613] text-[#F7F5F0]"
                              : "border-[#DDD6CA] bg-[#F7F5F0] text-[#3F3A34] hover:border-[#191613]"
                          )}
                        >
                          {mode}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-order-details"
                    className="block text-sm font-medium text-[#191613]"
                  >
                    Talla, medidas o referencia (opcional)
                  </label>
                  <textarea
                    id="custom-order-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Ej. Blusa talla S con manga corta, o tote bag con forro interno y cierre de botón..."
                    className="mt-2 w-full rounded-xl border border-[#DDD6CA] bg-[#F7F5F0] px-4 py-3 text-base text-[#191613] placeholder:text-[#787066] transition-all focus:border-[#8A561D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8A561D]/20 sm:text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Right: Live Quote Summary + Direct Atelier Directory */}
            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-2xl border border-[#E2DDD4] bg-[#F7F5F0] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-medium tracking-[0.12em] text-[#8A561D]">
                    Resumen de Solicitud
                  </p>
                  {/* Live Two-Tone Cotton Yarn Combination Preview */}
                  <div className="flex items-center -space-x-2" aria-hidden="true">
                    <motion.span
                      key={`base-${primarySwatch.id}`}
                      initial={prefersReducedMotion ? false : { scale: 0.78 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 24 }}
                      className="h-6 w-6 rounded-full border-2 border-[#F7F5F0] shadow-xs"
                      style={{ backgroundColor: primarySwatch.hex }}
                    />
                    <motion.span
                      key={`det-${accentSwatch.id}`}
                      initial={prefersReducedMotion ? false : { scale: 0.78 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 24 }}
                      className="h-6 w-6 rounded-full border-2 border-[#F7F5F0] shadow-xs"
                      style={{ backgroundColor: accentSwatch.hex }}
                    />
                  </div>
                </div>

                <motion.pre
                  key={`${silhouette}-${primaryYarn}-${accentYarn}-${deliveryMode}`}
                  initial={prefersReducedMotion ? false : { opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.18, ease: ATELIER_EASE }}
                  className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#3F3A34]"
                >
                  {quoteMessage}
                </motion.pre>

                <div className="mt-6 flex flex-col gap-2.5">
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#191613] px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-all duration-150 hover:bg-[#8A561D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Enviar encargo por WhatsApp</span>
                    </a>
                  )}
                  <motion.button
                    type="button"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    onClick={handleCopy}
                    className={cn(
                      "inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]",
                      copied
                        ? "border-[#4C614D] bg-[#4C614D]/10 text-[#2E3E2F]"
                        : "border-[#D8D1C5] bg-white text-[#191613] hover:border-[#191613]"
                    )}
                  >
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={prefersReducedMotion ? false : { scale: 0.88, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check className="h-3.5 w-3.5 text-[#4C614D]" />
                        <span>Mensaje copiado</span>
                      </motion.span>
                    ) : (
                      <span className="inline-flex items-center gap-2">
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar resumen</span>
                      </span>
                    )}
                  </motion.button>
                </div>
              </div>

              {/* Direct Verified Channels */}
              <div className="space-y-4 border-t border-[#E6E0D6] pt-6 text-sm text-[#5C564E]">
                <h3 className="font-display text-lg text-[#191613]">
                  Canales directos del taller
                </h3>
                <p>
                  Santa Rita, Santiago de Cali · Valle del Cauca. Despachos nacionales asegurados vía Inter Rapidísimo y Servientrega.
                </p>
                <div className="flex flex-col gap-1 pt-1">
                  {meta.whatsappPhone && (
                    <a
                      href={normalizeWhatsAppUrl(meta.whatsappPhone) || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="atelier-link group inline-flex min-h-[44px] w-fit items-center gap-2.5 py-1 font-medium text-[#191613]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#8A561D] transition-transform duration-150 group-hover:-translate-y-0.5" />
                      <span className="font-mono text-xs tabular-nums">
                        {meta.whatsappPhone}
                      </span>
                    </a>
                  )}
                  {igUrl && (
                    <a
                      href={igUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="atelier-link group inline-flex min-h-[44px] w-fit items-center gap-2.5 py-1 font-medium text-[#191613]"
                    >
                      <Instagram className="h-4 w-4 text-[#8A561D] transition-transform duration-150 group-hover:-translate-y-0.5" />
                      <span>@{igHandle}</span>
                    </a>
                  )}
                  {meta.email && (
                    <a
                      href={`mailto:${meta.email}`}
                      className="atelier-link group inline-flex min-h-[44px] w-fit items-center gap-2.5 py-1 font-medium text-[#191613]"
                    >
                      <Mail className="h-4 w-4 text-[#8A561D] transition-transform duration-150 group-hover:-translate-y-0.5" />
                      <span>{meta.email}</span>
                    </a>
                  )}
                </div>
                <p className="pt-2 text-xs text-[#6B645B]">
                  Medios de pago: Nequi, Daviplata, Bancolombia y efectivo en entregas locales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
