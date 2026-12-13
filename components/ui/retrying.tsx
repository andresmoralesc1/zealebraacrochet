"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { ArrowRight } from "lucide-react";

export type CrochetFabricStyle = "calado" | "cadena";

export type YarnColorway = {
  id: string;
  name: string;
  swatch: string;
  /** Natural cotton dye tint multiplied softly onto midtones in GLSL */
  dyeTintHex: string;
  /** Dye blend strength (0 = pure natural unbleached photography) */
  dyeStrength: number;
  /** Warm raking highlight tint as cursor glides across fibers */
  sheenHex: string;
};

const MACRO_CALADO_SRC = "/images/crochet_macro_calado_1797086143653.jpg";
const MACRO_CADENA_SRC = "/images/crochet_macro_cadena_1797086145947.jpg";

export const DEFAULT_YARN_COLORWAYS: YarnColorway[] = [
  {
    id: "crudo",
    name: "Algodón Crudo",
    swatch: "#EAE1D0",
    dyeTintHex: "#F5ECE0",
    dyeStrength: 0.08,
    sheenHex: "#FFF4DF",
  },
  {
    id: "oliva",
    name: "Oliva Botánico",
    swatch: "#6B8064",
    dyeTintHex: "#7A9472",
    dyeStrength: 0.62,
    sheenHex: "#E6EEDB",
  },
  {
    id: "ocre",
    name: "Ocre Solar",
    swatch: "#C68B3E",
    dyeTintHex: "#D49642",
    dyeStrength: 0.56,
    sheenHex: "#FFE6BC",
  },
  {
    id: "indigo",
    name: "Índigo Pacífico",
    swatch: "#3D5C75",
    dyeTintHex: "#4D7391",
    dyeStrength: 0.68,
    sheenHex: "#D6E6F2",
  },
  {
    id: "cacao",
    name: "Cacao Tostado",
    swatch: "#594132",
    dyeTintHex: "#7A5B47",
    dyeStrength: 0.66,
    sheenHex: "#EAD8C3",
  },
];

export interface GravitationalMeshHeroProps {
  eyebrow?: string;
  headline?: string;
  accentLine?: string;
  subtitle?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  colorways?: YarnColorway[];
}

// --- Main Hero Component (Macro Photographic Crochet Cloth + Interactive Relief Shader) ---
export const GravitationalMeshHero = ({
  eyebrow = "Santa Rita, Cali · Tejido a mano en algodón 100% colombiano",
  headline = "Puntadas lentas,",
  accentLine = "tejido contemporáneo.",
  subtitle = "Prendas caladas, tote bags con granny squares y bolsos tejidos uno a uno con aguja de crochet e hilaza de algodón peinado.",
  primaryCtaLabel = "Explorar catálogo",
  primaryCtaHref = "/catalogo",
  secondaryCtaLabel = "Conocer el taller",
  secondaryCtaHref = "/historia",
  colorways = DEFAULT_YARN_COLORWAYS,
}: GravitationalMeshHeroProps) => {
  const [activeYarnIdx, setActiveYarnIdx] = useState(0);
  const [fabricStyle, setFabricStyle] = useState<CrochetFabricStyle>("calado");
  const [shaderReady, setShaderReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const activeYarn = colorways[activeYarnIdx] ?? DEFAULT_YARN_COLORWAYS[0];

  const headlineChars = headline.split("");

  return (
    <section
      aria-label="Presentación Zealebraacrochet"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#191511] text-[#FCF9F4]"
    >
      {/* Instant photographic fallback while WebGL uploads high-res macro textures */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fabricStyle === "calado" ? MACRO_CALADO_SRC : MACRO_CADENA_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover brightness-[0.68] contrast-[1.04]"
      />

      {/* Interactive WebGL Photographic Cloth & Fiber Relief Shader */}
      <MacroCrochetClothCanvas
        yarn={activeYarn}
        fabricStyle={fabricStyle}
        onReady={() => setShaderReady(true)}
        visible={shaderReady}
      />

      {/* Measured editorial vignette: keeps real cotton stitches crisp around the frame while guaranteeing high contrast under typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 62% 58% at 50% 47%, rgba(18,14,11,0.74) 0%, rgba(18,14,11,0.44) 55%, rgba(18,14,11,0.22) 100%)",
        }}
      />

      {/* Top breathing spacer clearing the fixed adaptive header */}
      <div className="relative z-10 h-16 sm:h-24" />

      {/* Centered Editorial Focal Anchor */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 py-5 text-center sm:px-8 sm:py-12">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium tracking-[0.12em] text-[#EFE3D0] sm:text-[13px]"
        >
          {eyebrow}
        </motion.p>

        <h1
          aria-label={`${headline} ${accentLine}`}
          className="mx-auto mt-3 sm:mt-4 max-w-3xl font-display text-[clamp(2.15rem,5.8vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#FCF9F4] [text-wrap:balance]"
          style={{ textShadow: "0 4px 28px rgba(15, 11, 8, 0.45)" }}
        >
          <span className="block" aria-hidden="true">
            {headlineChars.map((char, i) => (
              <motion.span
                key={`h-${i}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: Math.min(i * 0.018 + 0.05, 0.38),
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="mt-1 block italic text-[#F3D8AD]"
          >
            {accentLine}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-4 sm:mt-5 max-w-xl text-[14.5px] leading-[1.62] text-[#EDE6DB] sm:text-base sm:leading-[1.68]"
          style={{ textShadow: "0 2px 18px rgba(15, 11, 8, 0.55)" }}
        >
          {subtitle}
        </motion.p>

        {/* Primary Focal CTA + Quiet Text Link */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:mt-9 sm:gap-6"
        >
          <Link
            href={primaryCtaHref}
            className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#FCF9F4] px-7 py-3 text-sm font-semibold text-[#171310] shadow-[0_12px_30px_-8px_rgba(0,0,0,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3D8AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D8AD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#191511] whitespace-nowrap shrink-0"
          >
            <span>{primaryCtaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <Link
            href={secondaryCtaHref}
            className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#FCF9F4]/65 pb-1 text-sm font-medium text-[#FCF9F4] transition-colors duration-200 hover:border-[#F3D8AD] hover:text-[#F3D8AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D8AD] whitespace-nowrap shrink-0"
          >
            <span>{secondaryCtaLabel}</span>
          </Link>
        </motion.div>
      </div>

      {/* Bottom Interactive Stitch & Dye Bar (compact on mobile so hero stays above the fold) */}
      <div className="relative z-10 border-t border-white/15 bg-[#15110E]/92">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2.5 px-4 py-3 lg:flex-row lg:gap-4 lg:px-8 lg:py-3.5">
          {/* Macro Fabric Weave Selector */}
          <div className="flex items-center justify-center gap-3">
            <span className="hidden text-xs text-[#C7BFB3] sm:inline">Textura real:</span>
            <div
              role="radiogroup"
              aria-label="Seleccionar tejido macro de crochet"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#201B16] p-1"
            >
              {(
                [
                  { id: "calado", label: "Calado Floral" },
                  { id: "cadena", label: "Punto Trenzado" },
                ] as const
              ).map((opt) => {
                const selected = fabricStyle === opt.id;
                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    onClick={() => setFabricStyle(opt.id)}
                    className={`relative min-h-[40px] sm:min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D8AD] ${
                      selected
                        ? "text-[#171310] font-semibold"
                        : "text-[#CFC7BB] hover:text-[#FCF9F4]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="hero-fabric-toggle-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 460, damping: 34 }
                        }
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#FCF9F4]"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Cotton Dye Colorway Swatches (compact circles on mobile, full labels on sm+) */}
          <div className="flex items-center justify-center gap-2">
            <span className="text-xs font-medium text-[#E4D6C1] sm:hidden">
              {activeYarn.name}
            </span>
            <div
              role="radiogroup"
              aria-label="Elegir tono de hilaza en el tejido interactivo"
              className="flex items-center justify-center gap-1 sm:gap-2"
            >
              {colorways.map((yarn, idx) => {
                const selected = idx === activeYarnIdx;
                return (
                  <motion.button
                    key={yarn.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={yarn.name}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                    onClick={() => setActiveYarnIdx(idx)}
                    className={`inline-flex h-11 w-11 sm:h-auto sm:w-auto sm:min-h-[38px] items-center justify-center gap-2 rounded-full border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D8AD] sm:px-3.5 sm:py-1.5 sm:text-xs sm:font-medium ${
                      selected
                        ? "border-[#F3D8AD] bg-[#2B241D] text-[#FCF9F4]"
                        : "border-white/15 bg-transparent text-[#CBC3B7] hover:border-white/35 hover:text-[#FCF9F4]"
                    }`}
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { scale: selected ? 1.18 : 1 }
                      }
                      transition={{ type: "spring", stiffness: 480, damping: 26 }}
                      className="h-4 w-4 sm:h-3 sm:w-3 rounded-full border border-white/30 shrink-0"
                      style={{ backgroundColor: yarn.swatch }}
                    />
                    <span className="hidden sm:inline">{yarn.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Photorealistic Interactive WebGL Crochet Cloth & Relief Shader ---
const MacroCrochetClothCanvas = ({
  yarn,
  fabricStyle,
  onReady,
  visible,
}: {
  yarn: YarnColorway;
  fabricStyle: CrochetFabricStyle;
  onReady: () => void;
  visible: boolean;
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  const targetStateRef = useRef({
    dyeTint: new THREE.Color(yarn.dyeTintHex),
    dyeStrength: yarn.dyeStrength,
    sheen: new THREE.Color(yarn.sheenHex),
    styleMix: fabricStyle === "cadena" ? 1.0 : 0.0,
  });

  useEffect(() => {
    targetStateRef.current.dyeTint.set(yarn.dyeTintHex);
    targetStateRef.current.dyeStrength = yarn.dyeStrength;
    targetStateRef.current.sheen.set(yarn.sheenHex);
  }, [yarn.dyeTintHex, yarn.dyeStrength, yarn.sheenHex]);

  useEffect(() => {
    targetStateRef.current.styleMix = fabricStyle === "cadena" ? 1.0 : 0.0;
  }, [fabricStyle]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Detect software WebGL (SwiftShader / llvmpipe / WARP) from GPU renderer string
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement("canvas");
        const gl =
          probeCanvas.getContext("webgl2") || probeCanvas.getContext("webgl");
        if (!gl) return true;
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      width / Math.max(height, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 3.6);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const isCoarseMobile =
      typeof window !== "undefined" &&
      (window.innerWidth < 768 ||
        window.matchMedia("(pointer: coarse)").matches);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio || 1, isCoarseMobile ? 1.25 : 2)
    );
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const maxAniso = Math.min(
      renderer.capabilities.getMaxAnisotropy() || 1,
      isCoarseMobile ? 4 : 8
    );
    const loader = new THREE.TextureLoader();

    let loadedCount = 0;
    const markLoaded = () => {
      loadedCount += 1;
      if (loadedCount >= 2) {
        onReadyRef.current();
      }
    };

    const configureTex = (tex: THREE.Texture) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.MirroredRepeatWrapping;
      tex.wrapT = THREE.MirroredRepeatWrapping;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = maxAniso;
      markLoaded();
    };

    const texCalado = loader.load(MACRO_CALADO_SRC, configureTex);
    const texCadena = loader.load(MACRO_CADENA_SRC, configureTex);

    // Lighter mesh on mobile touchscreens to preserve battery & 60fps scrolling
    const geometry = new THREE.PlaneGeometry(
      1,
      1,
      isCoarseMobile ? 48 : 112,
      isCoarseMobile ? 32 : 72
    );

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexCalado: { value: texCalado },
        uTexCadena: { value: texCadena },
        uStyleMix: { value: targetStateRef.current.styleMix },
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uVelocity: { value: new THREE.Vector2(0, 0) },
        uHover: { value: 0 },
        uViewportAspect: { value: width / Math.max(height, 1) },
        uImageAspect: { value: 16 / 9 },
        uDyeTint: { value: targetStateRef.current.dyeTint.clone() },
        uDyeStrength: { value: targetStateRef.current.dyeStrength },
        uSheenColor: { value: targetStateRef.current.sheen.clone() },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform vec2 uVelocity;
        uniform float uHover;
        uniform float uViewportAspect;

        varying vec2 vUv;
        varying float vWave;
        varying float vHoverMask;
        varying vec2 vClothSlope;

        void main() {
          vUv = uv;
          vec3 pos = position;

          // Wide, gentle Gaussian cushion so fabric moves softly without harsh warping
          vec2 delta = uv - uMouse;
          vec2 deltaAspect = vec2(delta.x * uViewportAspect, delta.y);
          float dist = length(deltaAspect);
          float influence = exp(-dist * dist * 2.4) * uHover;

          // Slow, whisper-soft breathing tapestry motion
          float driftA = sin(uv.x * 3.0 + uTime * 0.36) * cos(uv.y * 2.6 - uTime * 0.28) * 0.024;
          float driftB = sin((uv.x * 2.1 - uv.y * 2.4) + uTime * 0.24) * 0.012;

          float zLift = driftA + driftB + influence * 0.055;
          pos.z += zLift;

          // Soft cloth slope for gentle ambient fold shading
          float sx = cos(uv.x * 3.0 + uTime * 0.36) * 0.08 - delta.x * influence * 0.32;
          float sy = -sin(uv.y * 2.6 - uTime * 0.28) * 0.08 - delta.y * influence * 0.32;

          vWave = zLift;
          vHoverMask = influence;
          vClothSlope = vec2(sx, sy);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uTexCalado;
        uniform sampler2D uTexCadena;
        uniform float uStyleMix;
        uniform vec2 uMouse;
        uniform float uHover;
        uniform float uViewportAspect;
        uniform float uImageAspect;
        uniform vec3 uDyeTint;
        uniform float uDyeStrength;
        uniform vec3 uSheenColor;

        varying vec2 vUv;
        varying float vWave;
        varying float vHoverMask;
        varying vec2 vClothSlope;

        // CSS object-fit: cover UV calculation with gentle overscan
        vec2 getCoverUv(vec2 uv) {
          vec2 centered = (uv - 0.5) * 0.96;
          if (uViewportAspect > uImageAspect) {
            centered.y *= uImageAspect / uViewportAspect;
          } else {
            centered.x *= uViewportAspect / uImageAspect;
          }
          return centered + 0.5;
        }

        vec3 sampleFabric(vec2 uv) {
          vec3 cCalado = texture2D(uTexCalado, uv).rgb;
          vec3 cCadena = texture2D(uTexCadena, uv).rgb;
          return mix(cCalado, cCadena, uStyleMix);
        }

        float luma(vec3 c) {
          return dot(c, vec3(0.299, 0.587, 0.114));
        }

        void main() {
          vec2 baseUv = getCoverUv(vUv);

          // Ultra-subtle tactile tension & 2.5D depth parallax (no fisheye warp)
          vec2 fromMouse = vUv - uMouse;
          vec2 fromMouseAspect = vec2(fromMouse.x * uViewportAspect, fromMouse.y);
          float dist = length(fromMouseAspect);
          float softCushion = exp(-dist * dist * 2.2) * uHover;
          vec2 clothUv = baseUv - fromMouse * softCushion * 0.004;

          vec3 initialSample = sampleFabric(clothUv);
          float hCenter = luma(initialSample);
          vec2 viewShift = (uMouse - 0.5) * 0.0038;
          vec2 parallaxUv = clothUv + viewShift * (hCenter - 0.45);

          // Reconstruct subtle real fiber micro-normals from macro photography
          float eps = 0.0016;
          vec3 albedo = sampleFabric(parallaxUv);
          float hL = luma(sampleFabric(parallaxUv - vec2(eps, 0.0)));
          float hR = luma(sampleFabric(parallaxUv + vec2(eps, 0.0)));
          float hD = luma(sampleFabric(parallaxUv - vec2(0.0, eps)));
          float hU = luma(sampleFabric(parallaxUv + vec2(0.0, eps)));

          vec3 fiberNormal = normalize(vec3(
            (hL - hR) * 1.9 + vClothSlope.x * 0.25,
            (hD - hU) * 1.9 + vClothSlope.y * 0.25,
            1.0
          ));

          // Natural textile dye grading preserving highlights & fiber shadow depth
          float lum = luma(albedo);
          vec3 dyed = mix(albedo, albedo * uDyeTint * 1.24, uDyeStrength * smoothstep(0.08, 0.72, lum));
          vec3 baseCol = dyed * 0.80;

          // 1. Directional raking studio window light
          vec3 studioKeyDir = normalize(vec3(-0.48, 0.55, 0.68));
          float keyDiff = max(dot(fiberNormal, studioKeyDir), 0.0);

          // 2. Soft warm sunlight gliding subtly across the crochet stitches with the cursor
          vec3 cursorLightDir = normalize(vec3((uMouse.x - vUv.x) * uViewportAspect * 1.8, (uMouse.y - vUv.y) * 1.8, 0.62));
          float cursorSpot = exp(-dist * dist * 2.4) * (0.25 + 0.75 * uHover);
          float cursorDiff = max(dot(fiberNormal, cursorLightDir), 0.0);

          float crownMask = smoothstep(0.35, 0.88, lum);
          float sheen = pow(cursorDiff, 3.2) * cursorSpot * crownMask * 0.22;

          vec3 lit = baseCol * (0.78 + keyDiff * 0.34 + cursorDiff * cursorSpot * 0.18);
          lit += uSheenColor * sheen;
          lit *= (1.0 + vWave * 0.18);

          gl_FragColor = vec4(lit, 1.0);
        }
      `,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const fitPlaneToCamera = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();

      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const frustumHeight = 2 * Math.tan(vFovRad / 2) * camera.position.z;
      const frustumWidth = frustumHeight * aspect;

      // Overscan slightly by 1.08 so vertex waves never show black borders
      mesh.scale.set(frustumWidth * 1.08, frustumHeight * 1.08, 1);
      material.uniforms.uViewportAspect.value = aspect;
    };

    fitPlaneToCamera(width, height);

    const pointerTarget = new THREE.Vector2(0.5, 0.5);
    const pointerSmooth = new THREE.Vector2(0.5, 0.5);
    const pointerPrev = new THREE.Vector2(0.5, 0.5);
    const velocitySmooth = new THREE.Vector2(0, 0);
    let hoverTarget = 0.0;
    let hoverSmooth = 0.0;

    const handlePointerMove = (event: PointerEvent) => {
      // Avoid interfering with vertical finger scrolling on mobile touchscreens
      if (event.pointerType === "touch") return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = 1.0 - (event.clientY - rect.top) / rect.height;
      pointerTarget.set(
        THREE.MathUtils.clamp(nx, 0, 1),
        THREE.MathUtils.clamp(ny, 0, 1)
      );
      hoverTarget = 1.0;
    };

    const handlePointerLeave = () => {
      hoverTarget = 0.0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      width = Math.max(Math.floor(entry.contentRect.width), 1);
      height = Math.max(Math.floor(entry.contentRect.height), 1);
      renderer.setSize(width, height);
      fitPlaneToCamera(width, height);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let isDisposed = false;
    let isInViewport = true;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === "function") {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isDisposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (isDisposed || !isInViewport) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();
      const pointerDamp = 1 - Math.exp(-3.4 * delta);
      const gradeDamp = 1 - Math.exp(-4.5 * delta);

      pointerPrev.copy(pointerSmooth);
      pointerSmooth.lerp(pointerTarget, pointerDamp);

      hoverSmooth = THREE.MathUtils.damp(hoverSmooth, hoverTarget, 2.6, delta);

      material.uniforms.uTime.value = elapsed;
      material.uniforms.uMouse.value.copy(pointerSmooth);
      material.uniforms.uVelocity.value.set(0, 0);
      material.uniforms.uHover.value = hoverSmooth;

      material.uniforms.uStyleMix.value = THREE.MathUtils.damp(
        material.uniforms.uStyleMix.value,
        targetStateRef.current.styleMix,
        5.5,
        delta
      );
      material.uniforms.uDyeTint.value.lerp(
        targetStateRef.current.dyeTint,
        gradeDamp
      );
      material.uniforms.uDyeStrength.value = THREE.MathUtils.damp(
        material.uniforms.uDyeStrength.value,
        targetStateRef.current.dyeStrength,
        5.0,
        delta
      );
      material.uniforms.uSheenColor.value.lerp(
        targetStateRef.current.sheen,
        gradeDamp
      );

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    // Pause WebGL loop when the hero scrolls off-screen to save mobile battery & GPU
    const visibilityObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const visibleNow = entries[0]?.isIntersecting ?? true;
              if (visibleNow === isInViewport) return;
              isInViewport = visibleNow;
              if (isInViewport && !isDisposed) {
                clock.getDelta();
                tick();
              } else {
                window.cancelAnimationFrame(frameId);
                window.clearTimeout(frameId);
              }
            },
            { threshold: 0.01 }
          )
        : null;
    visibilityObserver?.observe(container);

    tick();

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      visibilityObserver?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);

      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
      texCalado.dispose();
      texCadena.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute inset-0 z-[1] transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
};
