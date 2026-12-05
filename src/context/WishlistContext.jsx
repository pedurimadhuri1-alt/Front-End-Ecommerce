import { createContext, useContext, useEffect, useState } from "react";
import { getWishlist } from "../api/wishlistApi";

const WishlistContext = createContext(null);
const STORAGE_KEY = "homestore-wishlist";

function readWishlist() {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(stored) ? stored.filter((product) => product?._id) : [];
    } catch (error) {
        console.error("Could not read the saved wishlist:", error);
        return [];
    }
}

export function WishlistProvider({ children }) {
    const [products, setProducts] = useState(readWishlist);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        } catch (error) {
            console.error("Could not save the wishlist:", error);
        }
    }, [products]);

    useEffect(() => {
        if (!localStorage.getItem("token")) return undefined;
        let active = true;
        getWishlist()
            .then((response) => {
                const wishlist = response.data?.wishlist;
                const serverProducts = Array.isArray(wishlist)
                    ? wishlist
                    : wishlist?.products || response.data?.products || [];
                if (active && serverProducts.length) {
                    setProducts((current) => current.length ? current : serverProducts);
                }
            })
            .catch((error) => {
                console.error("Could not sync the saved wishlist with the account:", error);
            });
        return () => { active = false; };
    }, []);

    const addProduct = (product) => {
        if (!product?._id) return;
        setProducts((current) => current.some((item) => item._id === product._id)
            ? current
            : [...current, product]);
    };
    const removeProduct = (productId) => {
        setProducts((current) => current.filter((product) => product._id !== productId));
    };
    const toggleProduct = (product) => {
        if (products.some((item) => item._id === product?._id)) removeProduct(product._id);
        else addProduct(product);
    };
    const hasProduct = (productId) => products.some((item) => item._id === productId);

    const value = {
        products,
        addProduct,
        removeProduct,
        toggleProduct,
        hasProduct,
    };

    return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (!context) throw new Error("useWishlist must be used within a WishlistProvider");
    return context;
}
