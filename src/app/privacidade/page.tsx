"use client";
import React from 'react';
import Header from "@/components/Header";

export default function PrivacidadePage() {
    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h1 className="text-4xl font-bold font-heading text-[#111111] mb-8">Política de Privacidade</h1>

                    <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-[#333333]/10 text-[#333333] leading-relaxed space-y-8">
                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Coleta de Dados</h2>
                            <p>Coletamos informações cruciais para a finalização do seu pedido e entrega: Nome Completo, Número do WhatsApp (para comunicação rápida) e Endereço/CEP logístico.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Uso da Informação</h2>
                            <p>A finalidade primária é a execução do pedido, processamento do despacho, suporte no tracking logístico e ocasionalmente informações cruciais sobre o suprimento do seu negócio. Não compartilhamos, vendemos ou alugamos seus dados com terceiros visando marketing cruzado não relacionado.</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-4">Armazenamento Local (Privacidade)</h2>
                            <p>Esta plataforma valoriza a celeridade. Em nossa versão atual, suas informações de carrinho e preferências logísticas ficam armazenadas localmente no seu dispositivo, minimizando a retenção de rastreamento longo até que você decida criar um perfil consolidado conosco.</p>
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}
