"use client";
import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
    // Conforme solicitação do usuário
    const whatsappUrl = "https://api.whatsapp.com/send?phone=5547997660480&text=Olá!%20Preciso%20de%20ajuda%20com%20um%20pedido%20na%20NV%20PRO.";

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-[#C60B12] hover:bg-[#A3080E] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            aria-label="Fale conosco no WhatsApp"
        >
            <MessageCircle className="w-7 h-7" />
            {/* Optional Ping Effect 
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-white/20"></span>
      </span> */}
        </a>
    );
}
