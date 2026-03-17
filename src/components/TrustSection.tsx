import { ShieldCheck, CreditCard, MessageCircle, HelpCircle } from 'lucide-react';

export default function TrustSection() {
    const trustPoints = [
        {
            icon: <ShieldCheck className="w-8 h-8 text-primary" />,
            title: "COMPRA SEGURA",
            description: "Ambiente protegido para você comprar com mais tranquilidade do início ao fim."
        },
        {
            icon: <CreditCard className="w-8 h-8 text-primary" />,
            title: "PAGAMENTO FLEXÍVEL",
            description: "Pague via Pix ou cartão e escolha a forma mais prática para sua reposição."
        },
        {
            icon: <MessageCircle className="w-8 h-8 text-primary" />,
            title: "SUPORTE PROFISSIONAL",
            description: "Atendimento humanizado para ajudar você a comprar certo, sem perder tempo."
        },
        {
            icon: <HelpCircle className="w-8 h-8 text-primary" />,
            title: "DÚVIDAS TÉCNICAS?",
            description: "Nossa equipe está pronta para orientar sobre itens, uso e compra ideal para sua rotina."
        }
    ];

    return (
        <section className="py-24 bg-white border-t border-[#EEEEEE]">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {trustPoints.map((point, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className="mb-6 p-4 bg-[#F9F7F5] rounded-full group-hover:bg-primary/10 transition-colors duration-300">
                                {point.icon}
                            </div>
                            <h3 className="text-sm font-black font-heading text-[#111111] mb-2 uppercase tracking-widest">{point.title}</h3>
                            <p className="text-[#111111]/60 text-xs font-medium leading-relaxed max-w-[200px]">
                                {point.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
