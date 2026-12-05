const MOCK_PRODUCTS = [
    {
        _id: "65f000000000000000000001",
        title: "Samsung Galaxy S24 FE 5G (8GB RAM, 128GB Storage)",
        brand: "Samsung",
        category: "Mobiles",
        price: 34999,
        originalPrice: 59999,
        stock: 18,
        averageRating: 4.4,
        numReviews: 2841,
        description: "A vivid AMOLED display, versatile camera system and all-day performance in a premium Galaxy design.",
        image: { url: "/product-images/mobile.jpg" },
    },
    {
        _id: "65f000000000000000000002",
        title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
        brand: "Sony",
        category: "Electronics",
        price: 24990,
        originalPrice: 29990,
        stock: 12,
        averageRating: 4.6,
        numReviews: 1732,
        description: "Immerse yourself in rich, detailed sound with adaptive noise cancellation and a comfortable, lightweight fit.",
        image: { url: "/product-images/headphones.jpg" },
    },
    {
        _id: "65f000000000000000000003",
        title: "Apple MacBook Air 13-inch with M3 Chip",
        brand: "Apple",
        category: "Laptops",
        price: 104900,
        originalPrice: 114900,
        stock: 9,
        averageRating: 4.7,
        numReviews: 968,
        description: "A thin, light notebook with powerful everyday performance, a stunning display and all-day battery life.",
        image: { url: "/product-images/laptop.jpg" },
    },
    {
        _id: "65f000000000000000000004",
        title: "Fossil Gen 6 Stainless Steel Smartwatch",
        brand: "Fossil",
        category: "Accessories",
        price: 8995,
        originalPrice: 22995,
        stock: 24,
        averageRating: 4.2,
        numReviews: 641,
        description: "A timeless stainless steel smartwatch with fitness tracking, notifications and a bright always-on display.",
        image: { url: "/product-images/watch.jpg" },
    },
    {
        _id: "65f000000000000000000005",
        title: "Everyday Cotton Oversized Crew Neck T-Shirt",
        brand: "Urban Basics",
        category: "Fashion",
        price: 599,
        originalPrice: 1199,
        stock: 46,
        averageRating: 4.1,
        numReviews: 412,
        description: "A soft, breathable cotton tee with a relaxed fit made for comfortable everyday wear.",
        image: { url: "/product-images/shirt.jpg" },
    },
    {
        _id: "65f000000000000000000006",
        title: "The Psychology of Money: Timeless Lessons on Wealth",
        brand: "Jaico Publishing",
        category: "Books",
        price: 299,
        originalPrice: 499,
        stock: 31,
        averageRating: 4.5,
        numReviews: 5218,
        description: "Timeless lessons on wealth, greed and happiness, told through short stories about how people think about money.",
        image: { url: "/product-images/book.jpg" },
    },
    {
        _id: "65f000000000000000000007",
        title: "Automatic Espresso Coffee Machine",
        brand: "Home Brew",
        category: "Home & Kitchen",
        price: 1299,
        originalPrice: 1999,
        stock: 15,
        averageRating: 4.3,
        numReviews: 287,
        description: "Brew a smooth, balanced cup at home with this thoughtfully designed ceramic pour-over set.",
        image: { url: "/product-images/coffee.jpg" },
    },
    {
        _id: "65f000000000000000000008",
        title: "Lightweight Everyday Running Shoes for Men",
        brand: "Stride",
        category: "Shoes",
        price: 1799,
        originalPrice: 3499,
        stock: 21,
        averageRating: 4.0,
        numReviews: 736,
        description: "Lightweight cushioning and a breathable knit upper make these shoes a comfortable choice for daily runs.",
        image: { url: "/product-images/shoes.jpg" },
    },
    {
        _id: "65f000000000000000000009",
        title: "Everyday Glow Skincare and Makeup Essentials Kit",
        brand: "Glow & Co.",
        category: "Beauty",
        price: 1099,
        originalPrice: 1699,
        stock: 32,
        averageRating: 4.3,
        numReviews: 538,
        description: "A curated everyday beauty kit with skin-friendly essentials for an easy, fresh morning routine.",
        image: { url: "/product-images/beauty.jpg" },
    },
    {
        _id: "65f000000000000000000010",
        title: "Compact 500W Mixer Grinder with Three Jars",
        brand: "KitchenPro",
        category: "Home Appliances",
        price: 2499,
        originalPrice: 3499,
        stock: 14,
        averageRating: 4.2,
        numReviews: 846,
        description: "A powerful, compact mixer grinder with durable stainless-steel jars for everyday meal preparation.",
        image: { url: "/product-images/blender.jpg" },
    },
    {
        _id: "65f000000000000000000011",
        title: "Fresh Organic Pantry Staples and Seasonal Produce Box",
        brand: "Farm Fresh",
        category: "Groceries",
        price: 799,
        originalPrice: 999,
        stock: 40,
        averageRating: 4.4,
        numReviews: 316,
        description: "A handy selection of wholesome pantry favourites and seasonal produce, packed fresh for your kitchen.",
        image: { url: "/product-images/groceries.jpg" },
    },
    {
        _id: "65f000000000000000000012",
        title: "Performance Swim Training Essentials",
        brand: "Active Life",
        category: "Sports",
        price: 3299,
        originalPrice: 4499,
        stock: 11,
        averageRating: 4.5,
        numReviews: 492,
        description: "Build a versatile home workout with a space-saving dumbbell set designed for strength training.",
        image: { url: "/product-images/sports.jpg" },
    },
];

export function filterMockProducts(products, filters = {}) {
    const keyword = filters.keyword?.trim().toLowerCase();
    const category = filters.category?.trim().toLowerCase();
    const brand = filters.brand?.trim().toLowerCase();
    const minPrice = filters.minPrice === "" ? null : Number(filters.minPrice);
    const maxPrice = filters.maxPrice === "" ? null : Number(filters.maxPrice);

    const filtered = products.filter((product) => {
        const searchable = `${product.title} ${product.brand} ${product.category}`.toLowerCase();
        return (!keyword || searchable.includes(keyword))
            && (!category || product.category.toLowerCase().includes(category))
            && (!brand || product.brand.toLowerCase().includes(brand))
            && (minPrice === null || product.price >= minPrice)
            && (maxPrice === null || product.price <= maxPrice);
    });

    if (filters.sort === "priceLow") return filtered.sort((a, b) => a.price - b.price);
    if (filters.sort === "priceHigh") return filtered.sort((a, b) => b.price - a.price);
    if (filters.sort === "rating" || filters.sort === "popular") {
        return filtered.sort((a, b) => b.numReviews - a.numReviews || b.averageRating - a.averageRating);
    }
    if (filters.sort === "newest") return filtered.reverse();
    return filtered;
}

export default MOCK_PRODUCTS;
