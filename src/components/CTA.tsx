"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 lg:py-32">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
        <AnimatedSection>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            ¿Estás listo para{" "}
            <span className="bg-gradient-to-r from-gold-400 to-gold-300 bg-clip-text text-transparent">
              dar el paso
            </span>
            ?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
            No esperes el momento perfecto. Créalo. Únete a Vidal Organization y
            transforma tu futuro profesional.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/apply"
              className="group inline-flex items-center gap-2 rounded-xl bg-gold-500 px-10 py-4 text-base font-semibold text-navy-950 transition-all hover:bg-gold-400 hover:shadow-xl hover:shadow-gold-500/25"
            >
              Comienza Ahora
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-10 py-4 text-base font-semibold text-white transition-all hover:border-white/40 hover:bg-white/5"
            >
              Contáctanos
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
