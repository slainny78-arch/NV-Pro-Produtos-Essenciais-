import { ShieldCheck, Zap, Headphones, Truck } from 'lucide-react';

export default function Features() {
    const cards = [
        {
            title: "Venda exclusiva",
            description: "Venda exclusiva para profissionais da beleza devidamente identificados.",
            icon: <ShieldCheck className="w-12 h-12 text-primary mb-6" />,
            bg: "bg-white",
            text: "text-[#111111]"
        },
        {
            title: "Reposição ágil",
            description: "Foco em itens essenciais para que seu atendimento nunca pare por falta de estoque.",
            icon: <Zap className="w-12 h-12 text-primary mb-6" />,
            bg: "bg-[#F9F7F5]",
            text: "text-[#111111]"
        },
        {
            title: "Atendimento PRO",
            description: "Suporte especializado via WhatsApp para Sanar dúvidas e agilizar pedidos.",
            icon: <Headphones className="w-12 h-12 text-primary mb-6" />,
            bg: "bg-white",
            text: "text-[#111111]"
        },
        {
            title: "Logística local",
            description: "Entrega expressa em Joinville e envios rápidos para outras regiões.",
            icon: <Truck className="w-12 h-12 text-primary mb-6" />,
            bg: "bg-[#F9F7F5]",
            text: "text-[#111111]"
        }
    ];

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#EEEEEE]">
            {cards.map((card, idx) => (
                <div key={idx} className={`${card.bg} ${card.text} flex flex-col items-center justify-center text-center p-16 border-b lg:border-b-0 lg:border-r border-[#EEEEEE] last:border-r-0 transition-all duration-300 hover:bg-primary/5 group`}>
                    <div className="group-hover:scale-110 transition-transform duration-300">
                        {card.icon}
                    </div>
                    <h3 className="text-sm font-black font-heading mb-4 uppercase tracking-widest">{card.title}</h3>
                    <p className="text-[#111111]/70 leading-relaxed text-xs font-medium max-w-xs mx-auto">{card.description}</p>
                </div>
            ))}
        </section>
    );
}
