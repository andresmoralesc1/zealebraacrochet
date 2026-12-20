import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog-view";
import { BRAND_META, BRAND_PRODUCTS } from "@/lib/brand-data";
import { loadLiveCatalog } from "@/lib/gato-catalog";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Catálogo — Zealebraacrochet",
  description:
    "Explora bolsos tote con granny squares, blusas caladas y accesorios tejidos a mano en algodón colombiano.",
};

export default async function CatalogoPage() {
  const { meta, products } = await loadLiveCatalog({
    subdomain: "zealebraacrochet",
    fallbackMeta: BRAND_META,
    fallbackProducts: BRAND_PRODUCTS,
    priceMultiplier: 1,
  });
  return <CatalogView meta={meta} products={products} />;
}
