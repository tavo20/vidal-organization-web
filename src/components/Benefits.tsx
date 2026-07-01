"use client";

import { Rocket, BookOpen, Target } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";

const benefits = [
  {
    icon: Rocket,
    title: "Construye tu propio camino profesional",
    description:
      "No hay techos. No hay límites. Solo metas que se expanden a medida que tú creces. Aquí, tus resultados hablan por ti.",
  },
  {
    icon: BookOpen,
    title: "Aprende de los que ya están logrando resultados",
    description:
      "Mentores reales, formación constante y un entorno donde siempre estás aprendiendo algo nuevo. Evoluciona con cada paso.",
  },
  {
    icon: Target,
    title: "Convierte la disciplina en tu superpoder",
    description:
      "Cuando combinas enfoque con constancia, lo extraordinario se vuelve parte de tu rutina. Tu mejor versión empieza con acción.",
  },
];

export function Benefits() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            tag="Tu crecimiento"
            title="Descubre hasta dónde puedes llegar"
            description="Aquí encontrarás las herramientas para construir una vida con propósito, ingresos reales y crecimiento personal."
          />
        </AnimatedSection>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {benefits.map((benefit, i) => (
            <AnimatedSection key={benefit.title} delay={i * 0.15}>
              <div className="group rounded-2xl border border-navy-100 bg-navy-50/50 p-8 transition-all duration-300 hover:border-gold-300 hover:shadow-lg hover:shadow-gold-500/5">
                <div className="inline-flex rounded-xl bg-gold-500/10 p-3">
                  <benefit.icon size={28} className="text-gold-600" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy-900">
                  {benefit.title}
                </h3>
                <p className="mt-3 leading-relaxed text-navy-600">
                  {benefit.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
