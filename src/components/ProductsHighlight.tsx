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
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-heading text-[#111111] mb-4">Produtos em destaque</h2>
                    <p className="text-[#333333] max-w-2xl mx-auto">Itens essenciais para o dia a dia do profissional.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="bg-white border border-[#333333]/10 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col overflow-hidden relative">
                            {/* Product Image */}
                            <div className="h-64 border-b border-[#333333]/5 overflow-hidden">
                                <ProductImage
                                    src={product.image}
                                    placeholder={product.imagePlaceholder}
                                    alt={product.name}
                                />
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-lg font-bold font-heading text-[#111111] mb-2">{product.name}</h3>
                                <p className="text-xl font-medium text-[#333333] mb-6">{product.priceStr}</p>

                                <div className="mt-auto flex flex-col gap-3">
                                    <button
                                        onClick={() => handleAdd(product)}
                                        className="w-full inline-block text-center bg-[#C60B12] hover:bg-[#C60B12]/90 text-white py-3 rounded-sm font-medium transition-colors duration-300 relative overflow-hidden"
                                    >
                                        {addedItems[product.id] ? 'Adicionado!' : 'Adicionar ao carrinho'}
                                    </button>
                                    <Link
                                        href={product.href}
                                        className="w-full inline-block text-center border border-[#333333]/20 hover:border-[#111111] text-[#111111] py-3 rounded-sm font-medium transition-colors duration-300"
                                    >
                                        Ver produto
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
