import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "Zealebraacrochet",
  "description": "Prendas caladas y bolsos tejidos a mano en hilo 100% algodón colombiano",
  "avatarUrl": "/media/vendors/zealebraacrochet/avatar.webp",
  "whatsappPhone": "+573246181039",
  "email": "zealebraacrochet@gatocolectivo.com",
  "ciudad": "Santa Rita, Cali",
  "subdomain": "zealebraacrochet",
  "customDomain": "zealebraacrochet.local",
  "briefAnswers": {
    "instagram": "@zealebraacrochet"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "zealebraacrochet-1",
    "title": "Blusa Artesanal Calada Tejida en Hilo de Algodón",
    "priceCents": 4500000,
    "slug": "blusa-artesanal-calada-tejida-en-hilo-de-algodon",
    "description": "Blusa Artesanal Calada Tejida en Hilo de Algodón — $45.000 COP",
    "category": "Slow Fashion & Tejidos en Crochet",
    "photos": [
      {
        "url": "/media/vendors/zealebraacrochet/blusa-crochet.webp"
      }
    ]
  },
  {
    "id": "zealebraacrochet-2",
    "title": "Tote Bag en Lona con Apliques Florales en Crochet",
    "priceCents": 4000000,
    "slug": "tote-bag-en-lona-con-apliques-florales-en-crochet",
    "description": "Tote Bag en Lona con Apliques Florales en Crochet — $40.000 COP",
    "category": "Slow Fashion & Tejidos en Crochet",
    "photos": [
      {
        "url": "/media/vendors/zealebraacrochet/bolso-flecos.webp"
      }
    ]
  },
  {
    "id": "zealebraacrochet-3",
    "title": "Bolso Boho-Chic con Flecos Largos en Cordón de Algodón",
    "priceCents": 5000000,
    "slug": "bolso-boho-chic-con-flecos-largos-en-cordon-de-algodon",
    "description": "Bolso Boho-Chic con Flecos Largos en Cordón de Algodón — $50.000 COP",
    "category": "Slow Fashion & Tejidos en Crochet",
    "photos": [
      {
        "url": "/media/vendors/zealebraacrochet/tote-bag-crochet.webp"
      }
    ]
  }
];
