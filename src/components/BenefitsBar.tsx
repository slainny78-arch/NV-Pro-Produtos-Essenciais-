"use client";

import React from "react";
import { Truck, ShieldCheck, CreditCard, Users2 } from "lucide-react";

export default function BenefitsBar() {
  const benefits = [
    {
      icon: <Users2 className="w-4 h-4" />,
      text: "Venda exclusiva para profissionais",
    },
    {
      icon: <Truck className="w-4 h-4" />,
      text: "Entrega rápida em Joinville",
    },
    {
      icon: <ShieldCheck className="w-4 h-4" />,
      text: "Envios para outras regiões",
    },
    {
      icon: <CreditCard className="w-4 h-4" />,
      text: "Pagamento via Pix e cartão",
    },
  ];

  return (
    <div className="bg-[#111111] text-[#F5F1ED] py-2 border-b border-[#333333]">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-y-2 gap-x-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2 text-[10px] md:text-xs font-medium uppercase tracking-wider">
              <span className="text-primary">{benefit.icon}</span>
              <span>{benefit.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
