"use client";

import {
  Briefcase,
  TrendingUp,
  Users,
  GraduationCap,
  CheckCircle,
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ApplyForm } from "@/components/ApplyForm";

const perks = [
  {
    icon: Briefcase,
    title: "Carrera con propósito",
    description: "Ayuda a familias reales mientras construyes tu futuro.",
  },
  {
    icon: TrendingUp,
    title: "Ingresos sin techo",
    description: "Tus resultados definen tu crecimiento financiero.",
  },
  {
    icon: Users,
    title: "Mentoría constante",
    description: "Líderes reales que te guían en cada paso del camino.",
  },
  {
    icon: GraduationCap,
    title: "Vidal University",
    description: "Formación profesional continua y estructurada.",
  },
];

const requirements = [
  "Visión y compromiso con el crecimiento personal",
  "Ganas de aprender y desarrollar nuevas habilidades",
  "Actitud positiva y disciplina",
  "No se requiere experiencia previa",
  "Disponibilidad para formación inicial",
];

export function ApplyContent() {
  return (
    <>
      <section className="relative bg-navy-950 pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-gold-500/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-gold-500/5 blur-3xl" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <span className="inline-block text-sm font-semibold tracking-wider text-gold-400 uppercase">
                Carreras
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Da el primer paso hacia tu{" "}
                <span className="bg-gradient-to-r from-gold-400 to-gold-300 bg-clip-text text-transparent">
                  nueva carrera
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
                En Vidal Organization, creemos en las personas con visión,
                disciplina y ganas de crecer. Si estás listo para transformar tu
                futuro, este es tu momento.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {perks.map((perk, i) => (
                <div
                  key={perk.title}
                  className="rounded-2xl border border-navy-100 bg-navy-50/50 p-6 text-center transition-all hover:border-gold-300 hover:shadow-lg"
                >
                  <div className="mx-auto inline-flex rounded-xl bg-gold-500/10 p-3">
                    <perk.icon size={28} className="text-gold-600" />
                  </div>
                  <h3 className="mt-4 font-bold text-navy-900">{perk.title}</h3>
                  <p className="mt-2 text-sm text-navy-600">
                    {perk.description}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-navy-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <AnimatedSection>
                <h2 className="text-2xl font-bold text-navy-900">
                  ¿Qué buscamos?
                </h2>
                <p className="mt-3 text-navy-600">
                  No necesitas experiencia previa. Lo que sí necesitas es
                  actitud, compromiso y ganas de crecer.
                </p>

                <ul className="mt-8 space-y-4">
                  {requirements.map((req) => (
                    <li key={req} className="flex items-start gap-3">
                      <CheckCircle
                        size={20}
                        className="mt-0.5 shrink-0 text-gold-500"
                      />
                      <span className="text-navy-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-3">
              <AnimatedSection delay={0.2}>
                <div className="rounded-2xl border border-navy-100 bg-white p-8 shadow-sm lg:p-10">
                  <h2 className="text-2xl font-bold text-navy-900">
                    Aplica ahora
                  </h2>
                  <p className="mt-2 text-navy-600">
                    Rellena el formulario y nuestro equipo se pondrá en contacto
                    contigo para guiarte paso a paso.
                  </p>
                  <div className="mt-8">
                    <ApplyForm />
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
