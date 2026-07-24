import { useEffect, useState } from "react";
import { getWishlist, removeWishlist } from "../api/wishlistApi";

export default function Wishlist() {

    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {

        try {

            const res = await getWishlist();

            setWishlist(res.data.wishlist);

        } catch (err) {

            console.log(err);

        }

    };

    const removeItem = async (id) => {

        try {

            await removeWishlist(id);

            fetchWishlist();

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-8">

                ❤️ My Wishlist

            </h1>

            {wishlist.length === 0 ? (

                <h2 className="text-xl">
                    No Products In Wishlist
                </h2>

            ) : (

                <div className="grid md:grid-cols-3 gap-6">

                    {wishlist.map((product) => (

                        <div
                            key={product._id}
                            className="border rounded-lg p-4 shadow"
                        >

                            <img
                                src={product.image?.url}
                                alt={product.title}
                                className="h-52 w-full object-contain"
                            />

                            <h2 className="font-bold mt-3">

                                {product.title}

                            </h2>

                            <p className="text-red-500 font-bold">

                                ₹ {product.price}

                            </p>

                            <button
                                onClick={() => removeItem(product._id)}
                                className="bg-red-500 text-white px-4 py-2 rounded mt-4"
                            >

                                Remove

                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}