"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import Link from 'next/link';
import Header from "@/components/Header";
import { useCart } from "@/context/CartContext";
import { mockProducts, Product } from "@/data/products";
import ProductImage from '@/components/ProductImage';
import { Search, SlidersHorizontal } from 'lucide-react';

const CATEGORIES = [
    "Todas",
    "Cabeleireiro",
    "Unhas & Podologia",
    "Estética",
    "Lash & Sobrancelhas",
    "Biossegurança",
    "Descartáveis"
];

function Catalog() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { addItem } = useCart();

    const [mounted, setMounted] = useState(false);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('Todas');
    const [sortOrder, setSortOrder] = useState('mais-vendidos');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
    const [addedItems, setAddedItems] = useState<{ [key: number]: boolean }>({});
    const [selectedVariations, setSelectedVariations] = useState<{ [productId: number]: any | null }>({});

    useEffect(() => {
        setMounted(true);
        // Initialize from URL
        const catParam = searchParams.get('categoria');
        if (catParam) {
            // Find matching category ignoring case
            const matched = CATEGORIES.find(c => c.toLowerCase() === catParam.toLowerCase());
            if (matched) {
                setCategory(matched);
            }
        }
    }, [searchParams]);

    const updateCategory = (newCat: string) => {
        setCategory(newCat);
        const params = new URLSearchParams(searchParams.toString());
        if (newCat === 'Todas') {
            params.delete('categoria');
        } else {
            params.set('categoria', newCat);
        }
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
        setIsMobileFiltersOpen(false);
    };

    const handleAdd = (product: Product) => {
        const variation = product.variations ? selectedVariations[product.id] : null;

        // If it has variations and none is selected, don't add
        if (product.variations && !variation) return;

        const cartItemId = variation ? variation.id : product.id;
        const cartItemName = variation ? `${product.name} - ${variation.label}` : product.name;
        const cartItemPrice = variation ? variation.price : product.price;

        addItem({
            id: cartItemId,
            name: cartItemName,
            price: cartItemPrice,
            imagePlaceholder: product.imagePlaceholder,
            image: product.image,
            category: product.category,
            qty: 1
        });

        const feedbackId = product.id; // Show feedback on the parent card
        setAddedItems(prev => ({ ...prev, [feedbackId]: true }));
        setTimeout(() => {
            setAddedItems(prev => ({ ...prev, [feedbackId]: false }));
        }, 2000);
    };

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    let filteredProducts = mockProducts.filter(p => {
        const matchCategory = category === 'Todas' || p.category.toLowerCase() === category.toLowerCase();
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (sortOrder === 'menor-preco') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'maior-preco') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else {
        // 'mais-vendidos' - using id as a stable pseudo-random sort for mock
        filteredProducts.sort((a, b) => a.id - b.id);
    }

    if (!mounted) return <div className="min-h-screen bg-[#F5F1ED] pt-32"></div>;

    return (
        <main className="min-h-screen pt-24 pb-20 bg-[#F5F1ED]">

            {/* Highlight Banner */}
            <div className="bg-[#111111] text-[#F5F1ED] py-4 border-b border-[#333333]">
                <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <span className="bg-[#C60B12] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-sm tracking-widest">DESTAQUE</span>
                        <span className="font-bold text-xs md:text-sm uppercase tracking-tight">Essenciais profissionais para reposição rápida e segura</span>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => updateCategory('Descartáveis')}
                            className="text-xs font-black text-primary hover:text-white transition-colors uppercase tracking-widest"
                        >
                            Ver descartáveis
                        </button>
                        <button
                            onClick={() => updateCategory('Biossegurança')}
                            className="text-xs font-black text-primary hover:text-white transition-colors uppercase tracking-widest"
                        >
                            Ver biossegurança
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-8">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Sidebar / Filters (Desktop) lg:w-1/4 */}
                    <div className="hidden lg:block lg:w-1/4 shrink-0">
                        <div className="bg-white p-6 rounded-sm shadow-sm border border-[#333333]/10 sticky top-32">
                            <h2 className="text-xl font-bold font-heading text-[#111111] mb-6">Filtros</h2>

                            <div className="mb-6 relative">
                                <input
                                    type="text"
                                    placeholder="Buscar produto..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full border border-[#333333]/20 rounded-sm pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                />
                                <Search className="w-4 h-4 text-[#333333]/50 absolute left-3 top-3" />
                            </div>

                            <div className="mb-6">
                                <h3 className="font-bold text-[#111111] mb-3 text-sm uppercase tracking-wider">Categorias</h3>
                                <ul className="space-y-2">
                                    {CATEGORIES.map(cat => (
                                        <li key={cat}>
                                            <button
                                                onClick={() => updateCategory(cat)}
                                                className={`text-sm w-full text-left py-1 transition-colors ${category === cat ? 'font-bold text-primary' : 'text-[#333333] hover:text-[#111111]'}`}
                                            >
                                                {cat}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Main Content lg:w-3/4 */}
                    <div className="lg:w-3/4 flex-grow">

                        {/* Header Area */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-black font-heading text-[#111111] mb-2 uppercase tracking-tighter">
                                    Catálogo de Produtos
                                </h1>
                                <p className="text-[#111111]/60 font-medium text-sm md:text-base max-w-xl">
                                    Escolha os itens essenciais da sua rotina e adicione ao carrinho com rapidez.
                                </p>
                            </div>

                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <button
                                    onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                                    className="lg:hidden flex items-center gap-2 bg-white border border-[#333333]/20 px-4 py-2 rounded-sm text-sm font-medium"
                                >
                                    <SlidersHorizontal className="w-4 h-4" /> Filtros
                                </button>

                                <select
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                    className="w-full md:w-auto border border-[#333333]/20 rounded-sm px-4 py-2 text-sm focus:outline-none focus:border-primary bg-white text-[#333333]"
                                >
                                    <option value="mais-vendidos">Mais vendidos</option>
                                    <option value="menor-preco">Menor preço</option>
                                    <option value="maior-preco">Maior preço</option>
                                </select>
                            </div>
                        </div>

                        {/* Mobile Filters UI */}
                        {isMobileFiltersOpen && (
                            <div className="lg:hidden bg-white p-6 rounded-sm shadow-sm border border-[#333333]/10 mb-8 animate-in slide-in-from-top-4">
                                <div className="mb-4 relative">
                                    <input
                                        type="text"
                                        placeholder="Buscar produto..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-full border border-[#333333]/20 rounded-sm pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                    />
                                    <Search className="w-4 h-4 text-[#333333]/50 absolute left-3 top-3" />
                                </div>
                                <h3 className="font-bold text-[#111111] mb-3 text-sm uppercase tracking-wider">Categorias</h3>
                                <div className="flex flex-wrap gap-2">
                                    {CATEGORIES.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => updateCategory(cat)}
                                            className={`text-xs px-3 py-1.5 rounded-sm border transition-colors ${category === cat ? 'bg-primary border-primary text-white font-bold' : 'bg-white border-[#333333]/20 text-[#333333]'}`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Top Tag Notice */}
                        {category !== 'Todas' && (
                            <div className="mb-6">
                                <span className="text-sm text-[#333333]">Vendo produtos em: <strong className="text-[#111111]">{category}</strong> ({filteredProducts.length})</span>
                            </div>
                        )}

                        {/* Product Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProducts.length === 0 ? (
                                <div className="col-span-full bg-white p-12 text-center rounded-sm border border-[#333333]/10">
                                    <p className="text-lg text-[#333333]">Nenhum produto encontrado para sua busca.</p>
                                    <button onClick={() => { setSearch(''); updateCategory('Todas'); }} className="mt-4 text-primary font-bold hover:underline">Limpar filtros</button>
                                </div>
                            ) : (
                                filteredProducts.map(product => (
                                    <div key={product.id} className="bg-white border border-[#333333]/10 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col relative overflow-hidden group">

                                        {/* Essencial Tag */}
                                        {product.isEssential && (
                                            <div className="absolute top-2 right-2 bg-white border border-[#C7A06A] text-[#C60B12] text-[10px] uppercase font-bold px-2 py-0.5 rounded-sm shadow-sm z-10 flex items-center gap-1">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#C60B12]"></span> Essencial
                                            </div>
                                        )}

                                        {/* Image Area */}
                                        <div className="h-48 border-b border-[#333333]/5 overflow-hidden group-hover:bg-[#EAE5DF] transition-colors relative">
                                            <ProductImage
                                                src={product.image}
                                                placeholder={product.imagePlaceholder}
                                                alt={product.name}
                                            />
                                        </div>

                                        <div className="p-5 flex flex-col flex-grow">
                                            <p className="text-xs text-[#C7A06A] font-bold mb-1 uppercase tracking-wider">{product.category}</p>
                                            <h3 className="text-base font-bold text-[#111111] mb-2 leading-tight flex-grow">{product.name}</h3>
                                            
                                            {/* Variations Selector */}
                                            {product.variations && (
                                                <div className="mb-4">
                                                    <p className="text-[10px] uppercase font-bold text-[#333333]/60 tracking-widest mb-2">Selecione o Tamanho:</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {product.variations.map(v => {
                                                            const isSelected = selectedVariations[product.id]?.id === v.id;
                                                            return (
                                                                <button
                                                                    key={v.id}
                                                                    onClick={() => setSelectedVariations(prev => ({ ...prev, [product.id]: v }))}
                                                                    className={`px-3 py-1.5 text-xs font-bold rounded-sm border transition-all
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

                                            <p className="text-lg font-bold text-[#111111] mb-4">
                                                {formatPrice(product.variations ? (selectedVariations[product.id]?.price || product.price) : product.price)}
                                            </p>

                                            <div className="flex flex-col gap-2 mt-auto">
                                                <button
                                                    onClick={() => handleAdd(product)}
                                                    disabled={product.variations && !selectedVariations[product.id]}
                                                    className={`w-full text-center py-2.5 rounded-sm text-sm font-bold transition-colors duration-300 relative
                                                        ${addedItems[product.id] 
                                                            ? 'bg-green-600 text-white' 
                                                            : (product.variations && !selectedVariations[product.id])
                                                                ? 'bg-[#EAE5DF] text-[#333333]/40 cursor-not-allowed'
                                                                : 'bg-[#C60B12] hover:bg-[#C60B12]/90 text-white'
                                                        }
                                                    `}
                                                >
                                                    {addedItems[product.id] 
                                                        ? 'Adicionado!' 
                                                        : (product.variations && !selectedVariations[product.id])
                                                            ? 'Selecione o tamanho'
                                                            : 'Adicionar ao carrinho'
                                                    }
                                                </button>
                                                <Link
                                                    href={`/produto/${product.id}`}
                                                    className="w-full inline-block text-center border border-[#333333]/20 hover:border-[#111111] text-[#111111] py-2.5 rounded-sm text-sm font-bold transition-colors duration-300"
                                                >
                                                    Ver detalhes
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}

export default function ProdutosPage() {
    return (
        <>
            <Header />
            <Suspense fallback={<div className="min-h-screen pt-32 bg-[#F5F1ED] text-center">Carregando catálogo...</div>}>
                <Catalog />
            </Suspense>
        </>
    );
}
