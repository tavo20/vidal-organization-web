"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Heart,
  Gift,
  ArrowRight,
  CheckCircle,
  Shield,
  FileText,
  Zap,
  Flower2,
  HeartPulse,
  Activity,
  Siren,
  ScrollText,
  Baby,
  Sparkles,
  Users,
  Clock,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CONTACT } from "@/lib/constants";

interface Product {
  name: string;
  detail: string;
  icon: LucideIcon;
}

interface ServiceCategory {
  id: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  description: string;
  color: string;
  gradient: string;
  products: Product[];
}

const serviceCategories: ServiceCategory[] = [
  {
    id: "vida",
    icon: ShieldCheck,
    title: "Seguros de Vida",
    tagline: "Protección para los que más amas",
    description:
      "Asegura el bienestar de tus seres queridos con nuestras soluciones de vida a corto y largo plazo. Planes diseñados para cada etapa de tu vida familiar.",
    color: "text-blue-400",
    gradient: "from-blue-500/20 to-navy-900",
    products: [
      {
        name: "Seguro de Vida Permanente y a Término",
        detail:
          "Protección flexible que se adapta a cada etapa de tu vida. Cobertura permanente que construye valor en efectivo, o protección a término con primas accesibles.",
        icon: Shield,
      },
      {
        name: "Guía para Crear tu Testamento y Última Voluntad",
        detail:
          "Un paso esencial en la protección financiera de tu familia. Te guiamos en el proceso para asegurar que tus deseos sean respetados.",
        icon: FileText,
      },
      {
        name: "Programa de Ventaja Inicial",
        detail:
          "Inicia la protección de tu familia desde el primer momento. Diseñado para nuevos asegurados que buscan cobertura inmediata con beneficios crecientes.",
        icon: Zap,
      },
      {
        name: "Programa de Gastos Finales",
        detail:
          "Tranquilidad para tu familia en los momentos más difíciles. Cubre gastos funerarios y deudas pendientes para que tu familia no cargue con esa responsabilidad.",
        icon: Flower2,
      },
    ],
  },
  {
    id: "salud",
    icon: Heart,
    title: "Salud Suplementaria",
    tagline: "Respaldo cuando más lo necesitas",
    description:
      "Apoyo económico ante situaciones de salud imprevistas que complementa tu seguro médico. Porque la salud no espera y los gastos tampoco.",
    color: "text-rose-400",
    gradient: "from-rose-500/20 to-navy-900",
    products: [
      {
        name: "Serie de Pólizas A71000",
        detail:
          "Cobertura integral para necesidades de salud diversas. Un paquete completo que se adapta a distintos perfiles y necesidades familiares.",
        icon: HeartPulse,
      },
      {
        name: "Compensación por Hospitalización (H34000)",
        detail:
          "Apoyo financiero directo durante hospitalizaciones inesperadas. Recibe pagos diarios para cubrir gastos médicos, comida y transporte de tu familia.",
        icon: Activity,
      },
      {
        name: "Protección contra el Cáncer",
        detail:
          "Series CNM, C10000 y C20000 diseñadas para cubrir gastos relacionados al tratamiento. Desde diagnóstico hasta recuperación, te respaldamos en cada paso.",
        icon: Siren,
      },
      {
        name: "Cobertura por Enfermedades Críticas",
        detail:
          "Respaldo económico ante diagnósticos de enfermedades graves como infarto, derrame cerebral o trasplante de órganos. Un pago directo cuando más lo necesitas.",
        icon: ShieldCheck,
      },
    ],
  },
  {
    id: "gratis",
    icon: Gift,
    title: "Productos Sin Costo",
    tagline: "Beneficios gratuitos para tu familia",
    description:
      "Beneficios pensados para cuidar a tu familia sin ningún costo. Porque creemos que la protección básica es un derecho, no un privilegio.",
    color: "text-emerald-400",
    gradient: "from-emerald-500/20 to-navy-900",
    products: [
      {
        name: "Guía para Crear tu Testamento y Última Voluntad",
        detail:
          "Un paso esencial en la protección financiera de tu familia. Herramienta gratuita que te acompaña en un proceso que todos deberíamos completar.",
        icon: ScrollText,
      },
      {
        name: "Kit de Seguridad Infantil Child Safe",
        detail:
          "Herramienta preventiva para el bienestar de tus hijos. Incluye recursos de identificación y seguridad para mantener protegidos a los más pequeños.",
        icon: Baby,
      },
    ],
  },
];

const stats = [
  { icon: Users, value: "1,000+", label: "Familias protegidas" },
  { icon: Shield, value: "7+", label: "Estados cubiertos" },
  { icon: Clock, value: "19+", label: "Años de experiencia" },
  { icon: Sparkles, value: "100%", label: "Compromiso" },
];

export function ServicesContent() {
  const [activeTab, setActiveTab] = useState("vida");
  const activeCategory = serviceCategories.find((c) => c.id === activeTab)!;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gold-500/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-3xl" />
          <div className="absolute top-0 right-0 h-[300px] w-[300px] rounded-full bg-rose-500/5 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/20 bg-gold-500/10 px-4 py-2 text-sm font-medium text-gold-300">
                <Sparkles size={14} />
                Nuestros Servicios
              </span>
              <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
                La protección que las familias{" "}
                <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400 bg-clip-text text-transparent">
                  merecen
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/50">
                Soluciones financieras y de protección que se adaptan a cada
                etapa de la vida. Procesos simples, lenguaje claro y opciones
                accesibles para todos.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/5 bg-white/5 p-5 text-center backdrop-blur-sm"
                >
                  <stat.icon
                    size={22}
                    className="mx-auto text-gold-400"
                  />
                  <div className="mt-2 text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-white/40">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Tabs de categorías */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex justify-center">
              <div className="inline-flex rounded-2xl border border-navy-100 bg-navy-50/50 p-1.5">
                {serviceCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveTab(category.id)}
                    className={`relative flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all sm:px-8 ${
                      activeTab === category.id
                        ? "bg-navy-900 text-white shadow-lg"
                        : "text-navy-500 hover:text-navy-900"
                    }`}
                  >
                    <category.icon size={18} />
                    <span className="hidden sm:inline">{category.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-16"
            >
              {/* Category header */}
              <div className="mx-auto mb-16 max-w-3xl text-center">
                <div
                  className={`mx-auto inline-flex rounded-2xl bg-gradient-to-br ${activeCategory.gradient} p-4`}
                >
                  <activeCategory.icon
                    size={36}
                    className={activeCategory.color}
                  />
                </div>
                <h2 className="mt-6 text-3xl font-bold text-navy-900 sm:text-4xl">
                  {activeCategory.title}
                </h2>
                <p className="mt-1 text-lg font-medium text-gold-600">
                  {activeCategory.tagline}
                </p>
                <p className="mx-auto mt-4 max-w-xl text-navy-600">
                  {activeCategory.description}
                </p>
              </div>

              {/* Products grid */}
              <div className="grid gap-6 md:grid-cols-2">
                {activeCategory.products.map((product, i) => (
                  <motion.div
                    key={product.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-8 transition-all duration-500 hover:border-gold-300 hover:shadow-2xl hover:shadow-gold-500/10"
                  >
                    <div className="absolute top-0 right-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-gold-500/5 to-transparent transition-transform duration-500 group-hover:scale-150" />

                    <div className="relative">
                      <div className="inline-flex rounded-xl border border-navy-100 bg-navy-50 p-3 transition-colors duration-300 group-hover:border-gold-200 group-hover:bg-gold-50">
                        <product.icon
                          size={24}
                          className="text-navy-400 transition-colors duration-300 group-hover:text-gold-600"
                        />
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-navy-900">
                        {product.name}
                      </h3>

                      <p className="mt-3 leading-relaxed text-navy-500">
                        {product.detail}
                      </p>

                      <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-gold-600 opacity-0 transition-all duration-300 group-hover:opacity-100">
                        <span>Más información</span>
                        <ArrowRight
                          size={14}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Proceso visual */}
      <section className="bg-navy-950 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <span className="text-sm font-semibold tracking-wider text-gold-400 uppercase">
                Proceso simple
              </span>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                ¿Cómo proteger a tu familia?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/50">
                En solo 3 pasos puedes asegurar la tranquilidad financiera de
                los que más quieres.
              </p>
            </div>
          </AnimatedSection>

          <div className="relative mt-16 grid gap-8 md:grid-cols-3">
            <div className="absolute top-16 right-[17%] left-[17%] hidden h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent md:block" />

            {[
              {
                step: "01",
                title: "Contáctanos",
                description:
                  "Llena un breve formulario o llámanos. Un asesor certificado te contactará sin compromiso.",
                icon: Phone,
              },
              {
                step: "02",
                title: "Evaluación personalizada",
                description:
                  "Analizamos tus necesidades y presupuesto para recomendarte la mejor cobertura para tu familia.",
                icon: CheckCircle,
              },
              {
                step: "03",
                title: "Protección activa",
                description:
                  "Activamos tu póliza rápidamente. Tu familia queda protegida desde el primer día.",
                icon: ShieldCheck,
              },
            ].map((item, i) => (
              <AnimatedSection key={item.step} delay={i * 0.15}>
                <div className="relative text-center">
                  <div className="relative z-10 mx-auto flex h-28 w-28 flex-col items-center justify-center rounded-3xl border border-gold-500/20 bg-gradient-to-br from-navy-900 to-navy-800 shadow-xl shadow-navy-950/50">
                    <item.icon size={28} className="text-gold-400" />
                    <span className="mt-1 text-xs font-bold text-gold-400/60">
                      PASO {item.step}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs leading-relaxed text-white/50">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Banner de confianza */}
      <section className="relative overflow-hidden bg-gradient-to-r from-navy-900 via-navy-950 to-navy-900 py-20">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-col items-center gap-10 text-center lg:flex-row lg:text-left">
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  ¿Listo para proteger a{" "}
                  <span className="bg-gradient-to-r from-gold-400 to-gold-300 bg-clip-text text-transparent">
                    tu familia
                  </span>
                  ?
                </h2>
                <p className="mt-4 max-w-xl text-lg text-white/50">
                  No esperes a que sea tarde. Nuestro equipo te guiará para
                  encontrar la cobertura ideal según tus necesidades y
                  presupuesto.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-10 py-4 text-base font-semibold text-navy-950 transition-all hover:bg-gold-400 hover:shadow-xl hover:shadow-gold-500/25"
                >
                  ¡Quiero proteger a mi familia!
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-8 py-4 text-base font-semibold text-white transition-all hover:border-white/40 hover:bg-white/5"
                >
                  <Phone size={18} />
                  Llamar ahora
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
