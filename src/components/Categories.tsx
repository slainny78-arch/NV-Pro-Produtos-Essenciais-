import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const homeCategories = [
    {
        id: 'manicure',
        name: 'Manicure & Pedicure',
        image: '/cat-manicure.png',
        href: '/produtos?categoria=Manicure'
    },
    {
        id: 'biosseguranca',
        name: 'Biossegurança',
        image: '/cat-biosseguranca.png',
        href: '/produtos?categoria=Biosseguran%C3%A7a'
    },
    {
        id: 'descartaveis',
        name: 'Descartáveis',
        image: '/cat-descartaveis.png',
        href: '/produtos?categoria=Descart%C3%A1veis'
    },
    {
        id: 'acessorios',
        name: 'Acessórios Profissionais',
        image: '/cat-acessorios.png',
        href: '/produtos'
    }
];

export default function Categories() {
    return (
        <section id="categorias" className="py-24 bg-[#F9F7F5]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#111111] mb-2 tracking-tight">
                        <span className="italic font-light">Rotorates siniles</span> em estadio e reydo
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {homeCategories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={cat.href}
                            className="group relative flex flex-col bg-white rounded-md overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                        >
                            <div className="aspect-[4/3] relative overflow-hidden">
                                <Image
                                    src={cat.image}
                                    alt={cat.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-6 flex items-center justify-between border-t border-[#F5F1ED]">
                                <h3 className="text-lg font-bold font-heading text-[#111111]">{cat.name}</h3>
                                <ChevronRight className="w-5 h-5 text-[#C60B12] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
