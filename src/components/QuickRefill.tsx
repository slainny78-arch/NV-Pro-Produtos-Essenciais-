import React from "react";

export default function QuickRefill() {
    const blocks = [
        {
            title: "Entrega expressa em Joinville",
            text: "Reposição rápida para profissionais que não podem parar o atendimento.",
            icon: (
                <svg className="w-10 h-10 text-accent mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
        },
        {
            title: "Pedido direto pelo WhatsApp",
            text: "Envie sua lista e receba os produtos no seu salão.",
            icon: (
                <svg className="w-10 h-10 text-accent mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            ),
        },
        {
            title: "Itens essenciais sempre disponíveis",
            text: "Descartáveis, biossegurança e acessórios profissionais.",
            icon: (
                <svg className="w-10 h-10 text-accent mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
            ),
        }
    ];

    return (
        <section className="bg-white text-[#111111] py-24 px-6 md:px-12 border-b border-gray-100">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 uppercase tracking-wider">
                        Reposição rápida para profissionais
                    </h2>
                    <p className="text-lg opacity-70 font-light max-w-2xl mx-auto">
                        Itens essenciais que não podem faltar na sua rotina.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-12 md:gap-8">
                    {blocks.map((block, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center group">
                            <div className="w-20 h-20 bg-[#F5F1ED] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {block.icon}
                            </div>
                            <h3 className="text-xl font-bold font-heading mb-3 uppercase tracking-wide">
                                {block.title}
                            </h3>
                            <p className="opacity-80 leading-relaxed max-w-sm">
                                {block.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
