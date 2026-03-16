import { ShieldCheck, CreditCard, MessageCircle, HelpCircle } from 'lucide-react';

export default function TrustSection() {
    const trustPoints = [
        {
            icon: <ShieldCheck className="w-8 h-8 text-primary" />,
            title: "Compra segura",
            description: "Plataforma protegida e ambiente seguro para suas transações."
        },
        {
            icon: <CreditCard className="w-8 h-8 text-primary" />,
            title: "Pagamento flexível",
            description: "Aceitamos Pix e cartões com parcelamento facilitado."
        },
        {
            icon: <MessageCircle className="w-8 h-8 text-primary" />,
            title: "Suporte Profissional",
            description: "Atendimento técnico humanizado via WhatsApp."
        },
        {
            icon: <HelpCircle className="w-8 h-8 text-primary" />,
            title: "Dúvidas técnicas?",
            description: "Estamos prontos para orientar sobre o uso de cada item."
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
