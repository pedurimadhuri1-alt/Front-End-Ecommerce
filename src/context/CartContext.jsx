import { createContext, useContext, useEffect, useState } from "react";
import { getCart } from "../api/cartApi";

const CartContext = createContext(null);
const STORAGE_KEY = "homestore-cart";

function readCart() {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(stored)
            ? stored.filter((item) => item?.product?._id && Number(item.quantity) > 0)
            : [];
    } catch (error) {
        console.error("Could not read the saved cart:", error);
        return [];
    }
}

export function CartProvider({ children }) {
    const [items, setItems] = useState(readCart);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch (error) {
            console.error("Could not save the cart:", error);
        }
    }, [items]);

    useEffect(() => {
        if (!localStorage.getItem("token")) return undefined;
        let active = true;
        getCart()
            .then((response) => {
                const serverItems = response.data?.cart?.items || response.data?.items || [];
                if (active && serverItems.length) {
                    setItems((current) => current.length ? current : serverItems);
                }
            })
            .catch((error) => {
                console.error("Could not sync the saved cart with the account:", error);
            });
        return () => { active = false; };
    }, []);

    const addItem = (product, quantity = 1) => {
        if (!product?._id || product.stock === 0) return;
        setItems((current) => {
            const existing = current.find((item) => item.product._id === product._id);
            if (!existing) return [...current, { product, quantity }];
            return current.map((item) => item.product._id === product._id
                ? { product, quantity: Math.min(item.quantity + quantity, product.stock || Infinity) }
                : item);
        });
    };

    const updateQuantity = (productId, quantity) => {
        setItems((current) => current.map((item) => {
            if (item.product._id !== productId) return item;
            const maximum = item.product.stock || Infinity;
            return { ...item, quantity: Math.max(1, Math.min(Number(quantity) || 1, maximum)) };
        }));
    };

    const removeItem = (productId) => {
        setItems((current) => current.filter((item) => item.product._id !== productId));
    };

    const clearCart = () => setItems([]);
    const value = {
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");
    return context;
}