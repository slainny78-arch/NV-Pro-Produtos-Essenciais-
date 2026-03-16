"use client";

import Link from 'next/link';
import Header from "@/components/Header";
import ProductImage from '@/components/ProductImage';
import { useCart } from "@/context/CartContext";
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
    const { items, updateQty, removeItem, subtotal, totalItems } = useCart();
    const router = useRouter();

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    const handleCheckout = () => {
        if (items.length === 0) return;
        router.push('/checkout');
    };

    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl font-bold font-heading text-[#111111] mb-8">Seu carrinho</h1>

                    {items.length === 0 ? (
                        <div className="bg-white p-12 rounded-sm shadow-sm text-center max-w-2xl mx-auto">
                            <div className="w-20 h-20 bg-[#F5F1ED] rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-4xl text-[#333333]/30">🛒</span>
                            </div>
                            <h2 className="text-2xl font-bold font-heading text-[#111111] mb-4">Seu carrinho está vazio</h2>
                            <p className="text-[#333333] mb-8">Você ainda não adicionou nenhum produto ao carrinho.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/reposicao-rapida"
                                    className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-sm font-bold transition-colors"
                                >
                                    Ir para Reposição rápida
                                </Link>
                                <Link
                                    href="/produtos"
                                    className="bg-[#111111] hover:bg-[#333333] text-white px-8 py-3 rounded-sm font-bold transition-colors"
                                >
                                    Ver todos os produtos
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* Product List */}
                            <div className="lg:w-2/3 flex flex-col gap-4">
                                {items.map((item) => (
                                    <div key={item.id} className="bg-white p-4 sm:p-6 rounded-sm shadow-sm flex flex-col sm:flex-row items-center gap-6">
                                        <div className="w-24 h-24 shrink-0 overflow-hidden rounded-sm border border-[#333333]/5">
                                            <ProductImage
                                                src={item.image}
                                                placeholder={item.imagePlaceholder || 'IMAGEM'}
                                                alt={item.name}
                                            />
                                        </div>

                                        <div className="flex-grow text-center sm:text-left">
                                            <h3 className="text-lg font-bold text-[#111111]">{item.name}</h3>
                                            {item.category && <p className="text-sm text-[#C7A06A] font-medium mb-2">{item.category}</p>}
                                            <p className="text-primary font-bold">{formatPrice(item.price)}</p>
                                        </div>

                                        <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end mt-4 sm:mt-0">
                                            <div className="flex items-center border border-[#333333]/20 rounded-sm">
                                                <button
                                                    onClick={() => updateQty(item.id, item.qty - 1)}
                                                    className="w-10 h-10 flex items-center justify-center text-[#111111] hover:bg-[#F5F1ED]"
                                                >
                                                    -
                                                </button>
                                                <span className="w-12 text-center font-medium text-[#111111]">{item.qty}</span>
                                                <button
                                                    onClick={() => updateQty(item.id, item.qty + 1)}
                                                    className="w-10 h-10 flex items-center justify-center text-[#111111] hover:bg-[#F5F1ED]"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-[#333333]/50 hover:text-primary transition-colors p-2"
                                                title="Remover item"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Order Summary */}
                            <div className="lg:w-1/3">
                                <div className="bg-white p-6 rounded-sm shadow-sm sticky top-24 border border-[#333333]/10">
                                    <h3 className="text-xl font-bold font-heading text-[#111111] mb-6 border-b border-[#333333]/10 pb-4">Resumo do pedido</h3>

                                    <div className="flex justify-between items-center mb-4 text-[#333333]">
                                        <span>Subtotal ({totalItems} itens)</span>
                                        <span className="font-medium">{formatPrice(subtotal)}</span>
                                    </div>

                                    <div className="flex justify-between items-center mb-6 text-[#333333]">
                                        <span>Entrega</span>
                                        <span className="font-medium text-sm">Calculado no checkout</span>
                                    </div>

                                    <div className="border-t border-[#333333]/10 pt-4 mb-8">
                                        <div className="flex justify-between items-center">
                                            <span className="text-lg font-bold text-[#111111]">Total estimado</span>
                                            <span className="text-2xl font-bold text-primary">{formatPrice(subtotal)}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleCheckout}
                                        className="w-full bg-[#111111] hover:bg-[#333333] text-white py-4 rounded-sm font-bold text-lg transition-colors mb-4"
                                    >
                                        Finalizar compra
                                    </button>

                                    <Link
                                        href="/produtos"
                                        className="w-full block text-center py-3 text-[#333333] hover:text-[#111111] font-medium transition-colors"
                                    >
                                        Continuar comprando
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}
