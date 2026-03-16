import type { Metadata } from "next";
import { Poppins, Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "NV PRO — Produtos Essenciais",
  description: "Venda exclusiva para profissionais da beleza. Reposição rápida e entrega expressa em Joinville.",
  openGraph: {
    title: "NV PRO — Produtos Essenciais",
    description: "Distribuição especializada para profissionais da beleza. Reposição rápida.",
    locale: "pt_BR",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${poppins.variable} ${montserrat.variable} antialiased flex flex-col min-h-screen`}
      >
        <CartProvider>
          <div className="flex-grow">
            {children}
          </div>
          <Footer />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  );
}
