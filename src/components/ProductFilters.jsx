import { useState } from "react";

export default function ProductFilters({ onFilter }) {

    const [keyword, setKeyword] = useState("");
    const [category, setCategory] = useState("");
    const [brand, setBrand] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const applyFilters = () => {

        onFilter({
            keyword,
            category,
            brand,
            minPrice,
            maxPrice
        });

    };

    const clearFilters = () => {

        setKeyword("");
        setCategory("");
        setBrand("");
        setMinPrice("");
        setMaxPrice("");

        onFilter({
            keyword: "",
            category: "",
            brand: "",
            minPrice: "",
            maxPrice: ""
        });

    };

    return (

        <div className="bg-white shadow rounded-lg p-5">

            <h2 className="text-2xl font-bold mb-5">
                Filters
            </h2>

            {/* Search */}

            <input
                type="text"
                placeholder="Search Product..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="border p-2 rounded w-full mb-4"
            />

            {/* Category */}

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border p-2 rounded w-full mb-4"
            >

                <option value="">All Categories</option>

                <option value="Mobiles">Mobiles</option>

                <option value="Laptops">Laptops</option>

                <option value="Fashion">Fashion</option>

                <option value="Electronics">Electronics</option>

                <option value="Books">Books</option>

            </select>

            {/* Brand */}

            <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="border p-2 rounded w-full mb-4"
            >

                <option value="">All Brands</option>

                <option value="Apple">Apple</option>

                <option value="Samsung">Samsung</option>

                <option value="Sony">Sony</option>

                <option value="Nike">Nike</option>

                <option value="HP">HP</option>

            </select>

            {/* Price */}

            <input
                type="number"
                placeholder="Minimum Price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="border p-2 rounded w-full mb-4"
            />

            <input
                type="number"
                placeholder="Maximum Price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="border p-2 rounded w-full mb-5"
            />

            <button
                onClick={applyFilters}
                className="w-full bg-yellow-400 hover:bg-yellow-500 py-2 rounded font-bold"
            >
                Apply Filters
            </button>

            <button
                onClick={clearFilters}
                className="w-full bg-gray-300 hover:bg-gray-400 py-2 rounded mt-3"
            >
                Clear Filters
            </button>

        </div>

    );

}