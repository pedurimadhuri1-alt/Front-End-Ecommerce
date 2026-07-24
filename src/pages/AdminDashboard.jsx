import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";

import SalesChart from "../components/admin/SalesChart";
import OrdersChart from "../components/admin/OrdersChart";

import {
    getDashboard,
    getSalesAnalytics
} from "../api/adminApi";

export default function AdminDashboard() {

    const [dashboard, setDashboard] = useState({
        totalUsers: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalCoupons: 0,
        totalRevenue: 0,
        pendingOrders: 0,
        confirmedOrders: 0,
        inTransitOrders:0,
        deliveredOrders: 0
    });

    const [sales, setSales] = useState([]);

    useEffect(() => {
        loadDashboard();
        loadSales();
    }, []);

    const loadDashboard = async () => {

        try {

            const res = await getDashboard();

            setDashboard(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const loadSales = async () => {

        try {

            const res = await getSalesAnalytics();

            setSales(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="flex">

            <AdminSidebar />

            <div className="flex-1 bg-gray-100 min-h-screen">

                <AdminNavbar />

                <div className="p-8">

                    <h1 className="text-3xl font-bold mb-8">
                        Admin Dashboard
                    </h1>

                    {/* Top Cards */}

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                        <div className="bg-white shadow rounded-lg p-6">

                            <h2 className="text-gray-500">
                                Products
                            </h2>

                            <h1 className="text-4xl font-bold mt-4">
                                {dashboard.totalProducts}
                            </h1>

                            <Link
                                to="/admin/products"
                                className="text-blue-600 mt-4 inline-block"
                            >
                                Manage Products →
                            </Link>

                        </div>

                        <div className="bg-white shadow rounded-lg p-6">

                            <h2 className="text-gray-500">
                                Orders
                            </h2>

                            <h1 className="text-4xl font-bold mt-4">
                                {dashboard.totalOrders}
                            </h1>

                            <Link
                                to="/admin/orders"
                                className="text-blue-600 mt-4 inline-block"
                            >
                                Manage Orders →
                            </Link>

                        </div>

                        <div className="bg-white shadow rounded-lg p-6">

                            <h2 className="text-gray-500">
                                Users
                            </h2>

                            <h1 className="text-4xl font-bold mt-4">
                                {dashboard.totalUsers}
                            </h1>

                            <Link
                                to="/admin/users"
                                className="text-blue-600 mt-4 inline-block"
                            >
                                View Users →
                            </Link>

                        </div>

                        <div className="bg-white shadow rounded-lg p-6">

                            <h2 className="text-gray-500">
                                Revenue
                            </h2>

                            <h1 className="text-4xl font-bold mt-4">
                                ₹ {dashboard.totalRevenue}
                            </h1>

                        </div>

                    </div>

                    {/* Status Cards */}

                    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-10">

                        <div className="bg-yellow-100 rounded-lg p-5 shadow">

                            <h2 className="font-bold">
                                Pending Orders
                            </h2>

                            <p className="text-3xl mt-2">
                                {dashboard.pendingOrders}
                            </p>

                        </div>

                        <div className="bg-green-100 rounded-lg p-5 shadow">

                            <h2 className="font-bold">
                                Confirmed Orders
                            </h2>

                            <p className="text-3xl mt-2">
                                {dashboard.confirmedOrders}
                            </p>

                        </div>

                        <div className="bg-blue-100 rounded-lg p-5 shadow">

                            <h2 className="font-bold">
                                Delivered Orders
                            </h2>

                            <p className="text-3xl mt-2">
                                {dashboard.deliveredOrders}
                            </p>

                        </div>

                        <div className="bg-purple-100 rounded-lg p-5 shadow">

                            <h2 className="font-bold">
                                Coupons
                            </h2>

                            <p className="text-3xl mt-2">
                                {dashboard.totalCoupons}
                            </p>

                            <Link
                                to="/admin/coupons"
                                className="text-blue-700 mt-4 inline-block"
                            >
                                Manage Coupons →
                            </Link>

                        </div>

                        {/* NEW RETURN CARD */}

                        <div className="bg-red-100 rounded-lg p-5 shadow">

                            <h2 className="font-bold">
                                Return Requests
                            </h2>

                            <p className="text-3xl mt-2">
                                ↩
                            </p>

                            <Link
                                to="/admin/returns"
                                className="text-blue-700 mt-4 inline-block"
                            >
                                Manage Returns →
                            </Link>

                        </div>

                    </div>

                    {/* Charts */}

                    <div className="grid lg:grid-cols-2 gap-8 mt-10">

                        <SalesChart data={sales} />

                        <OrdersChart data={sales} />

                    </div>

                </div>

            </div>

        </div>

    );

}