import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Vidal Organization | Globe Life",
  description:
    "Protegemos a las familias trabajadoras mientras empoderamos a nuestros agentes para alcanzar sus sueños. Seguros de vida y salud suplementaria.",
  keywords: [
    "Vidal Organization",
    "Globe Life",
    "seguros de vida",
    "salud suplementaria",
    "American Income Life",
    "oportunidad de carrera",
    "seguros Miami",
  ],
  openGraph: {
    title: "Vidal Organization | Globe Life",
    description:
      "Protegemos a las familias trabajadoras mientras empoderamos a nuestros agentes para alcanzar sus sueños.",
    url: "https://vidalorg.com",
    siteName: "Vidal Organization",
    locale: "es_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
