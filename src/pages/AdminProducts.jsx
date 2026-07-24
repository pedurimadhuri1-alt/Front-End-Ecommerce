import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, deleteProduct } from "../api/adminApi";

export default function AdminProducts() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {

        try {

            const res = await getProducts();

            setProducts(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const remove = async (id) => {

        if (!window.confirm("Delete Product?")) return;

        try {

            await deleteProduct(id);

            alert("Product Deleted");

            loadProducts();

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="max-w-7xl mx-auto p-8">

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-3xl font-bold">

                    Products

                </h1>

                <Link
                    to="/admin/add-product"
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
                >
                    Add Product
                </Link>

            </div>

            <table className="w-full border">

                <thead>

                    <tr className="bg-gray-200">

                        <th className="p-3">Image</th>

                        <th className="p-3">Title</th>

                        <th className="p-3">Price</th>

                        <th className="p-3">Stock</th>

                        <th className="p-3">Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        products.map(product => (

                            <tr
                                key={product._id}
                                className="text-center border-b"
                            >

                                <td className="p-3">

                                    <img
                                        src={product.image?.url}
                                        alt={product.title}
                                        className="w-20 h-20 object-contain mx-auto"
                                    />

                                </td>

                                <td>{product.title}</td>

                                <td>₹ {product.price}</td>

                                <td>{product.stock}</td>

                                <td>

                                    <button
                                        onClick={() => remove(product._id)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}