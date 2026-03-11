"use client";
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-[#111111] text-[#F5F1ED] pt-16 pb-8 border-t border-[#333333]">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-[#333333] pb-12 mb-8">

                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="text-2xl font-bold font-heading block mb-4">
                            <span className="text-primary">NV</span> <span>PRO</span>
                        </Link>
                        <p className="text-[#F5F1ED]/70 text-sm mb-6">
                            Distribuição premium de itens essenciais e biossegurança para salões e clínicas B2B.
                        </p>
                        <div className="text-sm font-medium">
                            CNPJ: 00.000.000/0000-00
                        </div>
                    </div>

                    {/* Institutional Links */}
                    <div>
                        <h3 className="text-primary font-bold uppercase tracking-wider text-xs mb-4">Institucional</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/sobre" className="text-[#F5F1ED]/70 hover:text-white transition-colors">Sobre a NV PRO</Link></li>
                            <li><Link href="/politica-de-entrega" className="text-[#F5F1ED]/70 hover:text-white transition-colors">Política de Entrega</Link></li>
                            <li><Link href="/politica-de-troca" className="text-[#F5F1ED]/70 hover:text-white transition-colors">Troca e Devolução</Link></li>
                            <li><Link href="/termos" className="text-[#F5F1ED]/70 hover:text-white transition-colors">Termos de Uso</Link></li>
                            <li><Link href="/privacidade" className="text-[#F5F1ED]/70 hover:text-white transition-colors">Privacidade</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-primary font-bold uppercase tracking-wider text-xs mb-4">Atendimento</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="text-[#F5F1ED]/70">Atendimento a Profissionais</li>
                            <li>
                                <a href="https://api.whatsapp.com/send?phone=5547997660480" target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors font-bold">
                                    (47) 99766-0480
                                </a>
                            </li>
                            <li className="text-[#F5F1ED]/70">Seg a Sex, 09h às 18h</li>
                            <li><Link href="/reposicao-rapida" className="text-white hover:text-primary transition-colors underline decoration-primary underline-offset-4 mt-2 inline-block">Fazer reposição expressa</Link></li>
                        </ul>
                    </div>

                    {/* Area */}
                    <div>
                        <h3 className="text-primary font-bold uppercase tracking-wider text-xs mb-4">Região Logística</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="font-bold flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span> Joinville (SC)
                            </li>
                            <li className="text-[#F5F1ED]/70">Entrega expressa até 3 dias</li>
                            <li className="text-[#F5F1ED]/70 border-t border-[#333333] pt-3 mt-3">Envios para todo o Brasil</li>
                        </ul>
                    </div>

                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-[#F5F1ED]/50">
                    <p>© {new Date().getFullYear()} NV PRO — Produtos Essenciais.</p>
                    <p className="mt-2 md:mt-0">Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
