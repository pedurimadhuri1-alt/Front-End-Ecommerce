import { Link } from "react-router-dom";

export default function AdminSidebar() {

    return (

        <div className="w-64 bg-gray-900 text-white min-h-screen">

            <h1 className="text-3xl font-bold p-6">

                Admin

            </h1>

            <nav className="flex flex-col p-6 gap-5">

                <Link
                    to="/admin"
                    className="hover:text-yellow-400"
                >
                    Dashboard
                </Link>

                <Link
                    to="/admin/products"
                    className="hover:text-yellow-400"
                >
                    Products
                </Link>

                <Link
                    to="/admin/add-product"
                    className="hover:text-yellow-400"
                >
                    Add Product
                </Link>

                <Link
                    to="/admin/orders"
                    className="hover:text-yellow-400"
                >
                    Orders
                </Link>

                <Link
                    to="/admin/users"
                    className="hover:text-yellow-400"
                >
                    Users
                </Link>

                <Link
                    to="/admin/coupons"
                    className="hover:text-yellow-400"
                >
                    Coupons
                </Link>
                <Link
                   to="/admin/sales"
                   className="hover:text-yellow-400"
                    >
    Sales Analytics
</Link>

            </nav>

        </div>

    );

}