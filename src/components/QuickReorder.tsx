"use client";

import ProductImage from '@/components/ProductImage';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useState, useEffect } from 'react';

const products = [
    { id: 205, name: 'Luvas Nitrílicas Profissionais', price: 49.90, priceStr: 'R$ 49,90', placeholder: 'LN', image: '/produtos/marco-boni-luva-latex-preta-p.jpg', category: 'Biossegurança', isHighlight: true },
    { id: 206, name: 'Máscara Descartável Tripla', price: 19.90, priceStr: 'R$ 19,90', placeholder: 'MD', image: '/produtos/mascara-descartavel-com-elastico-tripla-camada.jpg.jpg', category: 'Biossegurança', isHighlight: true },
    { id: 219, name: 'Algodão Profissional 500g', price: 25.50, priceStr: 'R$ 25,50', placeholder: 'AQ', image: '/produtos/algodao-sussex-quadrado-95g.jpg.jpg', category: 'Estética', isHighlight: false },
    { id: 221, name: 'Microbrush 100 un.', price: 14.90, priceStr: 'R$ 14,90', placeholder: 'MB', image: '/produtos/aplicador-gloss-descartavel-rosa-para-extensao-de-cilios-100un.jpg.jpg', category: 'Lash', isHighlight: false },
    { id: 201, name: 'Touca Descartável 100 un.', price: 12.90, priceStr: 'R$ 12,90', placeholder: 'TD', image: '/produtos/touca-plastica-descartatavel.jpg.jpg', category: 'Descartáveis', isHighlight: false },
    { id: 204, name: 'Bandeja Descartável', price: 39.90, priceStr: 'R$ 39,90', placeholder: 'BD', image: '/produtos/caixa-coletora-pequena.jpg.jpg', category: 'Descartáveis', isHighlight: true },
];

export default function QuickReorder() {
    const { items, addItem, totalItems, subtotal } = useCart();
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

    const handleWhatsApp = () => {
        if (items.length === 0) return;

        let message = "Pedido NV PRO\n\n";
        items.forEach(item => {
            message += `${item.name} - ${item.qty}\n`;
        });
        message += `\nTotal: ${subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=5547997660480&text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section className="py-12 bg-[#F5F1ED] min-h-screen">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-6">
                    <div>
                        <h1 className="text-4xl font-bold font-heading text-[#111111] mb-2">Reposição rápida</h1>
                        <p className="text-[#333333] text-lg">Selecione os essenciais e finalize em segundos.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                        <div className="flex items-center justify-center gap-4 bg-white px-5 py-3 rounded-sm border border-[#333333]/10 shadow-sm w-full sm:w-auto">
                            <span className="text-sm font-medium text-[#333333]">Itens no carrinho: <strong className="text-primary text-xl ml-1">{mounted ? totalItems : 0}</strong></span>
                        </div>

                        <button
                            onClick={handleWhatsApp}
                            disabled={!mounted || totalItems === 0}
                            className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-sm font-bold text-white transition-all duration-300 shadow-sm uppercase text-sm tracking-widest
                            ${mounted && totalItems > 0 ? 'bg-green-600 hover:bg-green-700 hover:scale-105' : 'bg-green-600/50 cursor-not-allowed'}`}
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 2C6.48 2 2 6.48 2 12C2 13.88 2.52 15.65 3.44 17.15L2 22L6.99 20.69C8.42 21.52 10.15 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM17.06 15.93C16.89 16.41 16.03 16.83 15.61 16.89C15.28 16.94 14.82 17.02 12.33 15.99C9.33 14.75 7.4 11.69 7.25 11.49C7.1 11.29 6.01 9.84 6.01 8.35C6.01 6.86 6.78 6.13 7.08 5.82C7.38 5.51 7.85 5.37 8.3 5.37C8.45 5.37 8.58 5.38 8.69 5.38C8.99 5.38 9.14 5.4 9.34 5.88C9.59 6.48 10.2 7.97 10.27 8.12C10.34 8.27 10.45 8.46 10.35 8.66C10.25 8.86 10.18 8.95 10.03 9.13C9.88 9.31 9.71 9.53 9.58 9.68C9.42 9.84 9.25 10.02 9.43 10.32C9.61 10.62 10.2 11.58 11.08 12.36C12.12 13.29 13.03 13.59 13.36 13.73C13.69 13.87 13.89 13.84 14.07 13.65C14.28 13.43 14.9 12.7 15.11 12.38C15.31 12.06 15.51 12.1 15.82 12.22C16.14 12.34 17.7 13.11 18.01 13.27C18.32 13.43 18.52 13.51 18.59 13.63C18.66 13.75 18.66 14.36 18.49 14.84V15.93Z" />
                            </svg>
                            Finalizar pelo WhatsApp
                        </button>
                    </div>
                </div>

                {/* Options and Info */}
                <div className="flex flex-col sm:flex-row justify-between items-center bg-[#C7A06A]/10 border border-[#C7A06A]/30 p-4 rounded-sm mb-10 gap-4">
                    <p className="text-sm text-[#111111] font-medium flex items-center justify-center md:justify-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#C7A06A] inline-block"></span>
                        Frete grátis automático em Joinville a partir de R$150.
                    </p>
                    <Link
                        href="/carrinho"
                        className="text-sm text-primary font-bold uppercase tracking-wider hover:underline"
                    >
                        Ver carrinho completo
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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

                                <div className="flex gap-4 items-center border-b border-[#333333]/10 pb-5 mb-5">
                                    <div className={`w-20 h-20 shrink-0 rounded-sm overflow-hidden flex items-center justify-center
                                        ${product.isHighlight ? 'border border-[#111111]/20' : 'border border-[#333333]/10'}
                                    `}>
                                        <ProductImage
                                            src={product.image}
                                            placeholder={product.placeholder}
                                            alt={product.name}
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-base font-bold text-[#111111] leading-tight mb-2 pr-2">{product.name}</h3>
                                        <p className="text-lg font-medium text-primary">{product.priceStr}</p>
                                    </div>
                                </div>

                                <div className="mt-auto flex flex-col gap-4">
                                    <div className="flex flex-col items-center">
                                        <span className="text-xs uppercase text-[#333333]/60 font-bold tracking-widest mb-2">Quantidade</span>
                                        <div className="flex items-center gap-4 bg-[#F5F1ED] p-1 rounded-sm border border-[#333333]/10">
                                            <button
                                                onClick={() => handleDecrease(product.id)}
                                                className="w-10 h-10 flex items-center justify-center rounded-sm bg-white font-bold text-xl text-[#111111] shadow-sm hover:bg-[#333333] hover:text-white transition-colors"
                                            >
                                                -
                                            </button>
                                            <span className="w-12 text-center font-bold text-2xl text-[#111111]">{qty}</span>
                                            <button
                                                onClick={() => handleIncrease(product.id)}
                                                className="w-10 h-10 flex items-center justify-center rounded-sm bg-white font-bold text-xl text-[#111111] shadow-sm hover:bg-primary hover:text-white transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleAddToCart(product)}
                                        disabled={isAdded}
                                        className={`w-full py-3.5 rounded-sm font-bold uppercase text-sm tracking-widest transition-all duration-300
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
                                            <span className="text-xs font-semibold text-primary">{inCartCount} já no carrinho</span>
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
