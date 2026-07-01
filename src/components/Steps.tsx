"use client";

import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    number: "01",
    title: "Da el primer paso",
    description:
      "Déjanos tus datos y agenda una llamada con uno de nuestros gerentes. Así comienza tu camino hacia una carrera con propósito y libertad.",
  },
  {
    number: "02",
    title: "Conéctate y avanza",
    description:
      "Si calificas, iniciarás tu proceso de formación con el respaldo de nuestro equipo. Te guiaremos paso a paso para que comiences con seguridad y enfoque.",
  },
  {
    number: "03",
    title: "Desarrolla y crece",
    description:
      "Adquiere habilidades reales, gana experiencia desde el primer día y comienza a generar resultados con el apoyo constante de líderes que creen en tu potencial.",
  },
];

export function Steps() {
  return (
    <section className="bg-navy-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            tag="Cómo empezar"
            title="Tu camino. Tu momento. Tu oportunidad."
            description="Solo necesitas 3 pasos para comenzar tu nueva carrera."
            light
          />
        </AnimatedSection>

        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div className="absolute top-12 right-[17%] left-[17%] hidden h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent md:block" />

          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.15}>
              <div className="relative text-center">
                <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-2xl border border-gold-500/20 bg-navy-900">
                  <span className="text-3xl font-bold text-gold-400">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-sm leading-relaxed text-white/60">
                  {step.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
