"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Header from "@/components/Header";
import { CheckCircle2, MessageSquare } from 'lucide-react';

export default function OrderConfirmationPage() {
    const params = useParams();
    const id = params?.id;
    const [order, setOrder] = useState<any>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const orders = JSON.parse(localStorage.getItem('nvpro_orders') || '[]');
        const currentOrder = orders.find((o: any) => o.id === Number(id) || o.id === String(id));
        if (currentOrder) {
            setOrder(currentOrder);
        }
    }, [id]);

    if (!mounted) return null;

    if (!order) {
        return (
            <>
                <Header />
                <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED] flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold font-heading text-[#111111] mb-4">Pedido não encontrado</h1>
                        <Link href="/" className="text-primary hover:underline">Voltar para a loja</Link>
                    </div>
                </main>
            </>
        );
    }

    // Build WhatsApp text
    const waNumber = "5547997660480";
    const waText = "Olá! Quero acompanhar a entrega do meu pedido na NV PRO.";
    const waUrl = `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodeURIComponent(waText)}`;

    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6 max-w-3xl">

                    <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-[#333333]/10 text-center">
                        <div className="flex justify-center mb-6">
                            <CheckCircle2 className="w-20 h-20 text-green-600" />
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold font-heading text-[#111111] mb-4">
                            Pedido realizado com sucesso
                        </h1>

                        <p className="text-lg text-[#333333] mb-8">
                            Seu pedido foi confirmado com sucesso. Agora você pode acompanhar a entrega e o atendimento pelo WhatsApp da NV PRO.
                        </p>

                        <div className="bg-[#F5F1ED] p-6 rounded-sm text-left mb-8 max-w-xl mx-auto">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="block text-[#333333]/70 font-medium mb-1">Pedido</span>
                                    <span className="font-bold text-[#111111]">#{order.id}</span>
                                </div>
                                <div>
                                    <span className="block text-[#333333]/70 font-medium mb-1">Status</span>
                                    <span className="font-bold text-[#111111]">{order.status}</span>
                                </div>
                                <div>
                                    <span className="block text-[#333333]/70 font-medium mb-1">Pagamento</span>
                                    <span className="font-bold text-[#111111] uppercase">{order.pagamento}</span>
                                </div>
                                <div>
                                    <span className="block text-[#333333]/70 font-medium mb-1">Total</span>
                                    <span className="font-bold text-primary">
                                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.total)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#25D366]/90 text-white px-8 py-3 rounded-sm font-bold transition-colors"
                            >
                                <MessageSquare className="w-5 h-5" />
                                Acompanhar entrega pelo WhatsApp
                            </a>

                            <Link
                                href="/"
                                className="bg-[#111111] hover:bg-[#333333] text-white px-8 py-3 rounded-sm font-bold transition-colors"
                            >
                                Voltar para a loja
                            </Link>
                        </div>
                    </div>

                </div>
            </main>
        </>
    );
}
