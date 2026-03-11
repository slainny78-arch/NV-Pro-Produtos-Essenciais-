import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import TrustSection from "@/components/TrustSection";
import InstitutionalBanner from "@/components/InstitutionalBanner";
import FinalBlock from "@/components/FinalBlock";
import ProductsHighlight from "@/components/ProductsHighlight";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* 1. HERO PRINCIPAL */}
        <Hero />

        {/* 2. CATEGORIAS PRINCIPAIS */}
        <Categories />

        {/* 3. SEÇÃO DE CONFIANÇA / PROFISSIONAIS */}
        <TrustSection />

        {/* 4. BANNER INSTITUCIONAL */}
        <InstitutionalBanner />

        {/* 5. BLOCO FINAL */}
        <FinalBlock />

        {/* Keeping highlight for functionality (optional based on "mantter local") */}
        <ProductsHighlight />
      </main>
      <Footer />
    </>
  );
}
