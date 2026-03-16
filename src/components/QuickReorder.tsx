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
        <section className="py-24 bg-[#F9F7F5] border-t border-[#EEEEEE]">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6 text-center md:text-left">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black font-heading text-[#111111] mb-4 tracking-tighter uppercase">
                            Reposição <span className="text-primary italic">rápida</span>
                        </h2>
                        <p className="text-[#111111]/60 font-medium max-w-xl">
                            Selecione os essenciais do seu dia a dia e abasteça seu estoque em poucos cliques.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                        <div className="flex items-center justify-center gap-4 bg-white px-6 py-4 rounded-sm border border-[#EEEEEE] shadow-sm w-full sm:w-auto">
                            <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">Carrinho: <strong className="text-primary text-xl ml-2">{mounted ? totalItems : 0}</strong></span>
                        </div>

                        <button
                            onClick={handleWhatsApp}
                            disabled={!mounted || totalItems === 0}
                            className={`w-full sm:w-auto flex items-center justify-center gap-2 px-10 py-4 rounded-sm font-black text-white transition-all duration-300 shadow-sm uppercase text-xs tracking-widest
                            ${mounted && totalItems > 0 ? 'bg-green-600 hover:bg-green-700 hover:scale-[1.02]' : 'bg-green-600/50 cursor-not-allowed'}`}
                        >
                            Finalizar pedido
                        </button>
                    </div>
                </div>

                {/* Info Bar */}
                <div className="bg-[#111111] text-white p-4 flex flex-col sm:flex-row justify-between items-center mb-10 gap-4 rounded-sm">
                    <p className="text-xs font-bold uppercase tracking-widest flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                        Entrega local expressa em Joinville
                    </p>
                    <Link
                        href="/carrinho"
                        className="text-xs font-bold text-primary uppercase tracking-widest hover:underline"
                    >
                        Ver carrinho completo →
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map(product => {
                        const qty = getLocalQty(product.id);
                        const isAdded = addedIds[product.id];
                        const inCartCount = mounted ? items.find(i => i.id === product.id)?.qty || 0 : 0;
                        const hasInCart = inCartCount > 0;

                        return (
                            <div
                                key={product.id}
                                className={`group bg-white p-8 rounded-sm flex flex-col transition-all duration-300 relative border
                                  ${hasInCart ? 'border-primary shadow-lg' : 'border-[#EEEEEE] hover:border-[#111111]'}
                                `}
                            >
                                {/* Category Tag */}
                                <div className="absolute top-4 right-4 bg-[#F9F7F5] text-[#111111] text-[9px] uppercase font-black px-2 py-1 rounded-sm z-10 tracking-widest border border-[#EEEEEE]">
                                    {product.category}
                                </div>

                                <div className="flex gap-6 items-center mb-8">
                                    <div className="w-24 h-24 shrink-0 rounded-sm overflow-hidden bg-[#F9F7F5] flex items-center justify-center border border-[#EEEEEE]">
                                        <ProductImage
                                            src={product.image}
                                            placeholder={product.placeholder}
                                            alt={product.name}
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-sm font-bold text-[#111111] uppercase tracking-tight mb-2 pr-4">{product.name}</h3>
                                        <p className="text-xl font-black text-primary">{product.priceStr}</p>
                                    </div>
                                </div>

                                <div className="mt-auto flex flex-col gap-5">
                                    <div className="flex items-center justify-between bg-[#F9F7F5] p-2 rounded-sm border border-[#EEEEEE]">
                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={() => handleDecrease(product.id)}
                                                className="w-8 h-8 flex items-center justify-center rounded-sm bg-white font-bold text-lg text-[#111111] border border-[#EEEEEE] hover:bg-[#111111] hover:text-white transition-colors"
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center font-black text-xl text-[#111111]">{qty}</span>
                                            <button
                                                onClick={() => handleIncrease(product.id)}
                                                className="w-8 h-8 flex items-center justify-center rounded-sm bg-white font-bold text-lg text-[#111111] border border-[#EEEEEE] hover:bg-primary hover:text-[#111111] transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <span className="text-[10px] uppercase font-black text-[#111111]/40 tracking-widest mr-2">Qtd</span>
                                    </div>

                                    <button
                                        onClick={() => handleAddToCart(product)}
                                        disabled={isAdded}
                                        className={`w-full py-4 rounded-sm font-black uppercase text-xs tracking-widest transition-all duration-300
                                            ${isAdded
                                                ? 'bg-green-600 text-white'
                                                : 'bg-[#111111] text-white hover:bg-primary hover:text-[#111111] shadow-sm'
                                            }
                                        `}
                                    >
                                        {isAdded ? '✔ Adicionado' : 'Adicionar ao pedido'}
                                    </button>

                                    {hasInCart && (
                                        <div className="text-center">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-primary italic">{inCartCount} já no pedido</span>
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
