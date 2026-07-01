"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";

export function Team() {
  return (
    <section className="bg-navy-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            tag="Nuestro equipo"
            title="Conoce a nuestro equipo de latinos ganadores"
            description="Historias reales de crecimiento, esfuerzo y éxito. Ellos empezaron como tú... y hoy inspiran a muchos."
          />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="relative mt-16 overflow-hidden rounded-3xl">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-gold-400/30 via-gold-500/10 to-gold-400/30 blur-sm" />
            <div className="relative overflow-hidden rounded-3xl border border-navy-100 bg-white">
              <Image
                src="/images/team.png"
                alt="Equipo de líderes de Vidal Organization"
                width={1200}
                height={600}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  Líderes con visión y propósito
                </h3>
                <p className="mt-2 max-w-2xl text-white/70">
                  Nuestro equipo directivo lidera con el ejemplo, combinando
                  experiencia, pasión y un compromiso genuino con el crecimiento
                  de cada persona en la organización.
                </p>
                <Link
                  href="/apply"
                  className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3 font-semibold text-navy-950 transition-all hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/25"
                >
                  Forma parte del equipo
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
