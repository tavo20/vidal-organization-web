import { CTA } from "@/components/CTA";
import { ServicesContent } from "./ServicesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicios | Vidal Organization",
  description:
    "Seguros de vida, salud suplementaria y productos sin costo para proteger a tu familia. Soluciones accesibles y claras.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesContent />
      <CTA />
    </>
  );
}
