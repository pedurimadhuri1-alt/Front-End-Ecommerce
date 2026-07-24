import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../api/adminApi";

export default function AddProduct() {

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [image, setImage] = useState(null);

    const submit = async (e) => {

        e.preventDefault();

        const formData = new FormData();

        formData.append("title", title);
        formData.append("description", description);
        formData.append("price", price);
        formData.append("stock", stock);
        formData.append("image", image);

        await addProduct(formData);

        alert("Product Added");

        navigate("/admin/products");

    };

    return (

        <div className="max-w-xl mx-auto mt-10">

            <form onSubmit={submit} className="space-y-5">

                <input
                    placeholder="Title"
                    className="border p-3 w-full"
                    onChange={e => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Description"
                    className="border p-3 w-full"
                    onChange={e => setDescription(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Price"
                    className="border p-3 w-full"
                    onChange={e => setPrice(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Stock"
                    className="border p-3 w-full"
                    onChange={e => setStock(e.target.value)}
                />

                <input
                    type="file"
                    onChange={e => setImage(e.target.files[0])}
                />

                <button className="bg-blue-600 text-white w-full py-3 rounded">

                    Add Product

                </button>

            </form>

        </div>

    );

}