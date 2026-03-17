import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const homeCategories = [
    {
        id: 'descartaveis',
        name: 'Descartáveis',
        image: '/cat-descartaveis.png',
        href: '/produtos?categoria=Descart%C3%A1veis'
    },
    {
        id: 'biosseguranca',
        name: 'Biossegurança',
        image: '/cat-biosseguranca.png',
        href: '/produtos?categoria=Biosseguran%C3%A7a'
    },
    {
        id: 'unhas-podologia',
        name: 'Unhas & Podologia',
        image: '/cat-manicure.png',
        href: '/produtos?categoria=Unhas%20%26%20Podologia'
    },
    {
        id: 'cabeleireiro',
        name: 'Cabeleireiro',
        image: '/cat-cabeleireiro.png',
        href: '/produtos?categoria=Cabeleireiro'
    },
    {
        id: 'estetica',
        name: 'Estética',
        image: '/cat-estetica.png',
        href: '/produtos?categoria=Est%C3%A9tica'
    },
    {
        id: 'lash-sobrancelhas',
        name: 'Lash & Sobrancelhas',
        image: '/cat-acessorios.png',
        href: '/produtos?categoria=Lash%20%26%20Sobrancelhas'
    }
];

export default function Categories() {
    return (
        <section id="categorias" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black font-heading text-[#111111] mb-4 tracking-tighter uppercase">
                        ENCONTRE OS ESSENCIAIS <br />
                        <span className="text-primary italic">DA SUA ROTINA PROFISSIONAL</span>
                    </h2>
                    <p className="text-[#111111]/60 font-medium max-w-2xl mx-auto">
                        Tudo organizado por categoria para você repor estoque com rapidez, praticidade e menos tempo perdido na busca.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-6">
                    {homeCategories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={cat.href}
                            className="group relative flex flex-col bg-white rounded-sm overflow-hidden border border-[#EEEEEE] hover:border-primary transition-all duration-300"
                        >
                            <div className="aspect-square relative overflow-hidden">
                                <Image
                                    src={cat.image}
                                    alt={cat.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors" />
                            </div>
                            <div className="p-4 bg-white text-center">
                                <h3 className="text-sm font-bold font-heading text-[#111111] uppercase tracking-tight group-hover:text-primary transition-colors">{cat.name}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
