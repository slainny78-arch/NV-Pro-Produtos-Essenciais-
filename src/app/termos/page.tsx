"use client";
import React from 'react';
import Header from "@/components/Header";

export default function TermosPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h1 className="text-4xl font-bold font-heading text-[#111111] mb-8">Termos de Uso</h1>

                    <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-[#333333]/10 text-[#333333] leading-relaxed space-y-8">
                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Aceitação dos Termos</h2>
                            <p>Ao acessar e utilizar o site da NV PRO, você concorda com nossos Termos de Uso. Este site destina-se ao suporte de suprimentos com venda exclusiva para profissionais do setor da beleza.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Informações de Produto e Responsabilidade</h2>
                            <p>As informações descritas (incluindo imagens ilustrativas) visam refletir a aplicação profissional correta. É responsabilidade do profissional comprador verificar a aptidão dos produtos adquiridos (como equipamentos de biossegurança e descartáveis) para o seu caso de uso específico perante as normas sanitárias vigentes de seu estabelecimento.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Políticas de Venda para Profissionais</h2>
                            <p>Por tratar-se de uma plataforma voltada ao abastecimento profissional, reservamo-nos o direito de limitar as quantidades disponíveis ou alterar valores em função de políticas do distribuidor ou disponibilidade de estoque, mediante aviso no momento da validação do checkout.</p>
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}
