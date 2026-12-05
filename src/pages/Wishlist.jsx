import { Link } from "react-router-dom";
import { removeWishlist } from "../api/wishlistApi";
import { useWishlist } from "../context/WishlistContext";
import "./Wishlist.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://back-end-ecommerce-1.onrender.com";
const formatPrice = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

function getImageUrl(image) {
    if (!image?.url) return "/product-images/product-placeholder.svg";
    if (image.url.startsWith("/product-images/")) return image.url;
    return image.url.startsWith("http") ? image.url : `${API_BASE}${image.url}`;
}

export default function Wishlist() {
    const { products: wishlist, removeProduct } = useWishlist();

    const removeItem = (id) => {
        removeProduct(id);
        if (localStorage.getItem("token")) {
            removeWishlist(id).catch((err) => {
                console.error("Could not sync wishlist update with the account:", err);
            });
        }
    };

    return (
        <main className="wishlist-page">
            <header className="wishlist-heading">
                <div>
                    <span className="wishlist-eyebrow">Saved for a little later</span>
                    <h1>Your Wish List</h1>
                    <p>{wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved</p>
                </div>
                <Link to="/" className="wishlist-continue">Discover more</Link>
            </header>

            {wishlist.length === 0 ? (
                <section className="wishlist-empty">
                    <div className="wishlist-empty-icon" aria-hidden="true">♡</div>
                    <h2>Your wish list is ready for inspiration</h2>
                    <p>Save the things you love and find them here whenever you're ready.</p>
                    <Link to="/" className="wishlist-primary-link">Explore the store</Link>
                </section>
            ) : (
                <section className="wishlist-grid" aria-label="Saved products">
                    {wishlist.map((product) => (
                        <article className="wishlist-card" key={product._id}>
                            <Link to={`/product/${product._id}`} className="wishlist-image">
                                <img
                                    src={getImageUrl(product.image)}
                                    alt={product.title}
                                    onError={(event) => {
                                        event.currentTarget.src = "/product-images/product-placeholder.svg";
                                    }}
                                />
                            </Link>
                            <div className="wishlist-card-body">
                                <Link to={`/product/${product._id}`} className="wishlist-product-title">{product.title}</Link>
                                {product.averageRating > 0 && (
                                    <p className="wishlist-rating" aria-label={`${product.averageRating} out of 5 stars`}>
                                        <span>★★★★★</span>
                                        <small>{Number(product.averageRating).toFixed(1)} ({product.numReviews || 0})</small>
                                    </p>
                                )}
                                <p className="wishlist-price">{formatPrice(product.price)}</p>
                                {product.originalPrice > product.price && (
                                    <p className="wishlist-mrp">
                                        M.R.P. <s>{formatPrice(product.originalPrice)}</s>
                                        <span> ({Math.round((1 - product.price / product.originalPrice) * 100)}% off)</span>
                                    </p>
                                )}
                                <div className="wishlist-card-actions">
                                    <Link to={`/product/${product._id}`} className="wishlist-view">View item</Link>
                                    <button type="button" onClick={() => removeItem(product._id)}>Remove</button>
                                </div>
                            </div>
                        </article>
                    ))}
                </section>
            )}
        </main>
    );
}
