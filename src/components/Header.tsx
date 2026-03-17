"use client";

import Link from 'next/link';
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from 'lucide-react';
import BenefitsBar from './BenefitsBar';

export default function Header() {
    const { totalItems } = useCart();
    const isMounted = typeof window !== 'undefined'; // Handle hydration

    return (
        <header className="fixed w-full top-0 z-50 bg-[#111111]/90 backdrop-blur-md border-b border-[#333333]">
            <BenefitsBar />
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center">
                    <Link href="/" className="text-2xl font-bold font-heading">
                        <span className="text-primary">NV</span> <span className="text-[#F5F1ED]">PRO</span>
                    </Link>
                </div>

                <nav className="hidden lg:flex items-center gap-8">
                    <Link href="/reposicao-rapida" className="text-sm font-medium text-[#F5F1ED] hover:text-primary transition-colors">Reposição Rápida</Link>
                    <Link href="/produtos" className="text-sm font-medium text-[#F5F1ED] hover:text-primary transition-colors">Catálogo Completo</Link>
                    <Link href="/#categorias" className="text-sm font-medium text-[#F5F1ED] hover:text-primary transition-colors">Departamentos</Link>
                    <Link href="/sobre" className="text-sm font-medium text-[#F5F1ED] hover:text-primary transition-colors">A NV PRO</Link>
                </nav>

                {/* Right side interactions */}
                <div className="flex items-center gap-6">
                    {/* Cart Tool (MVP) */}
                    <Link href="/carrinho" className="relative flex items-center gap-2 text-[#F5F1ED] hover:text-primary transition-colors">
                        <span className="hidden sm:inline text-sm font-medium">Carrinho</span>
                        <div className="relative">
                            <ShoppingCart className="w-5 h-5" />
                            {isMounted && totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                    {totalItems}
                                </span>
                            )}
                        </div>
                    </Link>

                    {/* Call to Action */}
                    <a href="https://api.whatsapp.com/send?phone=5547997660480" target="_blank" rel="noopener noreferrer" className="hidden sm:block bg-primary hover:bg-primary/90 text-[#111111] px-6 py-2.5 rounded-sm font-bold transition-all duration-300">
                        Fale conosco
                    </a>
                </div>
            </div>
        </header>
    );
}
