import Image from "next/image";
import Link from "next/link";

export default function InstitutionalBanner() {
    return (
        <section className="relative min-h-[60vh] flex items-center bg-[#111111] overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/banner-premium.png"
                    alt="NV PRO Institutional"
                    fill
                    className="object-cover object-center opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 py-20">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-[#C60B12] uppercase tracking-[0.3em] font-bold text-sm mb-6 block">
                        NV PRO
                    </span>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-8 text-white leading-tight">
                        Na rotina de quem <br className="hidden md:block" />
                        <span className="italic font-light">vive da beleza</span>
                    </h2>

                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                        Profissionais que trabalham todos os dias com cuidado, técnica e dedicação contam com os essenciais da NV PRO.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                        <Link
                            href="/produtos"
                            className="w-full sm:w-auto bg-[#F5F1ED] text-[#111111] font-bold py-4 px-10 tracking-widest hover:bg-white transition-all uppercase text-xs"
                        >
                            Ver produtos essenciais
                        </Link>
                        <Link
                            href="/produtos"
                            className="w-full sm:w-auto bg-[#C60B12] text-white font-bold py-4 px-10 tracking-widest hover:bg-[#C60B12]/90 transition-all uppercase text-xs"
                        >
                            Comprar agora
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
