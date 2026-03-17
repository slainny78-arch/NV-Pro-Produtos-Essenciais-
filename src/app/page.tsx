import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import QuickReorder from "@/components/QuickReorder";
import ProductsHighlight from "@/components/ProductsHighlight";
import Features from "@/components/Features";
import TrustSection from "@/components/TrustSection";
import InstitutionalBanner from "@/components/InstitutionalBanner";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* 1) HERO PRINCIPAL (Benefits Bar will be inside Header) */}
        <Hero />

        {/* 2) BLOCO DE CATEGORIAS PRINCIPAIS */}
        <Categories />

        {/* 3) BLOCO DE REPOSIÇÃO RÁPIDA (Strategic) */}
        <QuickReorder />

        {/* 4) BLOCO DE PRODUTOS EM DESTAQUE */}
        <ProductsHighlight />

        {/* 5) APOIO À ROTINA PROFISSIONAL (Social Proof) */}
        <InstitutionalBanner />

        {/* 6) BLOCO DE DIFERENCIAIS DA NV PRO */}
        <Features />

        {/* 6) BLOCO DE CONFIANÇA / APOIO */}
        <TrustSection />
      </main>
    </>
  );
}
