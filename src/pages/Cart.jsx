import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
    increaseQuantity,
    decreaseQuantity,
    removeCartItem,
} from "../api/cartApi";
import "./Cart.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://back-end-ecommerce-1.onrender.com";
const formatPrice = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

function getImageUrl(image) {
    if (!image?.url) return "/product-images/product-placeholder.svg";
    if (image.url.startsWith("/product-images/")) return image.url;
    return image.url.startsWith("http") ? image.url : `${API_BASE}${image.url}`;
}

export default function Cart() {
    const { items, updateQuantity, removeItem } = useCart();

    const updateItem = (action, productId, nextQuantity) => {
        if (nextQuantity) updateQuantity(productId, nextQuantity);
        else removeItem(productId);
        if (localStorage.getItem("token")) {
            action(productId).catch((err) => {
                console.error("Could not sync cart update with the account:", err);
            });
        }
    };

    const total = items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
    const hasOutOfStock = items.some(({ product, quantity }) => (
        !product || product.stock === 0 || quantity > product.stock
    ));

    if (items.length === 0) {
        return (
            <main className="cart-page">
                <section className="cart-empty">
                    <div className="cart-empty-icon" aria-hidden="true">🛍</div>
                    <span className="cart-eyebrow">Your next great find is waiting</span>
                    <h1>Your shopping cart is empty</h1>
                    <p>Browse the store and add something you love.</p>
                    <Link to="/" className="cart-primary-link">Start shopping</Link>
                    <Link to="/" className="cart-secondary-link">Explore today’s deals</Link>
                </section>
            </main>
        );
    }

    return (
        <main className="cart-page">
            <div className="cart-page-heading">
                <div>
                    <span className="cart-eyebrow">A little something for you</span>
                    <h1>Shopping Cart</h1>
                </div>
                <Link to="/" className="cart-continue">Continue shopping</Link>
            </div>
            <div className="cart-layout">
                <section className="cart-items-panel" aria-label="Items in your shopping cart">
                    <div className="cart-items-heading">
                        <span>Product</span>
                        <span>Quantity</span>
                        <span>Subtotal</span>
                    </div>
                    {items.map(({ product, quantity }) => product && (
                        <article className="cart-item" key={product._id}>
                            <Link to={`/product/${product._id}`} className="cart-item-image">
                                <img
                                    src={getImageUrl(product.image)}
                                    alt={product.title}
                                    onError={(event) => {
                                        event.currentTarget.src = "/product-images/product-placeholder.svg";
                                    }}
                                />
                            </Link>
                            <div className="cart-item-info">
                                <Link to={`/product/${product._id}`} className="cart-item-title">{product.title}</Link>
                                <p className="cart-item-stock">
                                    {product.stock > 0 ? "In stock" : "Currently unavailable"}
                                </p>
                                <p className="cart-item-delivery">FREE delivery on eligible orders</p>
                                <div className="cart-item-actions">
                                    <div className="cart-quantity" aria-label={`Quantity: ${quantity}`}>
                                        <button
                                            type="button"
                                            onClick={() => updateItem(decreaseQuantity, product._id, quantity - 1)}
                                            disabled={quantity <= 1}
                                            aria-label={`Decrease quantity of ${product.title}`}
                                        >−</button>
                                        <span>{quantity}</span>
                                        <button
                                            type="button"
                                            onClick={() => updateItem(increaseQuantity, product._id, quantity + 1)}
                                            disabled={quantity >= product.stock}
                                            aria-label={`Increase quantity of ${product.title}`}
                                        >+</button>
                                    </div>
                                    <span className="cart-action-separator" />
                                    <button
                                        type="button"
                                        className="cart-remove"
                                        onClick={() => updateItem(removeCartItem, product._id)}
                                    >Delete</button>
                                </div>
                                {product.stock === 0 || quantity > product.stock ? (
                                    <p className="cart-stock-warning">
                                        {product.stock === 0 ? "This item is out of stock." : `Only ${product.stock} left in stock.`}
                                    </p>
                                ) : null}
                            </div>
                            <strong className="cart-item-price">{formatPrice(product.price * quantity)}</strong>
                        </article>
                    ))}
                </section>

                <aside className="cart-summary">
                    <span className="cart-summary-label">Order summary</span>
                    <h2>Subtotal ({items.reduce((count, item) => count + item.quantity, 0)} items)</h2>
                    <div className="cart-summary-line">
                        <span>Items total</span>
                        <strong>{formatPrice(total)}</strong>
                    </div>
                    <div className="cart-summary-line cart-summary-delivery">
                        <span>Delivery</span>
                        <strong>FREE</strong>
                    </div>
                    <div className="cart-summary-total">
                        <span>Order total</span>
                        <strong>{formatPrice(total)}</strong>
                    </div>
                    {hasOutOfStock ? (
                        <button className="cart-checkout cart-checkout--disabled" disabled>
                            Fix unavailable items to continue
                        </button>
                    ) : (
                        <Link to="/checkout" className="cart-checkout">Proceed to checkout</Link>
                    )}
                    <p className="cart-secure-note">🔒 Secure checkout · Taxes calculated at checkout</p>
                </aside>
            </div>
        </main>
    );
}
