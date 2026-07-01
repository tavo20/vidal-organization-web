"use client";

import Link from "next/link";
import { GraduationCap, ArrowRight, CheckCircle } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

const features = [
  "Formación estructurada y práctica",
  "Mentoría constante de líderes",
  "Habilidades de liderazgo y ventas",
  "Desarrollo profesional continuo",
];

export function University() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <AnimatedSection>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-navy-900 to-navy-950 p-12 flex flex-col items-center justify-center text-center">
                <GraduationCap size={80} className="text-gold-400 mb-6" />
                <h3 className="text-3xl font-bold text-white">
                  Vidal University
                </h3>
                <p className="mt-2 text-white/60">
                  Tu plataforma de crecimiento
                </p>
              </div>
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-gold-500/20 -z-10" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div>
              <span className="inline-block text-sm font-semibold tracking-wider text-gold-600 uppercase">
                Formación
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Formamos parte de una visión distinta
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-navy-600">
                Aquí no solo trabajas: aprendes, evolucionas y te preparas para
                liderar. En Vidal University brindamos una formación
                estructurada, práctica y continua.
              </p>

              <ul className="mt-8 space-y-4">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-navy-700"
                  >
                    <CheckCircle
                      size={20}
                      className="shrink-0 text-gold-500"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/apply"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-8 py-4 font-semibold text-white transition-all hover:bg-navy-800 hover:shadow-lg"
              >
                Comienza tu formación
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
