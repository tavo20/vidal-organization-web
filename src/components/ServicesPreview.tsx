"use client";

import Link from "next/link";
import { Heart, ShieldCheck, Gift, ArrowRight } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    icon: ShieldCheck,
    title: "Seguros de Vida",
    description:
      "Seguro de vida permanente y a término, programa de ventaja inicial y gastos finales. Protección real para tu familia.",
    features: [
      "Vida Permanente y a Término",
      "Programa de Ventaja Inicial",
      "Programa de Gastos Finales",
    ],
  },
  {
    icon: Heart,
    title: "Salud Suplementaria",
    description:
      "Apoyo económico ante situaciones de salud imprevistas. Hospitalización, cáncer y enfermedades críticas.",
    features: [
      "Compensación por Hospitalización",
      "Protección contra el Cáncer",
      "Enfermedades Críticas",
    ],
  },
  {
    icon: Gift,
    title: "Productos Sin Costo",
    description:
      "Beneficios pensados para cuidar a tu familia sin ningún costo: guía de testamento y kit de seguridad infantil.",
    features: [
      "Guía de Testamento",
      "Kit de Seguridad Infantil",
      "Orientación financiera",
    ],
  },
];

export function ServicesPreview() {
  return (
    <section className="bg-gradient-to-b from-white to-navy-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            tag="Nuestros servicios"
            title="Protección real para quienes más lo necesitan"
            description="Ofrecemos seguros de vida y salud suplementaria con procesos simples, lenguaje claro y opciones accesibles para todos."
          />
        </AnimatedSection>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 0.15}>
              <div className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-8 transition-all duration-300 hover:border-gold-300 hover:shadow-xl hover:shadow-gold-500/5">
                <div className="inline-flex rounded-xl bg-navy-900 p-3 self-start">
                  <service.icon size={28} className="text-gold-400" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy-900">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-navy-600">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-navy-700"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-gold-600 transition-colors hover:text-gold-500"
                  >
                    Más información
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
