"use client";

import ProductImage from '@/components/ProductImage';
import { useCart } from '@/context/CartContext';
import { useState, useEffect } from 'react';

const products = [
    { id: 205, name: 'Luvas Nitrílicas Profissionais', price: 49.90, priceStr: 'R$ 49,90', placeholder: 'LN', image: '/produtos/marco-boni-luva-latex-preta-p.jpg', category: 'Biossegurança', isHighlight: true },
    { id: 206, name: 'Máscara Descartável Tripla', price: 19.90, priceStr: 'R$ 19,90', placeholder: 'MD', image: '/produtos/mascara-descartavel-com-elastico-tripla-camada.jpg.jpg', category: 'Biossegurança', isHighlight: true },
    { id: 219, name: 'Algodão Profissional 500g', price: 25.50, priceStr: 'R$ 25,50', placeholder: 'AQ', image: '/produtos/sussex-alogdao-quadradinhos-95g.jpg.jpg', category: 'Estética', isHighlight: false },
    { id: 221, name: 'Microbrush 100 un.', price: 14.90, priceStr: 'R$ 14,90', placeholder: 'MB', image: '/produtos/aplicador-gloss-descartavel-rosa-para-extensao-de-cilios-100un.jpg.jpg', category: 'Lash', isHighlight: false },
    { id: 201, name: 'Touca Descartável 100 un.', price: 12.90, priceStr: 'R$ 12,90', placeholder: 'TD', image: '/produtos/touca-plastica-descartatavel.jpg.jpg', category: 'Descartáveis', isHighlight: false },
    { id: 204, name: 'Bandeja Descartável', price: 39.90, priceStr: 'R$ 39,90', placeholder: 'BD', image: '/produtos/caixa-coletora-pequena.jpg.jpg', category: 'Descartáveis', isHighlight: true },
    { id: 223, name: 'Lençol Descartável com Elástico', price: 22.90, priceStr: 'R$ 22,90', placeholder: 'LD', image: '/produtos/lencol-descartavel-30g-com-elastico.jpg.jpg', category: 'Descartáveis', isHighlight: false },
    { id: 226, name: 'Álcool 70% 1L', price: 15.90, priceStr: 'R$ 15,90', placeholder: 'AL', image: '/produtos/frasco-multiuso-com-valvula-1000ml-santaclara.jpg.jpg', category: 'Biossegurança', isHighlight: false },
];

export default function QuickRefillProducts() {
    const { items, addItem } = useCart();
    const [mounted, setMounted] = useState(false);
    const [localQty, setLocalQty] = useState<Record<number, number>>({});
    const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});

    useEffect(() => {
        setMounted(true);
    }, []);

    const getLocalQty = (id: number) => localQty[id] || 1;

    const handleDecrease = (id: number) => {
        setLocalQty(prev => ({
            ...prev,
            [id]: Math.max(1, (prev[id] || 1) - 1)
        }));
    };

    const handleIncrease = (id: number) => {
        setLocalQty(prev => ({
            ...prev,
            [id]: (prev[id] || 1) + 1
        }));
    };

    const handleAddToCart = (product: any) => {
        const qtyToAdd = getLocalQty(product.id);
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            imagePlaceholder: product.placeholder,
            image: product.image,
            category: product.category,
            qty: qtyToAdd
        });

        // Show "Adicionado" feedback briefly
        setAddedIds(prev => ({ ...prev, [product.id]: true }));
        setTimeout(() => {
            setAddedIds(prev => ({ ...prev, [product.id]: false }));
        }, 2000);

        // Reset local quantity back to 1
        setLocalQty(prev => ({ ...prev, [product.id]: 1 }));
    };

    return (
        <section className="py-16 bg-[#F5F1ED]">
            <div className="container mx-auto px-6 max-w-7xl">
                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map(product => {
                        const qty = getLocalQty(product.id);
                        const isAdded = addedIds[product.id];
                        const inCartCount = mounted ? items.find(i => i.id === product.id)?.qty || 0 : 0;
                        const hasInCart = inCartCount > 0;

                        return (
                            <div
                                key={product.id}
                                className={`bg-white p-6 rounded-sm flex flex-col transition-all duration-300 relative
                                  ${hasInCart ? 'border-primary/50 shadow-md' : 'border border-[#333333]/10 shadow-sm hover:border-[#333333]/30'}
                                `}
                            >
                                {/* Visual Tag for essential items */}
                                {product.isHighlight && (
                                    <div className="absolute top-0 right-0 bg-[#333333] text-white text-[10px] uppercase font-bold px-3 py-1 rounded-bl-sm z-10 tracking-widest">
                                        {product.category}
                                    </div>
                                )}

                                <div className="flex gap-4 items-center border-b border-[#333333]/10 pb-5 mb-5 h-24">
                                    <div className={`w-20 h-20 shrink-0 rounded-sm overflow-hidden flex items-center justify-center
                                        ${product.isHighlight ? 'border border-[#111111]/20' : 'border border-[#333333]/10'}
                                    `}>
                                        <ProductImage
                                            src={product.image}
                                            placeholder={product.placeholder}
                                            alt={product.name}
                                        />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <h3 className="text-sm font-bold text-[#111111] leading-tight mb-2 pr-2 line-clamp-2">{product.name}</h3>
                                        <p className="text-base font-medium text-primary">{product.priceStr}</p>
                                    </div>
                                </div>

                                <div className="mt-auto flex flex-col gap-4">
                                    <div className="flex flex-col items-center">
                                        <span className="text-xs uppercase text-[#333333]/60 font-bold tracking-widest mb-2">Quantidade</span>
                                        <div className="flex items-center gap-4 bg-[#F5F1ED] p-1 rounded-sm border border-[#333333]/10 w-fulljustify-center">
                                            <button
                                                onClick={() => handleDecrease(product.id)}
                                                className="w-10 h-10 flex items-center justify-center rounded-sm bg-white font-bold text-xl text-[#111111] shadow-sm hover:bg-[#333333] hover:text-white transition-colors flex-1"
                                            >
                                                -
                                            </button>
                                            <span className="w-12 text-center font-bold text-xl text-[#111111]">{qty}</span>
                                            <button
                                                onClick={() => handleIncrease(product.id)}
                                                className="w-10 h-10 flex items-center justify-center rounded-sm bg-white font-bold text-xl text-[#111111] shadow-sm hover:bg-primary hover:text-white transition-colors flex-1"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleAddToCart(product)}
                                        disabled={isAdded}
                                        className={`w-full py-3 rounded-sm font-bold uppercase text-xs tracking-widest transition-all duration-300
                                            ${isAdded
                                                ? 'bg-green-100 text-green-700 border border-green-200'
                                                : 'bg-[#111111] text-white hover:bg-primary hover:scale-[1.02] shadow-sm'
                                            }
                                        `}
                                    >
                                        {isAdded ? '✔ Adicionado' : 'Adicionar ao pedido'}
                                    </button>

                                    {hasInCart && (
                                        <div className="text-center">
                                            <span className="text-[10px] font-semibold text-primary">{inCartCount} já no carrinho</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
