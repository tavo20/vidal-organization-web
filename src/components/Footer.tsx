import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.png"
                alt="Vidal Organization"
                width={180}
                height={45}
                className="h-9 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Protegemos a las familias trabajadoras mientras empoderamos a
              nuestros agentes para alcanzar sus sueños.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gold-400 uppercase">
              Navegación
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                { href: "/about", label: "Sobre Nosotros" },
                { href: "/services", label: "Servicios" },
                { href: "/contact", label: "Contacto" },
                { href: "/apply", label: "Carreras" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gold-400 uppercase">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                { href: "/privacy", label: "Política de Privacidad" },
                { href: "/terms", label: "Términos de Uso" },
                { href: "/cookies", label: "Cookies" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gold-400 uppercase">
              Contacto
            </h3>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-gold-400" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-sm text-white/60 transition-colors hover:text-gold-400"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-gold-400" />
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="text-sm text-white/60 transition-colors hover:text-gold-400"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold-400" />
                <span className="text-sm text-white/60">
                  {CONTACT.fullAddress}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Vidal Organization. Todos los
            derechos reservados. Agencia independiente afiliada a American Income
            Life Insurance Company, una subsidiaria de Globe Life Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
