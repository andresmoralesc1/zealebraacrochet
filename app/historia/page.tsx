import type { Metadata } from "next";
import { AtelierStoryView } from "@/components/atelier-story-view";
import { BRAND_META } from "@/lib/brand-data";

export const metadata: Metadata = {
  title: "El Taller — Zealebraacrochet",
  description:
    "Conoce el proceso artesanal de tejido crochet en algodón colombiano desde nuestro taller en Santa Rita, Santiago de Cali.",
};

export default function HistoriaPage() {
  return <AtelierStoryView meta={BRAND_META} />;
}
