import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getCart,
    increaseQuantity,
    decreaseQuantity,
    removeCartItem
} from "../api/cartApi";

export default function Cart() {

    const [cart, setCart] = useState(null);

    useEffect(() => {

        loadCart();

    }, []);

    const loadCart = async () => {

        try {

            const res = await getCart();

            setCart(res.data.cart);

        } catch (err) {

            console.log(err);

        }

    };

    const increase = async (productId) => {

        try {

            await increaseQuantity(productId);

            loadCart();

        } catch (err) {

            console.log(err);

        }

    };

    const decrease = async (productId) => {

        try {

            await decreaseQuantity(productId);

            loadCart();

        } catch (err) {

            console.log(err);

        }

    };

    const removeItem = async (productId) => {

        try {

            await removeCartItem(productId);

            loadCart();

        } catch (err) {

            console.log(err);

        }

    };

    if (!cart || cart.items.length === 0) {

        return (

            <div className="text-center mt-20">

                <h1 className="text-3xl font-bold">

                    Your Cart is Empty

                </h1>

            </div>

        );

    }

    const total = cart.items.reduce(

        (sum, item) =>

            sum + item.product.price * item.quantity,

        0

    );
    const hasOutOfStock = cart.items.some(
    item =>
        item.product.stock === 0 ||
        item.quantity > item.product.stock
);

    return (

        <div className="max-w-7xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-8">

                Shopping Cart

            </h1>

            <div className="grid lg:grid-cols-3 gap-8">

                <div className="lg:col-span-2">

                    {

                        cart.items.map(item => (

                            <div

                                key={item.product._id}

                                className="flex items-center justify-between border-b py-6"

                            >

                                <div className="flex gap-5">

                                    <img

                                        src={item.product.image?.url}

                                        alt={item.product.title}

                                        className="w-32 h-32 object-contain"

                                    />

                                    <div>

                                        <h2 className="font-bold text-xl">

                                            {item.product.title}

                                        </h2>

                                        <p className="text-red-600 font-bold mt-2">

                                            ₹ {item.product.price}

                                        </p>

                                        <button

                                            onClick={() => removeItem(item.product._id)}

                                            className="text-red-500 mt-3"

                                        >

                                            Remove

                                        </button>

                                    </div>

                                </div>
                                <div className="flex flex-col items-center gap-2">

    <div className="flex items-center gap-4">

        <button
            onClick={() => decrease(item.product._id)}
            className="bg-gray-300 px-3 py-1 rounded"
        >
            -
        </button>

        <span>{item.quantity}</span>

        <button
            onClick={() => increase(item.product._id)}
            disabled={item.quantity >= item.product.stock}
            className={`px-3 py-1 rounded ${
                item.quantity >= item.product.stock
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gray-300"
            }`}
        >
            +
        </button>

    </div>

    {item.product.stock === 0 ? (
        <p className="text-red-600 font-semibold">
            Out of Stock
        </p>
    ) : item.quantity > item.product.stock ? (
        <p className="text-red-600 font-semibold">
            Only {item.product.stock} left
        </p>
    ) : null}

</div>

                            </div>

                        ))

                    }

                </div>

                <div className="border rounded-lg p-6 h-fit shadow">

                    <h2 className="text-2xl font-bold">

                        Order Summary

                    </h2>

                    <div className="flex justify-between mt-6">

                        <span>

                            Total

                        </span>

                        <span className="font-bold">

                            ₹ {total}

                        </span>

                    </div>

                   {hasOutOfStock ? (
          <button
                disabled
              className="w-full bg-gray-400 cursor-not-allowed py-3 rounded font-bold mt-8"
                    >
                         Fix Cart Before Checkout
             </button>
                   ) : (
             <Link
                      to="/checkout"
                          className="block text-center bg-yellow-400 hover:bg-yellow-500 py-3 rounded font-bold mt-8"
                         >
                        Proceed To Checkout
                            </Link>
                            )}

                </div>

            </div>

        </div>

    );

}