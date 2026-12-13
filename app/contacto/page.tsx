import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactStudioView } from "@/components/contact-studio-view";
import { BRAND_META } from "@/lib/brand-data";

export const metadata: Metadata = {
  title: "Contacto & Encargos — Zealebraacrochet",
  description:
    "Solicita bolsos y prendas tejidas a crochet en tu paleta de colores favorita. Entregas en Santiago de Cali y envíos a toda Colombia.",
};

export default function ContactoPage() {
  return (
    <Suspense fallback={null}>
      <ContactStudioView meta={BRAND_META} />
    </Suspense>
  );
}
