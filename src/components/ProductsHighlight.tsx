"use client";

import ProductImage from '@/components/ProductImage';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

const products = [
    {
        id: 205,
        name: 'Luvas Nitrílicas Profissionais',
        price: 49.90,
        priceStr: 'R$ 49,90',
        imagePlaceholder: 'LN',
        image: '/produtos/marco-boni-luva-latex-preta-p.jpg',
        href: '/produto/205'
    },
    {
        id: 219,
        name: 'Algodão Profissional Quadrado',
        price: 25.50,
        priceStr: 'R$ 25,50',
        imagePlaceholder: 'AQ',
        image: '/produtos/sussex-alogdao-quadradinhos-95g.jpg.jpg',
        href: '/produto/219'
    },
    {
        id: 209,
        name: 'Alicate Profissional Inox',
        price: 89.90,
        priceStr: 'R$ 89,90',
        imagePlaceholder: 'AP',
        image: '/produtos/alicate-cuticula-mundial-profissional-inox-722.jpg.jpg',
        href: '/produto/209'
    }
];

export default function ProductsHighlight() {
    const { addItem } = useCart();
    const [addedItems, setAddedItems] = useState<{ [key: number]: boolean }>({});

    const handleAdd = (product: any) => {
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            imagePlaceholder: product.imagePlaceholder,
            image: product.image
        });

        setAddedItems(prev => ({ ...prev, [product.id]: true }));
        setTimeout(() => {
            setAddedItems(prev => ({ ...prev, [product.id]: false }));
        }, 2000);
    };

    return (
        <section className="py-24 bg-white border-t border-[#EEEEEE]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black font-heading text-[#111111] mb-4 tracking-tighter uppercase">
                            Destaques <span className="text-primary italic">da semana</span>
                        </h2>
                        <p className="text-[#111111]/60 font-medium max-w-xl">
                            Os itens mais procurados pelas profissionais para manter o estoque em dia.
                        </p>
                    </div>
                    <Link href="/produtos" className="text-sm font-bold uppercase tracking-widest text-[#111111] border-b-2 border-primary pb-1 hover:text-primary transition-colors">
                        Ver catálogo completo
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="group bg-white border border-[#EEEEEE] rounded-sm hover:border-primary transition-all duration-300 flex flex-col overflow-hidden relative">
                            {/* Product Image */}
                            <div className="aspect-square relative overflow-hidden bg-[#F9F7F5]">
                                <ProductImage
                                    src={product.image}
                                    placeholder={product.imagePlaceholder}
                                    alt={product.name}
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                            </div>

                            <div className="p-8 flex flex-col flex-grow text-center">
                                <h3 className="text-lg font-bold font-heading text-[#111111] mb-2 uppercase tracking-tight">{product.name}</h3>
                                <p className="text-2xl font-black text-primary mb-8">{product.priceStr}</p>

                                <div className="mt-auto flex flex-col gap-3">
                                    <button
                                        onClick={() => handleAdd(product)}
                                        className={`w-full py-4 rounded-sm font-black uppercase text-xs tracking-widest transition-all duration-300 relative overflow-hidden
                                            ${addedItems[product.id] 
                                                ? 'bg-green-600 text-white' 
                                                : 'bg-[#111111] text-white hover:bg-primary hover:text-[#111111]'
                                            }
                                        `}
                                    >
                                        {addedItems[product.id] ? '✔ Adicionado' : 'Adicionar ao carrinho'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
