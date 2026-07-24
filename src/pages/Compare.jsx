import { useCompare } from "../context/CompareContext";

export default function Compare() {

    const { compareItems, removeFromCompare, clearCompare } = useCompare();

    if (compareProducts.length === 0) {

        return (

            <div className="max-w-6xl mx-auto p-10">

                <h1 className="text-3xl font-bold mb-6">

                    Compare Products

                </h1>

                <p>No products selected for comparison.</p>

            </div>

        );

    }

    return (

        <div className="max-w-7xl mx-auto p-10">

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-3xl font-bold">

                    Compare Products

                </h1>

                <button

                    onClick={clearCompare}

                    className="bg-red-600 text-white px-5 py-2 rounded"

                >

                    Clear All

                </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {compareItems.map(product => (

                    <div

                        key={product._id}

                        className="border rounded-lg p-5 shadow"

                    >

                        <img

                            src={product.image?.url}

                            alt={product.title}

                            className="w-full h-52 object-contain"

                        />

                        <h2 className="font-bold text-xl mt-4">

                            {product.title}

                        </h2>

                        <p className="mt-2">

                            <b>Price:</b> ₹ {product.price}

                        </p>

                        <p>

                            <b>Rating:</b> ⭐ {product.averageRating || 0}

                        </p>

                        <p>

                            <b>Category:</b> {product.category}

                        </p>

                        <p>

                            <b>Brand:</b> {product.brand}

                        </p>

                        <button

                            onClick={() => removeFromCompare(product._id)}

                            className="mt-4 bg-red-500 text-white px-4 py-2 rounded"

                        >

                            Remove

                        </button>

                    </div>

                ))}

            </div>

        </div>

    );

}