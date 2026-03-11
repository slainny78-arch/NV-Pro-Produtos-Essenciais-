"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from "@/components/Header";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
    const router = useRouter();
    const { items, subtotal, clearCart } = useCart();
    const [mounted, setMounted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        nome: '',
        whatsapp: '',
        cep: '',
        cidade: '',
        bairro: '',
        pagamento: 'pix'
    });

    useEffect(() => {
        setMounted(true);
    }, []);

    // Redirect if cart is empty after mount, but NOT if we are currently submitting
    useEffect(() => {
        if (mounted && items.length === 0 && !isSubmitting) {
            router.push('/carrinho');
        }
    }, [mounted, items, router, isSubmitting]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const updated = { ...prev, [name]: value };

            // Basic auto-fill for Joinville (CEP starting with 892)
            if (name === 'cep') {
                const cleanCep = value.replace(/\D/g, '');
                if (cleanCep.startsWith('892')) {
                    updated.cidade = 'Joinville';
                } else if (cleanCep.length >= 5 && !cleanCep.startsWith('892')) {
                    // If they typed a CEP not starting with 892, don't force Joinville
                }
            }
            return updated;
        });
    };

    // Shipping Logic
    const isJoinville = formData.cidade.trim().toLowerCase() === 'joinville';
    const isPirabeiraba = formData.bairro.trim().toLowerCase() === 'pirabeiraba';
    let frete = 0;
    let freteLabel = '';

    if (isJoinville) {
        if (subtotal >= 150 && !isPirabeiraba) {
            frete = 0;
            freteLabel = 'Frete grátis em Joinville (>= R$150)';
        } else {
            frete = 12.90;
            freteLabel = 'Entrega local (até 3 dias)';
        }
    } else if (formData.cidade.trim() !== '') {
        frete = 24.90;
        freteLabel = 'Entrega nacional (prazo estimado)';
    } else {
        // default before filling city
        frete = 0;
        freteLabel = 'Preencha o endereço para calcular';
    }

    const total = subtotal + frete;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validate minimum fields
        if (!formData.nome || !formData.whatsapp || !formData.cep || !formData.cidade || !formData.bairro) {
            alert("Por favor, preencha todos os campos obrigatórios.");
            return;
        }

        setIsSubmitting(true);

        // Generate Order ID
        const orderId = Math.floor(1000 + Math.random() * 9000); // 1000 - 9999

        // Construct Order Object
        const orderData = {
            id: orderId,
            date: new Date().toISOString(),
            items: items,
            subtotal: subtotal,
            frete: frete,
            total: total,
            customer: formData,
            pagamento: formData.pagamento,
            status: 'Pedido confirmado'
        };

        // Save to localStorage
        const orders = JSON.parse(localStorage.getItem('nvpro_orders') || '[]');
        orders.push(orderData);
        localStorage.setItem('nvpro_orders', JSON.stringify(orders));

        // Clear Cart and Redirect
        clearCart();
        router.push(`/pedido/${orderId}`);
    };

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    if (!mounted || items.length === 0) return null; // Prevent hydration mismatch / render flash

    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl font-bold font-heading text-[#111111] mb-8">Finalizar compra</h1>

                    <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">

                        {/* Form Column */}
                        <div className="lg:w-2/3 bg-white p-6 md:p-8 rounded-sm shadow-sm border border-[#333333]/10">
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-6 border-b border-[#333333]/10 pb-4">Dados de Entrega</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-[#333333] mb-2">Nome completo *</label>
                                    <input required type="text" name="nome" value={formData.nome} onChange={handleChange} className="w-full border border-[#333333]/20 rounded-sm px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#333333] mb-2">WhatsApp *</label>
                                    <input required type="text" name="whatsapp" value={formData.whatsapp} onChange={handleChange} placeholder="(XX) XXXXX-XXXX" className="w-full border border-[#333333]/20 rounded-sm px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#333333] mb-2">CEP *</label>
                                    <input required type="text" name="cep" value={formData.cep} onChange={handleChange} placeholder="00000-000" className="w-full border border-[#333333]/20 rounded-sm px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#333333] mb-2">Cidade *</label>
                                    <input required type="text" name="cidade" value={formData.cidade} onChange={handleChange} className="w-full border border-[#333333]/20 rounded-sm px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#333333] mb-2">Bairro *</label>
                                    <input required type="text" name="bairro" value={formData.bairro} onChange={handleChange} className="w-full border border-[#333333]/20 rounded-sm px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                                </div>
                            </div>

                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-6 border-b border-[#333333]/10 pb-4">Pagamento</h2>

                            <div className="space-y-4">
                                <label className="flex items-center gap-3 p-4 border border-[#333333]/20 rounded-sm cursor-pointer hover:bg-[#F5F1ED]/50 transition-colors">
                                    <input type="radio" name="pagamento" value="pix" checked={formData.pagamento === 'pix'} onChange={handleChange} className="w-5 h-5 text-primary accent-primary" />
                                    <div>
                                        <span className="block font-bold text-[#111111]">PIX</span>
                                        <span className="text-sm text-[#333333]/70">Aprovação imediata.</span>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 p-4 border border-[#333333]/20 rounded-sm cursor-pointer hover:bg-[#F5F1ED]/50 transition-colors">
                                    <input type="radio" name="pagamento" value="cartao" checked={formData.pagamento === 'cartao'} onChange={handleChange} className="w-5 h-5 text-primary accent-primary" />
                                    <div>
                                        <span className="block font-bold text-[#111111]">Cartão de Crédito</span>
                                        <span className="text-sm text-[#333333]/70">Em até 12x (com juros da operadora).</span>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Summary Column */}
                        <div className="lg:w-1/3">
                            <div className="bg-white p-6 rounded-sm shadow-sm sticky top-24 border border-[#333333]/10">
                                <h3 className="text-xl font-bold font-heading text-[#111111] mb-6 border-b border-[#333333]/10 pb-4">Resumo do pedido</h3>

                                <div className="max-h-64 overflow-y-auto mb-6 pr-2">
                                    {items.map(item => (
                                        <div key={item.id} className="flex justify-between items-center mb-4 text-sm">
                                            <div className="flex-1 pr-4">
                                                <span className="text-[#111111] font-medium">{item.qty}x</span> <span className="text-[#333333]">{item.name}</span>
                                            </div>
                                            <span className="font-medium text-[#111111]">{formatPrice(item.price * item.qty)}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-[#333333]/10 pt-4 mb-4">
                                    <div className="flex justify-between items-center mb-3 text-[#333333]">
                                        <span>Subtotal</span>
                                        <span className="font-medium">{formatPrice(subtotal)}</span>
                                    </div>

                                    <div className="flex justify-between items-center mb-6">
                                        <div className="flex flex-col">
                                            <span className="text-[#333333]">Frete</span>
                                            <span className="text-xs text-primary font-medium">{freteLabel}</span>
                                        </div>
                                        <span className="font-medium text-[#111111]">
                                            {frete === 0 && formData.cidade !== '' ? 'Grátis' : formatPrice(frete)}
                                        </span>
                                    </div>
                                </div>

                                <div className="border-t border-[#333333]/10 pt-4 mb-8">
                                    <div className="flex justify-between items-center">
                                        <span className="text-lg font-bold text-[#111111]">Total</span>
                                        <span className="text-2xl font-bold text-primary">{formatPrice(total)}</span>
                                    </div>
                                    {isJoinville && (
                                        <p className="text-xs text-center text-[#333333] mt-2">Prazo estimado: até 3 dias úteis (Joinville)</p>
                                    )}
                                </div>

                                <button type="submit" className="w-full bg-[#C60B12] hover:bg-[#C60B12]/90 text-white py-4 rounded-sm font-bold text-lg transition-colors">
                                    Confirmar pedido
                                </button>
                            </div>
                        </div>

                    </form>
                </div>
            </main>
        </>
    );
}
