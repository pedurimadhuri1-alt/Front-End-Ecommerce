import { createContext, useContext, useState } from "react";

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {

    const [compareProducts, setCompareProducts] = useState([]);

    const addToCompare = (product) => {

        const exists = compareProducts.find(
            item => item._id === product._id
        );

        if (exists) return;

        if (compareProducts.length >= 4) {

            alert("Maximum 4 products");

            return;
        }

        setCompareProducts([
            ...compareProducts,
            product
        ]);

    };

    const removeFromCompare = (id) => {

        setCompareProducts(

            compareProducts.filter(
                item => item._id !== id
            )

        );

    };

    const clearCompare = () => {

        setCompareProducts([]);

    };

    return (

        <CompareContext.Provider
            value={{
                compareProducts,
                addToCompare,
                removeFromCompare,
                clearCompare
            }}
        >

            {children}

        </CompareContext.Provider>

    );

};

export const useCompare = () => useContext(CompareContext);