import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-24 bg-[#111111] overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-premium.png"
                    alt="Essenciais profissionais"
                    fill
                    className="object-cover object-center opacity-70"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 py-16">
                <div className="max-w-3xl">
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading leading-[1.1] text-white mb-8 tracking-tight">
                        Essenciais profissionais para <br />
                        <span className="italic font-light opacity-90">quem vive da beleza</span>
                    </h1>

                    <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-xl mb-12 font-light">
                        Descartáveis, biossegurança e acessórios que fazem parte da rotina de quem trabalha com cuidado, técnica e presença.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5">
                        <Link
                            href="/produtos"
                            className="px-10 py-4 bg-transparent border border-white text-white font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 text-center"
                        >
                            Ver produtos essenciais
                        </Link>
                        <Link
                            href="/produtos"
                            className="px-10 py-4 bg-[#C60B12] text-white font-bold text-sm uppercase tracking-widest hover:bg-[#C60B12]/90 transition-all duration-300 text-center"
                        >
                            Comprar agora
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
