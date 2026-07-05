"use client";

import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import ThemePreviewProvider from "@/context/ThemePreviewProvider";

export default function ClientProviders({ children, initialThemeData, initialColorData }: { children: React.ReactNode; initialThemeData: any; initialColorData: any }) {
    return (
        <AuthProvider>
            <CartProvider>
                <FavoritesProvider>
                    <ThemePreviewProvider initialData={initialThemeData} initialColors={initialColorData}>
                        {children}
                    </ThemePreviewProvider>
                </FavoritesProvider>
            </CartProvider>
        </AuthProvider>
    );
}
