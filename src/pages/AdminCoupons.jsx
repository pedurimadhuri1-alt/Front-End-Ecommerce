import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    getCoupons,
    deleteCoupon
} from "../api/adminApi";

export default function AdminCoupons() {

    const [coupons, setCoupons] = useState([]);

    useEffect(() => {
        loadCoupons();
    }, []);

    const loadCoupons = async () => {

        const res = await getCoupons();

        setCoupons(res.data);

    };

    const remove = async(id)=>{

        if(!window.confirm("Delete Coupon?")) return;

        await deleteCoupon(id);

        loadCoupons();

    };

    return (

        <div className="max-w-7xl mx-auto p-8">

            <div className="flex justify-between mb-8">

                <h1 className="text-3xl font-bold">

                    Coupons

                </h1>

                <Link
                to="/admin/add-coupon"
                className="bg-green-600 text-white px-5 py-2 rounded"
                >
                    Add Coupon
                </Link>

            </div>

            <table className="w-full border">

                <thead>

                    <tr className="bg-gray-200">

                        <th className="p-3">Code</th>

                        <th>Discount</th>

                        <th>Min Amount</th>

                        <th>Expiry</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        coupons.map(coupon=>(

                            <tr
                            key={coupon._id}
                            className="text-center border"
                            >

                                <td>{coupon.code}</td>

                                <td>

                                    {coupon.discountValue}
                                    {coupon.discountType==="percentage"?"%":"₹"}

                                </td>

                                <td>

                                    ₹{coupon.minimumAmount}

                                </td>

                                <td>

                                    {
                                        new Date(coupon.expiry)
                                        .toLocaleDateString()
                                    }

                                </td>

                                <td>

                                    <button
                                    onClick={()=>remove(coupon._id)}
                                    className="bg-red-500 text-white px-4 py-1 rounded"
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