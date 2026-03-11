import Image from 'next/image';
import Link from 'next/link';

const trustCards = [
    {
        id: 1,
        title: 'Juliana - Nail Designer',
        text: '"Quando preciso repor materiais rápido, o NV PRO sempre resolve."',
        image: '/trust-juliana.png',
    },
    {
        id: 2,
        title: 'Biossegurança',
        text: '"Produtos essenciais que não podem faltar no atendimento."',
        image: '/cat-biosseguranca.png', // Reuse high-quality sterile image
    },
    {
        id: 3,
        title: 'Carla - Esteticista',
        text: '"Atendimento ótimo e compra garantida no esteticista."',
        image: '/trust-carla.png',
    }
];

export default function TrustSection() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#111111] mb-2 tracking-tight">
                        <span className="italic font-light">As virelus</span> essenciais em experto
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {trustCards.map((card) => (
                        <div key={card.id} className="group bg-[#F9F7F5] rounded-md overflow-hidden flex flex-col shadow-sm border border-[#333333]/5">
                            <div className="aspect-[3/2] relative overflow-hidden">
                                <Image
                                    src={card.image}
                                    alt={card.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-8 flex flex-col items-center text-center">
                                <h3 className="text-xl font-bold font-heading text-[#111111] mb-4">{card.title}</h3>
                                <p className="text-[#444444] text-sm leading-relaxed mb-8 font-light italic">
                                    {card.text}
                                </p>
                                <Link
                                    href="/produtos"
                                    className="px-8 py-2.5 bg-[#C60B12] text-white text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-[#111111] transition-colors"
                                >
                                    Comprar
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
