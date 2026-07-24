import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCart } from "../api/cartApi";
import { getWishlist } from "../api/wishlistApi";
import { useCompare } from "../context/CompareContext";
import "./Navbar.css";

const CATEGORIES = [
    "All Departments","Mobiles","Laptops","Electronics",
    "Fashion","Home & Kitchen","Books","Sports","Beauty","Toys",
];

export default function Navbar() {
    const navigate   = useNavigate();
    const accountRef = useRef(null);

    const [keyword,   setKeyword]   = useState("");
    const [category,  setCategory]  = useState("All Departments");
    const [cartCount, setCartCount] = useState(0);
    const [wishCount, setWishCount] = useState(0);

    const { compareProducts } = useCompare();
    const user = JSON.parse(localStorage.getItem("user") || "null");

    /* ── badge counts ── */
    useEffect(() => {
        if (!user) { setCartCount(0); setWishCount(0); return; }
        getCart()
            .then((r) => {
                const items = r.data?.cart?.items || r.data?.items || [];
                setCartCount(items.reduce((s, i) => s + (i.quantity || 1), 0));
            })
            .catch(() => setCartCount(0));
        getWishlist()
            .then((r) => {
                const items = r.data?.wishlist?.products || r.data?.products || [];
                setWishCount(items.length);
            })
            .catch(() => setWishCount(0));
    }, [user?._id]);

    /* ── search ── */
    const handleSearch = (e) => {
        e?.preventDefault();
        const q = keyword.trim();
        if (!q) return;
        const cat = category !== "All Departments"
            ? `&category=${encodeURIComponent(category)}` : "";
        navigate(`/search?keyword=${encodeURIComponent(q)}${cat}`);
    };

    /* ── sign out ── */
    const handleSignOut = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigate("/login");
    };

    const isAdmin = user?.role === "admin";
    const cmpCount = (compareProducts || []).length;

    return (
        <header className="nb-root">
            {/* ══ TOP BAR ══ */}
            <div className="nb-top">

                {/* Logo */}
                <Link to="/" className="nb-logo" aria-label="Home Store homepage">
                    <span className="nb-logo-text">Home</span>
                    <span className="nb-logo-text2">Store</span>
                    <span className="nb-logo-dot">.in</span>
                </Link>

                {/* Deliver to */}
                <div className="nb-deliver">
                    <span className="nb-deliver-top">Deliver to</span>
                    <span className="nb-deliver-bot">
                        <span className="nb-pin">📍</span> India
                    </span>
                </div>

                {/* ── Search bar ── */}
                <form className="nb-search" onSubmit={handleSearch} role="search">
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="nb-search-cat"
                        aria-label="Search category"
                    >
                        {CATEGORIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                    <span className="nb-search-divider" />
                    <input
                        type="search"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        placeholder="Search Home Store"
                        className="nb-search-input"
                        aria-label="Search products"
                        autoComplete="off"
                    />
                    <button type="submit" className="nb-search-btn" aria-label="Search">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                        </svg>
                    </button>
                </form>

                {/* ── Right icons ── */}
                <nav className="nb-right" aria-label="Account and shopping">

                    {/* Account dropdown */}
                    <div className="nb-account-wrap" ref={accountRef}>
                        <button className="nb-item nb-item--btn" aria-haspopup="true">
                            <span className="nb-item-top">
                                {user ? `Hello, ${user.name.split(" ")[0]}` : "Hello, sign in"}
                            </span>
                            <span className="nb-item-bot nb-item-bot--arrow">
                                Account &amp; Lists ▾
                            </span>
                        </button>
                        <div className="nb-account-drop" role="menu">
                            {!user && (
                                <div className="nb-drop-signin">
                                    <Link to="/login" className="nb-drop-signin-btn">Sign In</Link>
                                    <p className="nb-drop-new">
                                        New customer?&nbsp;
                                        <Link to="/register" className="nb-drop-new-link">Start here</Link>
                                    </p>
                                </div>
                            )}
                            <div className="nb-drop-cols">
                                <div className="nb-drop-col">
                                    <p className="nb-drop-heading">Your Account</p>
                                    <Link to="/profile"  className="nb-drop-link">Your Profile</Link>
                                    <Link to="/orders"   className="nb-drop-link">Your Orders</Link>
                                    <Link to="/wishlist" className="nb-drop-link">Your Wish List</Link>
                                    <Link to="/address"  className="nb-drop-link">Manage Addresses</Link>
                                </div>
                                <div className="nb-drop-col">
                                    <p className="nb-drop-heading">Quick Links</p>
                                    <Link to="/cart"    className="nb-drop-link">Cart</Link>
                                    <Link to="/compare" className="nb-drop-link">Compare</Link>
                                    {isAdmin && (
                                        <Link to="/admin" className="nb-drop-link">Admin Panel</Link>
                                    )}
                                </div>
                            </div>
                            {user && (
                                <div className="nb-drop-footer">
                                    <button onClick={handleSignOut} className="nb-drop-signout">
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Returns & Orders */}
                    <Link to="/orders" className="nb-item">
                        <span className="nb-item-top">Returns</span>
                        <span className="nb-item-bot">&amp; Orders</span>
                    </Link>

                    {/* Wishlist */}
                    <Link to="/wishlist" className="nb-item" aria-label={`Wish List, ${wishCount} items`}>
                        <span className="nb-item-top">Your</span>
                        <span className="nb-item-bot">
                            <span className="nb-wish-wrap">
                                <span className="nb-wish-icon">♡</span>
                                {wishCount > 0 && (
                                    <span className="nb-wish-count">{wishCount > 99 ? "99+" : wishCount}</span>
                                )}
                            </span>
                            Wish List
                        </span>
                    </Link>

                    {/* Cart */}
                    <Link to="/cart" className="nb-item nb-cart" aria-label={`Cart, ${cartCount} items`}>
                        <span className="nb-cart-icon-wrap">
                            <svg className="nb-cart-svg" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM5.17 5H21l-1.68 8.39a2 2 0 01-1.95 1.61H8.75a2 2 0 01-1.97-1.67L5.17 5zM3 3H1"/>
                            </svg>
                            {cartCount > 0 && (
                                <span className="nb-cart-count">{cartCount > 99 ? "99+" : cartCount}</span>
                            )}
                        </span>
                        <span className="nb-cart-label">Cart</span>
                    </Link>
                </nav>
            </div>

            {/* ══ BOTTOM NAV BAR ══ */}
            <nav className="nb-bot" aria-label="Department navigation">
                <button className="nb-bot-item nb-bot-all">
                    <span className="nb-hamburger"><i/><i/><i/></span> All
                </button>
                <Link to="/"             className="nb-bot-item">Home</Link>
                <Link to="/orders"       className="nb-bot-item">Today's Deals</Link>
                <Link to="/cart"         className="nb-bot-item">Cart</Link>
                <Link to="/wishlist"     className="nb-bot-item">Wish List</Link>
                <Link to="/orders"       className="nb-bot-item">Orders</Link>
                <Link to="/address"      className="nb-bot-item">Addresses</Link>
                <Link to="/profile"      className="nb-bot-item">Account</Link>
                <Link to="/compare"      className="nb-bot-item">
                    Compare{cmpCount > 0 && <span className="nb-bot-badge">{cmpCount}</span>}
                </Link>
                {isAdmin && <>
                    <Link to="/admin"            className="nb-bot-item nb-bot-admin">Dashboard</Link>
                    <Link to="/admin/products"   className="nb-bot-item nb-bot-admin">Products</Link>
                    <Link to="/admin/orders"     className="nb-bot-item nb-bot-admin">Orders</Link>
                    <Link to="/admin/users"      className="nb-bot-item nb-bot-admin">Users</Link>
                </>}
            </nav>
        </header>
    );
}
