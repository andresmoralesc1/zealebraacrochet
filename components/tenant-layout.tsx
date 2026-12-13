"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ShoppingBag, Instagram, MessageCircle, Mail } from "lucide-react";
import { cn, lockBodyScroll, normalizeWhatsAppUrl } from "@/lib/utils";
import { useBag } from "@/components/bag-context";
import { CrochetStitchDivider } from "@/components/crochet-motifs";
import { AtelierScrollThread, ATELIER_EASE } from "@/components/atelier-motion";
import { WOOL_TEXTURE_ESPRESSO } from "@/lib/brand-data";

export type TenantMeta = {
  title: string;
  description: string;
  avatarUrl: string | null;
  whatsappPhone: string | null;
  email?: string | null;
  ciudad: string | null;
  subdomain: string;
  customDomain: string | null;
  briefAnswers?: Record<string, any> | null;
};

export type NavItem = {
  label: string;
  href: string;
};

export function getTenantBasePath(meta: TenantMeta): string {
  if (meta.customDomain) return "";
  return `/${meta.subdomain}`;
}

export function getDefaultTenantNav(meta: TenantMeta): NavItem[] {
  const base = getTenantBasePath(meta);
  return [
    { label: "Inicio", href: base || "/" },
    { label: "Catálogo", href: `${base}/catalogo` },
    { label: "El Taller", href: `${base}/historia` },
    { label: "Contacto", href: `${base}/contacto` },
  ];
}

export function extractInstagramHandle(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  const clean = raw
    .replace(/^@/, "")
    .replace(/^https?:\/\/(www\.)?instagram\.com\//, "")
    .replace(/\/.*$/, "")
    .trim();
  return clean && clean.toLowerCase() !== "no" ? clean : null;
}

export function extractTiktokHandle(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  const clean = raw
    .replace(/^@/, "")
    .replace(/^https?:\/\/(www\.)?tiktok\.com\/@?/, "")
    .replace(/\/.*$/, "")
    .trim();
  return clean && clean.toLowerCase() !== "no" ? clean : null;
}

export function whatsappLinkFor(
  meta: TenantMeta,
  opts: { greeting?: boolean; customMessage?: string } = {}
): string | null {
  if (!meta.whatsappPhone) return null;
  const greeting =
    opts.customMessage ||
    (opts.greeting
      ? `¡Hola ${meta.title}! Vi tu vitrina artesanal y me gustaría consultar información sobre tus tejidos a crochet.`
      : undefined);
  return normalizeWhatsAppUrl(meta.whatsappPhone, greeting);
}

/**
 * Modern Architectural Editorial Header — strict 3-zone contract:
 * [Brand wordmark, one line] — [4 single-line nav links] — [1 primary action]
 *
 * Adapts gracefully:
 * - Over the full-bleed crochet hero on `/`: transparent top overlay with measured scrim
 * - On scroll or on light inner pages: crisp floating architectural bar with smooth elevation
 */
export function TenantSiteHeader({
  meta,
  nav,
  currentPath,
  overlayHero = false,
}: {
  meta: TenantMeta;
  nav?: NavItem[];
  currentPath?: string;
  overlayHero?: boolean;
}) {
  const pathname = usePathname();
  const activePath = currentPath ?? pathname ?? "/";
  const effectiveNav = nav && nav.length > 0 ? nav : getDefaultTenantNav(meta);
  const homeHref = getTenantBasePath(meta) || "/";
  const { totalCount, openBag } = useBag();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeDrawerRef = useRef<HTMLButtonElement | null>(null);
  const skipFocusRestoreRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Body scroll lock, Escape dismissal, and focus management for mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;
    skipFocusRestoreRef.current = false;
    const unlockScroll = lockBodyScroll();
    closeDrawerRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
      if (!skipFocusRestoreRef.current) {
        menuTriggerRef.current?.focus?.();
      }
    };
  }, [mobileOpen]);

  const isHeroTransparent = overlayHero && !scrolled;

  return (
    <>
      <header
        data-scrolled={scrolled}
        data-hero-overlay={isHeroTransparent}
        className={cn(
          overlayHero ? "fixed inset-x-0 top-0" : "sticky top-0",
          "z-40 w-full transition-[padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled ? "px-3 pt-3 sm:px-6" : "px-0 pt-0"
        )}
      >
        {/* Subtle measured top scrim only when resting over dark macro hero photography */}
        {isHeroTransparent && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#14110E]/75 via-[#14110E]/32 to-transparent"
          />
        )}

        <div
          className={cn(
            "relative mx-auto flex items-center justify-between gap-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:gap-8",
            scrolled
              ? "h-14 max-w-5xl rounded-full border border-[#DFD8CC] bg-[#FAF8F4] px-3.5 text-[#191613] shadow-[0_14px_38px_-14px_rgba(20,17,14,0.18)] sm:px-6"
              : isHeroTransparent
                ? "h-[68px] sm:h-[72px] max-w-6xl border-b border-white/12 bg-transparent px-4 text-[#FCF9F4] sm:px-6 lg:px-8"
                : "h-[68px] max-w-full border-b border-[#E6E0D5] bg-[#FAF8F4] px-4 text-[#191613] sm:px-6 lg:px-8"
          )}
        >
          <div
            className={cn(
              "mx-auto flex w-full items-center justify-between gap-3 md:gap-8",
              !scrolled && !isHeroTransparent && "max-w-6xl"
            )}
          >
            {/* Zone 1: Single-line Brand Wordmark */}
            <Link
              href={homeHref}
              className={cn(
                "min-w-0 max-w-[175px] truncate sm:max-w-none shrink-0 whitespace-nowrap font-display font-medium tracking-[-0.025em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2",
                scrolled ? "text-[17px] sm:text-xl" : "text-[18px] sm:text-[22px]",
                isHeroTransparent
                  ? "text-[#FCF9F4] hover:text-[#F3D8AD] focus-visible:ring-[#F3D8AD]"
                  : "text-[#191613] hover:text-[#8A561D] focus-visible:ring-[#8A561D]"
              )}
            >
              {meta.title}
            </Link>

            {/* Zone 2: 4 Clean Single-Line Text Nav Links with Sliding Thread Indicator */}
            <nav
              aria-label="Navegación principal"
              className="hidden items-center gap-8 md:flex"
            >
              {effectiveNav.map((item) => {
                const isActive =
                  item.href === "/" || item.href === homeHref
                    ? activePath === "/" || activePath === homeHref
                    : activePath.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-active={isActive}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group relative py-2 text-[13.5px] tracking-[0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2",
                      isHeroTransparent
                        ? cn(
                            "focus-visible:ring-[#F3D8AD]",
                            isActive
                              ? "font-semibold text-[#FCF9F4]"
                              : "font-medium text-[#EAE2D6]/85 hover:text-[#FCF9F4]"
                          )
                        : cn(
                            "focus-visible:ring-[#8A561D]",
                            isActive
                              ? "font-semibold text-[#191613]"
                              : "font-medium text-[#524C45] hover:text-[#191613]"
                          )
                    )}
                  >
                    <span>{item.label}</span>

                    {/* Hover underline when inactive */}
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-x-0 bottom-0.5 h-[1.5px] origin-right scale-x-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100",
                          isHeroTransparent ? "bg-[#F3D8AD]/80" : "bg-[#8A561D]/70"
                        )}
                      />
                    )}

                    {/* Active sliding indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="atelier-active-nav-thread"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-x-0 bottom-0.5 h-[1.5px]",
                          isHeroTransparent ? "bg-[#F3D8AD]" : "bg-[#8A561D]"
                        )}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: 1 Primary Action (+ Mobile Nav Drawer Trigger on small screens) */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.12 }}
                onClick={openBag}
                aria-label={`Abrir bolsa de encargos (${totalCount} piezas)`}
                className={cn(
                  "group inline-flex min-h-[44px] sm:min-h-[40px] shrink-0 items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 py-2 text-xs font-semibold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2",
                  scrolled
                    ? "bg-[#191613] text-[#F7F5F0] hover:bg-[#8A561D] focus-visible:ring-[#8A561D]"
                    : isHeroTransparent
                      ? "bg-[#FCF9F4] text-[#171310] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] hover:bg-[#F3D8AD] focus-visible:ring-[#F3D8AD]"
                      : "bg-[#191613] text-[#F7F5F0] hover:bg-[#8A561D] focus-visible:ring-[#8A561D]"
                )}
              >
                <ShoppingBag className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:-rotate-6" />
                <span>
                  <span className="hidden sm:inline">Mi </span>Bolsa
                </span>
                {totalCount > 0 && (
                  <motion.span
                    key={totalCount}
                    initial={prefersReducedMotion ? false : { scale: 0.65, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 520, damping: 24 }}
                    className={cn(
                      "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-mono text-[11px] font-semibold tabular-nums",
                      isHeroTransparent
                        ? "bg-[#191613] text-[#FCF9F4]"
                        : "bg-[#F3D8AD] text-[#191613]"
                    )}
                  >
                    {totalCount}
                  </motion.span>
                )}
              </motion.button>

              <motion.button
                ref={menuTriggerRef}
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                transition={{ duration: 0.12 }}
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú de navegación"}
                aria-expanded={mobileOpen}
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 md:hidden",
                  isHeroTransparent
                    ? "border-white/25 bg-[#14110E]/35 text-[#FCF9F4] hover:border-white/50 hover:bg-[#14110E]/55 focus-visible:ring-[#F3D8AD]"
                    : "border-[#DDD6CA] bg-white/80 text-[#191613] hover:bg-[#EFECE5] focus-visible:ring-[#8A561D]"
                )}
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Editorial Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 bg-[#14110E]/60 md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: 0 } : { x: "100%" }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-80 max-w-[86vw] flex-col justify-between bg-[#FAF8F4] px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#191613] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E4DDD2] pb-4">
                  <span className="font-display text-xl font-medium tracking-[-0.02em]">
                    {meta.title}
                  </span>
                  <button
                    ref={closeDrawerRef}
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Cerrar menú"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E4DDD2] text-[#5C564E] transition-colors hover:bg-[#EFECE5] hover:text-[#191613] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A561D]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav aria-label="Menú móvil" className="mt-7 flex flex-col divide-y divide-[#ECE7DE]">
                  {effectiveNav.map((item, idx) => {
                    const isActive =
                      item.href === "/" || item.href === homeHref
                        ? activePath === "/" || activePath === homeHref
                        : activePath.startsWith(item.href);

                    return (
                      <motion.div
                        key={item.href}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.24,
                          delay: prefersReducedMotion ? 0 : 0.05 + idx * 0.04,
                          ease: ATELIER_EASE,
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex min-h-[54px] items-baseline justify-between gap-4 py-3 transition-colors active:translate-x-1",
                            isActive
                              ? "text-[#191613]"
                              : "text-[#5C564E] hover:text-[#191613]"
                          )}
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="font-mono text-xs tabular-nums text-[#8A561D]">
                              0{idx + 1}.
                            </span>
                            <span
                              className={cn(
                                "font-display text-2xl tracking-[-0.01em]",
                                isActive ? "font-medium italic text-[#191613]" : "font-normal"
                              )}
                            >
                              {item.label}
                            </span>
                          </span>
                          {isActive && (
                            <span className="font-mono text-[11px] text-[#8A561D]">
                              Actual
                            </span>
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 border-t border-[#E4DDD2] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    skipFocusRestoreRef.current = true;
                    setMobileOpen(false);
                    openBag();
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#191613] px-5 py-2.5 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8A561D]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>
                    Ver Mi Bolsa
                    {totalCount > 0 ? ` (${totalCount})` : ""}
                  </span>
                </button>
                <div className="text-xs text-[#5C564E]">
                  <p className="font-medium text-[#191613]">Santa Rita · Santiago de Cali</p>
                  <p className="mt-0.5">Tejido crochet 100% algodón colombiano</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Redesigned Architectural Crochet Atelier Footer
 */
export function TenantSiteFooter({ meta }: { meta: TenantMeta }) {
  const waUrl = whatsappLinkFor(meta, { greeting: true });
  const igRaw = meta.briefAnswers?.redes?.instagram ?? meta.briefAnswers?.instagram;
  const igHandle = extractInstagramHandle(igRaw);
  const igUrl = igHandle ? `https://instagram.com/${igHandle}` : null;
  const nav = getDefaultTenantNav(meta);

  return (
    <footer className="relative overflow-hidden bg-[#14110E] text-[#D8D1C7]">
      {/* Subtle espresso cable-knit wool surface underlay */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={WOOL_TEXTURE_ESPRESSO}
        alt=""
        aria-hidden="true"
        loading="lazy"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.08] object-cover opacity-[0.22]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#14110E]/74 via-[#14110E]/82 to-[#14110E]/96"
      />

      <CrochetStitchDivider tone="dark" className="relative z-10 pt-1" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Col 1: Atelier Brand & Direct Channels */}
          <div className="space-y-5 md:col-span-5">
            <div>
              <Link
                href="/"
                className="font-display text-2xl font-normal tracking-[-0.02em] text-[#FAF7F2] transition-colors hover:text-[#E7C697]"
              >
                {meta.title}
              </Link>
              <p className="mt-2 text-xs text-[#B3ABA0]">
                {meta.ciudad || "Santa Rita, Cali"} · Valle del Cauca, Colombia
              </p>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#C7BFB4]">
              {meta.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm">
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-link group inline-flex min-h-[44px] items-center gap-2 font-medium text-[#F0D2A3] transition-colors hover:text-[#FAF7F2]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5" />
                  <span>WhatsApp</span>
                </a>
              )}
              {igUrl && (
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-link group inline-flex min-h-[44px] items-center gap-2 font-medium text-[#DDD6CC] transition-colors hover:text-[#FAF7F2]"
                >
                  <Instagram className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5" />
                  <span>@{igHandle}</span>
                </a>
              )}
              {meta.email && !meta.email.endsWith(".test") && (
                <a
                  href={`mailto:${meta.email}`}
                  className="atelier-link group inline-flex min-h-[44px] items-center gap-2 font-medium text-[#DDD6CC] transition-colors hover:text-[#FAF7F2]"
                >
                  <Mail className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5" />
                  <span>Correo</span>
                </a>
              )}
            </div>
          </div>

          {/* Col 2: Site Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#B3ABA0]">
              Mapa del Taller
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="atelier-link inline-flex min-h-[44px] items-center text-[#DDD6CC] transition-colors hover:text-[#FAF7F2]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Shipping & Payments */}
          <div className="space-y-4 md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#B3ABA0]">
              Entregas y Encargos
            </h3>
            <p className="text-sm leading-relaxed text-[#C7BFB4]">
              Domicilios el mismo día en Santiago de Cali para piezas listas y envíos nacionales asegurados a toda Colombia.
            </p>
            <p className="text-sm text-[#EFE9DF]">
              Pagos directos al taller: Nequi, Daviplata, Bancolombia y efectivo en bazares.
            </p>
            <div className="pt-2 text-xs text-[#B3ABA0]">
              Vitrina miembro de{" "}
              <a
                href="https://gatocolectivo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-link font-medium text-[#F0D2A3] hover:text-[#FAF7F2]"
              >
                El Gato Colectivo
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-xs text-[#A39B90] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {meta.title}. Todos los derechos reservados.</p>
          <p>Tejido a mano en Santiago de Cali · Algodón 100% colombiano</p>
        </div>
      </div>
    </footer>
  );
}

export function TenantShell({
  meta,
  nav,
  currentPath,
  overlayHero,
  hideHeader = false,
  hideFooter = false,
  children,
}: {
  meta: TenantMeta;
  nav?: NavItem[];
  currentPath?: string;
  overlayHero?: boolean;
  hideFloatingWhatsApp?: boolean;
  hideHeader?: boolean;
  hideFooter?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const resolvedPath = currentPath ?? pathname ?? "/";
  const homeHref = getTenantBasePath(meta) || "/";
  const isHeroOverlay =
    overlayHero ?? (resolvedPath === "/" || resolvedPath === homeHref);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#191613] antialiased">
      <AtelierScrollThread />
      {!hideHeader && (
        <TenantSiteHeader
          meta={meta}
          nav={nav}
          currentPath={currentPath}
          overlayHero={isHeroOverlay}
        />
      )}
      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>
      {!hideFooter && <TenantSiteFooter meta={meta} />}
    </div>
  );
}
