import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";

export default function Search() {

    const [searchParams] = useSearchParams();

    const keyword = searchParams.get("keyword") || "";

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        searchProducts();

    }, [keyword]);

    const searchProducts = async () => {

        try {

            const res = await API.get(
                `/products?keyword=${keyword}`
            );

            setProducts(res.data.products);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };    return (

        <div className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-3xl font-bold mb-8">

                Search Results for : "{keyword}"

            </h1>

            {

                loading ? (

                    <h2 className="text-xl">

                        Loading...

                    </h2>

                ) : products.length === 0 ? (

                    <h2 className="text-xl text-red-500">

                        No Products Found

                    </h2>

                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                        {

                            products.map((product) => (

                                <ProductCard

                                    key={product._id}

                                    product={product}

                                />

                            ))

                        }

                    </div>

                )

            }

        </div>

    );

}