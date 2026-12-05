import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";
import HeroSlider from "../components/HeroSlider";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import MOCK_PRODUCTS, { filterMockProducts } from "../data/mockProducts";
import "./Home.css";

const SORT_OPTIONS = [
    { value: "",          label: "Featured" },
    { value: "priceLow",  label: "Price: Low to High" },
    { value: "priceHigh", label: "Price: High to Low" },
    { value: "rating",    label: "Popular" },
    { value: "newest",    label: "Newest Arrivals" },
];

export default function Home({ catalogOnly = false }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts]           = useState([]);
    const [recentProducts, setRecentProducts] = useState([]);
    const [page, setPage]                   = useState(1);
    const [totalPages, setTotalPages]       = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);
    const [loading, setLoading]             = useState(true);

    // Filters
    const [keyword,  setKeyword]  = useState(() => searchParams.get("keyword") || "");
    const [category, setCategory] = useState(() => searchParams.get("category") || "");
    const [brand,    setBrand]    = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sort,     setSort]     = useState(() => searchParams.get("sort") || "");

    useEffect(() => {
        setKeyword(searchParams.get("keyword") || "");
        setCategory(searchParams.get("category") || "");
        setSort(searchParams.get("sort") || "");
    }, [searchParams]);

    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            // Send a high limit so ALL products are returned on page 1.
            // The backend has no cap — it honours whatever limit is sent.
            const params = { page, limit: 100, sort };
            if (keyword)  params.keyword  = keyword;
            if (category) params.category = category;
            if (brand)    params.brand    = brand;
            if (minPrice) params.minPrice = minPrice;
            if (maxPrice) params.maxPrice = maxPrice;

            const res = await API.get("/products", { params });
            setProducts(res.data.products || []);
            setTotalPages(res.data.totalPages || 1);
            setTotalProducts(res.data.total || res.data.products?.length || 0);
        } catch (err) {
            console.error("Failed to fetch products:", err);
            setProducts(filterMockProducts(MOCK_PRODUCTS, {
                keyword, category, brand, minPrice, maxPrice, sort,
            }));
            setTotalPages(1);
            setTotalProducts(filterMockProducts(MOCK_PRODUCTS, {
                keyword, category, brand, minPrice, maxPrice, sort,
            }).length);
        } finally {
            setLoading(false);
        }
    }, [page, keyword, category, brand, minPrice, maxPrice, sort]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Load recently viewed from localStorage
    useEffect(() => {
        const recent = JSON.parse(localStorage.getItem("recentProducts")) || [];
        setRecentProducts(recent);
    }, []);

    // Reset to page 1 when filters change
    const handleFilterChange = (setter) => (e) => {
        setPage(1);
        setter(e.target.value);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Pagination window: show max 5 page buttons
    const getPaginationRange = () => {
        const delta = 2;
        const range = [];
        const left  = Math.max(1, page - delta);
        const right = Math.min(totalPages, page + delta);
        for (let i = left; i <= right; i++) range.push(i);
        return range;
    };

    const hasFilters = Boolean(keyword || category || brand || minPrice || maxPrice);
    const showcaseProducts = products.length ? products : MOCK_PRODUCTS;
    const clearFilters = () => {
        setKeyword("");
        setCategory("");
        setBrand("");
        setMinPrice("");
        setMaxPrice("");
        setSort("");
        setSearchParams({}, { replace: true });
    };

    return (
        <div className="home-page">

            {/* ── Hero Banner ── */}
            {!catalogOnly && <HeroSlider />}

            {/* ── Shop by Category ── */}
            {!catalogOnly && <Categories />}

            {/* ── Main content ── */}
            <div className="home-inner">
                {!catalogOnly && !hasFilters && (
                    <div className="home-showcase">
                        <section className="home-shelf" id="daily-deals">
                            <div className="home-shelf-heading">
                                <div>
                                    <span className="home-eyebrow">Limited-time offers</span>
                                    <h2>Today’s deals</h2>
                                </div>
                                <span className="home-shelf-note">Top picks at prices worth a second look</span>
                            </div>
                            <div className="home-shelf-grid">
                                {showcaseProducts.slice(0, 4).map((product) => (
                                    <ProductCard key={`deal-${product._id}`} product={product} />
                                ))}
                            </div>
                        </section>

                        <section className="home-shelf">
                            <div className="home-shelf-heading">
                                <div>
                                    <span className="home-eyebrow">Popular right now</span>
                                    <h2>Trending in India</h2>
                                </div>
                                <span className="home-shelf-note">Customer favourites, all in one place</span>
                            </div>
                            <div className="home-shelf-grid">
                                {showcaseProducts.slice(2, 6).map((product) => (
                                    <ProductCard key={`trend-${product._id}`} product={product} />
                                ))}
                            </div>
                        </section>

                        <section className="home-shelf">
                            <div className="home-shelf-heading">
                                <div>
                                    <span className="home-eyebrow">Loved by shoppers</span>
                                    <h2>Best sellers</h2>
                                </div>
                                <span className="home-shelf-note">Highly rated essentials for every day</span>
                            </div>
                            <div className="home-shelf-grid">
                                {showcaseProducts.slice(4, 8).map((product) => (
                                    <ProductCard key={`seller-${product._id}`} product={product} />
                                ))}
                            </div>
                        </section>
                    </div>
                )}

                {/* ── Filter Bar ── */}
                <div className="home-filter-bar">
                    <div className="home-filter-intro">
                        <span className="home-eyebrow">Find your next favourite</span>
                        <h2>{catalogOnly ? "Browse all products" : "Shop all products"}</h2>
                    </div>
                    <div className="home-filter-group">
                        <label className="home-filter-label">Keyword</label>
                        <input
                            type="text"
                            placeholder="Search products…"
                            value={keyword}
                            onChange={handleFilterChange(setKeyword)}
                            className="home-filter-input"
                            aria-label="Search by keyword"
                        />
                    </div>

                    <div className="home-filter-group">
                        <label className="home-filter-label">Category</label>
                        <input
                            type="text"
                            placeholder="e.g. Mobiles"
                            value={category}
                            onChange={handleFilterChange(setCategory)}
                            className="home-filter-input"
                            aria-label="Filter by category"
                        />
                    </div>

                    <div className="home-filter-group">
                        <label className="home-filter-label">Brand</label>
                        <input
                            type="text"
                            placeholder="e.g. Samsung"
                            value={brand}
                            onChange={handleFilterChange(setBrand)}
                            className="home-filter-input"
                            aria-label="Filter by brand"
                        />
                    </div>

                    <div className="home-filter-group">
                        <label className="home-filter-label">Min Price (₹)</label>
                        <input
                            type="number"
                            placeholder="0"
                            value={minPrice}
                            min={0}
                            onChange={handleFilterChange(setMinPrice)}
                            className="home-filter-input"
                            aria-label="Minimum price"
                        />
                    </div>

                    <div className="home-filter-group">
                        <label className="home-filter-label">Max Price (₹)</label>
                        <input
                            type="number"
                            placeholder="Any"
                            value={maxPrice}
                            min={0}
                            onChange={handleFilterChange(setMaxPrice)}
                            className="home-filter-input"
                            aria-label="Maximum price"
                        />
                    </div>

                    <div className="home-filter-group">
                        <label className="home-filter-label">Sort By</label>
                        <select
                            value={sort}
                            onChange={handleFilterChange(setSort)}
                            className="home-filter-select"
                            aria-label="Sort products"
                        >
                            {SORT_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    {hasFilters && (
                        <button className="home-clear-filters" type="button" onClick={clearFilters}>
                            Clear filters
                        </button>
                    )}
                </div>

                {/* ── Section header ── */}
                <div className="home-section-header" id="products">
                    <h1 className="home-section-title">
                        {hasFilters
                            ? "Results"
                            : "All Products"}
                    </h1>
                    {!loading && (
                        <p className="home-result-count">
                            {totalProducts} product{totalProducts !== 1 ? "s" : ""}
                        </p>
                    )}
                </div>

                {/* ── Products ── */}
                {loading ? (
                    <div className="home-loading">
                        <div className="home-spinner" />
                        <p>Loading products…</p>
                    </div>
                ) : products.length === 0 ? (
                    <div className="home-empty">
                        <p className="home-empty-title">No results for your search.</p>
                        <p className="home-empty-sub">
                            Try adjusting your filters or search with a different keyword.
                        </p>
                    </div>
                ) : (
                    <div className="home-product-grid">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}

                {/* ── Pagination ── */}
                {!loading && totalPages > 1 && (
                    <div className="home-pagination">
                        <button
                            className="home-page-btn"
                            disabled={page === 1}
                            onClick={() => handlePageChange(page - 1)}
                            aria-label="Previous page"
                        >
                            ← Previous
                        </button>

                        {getPaginationRange().map((p) => (
                            <button
                                key={p}
                                className={`home-page-btn ${p === page ? "home-page-btn--active" : ""}`}
                                onClick={() => handlePageChange(p)}
                                aria-label={`Page ${p}`}
                                aria-current={p === page ? "page" : undefined}
                            >
                                {p}
                            </button>
                        ))}

                        <button
                            className="home-page-btn"
                            disabled={page === totalPages}
                            onClick={() => handlePageChange(page + 1)}
                            aria-label="Next page"
                        >
                            Next →
                        </button>
                    </div>
                )}

                {/* ── Recently Viewed ── */}
                {recentProducts.length > 0 && (
                    <div className="home-recent">
                        <h2 className="home-recent-title">Your Recently Viewed Items</h2>
                        <div className="home-product-grid">
                            {recentProducts.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
