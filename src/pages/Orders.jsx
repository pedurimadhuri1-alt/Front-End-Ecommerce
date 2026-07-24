
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    getOrders,
    cancelOrder
} from "../api/orderApi";
import { downloadInvoice } from "../api/invoiceApi";

export default function Orders() {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {

        try {

            const res = await getOrders();

            setOrders(res.data.orders || []);

        } catch (err) {

            console.log(err);

        }

    };

    const cancel = async (id) => {

        try {

            await cancelOrder(id);

            alert("Order Cancelled Successfully");

            loadOrders();

        } catch (err) {

            console.log(err);

            alert("Cancel Failed");

        }

    };

    const invoice = async (id) => {

        try {

            const res = await downloadInvoice(id);

            const url = window.URL.createObjectURL(
                new Blob([res.data])
            );

            const link = document.createElement("a");

            link.href = url;

            link.download = `Invoice-${id}.pdf`;

            document.body.appendChild(link);

            link.click();

            link.remove();

        } catch (err) {

            console.log(err);

            alert("Invoice Download Failed");

        }

    };

    return (

        <div className="max-w-7xl mx-auto p-8">

            <h1 className="text-4xl font-bold mb-10">
                📦 My Orders
            </h1>

            {

                orders.length === 0 ?

                (

                    <div className="text-center py-20">

                        <h2 className="text-2xl font-bold">
                            No Orders Found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Start shopping to see your orders here.
                        </p>

                    </div>

                )

                :

                orders.map(order => (

                    <div
                        key={order._id}
                        className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-8 mb-8"
                    >

                        <div className="flex justify-between items-start border-b pb-5">

                            <div>

                                <h2 className="text-xl font-bold">
                                    Order #{order._id.slice(-8)}
                                </h2>

                                <p className="text-gray-500 mt-1">

                                    Ordered on{" "}

                                    {new Date(
                                        order.createdAt
                                    ).toLocaleDateString()}

                                </p>

                            </div>

                            <span
                                className={`px-4 py-2 rounded-full text-white font-semibold capitalize

                                ${

                                    order.status === "pending"

                                        ? "bg-yellow-500"

                                        : order.status === "confirmed"

                                        ? "bg-blue-600"

                                        : order.status === "packed"

                                        ? "bg-purple-600"

                                        : order.status === "pickup scheduled"

                                        ? "bg-indigo-600"

                                        : order.status === "picked up"

                                        ? "bg-cyan-600"

                                        : order.status === "in transit"

                                        ? "bg-orange-500"

                                        : order.status === "destination hub"

                                        ? "bg-pink-600"

                                        : order.status === "out for delivery"

                                        ? "bg-teal-600"

                                        : order.status === "delivered"

                                        ? "bg-green-600"

                                        : "bg-red-600"

                                }`}
                            >

                                {order.status}

                            </span>

                        </div>

                        <div className="mt-6">

                            {

                                order.items.map(item => (

                                    <div
                                        key={item._id}
                                        className="flex justify-between items-center border-b py-5"
                                    >

                                        <div className="flex items-center gap-5">

                                            <img
                                                src={item.product?.image?.url}
                                                alt={item.product?.title}
                                                className="w-24 h-24 object-contain border rounded-lg p-2"
                                            />

                                            <div>

                                                <h3 className="text-lg font-bold">

                                                    {item.product?.title ||
                                                        "Product Deleted"}

                                                </h3>

                                                <p className="text-gray-500">

                                                    ₹ {item.price} each

                                                </p>

                                                <p className="mt-2">

                                                    Quantity : {item.quantity}

                                                </p>

                                            </div>

                                        </div>

                                        <div className="text-right">

                                            <p className="text-xl font-bold">

                                                ₹ {item.price * item.quantity}

                                            </p>

                                        </div>

                                    </div>

                                ))

                            }                        </div>

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-8 gap-5">

                            <div>

                                <h2 className="text-2xl font-bold">

                                    Total : ₹ {order.finalAmount}

                                </h2>

                                <p className="text-gray-500 mt-2">

                                    Payment ID :

                                    {" "}

                                    {

                                        order.paymentId ||

                                        "Cash On Delivery"

                                    }

                                </p>

                            </div>

                            <div className="flex flex-wrap gap-3">
                                
                                

                                <Link
                                    to={`/track/${order._id}`}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
                                >

                                    🚚 Track Order

                                </Link>
                                

                                <button
                                    onClick={() => invoice(order._id)}
                                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
                                >

                                    📄 Invoice

                                </button>
                               {
                                  order.status === "delivered" &&
                                  order.items.map((item) => (
                                <button
                                        key={item.product?._id}
                                        onClick={() =>
                                         navigate("/return", {
                                               state: {
                                               order,
                                               product: item.product
                                           }
                                     })
                               }
                                   className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg"
                                  >
                                         ↩ Return {item.product?.title}
                                         </button>
                                      ))
                                   }

                                {

                                    order.status !== "cancelled" &&

                                    order.status !== "delivered" &&

                                    order.status !== "out for delivery" &&

                                    order.status !== "destination hub" &&

                                    order.status !== "in transit" &&

                                    order.status !== "picked up" &&

                                    order.status !== "pickup scheduled" &&

                                    (

                                        <button
                                            onClick={() => cancel(order._id)}
                                            className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
                                        >

                                            ❌ Cancel Order

                                        </button>

                                    )

                                }

                            </div>

                        </div>

                    </div>

                ))

            }

        </div>

    );

}