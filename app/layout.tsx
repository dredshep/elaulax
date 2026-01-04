import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ElAulaX | Colectivo de Profesores Independientes",
  description:
    "Aprende con profesores reales. Cursos de Inglés, Español, Música, IA, Ventas y Marketing. Contacto directo, sin intermediarios.",
  keywords: [
    "cursos de inglés",
    "clases de español",
    "profesores particulares",
    "cursos online",
    "ElAulaX",
    "aprender inglés",
    "clases de música",
  ],
  openGraph: {
    title: "ElAulaX | Colectivo de Profesores Independientes",
    description:
      "Aprende con profesores reales. Cursos de Inglés, Español, Música, IA, Ventas y Marketing.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${dmSans.variable} antialiased`}>
        <Header />
        <main className="pt-16 lg:pt-20">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
