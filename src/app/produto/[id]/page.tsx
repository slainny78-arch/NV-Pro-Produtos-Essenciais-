"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from "@/components/Header";
import { useCart } from "@/context/CartContext";
import { mockProducts, Product } from "@/data/products";
import ProductImage from '@/components/ProductImage';
import { ChevronRight, Truck, MapPin } from 'lucide-react';
// ... will replace later chunks

export default function ProductPage() {
    const params = useParams();
    const router = useRouter();
    const idStr = params?.id as string;
    const { addItem, totalItems, subtotal } = useCart();

    const [product, setProduct] = useState<Product | null>(null);
    const [mounted, setMounted] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [addedItem, setAddedItem] = useState(false);

    // Shipping State
    const [cep, setCep] = useState('');
    const [shippingResult, setShippingResult] = useState<{ type: string, cost: string, time: string, isFree?: boolean } | null>(null);

    useEffect(() => {
        setMounted(true);
        if (idStr) {
            const found = mockProducts.find(p => p.id === parseInt(idStr));
            if (found) {
                setProduct(found);
            }
        }
    }, [idStr]);

    if (!mounted) return null;

    if (!product) {
        return (
            <>
                <Header />
                <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED] flex items-center justify-center">
                    <div className="text-center bg-white p-12 rounded-sm shadow-sm border border-[#333333]/10">
                        <h1 className="text-2xl font-bold font-heading text-[#111111] mb-4">Produto não encontrado</h1>
                        <p className="text-[#333333] mb-8">O produto que você tentou acessar não existe ou foi removido.</p>
                        <Link href="/produtos" className="bg-[#111111] hover:bg-[#333333] text-white px-8 py-3 rounded-sm font-bold transition-colors">
                            Voltar para Produtos
                        </Link>
                    </div>
                </main>
            </>
        );
    }

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    const handleDecrease = () => setQuantity(prev => Math.max(1, prev - 1));
    const handleIncrease = () => setQuantity(prev => prev + 1);

    const handleAdd = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            imagePlaceholder: product.imagePlaceholder,
            image: product.image,
            category: product.category,
            qty: quantity
        });

        setAddedItem(true);
        setTimeout(() => setAddedItem(false), 2000);
    };

    const handleBuyNow = () => {
        handleAdd();
        router.push('/checkout');
    };

    const calculateShipping = () => {
        if (!cep) return;

        const cleanCep = cep.replace(/\D/g, '');
        let isJoinville = false;

        if (cleanCep.startsWith('892') || cleanCep.startsWith('89')) {
            // simplificação: trata 89 como SC, 892 como Joinville e região.
            // MVP: vamos assumir que 89 é a região local simulada, se for '892' é joinville msm
            isJoinville = cleanCep.startsWith('892');
        }

        // Usando subtotal real do carrinho + o item atual
        const simulatedSubtotal = subtotal + (product.price * quantity);

        if (isJoinville) {
            if (simulatedSubtotal >= 150) {
                setShippingResult({
                    type: 'Entrega local em Joinville',
                    cost: 'Grátis (>= R$150)',
                    time: 'Até 3 dias úteis',
                    isFree: true
                });
            } else {
                setShippingResult({
                    type: 'Entrega local em Joinville',
                    cost: 'R$ 12,90',
                    time: 'Até 3 dias úteis'
                });
            }
        } else {
            setShippingResult({
                type: 'Envio nacional',
                cost: 'R$ 24,90 (Estimado)',
                time: 'Calculado no checkout'
            });
        }
    };

    // Compre Junto (Recommendations)
    let recommendations = mockProducts.filter(p => p.id !== product.id && p.isEssential);
    // shuffle
    recommendations.sort(() => 0.5 - Math.random());
    recommendations = recommendations.slice(0, 3);

    const handleAddRecommendation = (rec: Product) => {
        addItem({
            id: rec.id,
            name: rec.name,
            price: rec.price,
            imagePlaceholder: rec.imagePlaceholder,
            image: rec.image,
            category: rec.category,
            qty: 1
        });
    };

    return (
        <>
            <Header />
            <main className="min-h-screen pt-24 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6">

                    {/* Breadcrumb */}
                    <nav className="flex items-center text-sm text-[#333333] mb-8 mt-4">
                        <Link href="/" className="hover:text-[#111111]">Início</Link>
                        <ChevronRight className="w-4 h-4 mx-2 text-[#333333]/50" />
                        <Link href="/produtos" className="hover:text-[#111111]">Produtos</Link>
                        <ChevronRight className="w-4 h-4 mx-2 text-[#333333]/50" />
                        <Link href={`/produtos?categoria=${product.category}`} className="hover:text-[#111111]">{product.category}</Link>
                        <ChevronRight className="w-4 h-4 mx-2 text-[#333333]/50" />
                        <span className="text-[#111111] font-medium truncate max-w-[200px] sm:max-w-none">{product.name}</span>
                    </nav>

                    {/* Main Product Block */}
                    <div className="bg-white rounded-sm shadow-sm border border-[#333333]/10 overflow-hidden mb-12">
                        <div className="flex flex-col md:flex-row">

                            {/* Left: Image Gallery */}
                            <div className="md:w-1/2 p-6 md:p-12 border-b md:border-b-0 md:border-r border-[#333333]/10 flex flex-col">
                                <div className="flex-grow rounded-sm flex items-center justify-center overflow-hidden mb-4 aspect-square border border-[#333333]/5">
                                    <ProductImage
                                        src={product.image}
                                        placeholder={product.imagePlaceholder}
                                        alt={product.name}
                                    />
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-20 h-20 bg-[#F5F1ED] rounded-sm border-2 border-primary flex items-center justify-center text-xs font-bold text-[#333333]/50 cursor-pointer">
                                        {product.imagePlaceholder}1
                                    </div>
                                    <div className="w-20 h-20 bg-[#F5F1ED] rounded-sm border border-[#333333]/10 flex items-center justify-center text-xs font-bold text-[#333333]/50 cursor-pointer hover:border-[#333333]/30">
                                        {product.imagePlaceholder}2
                                    </div>
                                </div>
                            </div>

                            {/* Right: Info & Actions */}
                            <div className="md:w-1/2 p-6 md:p-12 flex flex-col">

                                {product.isEssential && (
                                    <div className="inline-flex items-center gap-1.5 mb-4 bg-white border border-[#C7A06A] text-[#C60B12] text-xs uppercase font-bold px-3 py-1 rounded-sm shadow-sm self-start">
                                        <span className="w-2 h-2 rounded-full bg-[#C60B12]"></span> Essencial
                                    </div>
                                )}

                                <p className="text-sm text-[#C7A06A] font-bold uppercase tracking-wider mb-2">{product.category}</p>
                                <h1 className="text-3xl md:text-4xl font-bold font-heading text-[#111111] leading-tight mb-6">{product.name}</h1>
                                <p className="text-3xl font-bold text-[#111111] mb-8">{formatPrice(product.price)}</p>

                                {/* Quantity and Actions */}
                                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                    <div className="flex items-center border border-[#333333]/20 rounded-sm w-fit sm:w-auto h-12">
                                        <button onClick={handleDecrease} className="w-12 h-full flex items-center justify-center text-[#111111] hover:bg-[#F5F1ED] text-lg font-medium">-</button>
                                        <span className="w-12 text-center font-bold text-[#111111]">{quantity}</span>
                                        <button onClick={handleIncrease} className="w-12 h-full flex items-center justify-center text-[#111111] hover:bg-[#F5F1ED] text-lg font-medium">+</button>
                                    </div>

                                    <button
                                        onClick={handleAdd}
                                        className="flex-grow bg-[#C60B12] hover:bg-[#C60B12]/90 text-white h-12 rounded-sm font-bold text-lg transition-colors relative overflow-hidden"
                                    >
                                        {addedItem ? 'Adicionado ao carrinho!' : 'Adicionar ao carrinho'}
                                    </button>
                                </div>

                                <button
                                    onClick={handleBuyNow}
                                    className="w-full bg-[#111111] hover:bg-[#333333] text-white py-4 rounded-sm font-bold text-lg transition-colors mb-10"
                                >
                                    Comprar agora
                                </button>

                                {/* Shipping Preview */}
                                <div className="bg-[#F5F1ED] p-6 rounded-sm border border-[#333333]/5 mt-auto">
                                    <h3 className="text-[#111111] font-bold mb-4 flex items-center gap-2"><Truck className="w-5 h-5" /> Calcular frete e prazo</h3>
                                    <div className="flex gap-2 mb-4">
                                        <input
                                            type="text"
                                            placeholder="00000-000"
                                            value={cep}
                                            onChange={(e) => setCep(e.target.value)}
                                            className="flex-grow border border-[#333333]/20 rounded-sm px-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white"
                                        />
                                        <button
                                            onClick={calculateShipping}
                                            className="bg-[#333333] hover:bg-[#111111] text-white px-4 py-2 rounded-sm text-sm font-bold transition-colors"
                                        >
                                            Calcular
                                        </button>
                                    </div>

                                    {shippingResult && (
                                        <div className="mt-4 pt-4 border-t border-[#333333]/10 text-sm">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="font-bold text-[#111111] flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> {shippingResult.type}</span>
                                                <span className={`font-bold ${shippingResult.isFree ? 'text-green-600' : 'text-[#111111]'}`}>{shippingResult.cost}</span>
                                            </div>
                                            <p className="text-[#333333]">Prazo: {shippingResult.time}</p>
                                        </div>
                                    )}
                                </div>

                            </div>
                        </div>

                        {/* Tabs Area */}
                        <div className="border-t border-[#333333]/10">
                            <div className="flex border-b border-[#333333]/10 px-6 md:px-12 bg-[#F5F1ED]/50 overflow-x-auto">
                                <button className="py-4 px-6 border-b-2 border-primary font-bold text-primary whitespace-nowrap">Descrição</button>
                                <button className="py-4 px-6 border-b-2 border-transparent font-medium text-[#333333] hover:text-[#111111] whitespace-nowrap">Uso profissional</button>
                                <button className="py-4 px-6 border-b-2 border-transparent font-medium text-[#333333] hover:text-[#111111] whitespace-nowrap">Cuidados</button>
                            </div>
                            <div className="p-6 md:p-12 text-[#333333] max-w-4xl text-sm md:text-base leading-relaxed">
                                <p className="mb-4">O {product.name} é um item indispensável para o fluxo de trabalho seguro e eficiente em seu estabelecimento de beleza ou clínica de estética. Desenvolvido com materiais de alto padrão, garante confiabilidade no uso diário.</p>
                                <p>Nossos produtos de padrão profissional são escolhidos a dedo para atender as exigências reais do profissional moderno, focando em durabilidade, biossegurança rigorosa e excelente custo-benefício.</p>
                            </div>
                        </div>
                    </div>

                    {/* Compre Junto Recommendations */}
                    {recommendations.length > 0 && (
                        <div className="mt-16 mb-8">
                            <div className="flex items-center gap-4 mb-8">
                                <h2 className="text-2xl font-bold font-heading text-[#111111]">Compre junto</h2>
                                <div className="h-px bg-[#333333]/10 flex-grow"></div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {recommendations.map(rec => (
                                    <div key={rec.id} className="bg-white p-4 rounded-sm shadow-sm border border-[#333333]/10 flex items-start gap-4 hover:shadow-md transition-shadow">
                                        <Link href={`/produto/${rec.id}`} className="w-24 h-24 shrink-0 rounded-sm overflow-hidden flex items-center justify-center border border-[#333333]/5 group-hover:bg-[#EAE5DF] transition-colors relative">
                                            <ProductImage src={rec.image} placeholder={rec.imagePlaceholder} alt={rec.name} />
                                        </Link>
                                        <div className="flex flex-col flex-grow py-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-[10px] text-[#C60B12] font-bold uppercase border border-[#C7A06A] px-1.5 py-0.5 rounded-sm">Essencial</span>
                                            </div>
                                            <Link href={`/produto/${rec.id}`} className="text-sm font-bold text-[#111111] hover:text-primary transition-colors line-clamp-2 leading-tight mb-2">
                                                {rec.name}
                                            </Link>
                                            <p className="text-sm font-bold text-[#111111] mt-auto">
                                                {formatPrice(rec.price)}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => handleAddRecommendation(rec)}
                                            className="w-10 h-10 shrink-0 bg-[#F5F1ED] hover:bg-[#333333]/10 text-[#111111] rounded-sm flex items-center justify-center self-center transition-colors font-bold text-xl"
                                            title="Adicionar ao carrinho"
                                        >
                                            +
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            </main>
        </>
    );
}
