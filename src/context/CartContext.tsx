"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CartItem {
    id: number | string;
    name: string;
    price: number;
    qty: number;
    imagePlaceholder?: string;
    image?: string;
    category?: string;
}

interface CartContextType {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'qty'> & { qty?: number }) => void;
    removeItem: (id: number | string) => void;
    updateQty: (id: number | string, qty: number) => void;
    clearCart: () => void;
    totalItems: number;
    subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const savedCart = localStorage.getItem('nvpro_cart');
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart));
            } catch (e) {
                console.error('Failed to parse cart', e);
            }
        }
    }, []);

    useEffect(() => {
        if (isMounted) {
            localStorage.setItem('nvpro_cart', JSON.stringify(items));
        }
    }, [items, isMounted]);

    const addItem = (newItem: Omit<CartItem, 'qty'> & { qty?: number }) => {
        setItems(prev => {
            const existing = prev.find(item => item.id === newItem.id);
            const addQty = newItem.qty || 1;

            if (existing) {
                return prev.map(item =>
                    item.id === newItem.id ? { ...item, qty: item.qty + addQty } : item
                );
            }
            return [...prev, { ...newItem, qty: addQty }];
        });
    };

    const removeItem = (id: number | string) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQty = (id: number | string, qty: number) => {
        if (qty <= 0) {
            removeItem(id);
            return;
        }
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, qty } : item
        ));
    };

    const clearCart = () => setItems([]);

    const totalItems = items.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = items.reduce((acc, item) => acc + (item.price * item.qty), 0);

    // Return empty provider during SSR to avoid hydration mismatch
    if (!isMounted) {
        return (
            <CartContext.Provider value={{ items: [], addItem, removeItem, updateQty, clearCart, totalItems: 0, subtotal: 0 }}>
                {children}
            </CartContext.Provider>
        );
    }

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, totalItems, subtotal }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
