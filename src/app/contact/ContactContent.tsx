"use client";

import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT } from "@/lib/constants";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phoneRaw}`,
  },
  {
    icon: MapPin,
    label: "Oficina",
    value: CONTACT.fullAddress,
    href: `https://maps.google.com/?q=${encodeURIComponent(CONTACT.fullAddress)}`,
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lunes a Viernes, 9:00 AM - 6:00 PM",
    href: null,
  },
];

export function ContactContent() {
  return (
    <>
      <section className="relative bg-navy-950 pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-gold-500/5 blur-3xl" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <span className="inline-block text-sm font-semibold tracking-wider text-gold-400 uppercase">
                Contacto
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Estamos aquí para{" "}
                <span className="bg-gradient-to-r from-gold-400 to-gold-300 bg-clip-text text-transparent">
                  ayudarte
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
                Nuestro equipo está listo para brindarte la orientación que
                necesitas. No dudes en contactarnos.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <AnimatedSection>
                <h2 className="text-2xl font-bold text-navy-900">
                  Información de Contacto
                </h2>
                <p className="mt-3 text-navy-600">
                  Puedes comunicarte con nosotros por cualquiera de estos medios.
                </p>

                <div className="mt-8 space-y-6">
                  {contactInfo.map((info) => (
                    <div key={info.label} className="flex items-start gap-4">
                      <div className="shrink-0 rounded-xl bg-navy-900 p-3">
                        <info.icon size={20} className="text-gold-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-navy-500">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            target={
                              info.href.startsWith("https") ? "_blank" : undefined
                            }
                            rel={
                              info.href.startsWith("https")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="mt-0.5 font-medium text-navy-900 transition-colors hover:text-gold-600"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 font-medium text-navy-900">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 overflow-hidden rounded-2xl border border-navy-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.0!2d-80.1867!3d25.7617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDQ1JzQyLjEiTiA4MMKwMTEnMTIuMSJX!5e0!3m2!1ses!2sus!4v1"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de Vidal Organization en Miami"
                  />
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-3">
              <AnimatedSection delay={0.2}>
                <div className="rounded-2xl border border-navy-100 bg-navy-50/30 p-8 lg:p-10">
                  <h2 className="text-2xl font-bold text-navy-900">
                    Envíanos un mensaje
                  </h2>
                  <p className="mt-2 text-navy-600">
                    Completa el formulario y nos pondremos en contacto contigo.
                  </p>
                  <div className="mt-8">
                    <ContactForm />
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
