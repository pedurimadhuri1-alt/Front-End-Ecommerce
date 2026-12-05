import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";
import MOCK_PRODUCTS, { filterMockProducts } from "../data/mockProducts";
import "./Search.css";

const CATEGORIES = ["", "Mobiles", "Laptops", "Electronics", "Fashion", "Shoes", "Home & Kitchen", "Home Appliances", "Groceries", "Books", "Sports", "Beauty"];

export default function Search() {
    const [searchParams, setSearchParams] = useSearchParams();
    const keyword = searchParams.get("keyword") || "";
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: searchParams.get("category") || "",
        minPrice: "",
        maxPrice: "",
        sort: "",
    });

    useEffect(() => {
        setFilters((current) => ({
            ...current,
            category: searchParams.get("category") || "",
        }));
    }, [searchParams]);

    useEffect(() => {
        let cancelled = false;
        const searchProducts = async () => {
            setLoading(true);
            const params = { keyword };
            if (filters.category) params.category = filters.category;
            if (filters.minPrice) params.minPrice = filters.minPrice;
            if (filters.maxPrice) params.maxPrice = filters.maxPrice;
            if (filters.sort) params.sort = filters.sort;

            try {
                const res = await API.get("/products", { params });
                if (!cancelled) setProducts(res.data.products || []);
            } catch (err) {
                console.error("Failed to search products:", err);
                if (!cancelled) {
                    setProducts(filterMockProducts(MOCK_PRODUCTS, { keyword, ...filters }));
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };
        searchProducts();
        return () => { cancelled = true; };
    }, [keyword, filters]);

    const updateFilter = (event) => {
        const { name, value } = event.target;
        setFilters((current) => ({ ...current, [name]: value }));
        if (name === "category") {
            const nextParams = new URLSearchParams(searchParams);
            if (value) nextParams.set("category", value);
            else nextParams.delete("category");
            setSearchParams(nextParams, { replace: true });
        }
    };

    return (
        <main className="search-page">
            <div className="search-heading">
                <div>
                    <span className="search-eyebrow">The right find, right on time</span>
                    <h1>Search results</h1>
                    <p>
                        {keyword ? <>Showing results for <strong>“{keyword}”</strong></> : "Explore products from across the store"}
                        {!loading && <span className="search-result-count"> · {products.length} items</span>}
                    </p>
                </div>
                <Link to="/" className="search-home-link">Continue shopping</Link>
            </div>

            <div className="search-layout">
                <aside className="search-filters" aria-label="Product filters">
                    <h2>Refine your results</h2>
                    <label>
                        Department
                        <select name="category" value={filters.category} onChange={updateFilter}>
                            {CATEGORIES.map((category) => (
                                <option key={category || "all"} value={category}>{category || "All departments"}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Minimum price
                        <input name="minPrice" type="number" min="0" placeholder="₹ 0" value={filters.minPrice} onChange={updateFilter} />
                    </label>
                    <label>
                        Maximum price
                        <input name="maxPrice" type="number" min="0" placeholder="No limit" value={filters.maxPrice} onChange={updateFilter} />
                    </label>
                    <label>
                        Sort by
                        <select name="sort" value={filters.sort} onChange={updateFilter}>
                            <option value="">Featured</option>
                            <option value="priceLow">Price: Low to High</option>
                            <option value="priceHigh">Price: High to Low</option>
                            <option value="rating">Popular</option>
                            <option value="newest">Newest Arrivals</option>
                        </select>
                    </label>
                </aside>

                <section className="search-results" aria-live="polite">
                    {loading ? (
                        <div className="search-state"><span className="search-spinner" />Finding products for you…</div>
                    ) : products.length === 0 ? (
                        <div className="search-state search-empty">
                            <span className="search-empty-icon">⌕</span>
                            <h2>No products found</h2>
                            <p>Try a different search or remove a filter to see more results.</p>
                            <Link to="/">Browse all products</Link>
                        </div>
                    ) : (
                        <div className="search-product-grid">
                            {products.map((product) => <ProductCard key={product._id} product={product} />)}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}