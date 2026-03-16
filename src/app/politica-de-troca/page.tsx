"use client";
import React from 'react';
import Header from "@/components/Header";

export default function PoliticaTrocaPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h1 className="text-4xl font-bold font-heading text-[#111111] mb-8">Política de Troca e Devolução</h1>

                    <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-[#333333]/10 text-[#333333] leading-relaxed space-y-8">
                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Condições Gerais</h2>
                            <p>Nossa política visa manter a relação de confiança com nossos parceiros profissionais. As garantias são regidas pelo Código de Defesa do Consumidor, com adaptações para o modelo de fornecimento especializado.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Trocas por Defeito ou Avaria</h2>
                            <p>Caso identifique avarias no ato do recebimento (especialmente em itens de biossegurança cujo lacre seja essencial), entre em contato imediatamente com nossa central. No caso de defeitos de fabricação verificados posteriormente, acionaremos o suporte dos fabricantes respeitando a janela de 7 a 30 dias conforme a especificidade do material.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Itens de Descartáveis e Biossegurança</h2>
                            <p>Por exigência sanitária, a devolução de itens como luvas, toucas, máscaras e similares só será aceita se o lote apresentar recall ou defeito claro e, imprescindivelmente, não tiver sido utilizado nas operações diretas da clínica/salão.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Contato</h2>
                            <p>A solicitação de troca deve ser enviada diretamente pelo canal oficial do WhatsApp, informando o número do pedido (#ID) e imagens, quando cabível, para agilizar a triagem técnica.</p>
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}
