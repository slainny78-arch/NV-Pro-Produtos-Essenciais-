"use client";
import React from 'react';
import Header from "@/components/Header";
import Link from 'next/link';
import { ShieldCheck, Truck, Clock, Package } from 'lucide-react';

export default function SobrePage() {
    return (
        <>
            <Header />
            <main className="min-h-screen pt-32 pb-20 bg-[#F5F1ED]">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="text-center mb-16">
                        <span className="inline-block bg-[#111111] text-white px-4 py-1.5 mb-6 text-[10px] md:text-xs font-bold uppercase tracking-widest rounded-sm">
                            A NV PRO
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading leading-[1] text-[#111111] mb-6 tracking-tighter uppercase">
                            A PLATAFORMA DE ABASTECIMENTO <br />
                            <span className="text-primary italic">DO PROFISSIONAL DA BELEZA</span>
                        </h1>
                        <p className="text-lg md:text-xl text-[#111111]/70 leading-relaxed max-w-2xl mx-auto font-medium">
                            Não somos um varejo comum. Nascemos para ser o parceiro de bastidores do seu salão, clínica ou estúdio, garantindo que seu atendimento nunca pare.
                        </p>
                    </div>

                    <div className="bg-white rounded-sm shadow-sm border border-[#EEEEEE] overflow-hidden mb-12">
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-[#EEEEEE]">
                                <h2 className="text-xl font-black font-heading text-[#111111] uppercase tracking-widest mb-6 flex items-center gap-3">
                                    <Clock className="text-primary w-6 h-6" />
                                    Reposição que Funciona
                                </h2>
                                <p className="text-[#111111]/70 leading-relaxed font-medium">
                                    Sabemos que o seu tempo vale dinheiro. Nosso estoque é construído com base nos itens que você mais usa diariamente. Sem distrações, sem produtos inúteis. Comprou, chegou.
                                </p>
                            </div>
                            <div className="p-8 md:p-12">
                                <h2 className="text-xl font-black font-heading text-[#111111] uppercase tracking-widest mb-6 flex items-center gap-3">
                                    <Truck className="text-primary w-6 h-6" />
                                    Força Logística
                                </h2>
                                <p className="text-[#111111]/70 leading-relaxed font-medium mb-4">
                                    <strong className="text-[#111111]">Joinville e Região:</strong> Nossa base operacional permite entregas expressas locais, agindo como o estoque terceirizado do seu salão.
                                </p>
                                <p className="text-[#111111]/70 leading-relaxed font-medium">
                                    <strong className="text-[#111111]">Todo o Brasil:</strong> Enviamos os itens essenciais da sua rotina para qualquer lugar do país com a mesma precisão e velocidade.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Vantagens / Compromisso */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                        <div className="bg-[#111111] p-8 rounded-sm text-center">
                            <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-6" />
                            <h3 className="text-lg font-black font-heading text-white uppercase tracking-widest mb-4">Compromisso Profissional</h3>
                            <p className="text-[#F5F1ED]/70 leading-relaxed text-sm">
                                Só trabalhamos com marcas e produtos homologados para uso intenso profissional, garantindo rendimento e segurança para seus clientes.
                            </p>
                        </div>
                        <div className="bg-[#111111] p-8 rounded-sm text-center">
                            <Package className="w-12 h-12 text-primary mx-auto mb-6" />
                            <h3 className="text-lg font-black font-heading text-white uppercase tracking-widest mb-4">Praticidade de Compra</h3>
                            <p className="text-[#F5F1ED]/70 leading-relaxed text-sm">
                                Esqueça as horas perdidas em lojas físicas. Faça seu pedido online em 2 minutos entre um atendimento e outro. Nós cuidamos do resto.
                            </p>
                        </div>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link href="/reposicao-rapida" className="px-10 py-5 bg-primary text-[#111111] font-black text-sm uppercase tracking-widest hover:bg-primary/90 transition-all duration-300 text-center rounded-sm shadow-sm">
                            Fazer Reposição Rápida
                        </Link>
                        <Link href="/produtos" className="px-10 py-5 bg-white border-2 border-[#EEEEEE] text-[#111111] font-black text-sm uppercase tracking-widest hover:border-[#111111] transition-all duration-300 text-center rounded-sm">
                            Ver Catálogo Completo
                        </Link>
                    </div>

                </div>
            </main>
        </>
    );
}
