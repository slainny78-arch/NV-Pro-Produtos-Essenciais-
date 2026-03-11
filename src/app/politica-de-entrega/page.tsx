"use client";
import React from 'react';
import Header from "@/components/Header";

export default function PoliticaEntregaPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h1 className="text-4xl font-bold font-heading text-[#111111] mb-8">Política de Entrega</h1>

                    <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-[#333333]/10 text-[#333333] leading-relaxed space-y-8">
                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Entrega Local (Joinville)</h2>
                            <ul className="list-disc pl-5 space-y-2">
                                <li><strong>Prazo:</strong> Até 3 dias úteis após a confirmação do pagamento, podendo ser entregue antes.</li>
                                <li><strong>Frete Grátis:</strong> Automático para compras acima de R$150,00.</li>
                                <li><strong>Exceções:</strong> Bairro Pirabeiraba não contempla regra de frete grátis automático. Confirme as taxas de entrega para bairros não listados contatando nosso atendimento.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Envio Nacional (Demais regiões do Brasil)</h2>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>O valor do frete e o prazo de entrega variam conforme o CEP de destino e a modalidade de envio selecionada no momento do checkout.</li>
                                <li>Os produtos são despachados após rigorosa conferência de qualidade e segurança (biossegurança).</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Rastreamento e Atualizações</h2>
                            <p>Após a finalização do pedido, você poderá acompanhar todo o processo — desde a separação até a entrega — de forma simples e direta pelo WhatsApp informado no checkout. Manteremos você informado(a) a cada etapa crítica do seu suprimento.</p>
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}
