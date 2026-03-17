"use client";

import React from "react";
import { Truck, ShieldCheck, CreditCard, Users2 } from "lucide-react";

export default function BenefitsBar() {
  const benefits = [
    {
      icon: <Users2 className="w-4 h-4" />,
      text: "Venda exclusiva para profissionais da beleza",
    },
    {
      icon: <Truck className="w-4 h-4" />,
      text: "Entrega rápida em Joinville",
    },
    {
      icon: <ShieldCheck className="w-4 h-4" />,
      text: "Envios para todo o Brasil",
    },
    {
      icon: <CreditCard className="w-4 h-4" />,
      text: "Pagamento seguro via Pix e cartão",
    },
  ];

  return (
    <div className="bg-[#111111] text-[#F5F1ED] py-2 border-b border-[#333333]">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-y-2 gap-x-4">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#F5F1ED]/90 tracking-wide">
              <span className="text-primary">{benefit.icon}</span>
              <span>{benefit.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
