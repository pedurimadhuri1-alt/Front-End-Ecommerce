import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useCompare } from "../context/CompareContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { addToCart } from "../api/cartApi";
import { addToWishlist, removeWishlist } from "../api/wishlistApi";
import "./ProductCard.css";

const PLACEHOLDER = "/product-images/product-placeholder.svg";
const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://back-end-ecommerce-1.onrender.com";

function getImageUrl(image) {
    if (!image?.url) return PLACEHOLDER;
    if (image.url.startsWith("/product-images/")) return image.url;
    return image.url.startsWith("http")
        ? image.url
        : `${API_BASE}${image.url}`;
}

function StarRating({ rating, reviewCount }) {
    const full = Math.round(rating || 0);
    return (
        <div className="pc-rating-row">
            <span className="pc-stars" aria-label={`${rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className={s <= full ? "star filled" : "star"}>
                        ★
                    </span>
                ))}
            </span>
            <span className="pc-rating-value">
                {Number(rating || 0).toFixed(1)}
            </span>
            {reviewCount > 0 && (
                <span className="pc-review-count">({reviewCount})</span>
            )}
        </div>
    );
}

// Cart button states
const BTN_IDLE    = "idle";
const BTN_ADDED   = "added";

export default function ProductCard({ product }) {
    const { addToCompare } = useCompare();
    const { addItem } = useCart();
    const { toggleProduct, hasProduct } = useWishlist();
    const navigate = useNavigate();

    const [cartState, setCartState] = useState(BTN_IDLE);

    const imageUrl    = getImageUrl(product.image);
    const isOutOfStock = product.stock === 0;
    const isWishlisted = hasProduct(product._id);

    const discountPct =
        product.originalPrice && product.originalPrice > product.price
            ? Math.round(
                  ((product.originalPrice - product.price) /
                      product.originalPrice) *
                      100
              )
            : 0;

    // ── Add to Cart ────────────────────────────────────────────────────────
    const handleAddToCart = (e) => {
        e.preventDefault(); // stop Link navigation
        e.stopPropagation();

        const token = localStorage.getItem("token");
        addItem(product);
        setCartState(BTN_ADDED);
        toast.success("Added to your cart");
        window.setTimeout(() => setCartState(BTN_IDLE), 2200);
        if (token) {
            addToCart(product._id).catch((error) => {
                console.error("Could not sync cart addition with the account:", error);
            });
        }
    };

    const handleBuyNow = () => {
        addItem(product);
        const token = localStorage.getItem("token");
        if (token) {
            addToCart(product._id).catch((error) => {
                console.error("Could not sync purchase with the account:", error);
            });
        }
        navigate("/checkout", { state: { buyNow: true, productId: product._id } });
    };

    const handleWishlist = (event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleProduct(product);
        const token = localStorage.getItem("token");
        if (token) {
            const request = isWishlisted
                ? removeWishlist(product._id)
                : addToWishlist(product._id);
            request.catch((error) => {
                console.error("Could not sync wishlist update with the account:", error);
            });
        }
        toast.success(isWishlisted ? "Removed from your wishlist" : "Saved to your wishlist");
    };

    // ── Button label / icon ────────────────────────────────────────────────
    const cartLabel = () => {
        if (isOutOfStock)       return "Out of Stock";
        if (cartState === BTN_ADDED)   return <><span className="pc-check">✓</span> Added to Cart</>;
        return <><span className="pc-cart-icon">🛒</span> Add to Cart</>;
    };

    return (
        <div className={`pc-card ${cartState === BTN_ADDED ? "pc-card--added" : ""}`}>

            {/* ── Discount badge ── */}
            {discountPct > 0 && !isOutOfStock && (
                <span className="pc-badge pc-badge--deal">-{discountPct}%</span>
            )}
            {isOutOfStock && (
                <span className="pc-badge pc-badge--oos">Out of Stock</span>
            )}
            <button
                type="button"
                className={`pc-wishlist-toggle ${isWishlisted ? "pc-wishlist-toggle--active" : ""}`}
                onClick={handleWishlist}
                aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
                aria-pressed={isWishlisted}
            >
                {isWishlisted ? "♥" : "♡"}
            </button>

            {/* ── Image ── */}
            <Link to={`/product/${product._id}`} className="pc-image-link" tabIndex={-1}>
                <div className="pc-image-wrap">
                    <img
                        src={imageUrl}
                        alt={product.title}
                        className="pc-image"
                        loading="lazy"
                        onError={(e) => { e.currentTarget.src = PLACEHOLDER; }}
                    />
                </div>
            </Link>

            {/* ── Body ── */}
            <div className="pc-body">

                {/* Title */}
                <Link to={`/product/${product._id}`} className="pc-title-link">
                    <h2 className="pc-title">{product.title}</h2>
                </Link>

                {/* Stars */}
                <StarRating
                    rating={product.averageRating}
                    reviewCount={product.numReviews}
                />

                {/* Price block */}
                <div className="pc-price-block">
                    <p className="pc-price">
                        <span className="pc-rupee">₹</span>
                        {Number(product.price).toLocaleString("en-IN")}
                    </p>
                    {discountPct > 0 && (
                        <p className="pc-original-price">
                            M.R.P:&nbsp;
                            <s>₹{Number(product.originalPrice).toLocaleString("en-IN")}</s>
                            <span className="pc-discount">&nbsp;({discountPct}% off)</span>
                        </p>
                    )}
                </div>

                {/* Low stock warning */}
                {product.stock > 0 && product.stock <= 5 && (
                    <p className="pc-low-stock">
                        Only {product.stock} left in stock – order soon.
                    </p>
                )}

                {/* Free delivery tag */}
                {product.price >= 499 && !isOutOfStock && (
                    <p className="pc-free-delivery">
                        <span className="pc-delivery-icon">🚚</span> FREE Delivery
                    </p>
                )}

                {/* ── Add to Cart button ── */}
                <button
                    onClick={handleAddToCart}
                    className={`pc-btn pc-btn--cart pc-btn--cart-${cartState}`}
                    disabled={isOutOfStock}
                    aria-label={isOutOfStock ? "Out of stock" : `Add ${product.title} to cart`}
                    aria-live="polite"
                >
                    {cartLabel()}
                </button>
                <button
                    type="button"
                    onClick={handleBuyNow}
                    className="pc-btn pc-btn--buy"
                    disabled={isOutOfStock}
                >
                    Buy now
                </button>

                {/* ── Compare link ── */}
                <button
                    onClick={() => addToCompare(product)}
                    className="pc-btn pc-btn--compare"
                    aria-label={`Add ${product.title} to compare`}
                >
                    Compare
                </button>
            </div>
        </div>
    );
}
