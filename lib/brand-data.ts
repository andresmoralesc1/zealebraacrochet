import type { TenantMeta } from "@/components/tenant-layout";

export type ProductItem = {
  id: string;
  title: string;
  priceCents: number;
  slug: string;
  description?: string | null;
  category?: string | null;
  photos: { url: string }[];
};

export type YarnPaletteOption = {
  id: string;
  name: string;
  hex: string;
  secondaryHex: string;
  note: string;
};

export type ExtendedCrochetProduct = ProductItem & {
  stitchType: string;
  craftHours: string;
  material: string;
  collection: "Bolsos & Totes" | "Prendas Caladas" | "Accesorios";
  availability: string;
  defaultYarnColor: string;
  featured?: boolean;
};

export const YARN_PALETTE: YarnPaletteOption[] = [
  {
    id: "crudo",
    name: "Algodón Crudo",
    hex: "#EAE2D4",
    secondaryHex: "#C9BDA9",
    note: "Hilaza natural sin blanquear, fresca y atemporal.",
  },
  {
    id: "oliva",
    name: "Oliva Botánico",
    hex: "#61725B",
    secondaryHex: "#EAE2D4",
    note: "Inspirado en los cerros tutelares de Santiago de Cali.",
  },
  {
    id: "ocre",
    name: "Ocre Solar",
    hex: "#BA7F37",
    secondaryHex: "#3A2B20",
    note: "Calidez artesanal en algodón peinado de 4 cabos.",
  },
  {
    id: "indigo",
    name: "Índigo Pacífico",
    hex: "#395266",
    secondaryHex: "#EAE2D4",
    note: "Tinte profundo de contraste contemporáneo.",
  },
  {
    id: "cacao",
    name: "Cacao Tostado",
    hex: "#594132",
    secondaryHex: "#D9C9B4",
    note: "Cordón grueso de alta estructura para bolsos boho.",
  },
];

export const ATELIER_EDITORIAL_IMAGE =
  "/images/crochet_atelier_hands_1797084940463.jpg";

export const WOOL_TEXTURE_IVORY =
  "/images/wool_texture_ivory_1797105264699.jpg";

export const WOOL_TEXTURE_ESPRESSO =
  "/images/wool_texture_espresso_1797105263797.jpg";

export const BRAND_META: TenantMeta = {
  title: "Zealebraacrochet",
  description:
    "Prendas caladas, tote bags con granny squares y bolsos tejidos a mano en algodón 100% colombiano desde Santa Rita, Cali.",
  avatarUrl: "/images/crochet_tote_floral_1797084936373.jpg",
  whatsappPhone: "+573246181039",
  email: "zealebraacrochet@gatocolectivo.com",
  ciudad: "Santa Rita, Cali",
  subdomain: "zealebraacrochet",
  customDomain: "zealebraacrochet.local",
  briefAnswers: {
    instagram: "@zealebraacrochet",
    redes: {
      instagram: "@zealebraacrochet",
    },
    metodosPago: ["Nequi", "Daviplata", "Bancolombia", "Efectivo en Cali"],
  },
};

export const BRAND_PRODUCTS: ExtendedCrochetProduct[] = [
  {
    id: "zealebraacrochet-1",
    title: "Blusa Artesanal Calada en Hilo de Algodón",
    priceCents: 4500000,
    slug: "blusa-artesanal-calada-tejida-en-hilo-de-algodon",
    description:
      "Tejida punto a punto con motivos geométricos calados en hilaza de algodón peinado colombiano. Fresca, respirable y adaptable a tu medida.",
    category: "Prendas Caladas",
    collection: "Prendas Caladas",
    stitchType: "Punto calado floral",
    craftHours: "16 h de tejido",
    material: "100% algodón peinado",
    availability: "Disponible · Bajo medida",
    defaultYarnColor: "Algodón Crudo",
    featured: true,
    photos: [
      {
        url: "/images/crochet_blusa_calada_1797084933630.jpg",
      },
    ],
  },
  {
    id: "zealebraacrochet-2",
    title: "Tote Bag en Lona con Apliques Florales",
    priceCents: 4000000,
    slug: "tote-bag-en-lona-con-apliques-florales-en-crochet",
    description:
      "Nueve granny squares florales tejidos por separado en ocre, oliva y crudo, cosidos a mano sobre lona cruda de alto gramaje con forro interior.",
    category: "Bolsos & Totes",
    collection: "Bolsos & Totes",
    stitchType: "Granny squares florales",
    craftHours: "12 h de tejido",
    material: "Lona cruda + algodón",
    availability: "Entrega inmediata",
    defaultYarnColor: "Ocre Solar",
    featured: true,
    photos: [
      {
        url: "/images/crochet_tote_floral_1797084936373.jpg",
      },
    ],
  },
  {
    id: "zealebraacrochet-3",
    title: "Bolso Boho-Chic con Flecos Largos",
    priceCents: 5000000,
    slug: "bolso-boho-chic-con-flecos-largos-en-cordon-de-algodon",
    description:
      "Estructurado en cordón trenzado de algodón arena y cacao con solapa tejida, herraje bronce envejecido y flecos peinados a mano.",
    category: "Bolsos & Totes",
    collection: "Bolsos & Totes",
    stitchType: "Cordón trenzado + relieve",
    craftHours: "18 h de tejido",
    material: "Cordón de algodón 5mm",
    availability: "Disponible · Personalizable",
    defaultYarnColor: "Cacao Tostado",
    featured: true,
    photos: [
      {
        url: "/images/crochet_bolso_flecos_1797084935930.jpg",
      },
    ],
  },
  {
    id: "zealebraacrochet-4",
    title: "Cartera Crossbody Granny Índigo & Ocre",
    priceCents: 4800000,
    slug: "cartera-crossbody-granny-indigo-ocre",
    description:
      "Seis cuadros tradicionales ensamblados con costura invisible, botón tallado en madera natural y correa trenzada de algodón de doble cabo.",
    category: "Bolsos & Totes",
    collection: "Bolsos & Totes",
    stitchType: "Granny clásico ensamblado",
    craftHours: "14 h de tejido",
    material: "Algodón mercerizado + forro",
    availability: "Edición de taller",
    defaultYarnColor: "Índigo Pacífico",
    featured: true,
    photos: [
      {
        url: "/images/crochet_cartera_granny_1797084939273.jpg",
      },
    ],
  },
  {
    id: "zealebraacrochet-5",
    title: "Sombrero Bucket Calado en Algodón Crudo",
    priceCents: 3800000,
    slug: "sombrero-bucket-calado-algodon-crudo",
    description:
      "Tejido en corona ventilada con ojales calados y remate fino en hilo oliva botánico. Ligero, plegable y pensado para el sol de Cali.",
    category: "Accesorios",
    collection: "Accesorios",
    stitchType: "Vareta calada en espiral",
    craftHours: "7 h de tejido",
    material: "100% algodón peinado",
    availability: "Entrega inmediata",
    defaultYarnColor: "Algodón Crudo",
    featured: true,
    photos: [
      {
        url: "/images/crochet_bucket_crudo_1797084936580.jpg",
      },
    ],
  },
  {
    id: "zealebraacrochet-6",
    title: "Chaleco Calado en Algodón Oliva Botánico",
    priceCents: 4600000,
    slug: "chaleco-calado-algodon-oliva-botanico",
    description:
      "Prenda sin mangas de escote en V tejida en punto calado floral con ribetes contrastados en algodón crudo natural. Suave, fresco y ligero.",
    category: "Prendas Caladas",
    collection: "Prendas Caladas",
    stitchType: "Calado floral + ribete",
    craftHours: "15 h de tejido",
    material: "100% algodón peinado",
    availability: "Disponible · Tallas S–L",
    defaultYarnColor: "Oliva Botánico",
    featured: true,
    photos: [
      {
        url: "/images/crochet_chaleco_oliva_1797087331613.jpg",
      },
    ],
  },
];
