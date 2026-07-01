import { ApplyContent } from "./ApplyContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Únete | Vidal Organization",
  description:
    "Da el primer paso hacia tu nueva carrera. Únete a Vidal Organization y transforma tu futuro profesional.",
};

export default function ApplyPage() {
  return <ApplyContent />;
}
