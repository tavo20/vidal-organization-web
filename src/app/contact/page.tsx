import { ContactContent } from "./ContactContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto | Vidal Organization",
  description:
    "Contáctanos. Nuestro equipo está listo para ayudarte y brindarte la orientación que necesitas.",
};

export default function ContactPage() {
  return <ContactContent />;
}
