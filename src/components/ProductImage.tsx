"use client";
import React, { useState } from 'react';

interface ProductImageProps {
    src?: string;
    alt: string;
    placeholder: string;
    className?: string;
}

export default function ProductImage({ src, alt, placeholder, className }: ProductImageProps) {
    const [error, setError] = useState(false);

    if (!src || error) {
        return (
            <div className={`bg-[#F5F1ED] flex items-center justify-center text-[#333333]/20 font-bold ${className || 'h-full w-full'}`}>
                {placeholder}
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            onError={() => setError(true)}
            className={`object-cover w-full h-full ${className || ''}`}
        />
    );
}
