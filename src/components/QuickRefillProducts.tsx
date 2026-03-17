"use client";

import ProductImage from '@/components/ProductImage';
import { useCart } from '@/context/CartContext';
import { useState, useEffect } from 'react';
import { mockProducts, Product, Variation } from '@/data/products';

// IDs of products for Quick Refill
const REFILL_IDS = [205, 206, 219, 221, 201, 204, 202, 207];

export default function QuickRefillProducts() {
    const { items, addItem } = useCart();
    const [mounted, setMounted] = useState(false);
    const [localQty, setLocalQty] = useState<Record<number, number>>({});
    const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});
    const [selectedVariations, setSelectedVariations] = useState<{ [productId: number]: Variation | null }>({});

    useEffect(() => {
        setMounted(true);
    }, []);

    const refillProducts = mockProducts.filter(p => REFILL_IDS.includes(p.id));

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

    const handleAddToCart = (product: Product) => {
        const variation = product.variations ? selectedVariations[product.id] : null;

        if (product.variations && !variation) return;

        const cartItemId = variation ? variation.id : product.id;
        const cartItemName = variation ? `${product.name} - ${variation.label}` : product.name;
        const cartItemPrice = variation ? variation.price : product.price;

        const qtyToAdd = getLocalQty(product.id);
        addItem({
            id: cartItemId,
            name: cartItemName,
            price: cartItemPrice,
            imagePlaceholder: product.imagePlaceholder,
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

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    return (
        <section className="py-16 bg-[#F5F1ED]">
            <div className="container mx-auto px-6 max-w-7xl">
                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {refillProducts.map(product => {
                        const qty = getLocalQty(product.id);
                        const isAdded = addedIds[product.id];
                        const inCartCount = mounted ? items.filter(i => String(i.id).startsWith(String(product.id))).reduce((acc, i) => acc + i.qty, 0) : 0;
                        const hasInCart = inCartCount > 0;

                        return (
                            <div
                                key={product.id}
                                className={`bg-white p-6 rounded-sm flex flex-col transition-all duration-300 relative
                                  ${hasInCart ? 'border-primary/50 shadow-md' : 'border border-[#333333]/10 shadow-sm hover:border-[#333333]/30'}
                                `}
                            >
                                {/* Visual Tag for essential items */}
                                <div className="absolute top-0 right-0 bg-[#333333] text-white text-[10px] uppercase font-bold px-3 py-1 rounded-bl-sm z-10 tracking-widest">
                                    {product.category}
                                </div>

                                <div className="flex gap-4 items-center border-b border-[#333333]/10 pb-5 mb-5 h-24">
                                    <div className="w-20 h-20 shrink-0 rounded-sm overflow-hidden flex items-center justify-center border border-[#333333]/10">
                                        <ProductImage
                                            src={product.image}
                                            placeholder={product.imagePlaceholder}
                                            alt={product.name}
                                        />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <h3 className="text-sm font-bold text-[#111111] leading-tight mb-2 pr-2 line-clamp-2">{product.name}</h3>
                                        <p className="text-base font-medium text-primary">
                                            {formatPrice(product.variations ? (selectedVariations[product.id]?.price || product.price) : product.price)}
                                        </p>
                                    </div>
                                </div>

                                {/* Variations Selector */}
                                {product.variations && (
                                    <div className="mb-4">
                                        <p className="text-[10px] uppercase font-bold text-[#333333]/60 tracking-widest mb-2">Tamanho:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {product.variations.map(v => {
                                                const isSelected = selectedVariations[product.id]?.id === v.id;
                                                return (
                                                    <button
                                                        key={v.id}
                                                        onClick={() => setSelectedVariations(prev => ({ ...prev, [product.id]: v }))}
                                                        className={`px-2 py-1 text-[10px] font-bold rounded-sm border transition-all
                                                            ${isSelected 
                                                                ? 'bg-[#111111] border-[#111111] text-white' 
                                                                : 'bg-transparent border-[#333333]/20 text-[#333333] hover:border-[#111111]'
                                                            }
                                                        `}
                                                    >
                                                        {v.label}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}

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
                                        disabled={isAdded || (product.variations && !selectedVariations[product.id])}
                                        className={`w-full py-3 rounded-sm font-bold uppercase text-xs tracking-widest transition-all duration-300
                                            ${isAdded
                                                ? 'bg-green-100 text-green-700 border border-green-200'
                                                : (product.variations && !selectedVariations[product.id])
                                                    ? 'bg-[#EAE5DF] text-[#333333]/40 cursor-not-allowed'
                                                    : 'bg-[#111111] text-white hover:bg-primary hover:scale-[1.02] shadow-sm'
                                            }
                                        `}
                                    >
                                        {isAdded 
                                            ? '✔ Adicionado' 
                                            : (product.variations && !selectedVariations[product.id])
                                                ? 'Escolha tamanho'
                                                : 'Adicionar ao pedido'
                                        }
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
