"use client";
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-[#111111] text-[#F5F1ED] pt-24 pb-12 border-t border-[#333333]">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 pb-16 mb-12 border-b border-[#333333]">

                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="text-3xl font-black font-heading block mb-6 tracking-tighter">
                            <span className="text-primary">NV</span> <span>PRO</span>
                        </Link>
                        <p className="text-[#F5F1ED]/60 text-sm leading-relaxed mb-8 font-medium">
                            Distribuição especializada de itens essenciais, descartáveis e biossegurança para profissionais da beleza. Reposição ágil para quem não pode parar.
                        </p>
                        <div className="text-[10px] font-black uppercase tracking-widest text-[#F5F1ED]/40">
                            CNPJ: 22.137.410/0001-11
                        </div>
                    </div>

                    {/* Institutional Links */}
                    <div>
                        <h3 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Navegação</h3>
                        <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
                            <li><Link href="/produtos" className="text-[#F5F1ED]/60 hover:text-primary transition-colors">Catálogo de produtos</Link></li>
                            <li><Link href="/reposicao-rapida" className="text-[#F5F1ED]/60 hover:text-primary transition-colors">Reposição rápida</Link></li>
                            <li><Link href="/sobre" className="text-[#F5F1ED]/60 hover:text-primary transition-colors">Sobre a NV PRO</Link></li>
                            <li><a href="https://api.whatsapp.com/send?phone=5547997660480" target="_blank" rel="noopener noreferrer" className="text-[#F5F1ED]/60 hover:text-primary transition-colors">Fale conosco</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Atendimento</h3>
                        <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
                            <li className="text-[#F5F1ED]/60">Suporte profissional</li>
                            <li>
                                <a href="https://api.whatsapp.com/send?phone=5547997660480" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors text-lg font-black">
                                    (47) 99766-0480
                                </a>
                            </li>
                            <li className="text-[#F5F1ED]/60">Segunda a sexta — 09h às 18h</li>
                        </ul>
                    </div>

                    {/* Region */}
                    <div>
                        <h3 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Sede & logística</h3>
                        <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
                            <li className="text-white flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span> Joinville (SC)
                            </li>
                            <li className="text-[#F5F1ED]/60 leading-relaxed">
                                Centro de distribuição NV PRO <br />
                                Base operacional norte
                            </li>
                            <li className="text-primary font-black pt-2 border-t border-[#333333] inline-block">Envios para todo o Brasil</li>
                        </ul>
                    </div>

                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F1ED]/30">
                    <p>© {new Date().getFullYear()} NV PRO — Produtos Essenciais.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <Link href="/politica-de-entrega" className="hover:text-white transition-colors">Entrega</Link>
                        <Link href="/politica-de-troca" className="hover:text-white transition-colors">Troca</Link>
                        <Link href="/termos" className="hover:text-white transition-colors">Termos</Link>
                        <Link href="/privacidade" className="hover:text-white transition-colors">Privacidade</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
