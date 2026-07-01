import { Team } from "@/components/Team";
import { CTA } from "@/components/CTA";
import { AboutContent } from "./AboutContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Nosotros | Vidal Organization",
  description:
    "Conoce la historia de Vidal Organization. Desde 2006, protegiendo familias trabajadoras y empoderando agentes en más de 7 estados.",
};

export default function AboutPage() {
  return (
    <>
      <AboutContent />
      <Team />
      <CTA />
    </>
  );
}
