import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { BagProvider } from "@/components/bag-context";
import { BRAND_META } from "@/lib/brand-data";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#191511",
};

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zealebraacrochet — Tejido a Mano en Algodón Colombiano",
  description:
    "Prendas caladas, tote bags con granny squares y bolsos tejidos a mano en hilo 100% algodón colombiano desde Santiago de Cali.",
  openGraph: {
    title: "Zealebraacrochet — Tejido a Mano en Algodón Colombiano",
    description:
      "Prendas caladas, tote bags con granny squares y bolsos tejidos a mano en hilo 100% algodón colombiano desde Santiago de Cali.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={cn(
        playfairDisplay.variable,
        plusJakartaSans.variable,
        ibmPlexMono.variable
      )}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <BagProvider meta={BRAND_META}>{children}</BagProvider>
      </body>
    </html>
  );
}
