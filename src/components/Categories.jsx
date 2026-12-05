import { useNavigate } from "react-router-dom";
import "./Categories.css";

const CATEGORIES = [
    { title: "Mobiles", image: "/product-images/mobile.jpg", query: "Mobiles" },
    { title: "Laptops", image: "/product-images/laptop.jpg", query: "Laptops" },
    { title: "Fashion", image: "/product-images/shirt.jpg", query: "Fashion" },
    { title: "Electronics", image: "/product-images/headphones.jpg", query: "Electronics" },
    { title: "Books", image: "/product-images/book.jpg", query: "Books" },
    { title: "Home & Kitchen", image: "/product-images/coffee.jpg", query: "Home & Kitchen" },
    { title: "Sports", image: "/product-images/sports.jpg", query: "Sports" },
    { title: "Beauty", image: "/product-images/beauty.jpg", query: "Beauty" },
    { title: "Home Appliances", image: "/product-images/blender.jpg", query: "Home Appliances" },
    { title: "Groceries", image: "/product-images/groceries.jpg", query: "Groceries" },
    { title: "Shoes", image: "/product-images/shoes.jpg", query: "Shoes" },
];

export default function Categories() {
    const navigate = useNavigate();

    const handleClick = (query) => {
        navigate(`/products?category=${encodeURIComponent(query)}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <section className="cats-section" aria-label="Shop by category">
            <div className="cats-inner">
                <h2 className="cats-title">Shop by Category</h2>
                <div className="cats-grid">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.title}
                            className="cat-card"
                            onClick={() => handleClick(cat.query)}
                            aria-label={`Browse ${cat.title}`}
                        >
                            <div className="cat-img-wrap">
                                <img
                                    src={cat.image}
                                    alt={cat.title}
                                    className="cat-img"
                                    loading="lazy"
                                />
                            </div>
                            <p className="cat-label">{cat.title}</p>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
