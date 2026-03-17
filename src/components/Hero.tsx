import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-32 bg-[#111111] overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-premium.png"
                    alt="NV PRO — Essenciais para Profissionais"
                    fill
                    className="object-cover object-center opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 py-16">
                <div className="max-w-4xl">
                    <span className="inline-block bg-primary text-[#F5F1ED] px-4 py-1.5 mb-6 text-[10px] md:text-xs font-bold uppercase tracking-widest rounded-sm">
                        EXCLUSIVO PARA PROFISSIONAIS DA BELEZA
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading leading-[1] text-white mb-4 tracking-tighter uppercase">
                        ESSENCIAIS PROFISSIONAIS <br />
                        <span className="text-primary opacity-90 italic">PARA QUEM VIVE DA BELEZA</span>
                    </h1>

                    <div className="text-xl md:text-2xl font-bold text-white mb-8 tracking-tight uppercase">
                        REPOSIÇÃO RÁPIDA PARA O SEU DIA A DIA
                    </div>

                    <p className="text-xl md:text-2xl text-[#F5F1ED]/80 leading-relaxed max-w-2xl mb-12 font-medium">
                        Compre itens essenciais com agilidade, segurança e entrega rápida para manter seu atendimento em movimento todos os dias.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5">
                        <Link
                            href="/produtos"
                            className="px-12 py-5 bg-primary text-[#111111] font-black text-sm uppercase tracking-widest hover:bg-primary/90 transition-all duration-300 text-center rounded-sm"
                        >
                            Ver produtos
                        </Link>
                        <Link
                            href="/reposicao-rapida"
                            className="px-12 py-5 bg-transparent border-2 border-white text-white font-black text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 text-center rounded-sm"
                        >
                            Reposição rápida
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
