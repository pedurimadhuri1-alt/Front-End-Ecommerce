import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./HeroSlider.css";

const BANNERS = [
    {
        image: "/product-images/banner-watch.jpg",
        title: "Watches & Accessories",
        subtitle: "Up to 60% off on top brands",
        cta: "Shop Now",
        link: "/products",
    },
    {
        image: "/product-images/banner-fashion.jpg",
        title: "Fashion Week Deals",
        subtitle: "New arrivals every day",
        cta: "Explore Fashion",
        link: "/products?category=Fashion",
    },
    {
        image: "/product-images/banner-tech.jpg",
        title: "Electronics & Gadgets",
        subtitle: "Best prices guaranteed",
        cta: "View Deals",
        link: "/products?category=Electronics",
    },
    {
        image: "/product-images/banner-home.jpg",
        title: "Laptops & Computers",
        subtitle: "Power your productivity",
        cta: "Shop Laptops",
        link: "/products?category=Laptops",
    },
];

export default function HeroSlider() {
    return (
        <div className="hero-slider-wrap">
            <Swiper
                modules={[Autoplay, Pagination, Navigation]}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                navigation
                loop
                className="hero-swiper"
            >
                {BANNERS.map((banner, i) => (
                    <SwiperSlide key={i}>
                        <div className="hero-slide">
                            <img
                                src={banner.image}
                                alt={banner.title}
                                className="hero-img"
                                loading={i === 0 ? "eager" : "lazy"}
                            />
                            {/* Gradient overlay + text */}
                            <div className="hero-overlay">
                                <div className="hero-text">
                                    <h2 className="hero-heading">{banner.title}</h2>
                                    <p className="hero-sub">{banner.subtitle}</p>
                                    <Link to={banner.link} className="hero-cta">
                                        {banner.cta}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
