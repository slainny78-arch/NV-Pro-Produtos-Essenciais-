"use client";
import React from 'react';
import Header from "@/components/Header";
import Link from 'next/link';

export default function SobrePage() {
    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h1 className="text-4xl font-bold font-heading text-[#111111] mb-8">Sobre a NV PRO</h1>

                    <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-[#333333]/10 text-[#333333] leading-relaxed space-y-8">
                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Produtos essenciais para profissionais da beleza</h2>
                            <p>A NV PRO é especializada em atender as necessidades reais do dia a dia de salões e profissionais da beleza, clínicas de estética, nail designers e lash designers.</p>
                            <p className="mt-4">Nosso portfólio é focado em produtos e suprimentos essenciais para o funcionamento profissional, sempre priorizando qualidade, praticidade e rendimento no uso diário.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Entrega expressa em Joinville e envio para todo o Brasil</h2>
                            <p>Nascemos para atender a região de Joinville com agilidade incomparável, oferecendo comodidade nas compras recorrentes e entrega em até 3 horas dentro de Joinville.</p>
                            <p className="mt-4">Para clientes de outras regiões, enviamos nossos itens essenciais para todo o Brasil com a mesma confiabilidade e cuidado no atendimento.</p>
                        </section>

                        <div className="pt-8 border-t border-[#333333]/10 flex flex-col sm:flex-row gap-4">
                            <Link href="/produtos" className="bg-[#111111] hover:bg-[#333333] text-white px-8 py-3 text-center rounded-sm font-bold transition-colors">
                                Ver produtos
                            </Link>
                            <Link href="/reposicao-rapida" className="bg-[#C60B12] hover:bg-[#C60B12]/90 text-white px-8 py-3 text-center rounded-sm font-bold transition-colors">
                                Reposição rápida
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
