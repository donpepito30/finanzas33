import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://finanzasclarashoy.com"),
  title: {
    default: "Finanzas Claras Hoy - Educación Financiera, Inversión y Ahorro",
    template: "%s | Finanzas Claras Hoy",
  },
  description: "Descubre cómo hacer crecer tu dinero en 2026. Guías de inversión, ahorro, criptomonedas y finanzas personales. Contenido experto y actualizado para tomar mejores decisiones con tu dinero.",
  keywords: ["finanzas personales", "inversión", "ahorro", "fondos indexados", "ETFs", "criptomonedas", "educación financiera", "bolsa", "retorno inversión", "presupuesto"],
  authors: [{ name: "Carlos Mendoza" }],
  openGraph: {
    title: "Finanzas Claras Hoy - Tu guía de finanzas personales",
    description: "Educación financiera, inversión y ahorro. Contenido experto para tomar mejores decisiones con tu dinero.",
    siteName: "Finanzas Claras Hoy",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finanzas Claras Hoy - Tu guía de finanzas personales",
    description: "Educación financiera, inversión y ahorro. Contenido experto para tomar mejores decisiones con tu dinero.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased`}
        style={{ backgroundColor: '#F0F4F8' }}
      >
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
