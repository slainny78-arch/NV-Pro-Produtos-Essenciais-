import { useCart } from '@/context/CartContext';
import { useState } from 'react';
import { mockProducts, Product, Variation } from '@/data/products';
import Link from 'next/link';
import ProductImage from '@/components/ProductImage';

// IDs of products to highlight
const HIGHLIGHT_IDS = [205, 219, 209];

export default function ProductsHighlight() {
    const { addItem } = useCart();
    const [addedItems, setAddedItems] = useState<{ [key: number]: boolean }>({});
    const [selectedVariations, setSelectedVariations] = useState<{ [productId: number]: Variation | null }>({});

    const highlightProducts = mockProducts.filter(p => HIGHLIGHT_IDS.includes(p.id));

    const handleAdd = (product: Product) => {
        const variation = product.variations ? selectedVariations[product.id] : null;

        if (product.variations && !variation) return;

        const cartItemId = variation ? variation.id : product.id;
        const cartItemName = variation ? `${product.name} - ${variation.label}` : product.name;
        const cartItemPrice = variation ? variation.price : product.price;

        addItem({
            id: cartItemId,
            name: cartItemName,
            price: cartItemPrice,
            imagePlaceholder: product.imagePlaceholder,
            image: product.image
        });

        setAddedItems(prev => ({ ...prev, [product.id]: true }));
        setTimeout(() => {
            setAddedItems(prev => ({ ...prev, [product.id]: false }));
        }, 2000);
    };

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    return (
        <section className="py-24 bg-white border-t border-[#EEEEEE]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black font-heading text-[#111111] mb-4 tracking-tighter uppercase">
                            DESTAQUES <span className="text-primary italic">DA SEMANA</span>
                        </h2>
                        <p className="text-[#111111]/60 font-medium max-w-xl">
                            Os itens mais procurados por profissionais da beleza para manter o estoque em dia com praticidade.
                        </p>
                    </div>
                    <Link href="/produtos" className="text-sm font-bold uppercase tracking-widest text-[#111111] border-b-2 border-primary pb-1 hover:text-primary transition-colors">
                        Ver catálogo completo
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {highlightProducts.map((product) => (
                        <div key={product.id} className="group bg-white border border-[#EEEEEE] rounded-sm hover:border-primary transition-all duration-300 flex flex-col overflow-hidden relative">
                            {/* Product Image */}
                            <div className="aspect-square relative overflow-hidden bg-[#F9F7F5]">
                                <ProductImage
                                    src={product.image}
                                    placeholder={product.imagePlaceholder}
                                    alt={product.name}
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                            </div>

                            <div className="p-8 flex flex-col flex-grow text-center">
                                <h3 className="text-lg font-bold font-heading text-[#111111] mb-2 uppercase tracking-tight">{product.name}</h3>
                                
                                {/* Variations Selector */}
                                {product.variations && (
                                    <div className="mb-4">
                                        <div className="flex flex-wrap justify-center gap-2">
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

                                <p className="text-2xl font-black text-primary mb-8">
                                    {formatPrice(product.variations ? (selectedVariations[product.id]?.price || product.price) : product.price)}
                                </p>

                                <div className="mt-auto flex flex-col gap-3">
                                    <button
                                        onClick={() => handleAdd(product)}
                                        disabled={product.variations && !selectedVariations[product.id]}
                                        className={`w-full py-4 rounded-sm font-black uppercase text-xs tracking-widest transition-all duration-300 relative overflow-hidden
                                            ${addedItems[product.id] 
                                                ? 'bg-green-600' 
                                                : (product.variations && !selectedVariations[product.id])
                                                    ? 'bg-[#EAE5DF] text-[#333333]/40 cursor-not-allowed'
                                                    : 'bg-[#111111] text-white hover:bg-primary hover:text-[#111111]'
                                            }
                                        `}
                                    >
                                        {addedItems[product.id] 
                                            ? '✔ Adicionado' 
                                            : (product.variations && !selectedVariations[product.id])
                                                ? 'Selecione o tamanho'
                                                : 'Adicionar ao carrinho'
                                        }
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
