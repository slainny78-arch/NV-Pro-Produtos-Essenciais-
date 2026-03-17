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
                    <span className="text-primary uppercase tracking-[0.3em] font-black text-xs mb-12 block">
                        COMPROMISSO COM A SUA ROTINA
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left border-t border-white/10 pt-12">
                        <div className="flex flex-col gap-4">
                            <div className="w-12 h-1 bg-primary"></div>
                            <p className="text-xl md:text-2xl font-heading font-bold text-white leading-tight uppercase tracking-tighter">
                                Feito para quem precisa repor rápido sem parar o atendimento.
                            </p>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="w-12 h-1 bg-primary"></div>
                            <p className="text-xl md:text-2xl font-heading font-bold text-white leading-tight uppercase tracking-tighter">
                                Pensado para profissionais que vivem da beleza todos os dias.
                            </p>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="w-12 h-1 bg-primary"></div>
                            <p className="text-xl md:text-2xl font-heading font-bold text-white leading-tight uppercase tracking-tighter">
                                Agilidade e praticidade para a rotina de quem atende com excelência.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
