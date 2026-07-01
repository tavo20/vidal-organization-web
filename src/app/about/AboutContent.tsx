"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import {
  Shield,
  Users,
  Lightbulb,
  Heart,
  ArrowRight,
  MapPin,
  Calendar,
  Globe,
  Award,
  Target,
  Sparkles,
  TrendingUp,
  Flame,
  type LucideIcon,
} from "lucide-react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const timeline = [
  {
    year: "2006",
    title: "El comienzo",
    description:
      "Nace Vidal Organization en Miami, Florida, con la misión de proteger a las familias trabajadoras que más lo necesitan.",
  },
  {
    year: "2010",
    title: "Expansión regional",
    description:
      "Abrimos oficinas satélite y comenzamos a expandir nuestro alcance a nuevos estados, siempre fieles a nuestra comunidad latina.",
  },
  {
    year: "2016",
    title: "Liderazgo consolidado",
    description:
      "Nuestro equipo de líderes crece y se consolida. Lanzamos programas de mentoría y formación para agentes.",
  },
  {
    year: "2020",
    title: "Vidal University",
    description:
      "Creamos nuestra plataforma de formación continua para capacitar a la próxima generación de líderes en la industria.",
  },
  {
    year: "2024",
    title: "7+ estados",
    description:
      "Presencia en más de siete estados con cientos de agentes activos y miles de familias protegidas en todo el país.",
  },
];

const pillars: { icon: LucideIcon; title: string; description: string; gradient: string }[] = [
  {
    icon: Shield,
    title: "Protección",
    description:
      "Seguros de vida y salud suplementaria diseñados para brindar tranquilidad, respaldo y estabilidad financiera a miles de familias.",
    gradient: "from-blue-500/20 to-blue-600/5",
  },
  {
    icon: Users,
    title: "Empoderamiento",
    description:
      "Construimos carreras con propósito, basadas en el liderazgo, el aprendizaje constante y la libertad de crecer sin límites.",
    gradient: "from-gold-500/20 to-gold-600/5",
  },
  {
    icon: Lightbulb,
    title: "Innovación",
    description:
      "Sistemas de capacitación moderna, mentoría constante y una cultura de colaboración para transformar vidas desde la acción.",
    gradient: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    icon: Heart,
    title: "Humanidad",
    description:
      "La disciplina, la actitud y la visión importan más que la experiencia previa. Invertimos en cada persona que apuesta por su desarrollo.",
    gradient: "from-rose-500/20 to-rose-600/5",
  },
];

export function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 pt-32 pb-0 lg:pt-40">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-gold-500/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-3xl" />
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
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <AnimatedSection>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/20 bg-gold-500/10 px-4 py-2 text-sm font-medium text-gold-300">
                <Sparkles size={14} />
                Desde 2006
              </span>
              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Más que seguros.{" "}
                <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400 bg-clip-text text-transparent">
                  Somos un movimiento.
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/50">
                Protegemos a las familias trabajadoras mientras empoderamos a
                nuestros agentes para alcanzar sus sueños. Una visión. Una
                comunidad. Un propósito.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/apply"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-8 py-4 font-semibold text-navy-950 transition-all hover:bg-gold-400 hover:shadow-xl hover:shadow-gold-500/25"
                >
                  Únete al equipo
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all hover:border-white/40 hover:bg-white/5"
                >
                  Nuestros servicios
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-gold-500/20 to-gold-500/5 blur-2xl" />
                <Image
                  src="/images/team.png"
                  alt="Equipo Vidal Organization"
                  width={700}
                  height={500}
                  className="relative rounded-2xl object-cover"
                  priority
                />
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 mt-20">
          <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="grid grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
                {[
                  { icon: Calendar, value: 19, suffix: "+", label: "Años de experiencia" },
                  { icon: MapPin, value: 7, suffix: "+", label: "Estados" },
                  { icon: Users, value: 1000, suffix: "+", label: "Familias protegidas" },
                  { icon: Award, value: 100, suffix: "+", label: "Agentes activos" },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center gap-4 px-6 py-8">
                    <stat.icon size={24} className="shrink-0 text-gold-400" />
                    <div>
                      <div className="text-2xl font-bold text-white lg:text-3xl">
                        <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-xs text-white/40 lg:text-sm">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historia con texto */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-16 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <AnimatedSection>
                <span className="text-sm font-semibold tracking-wider text-gold-600 uppercase">
                  Nuestra Historia
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                  De una visión a un movimiento que transforma vidas
                </h2>
              </AnimatedSection>

              <AnimatedSection delay={0.15}>
                <div className="mt-8 space-y-5">
                  <p className="text-lg leading-relaxed text-navy-600">
                    <strong className="text-navy-900">Vidal Organization</strong>{" "}
                    es una agencia independiente afiliada a American Income Life
                    Insurance Company, una de las aseguradoras con mayor
                    trayectoria y reconocimiento en los Estados Unidos.
                  </p>
                  <p className="text-lg leading-relaxed text-navy-600">
                    Fundada en <strong className="text-navy-900">2006</strong>,
                    nuestra organización nació con un propósito claro: brindar
                    protección financiera a las familias trabajadoras y ofrecer
                    oportunidades reales de crecimiento a quienes desean
                    transformar su vida profesional.
                  </p>
                  <p className="text-lg leading-relaxed text-navy-600">
                    Con sede central en{" "}
                    <strong className="text-navy-900">Miami, Florida</strong>, y
                    oficinas satélite en más de siete estados del país, nuestro
                    alcance ha crecido sin perder de vista lo más importante: las
                    personas a las que servimos y el impacto que generamos en sus
                    vidas.
                  </p>
                  <p className="text-lg leading-relaxed text-navy-600">
                    Desde nuestros inicios, nos hemos dedicado a ayudar a
                    comunidades que tradicionalmente han sido desatendidas por el
                    sistema financiero. Entendemos las necesidades reales de la
                    gente trabajadora y nos comprometemos a entregarles
                    soluciones accesibles, claras y verdaderamente útiles.
                  </p>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-2">
              <AnimatedSection delay={0.2}>
                <div className="rounded-2xl border border-navy-100 bg-gradient-to-br from-navy-50 to-white p-8">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-navy-900 p-2.5">
                      <Globe size={20} className="text-gold-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-navy-500">Afiliados a</p>
                      <p className="font-bold text-navy-900">Globe Life Inc.</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    {[
                      { icon: MapPin, text: "1100 Brickell Bay Drive, Miami, FL" },
                      { icon: Calendar, text: "Fundada en 2006" },
                      { icon: Target, text: "American Income Life Insurance" },
                      { icon: Users, text: "Enfoque en comunidad latina" },
                    ].map((item) => (
                      <div key={item.text} className="flex items-start gap-3">
                        <item.icon
                          size={18}
                          className="mt-0.5 shrink-0 text-gold-500"
                        />
                        <span className="text-sm text-navy-600">{item.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-xl bg-navy-900 p-6 text-center">
                    <p className="text-xs font-medium tracking-wider text-gold-400 uppercase">
                      Tagline
                    </p>
                    <p className="mt-2 text-lg font-bold text-white">
                      Where Potential Meets Opportunity
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Misión dual */}
      <section className="relative overflow-hidden bg-navy-950 py-24 lg:py-32">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/8 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/20 bg-gold-500/10 px-4 py-2 text-sm font-medium text-gold-300">
                <Flame size={14} />
                Nuestra Misión
              </span>
              <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Una misión con{" "}
                <span className="bg-gradient-to-r from-gold-400 to-gold-300 bg-clip-text text-transparent">
                  doble impacto
                </span>
              </h2>
            </div>
          </AnimatedSection>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <AnimatedSection delay={0.1}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-10 transition-all duration-500 hover:border-gold-500/30">
                <div className="absolute top-0 right-0 h-40 w-40 translate-x-10 -translate-y-10 rounded-full bg-blue-500/10 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative">
                  <div className="inline-flex rounded-2xl bg-blue-500/10 p-4">
                    <Shield size={32} className="text-blue-400" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white">
                    Servimos y protegemos
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-white/50">
                    A miles de familias ofreciéndoles productos de seguro de vida
                    y salud suplementaria diseñados para brindar tranquilidad,
                    respaldo y estabilidad financiera. Porque el bienestar de las
                    familias merece atención hoy, no mañana.
                  </p>
                  <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gold-400">1,000+</div>
                      <div className="text-xs text-white/40">Familias</div>
                    </div>
                    <div className="h-8 w-px bg-white/10" />
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gold-400">3</div>
                      <div className="text-xs text-white/40">Líneas de producto</div>
                    </div>
                    <div className="h-8 w-px bg-white/10" />
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gold-400">$0</div>
                      <div className="text-xs text-white/40">Productos gratuitos</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-10 transition-all duration-500 hover:border-gold-500/30">
                <div className="absolute top-0 right-0 h-40 w-40 translate-x-10 -translate-y-10 rounded-full bg-gold-500/10 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative">
                  <div className="inline-flex rounded-2xl bg-gold-500/10 p-4">
                    <TrendingUp size={32} className="text-gold-400" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white">
                    Empoderamos agentes
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-white/50">
                    A construir una carrera con propósito, basada en el liderazgo,
                    el aprendizaje constante y la libertad de crecer sin límites.
                    Aquí, la disciplina y la visión son más importantes que la
                    experiencia previa.
                  </p>
                  <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gold-400">100+</div>
                      <div className="text-xs text-white/40">Agentes</div>
                    </div>
                    <div className="h-8 w-px bg-white/10" />
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gold-400">7+</div>
                      <div className="text-xs text-white/40">Estados</div>
                    </div>
                    <div className="h-8 w-px bg-white/10" />
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gold-400">∞</div>
                      <div className="text-xs text-white/40">Potencial</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <span className="text-sm font-semibold tracking-wider text-gold-600 uppercase">
                Nuestra trayectoria
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Un camino de crecimiento constante
              </h2>
            </div>
          </AnimatedSection>

          <div className="relative mt-16">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400 via-gold-500/50 to-transparent md:left-1/2" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <AnimatedSection key={item.year} delay={i * 0.1}>
                  <div
                    className={`relative flex flex-col gap-6 pl-12 md:flex-row md:gap-12 md:pl-0 ${
                      i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full border-2 border-gold-500 bg-white md:left-1/2 md:-translate-x-1/2" />

                    <div
                      className={`flex-1 ${
                        i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"
                      }`}
                    >
                      <motion.div
                        initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="rounded-2xl border border-navy-100 bg-navy-50/30 p-6 transition-all hover:border-gold-300 hover:shadow-lg"
                      >
                        <span className="inline-block rounded-lg bg-gold-500 px-3 py-1 text-sm font-bold text-navy-950">
                          {item.year}
                        </span>
                        <h3 className="mt-3 text-lg font-bold text-navy-900">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-navy-600">{item.description}</p>
                      </motion.div>
                    </div>

                    <div className="hidden flex-1 md:block" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pilares / Valores */}
      <section className="bg-navy-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <span className="text-sm font-semibold tracking-wider text-gold-600 uppercase">
                Nuestros Valores
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Los pilares que nos definen
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-navy-600">
                Estos valores guían cada decisión, cada interacción y cada paso
                que damos como organización.
              </p>
            </div>
          </AnimatedSection>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <AnimatedSection key={pillar.title} delay={i * 0.1}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-navy-100 bg-white p-8 transition-all duration-500 hover:border-gold-300 hover:shadow-xl hover:shadow-gold-500/5">
                  <div
                    className={`absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${pillar.gradient} transition-transform duration-500 group-hover:scale-[2]`}
                  />
                  <div className="relative">
                    <div className="inline-flex rounded-xl border border-navy-100 bg-navy-50 p-3 transition-all duration-300 group-hover:border-gold-200 group-hover:bg-gold-50">
                      <pillar.icon
                        size={28}
                        className="text-navy-400 transition-colors duration-300 group-hover:text-gold-600"
                      />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-navy-500">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
