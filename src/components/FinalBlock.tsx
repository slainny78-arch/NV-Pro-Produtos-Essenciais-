import Image from 'next/image';
import Link from 'next/link';
import { Package, Shield, Truck, Zap } from 'lucide-react';

const icons = [
    { icon: Zap, text: 'Rapidez expressa' },
    { icon: Shield, text: 'Biossegurança total' },
    { icon: Package, text: 'Essentials diários' },
    { icon: Truck, text: 'Pronta entrega' },
];

export default function FinalBlock() {
    return (
        <section className="py-24 bg-[#F9F7F5] border-t border-[#F5F1ED]">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#111111] mb-16 tracking-tight">
                        Feito para profissionais da beleza
                    </h2>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                        {icons.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <div key={idx} className="flex flex-col items-center group">
                                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm border border-[#333333]/5 group-hover:bg-[#111111] group-hover:scale-110 transition-all duration-300">
                                        <Icon className="w-6 h-6 text-[#C60B12] group-hover:text-white" />
                                    </div>
                                    <span className="text-sm font-bold font-heading text-[#111111] uppercase tracking-widest">
                                        {item.text}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
